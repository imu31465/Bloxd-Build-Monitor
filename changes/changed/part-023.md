# Changed — Bundle Modifications Report (Part 023 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `23 / 100` (**383** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (1210 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 424. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5635-L5640` → after: `L5702-L5703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5702-L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5702-L5703) · [Before (L5635-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5635-L5640)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return uD(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? AU(UU, pU) : void 0
+       }
```

#### 425. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5651-L5659` → after: `L5743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5743) · [Before (L5651-L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5651-L5659)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = VU(UU, pU);
```

#### 426. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5674-L5683` → after: `L5772-L5780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5772-L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5772-L5780) · [Before (L5674-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5674-L5683)

```diff
-     function CD(DD, ED, aD) {
-       return ED = jD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === nD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, FD() ? Reflect.construct(ED, aD || [], jD(DD).constructor) : ED.apply(DD, aD))
+     function rU(UU, pU) {
+       if (pU && ("object" === sU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return TU(UU)
+     }
+ 
+     function TU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 427. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5717-L5727` → after: `L5827-L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5827-L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5827-L5839) · [Before (L5717-L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5717-L5727)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != nD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != nD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == nD(ED) ? ED : ED + ""
+       var pU = PU(UU, "string");
+       return "symbol" == sU(pU) ? pU : pU + ""
+     }
+ 
+     function PU(UU, pU) {
+       if ("object" != sU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != sU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 428. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5731-L5733` → after: `L5843-L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5843-L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5843-L5844) · [Before (L5731-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5731-L5733)

```diff
-         return function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED), CD(this, ED, arguments)
+         return bU(this, pU), UU = this, EU = arguments, aU = WU(aU = pU), rU(UU, fU() ? Reflect.construct(aU, EU || [], WU(UU).constructor) : aU.apply(UU, EU));
+         var UU, aU, EU
```

#### 429. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5735-L5746` → after: `L5846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5846) · [Before (L5735-L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5735-L5746)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && VD(DD, ED)
-       }(ED, DD), aD = ED, (nD = [{
+       return qU(pU, UU), aU = pU, (sU = [{
```

#### 430. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5759` → after: `L5859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5859) · [Before (L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5759)

```diff
-             eD = (0, TD.e)(VD, !1);
+             fU = (0, dU.c)(TU, !1);
```

#### 431. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5768` → after: `L5868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5868) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5768)

```diff
-             var VD, bD, WD = [];
+             var TU, WU, qU, lU, RU = [];
```

#### 432. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5770` → after: `L5870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5870) · [Before (L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5770)

```diff
-               var wD = ID(SD, 2);
+               var FU = (lU = 2, MU(qU = VU) || nU(qU, lU) || vU(qU, lU) || DU());
```

#### 433. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5820` → after: `L5920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5920) · [Before (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5820)

```diff
-             return cD.createElement(kD.b, sD({
+             return EU.createElement(XU.e, hU({
```

#### 434. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5831` → after: `L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5931) · [Before (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5831)

```diff
-           return cD.createElement(kD.b, {
+           return EU.createElement(XU.e, {
```

#### 435. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5848` → after: `L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5948) · [Before (L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5848)

```diff
-   10188: (DD, ED, aD) => {
+   10280: (UU, pU, aU) => {
```

#### 436. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5852-L5854` → after: `L5952-L5954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5952-L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5952-L5954) · [Before (L5852-L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5852-L5854)

```diff
-     var cD = aD(70),
-       mD = aD(9922),
-       kD = aD(9091),
+     var EU = aU(76),
+       cU = aU(10032),
+       XU = aU(9141),
```

#### 437. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5856` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5956) · [Before (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5856)

```diff
-       vD = aD(9241),
+       HU = aU(9292),
```

#### 438. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5858` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5958) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5858)

```diff
-       sD = aD(10003),
+       hU = aU(10111),
```

#### 439. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5860-L5869` → after: `L5960-L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5960-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5960-L5969) · [Before (L5860-L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5860-L5869)

```diff
-       uD = aD(8868),
-       yD = aD(10180),
-       SD = aD(9906),
-       CD = aD(9772),
-       FD = aD(10093),
-       jD = aD(10017),
-       VD = aD(8966),
-       eD = aD(9258),
-       bD = aD(9781),
-       WD = aD(9943),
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

#### 440. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5883-L5891` → after: `L5983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L5983) · [Before (L5883-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5883-L5891)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = RU(UU, pU);
```

#### 441. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5933-L5938` → after: `L6035-L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6035-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6035-L6043) · [Before (L5933-L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5933-L5938)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return HD(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || function(DD, ED) {
-         if (!DD) return;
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

#### 442. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5941-L5946` → after: `L6046-L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6046-L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6046-L6055) · [Before (L5941-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5941-L5946)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return HD(DD, ED)
-       }(DD) || function() {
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

#### 443. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5962-L5971` → after: `L6075-L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6075-L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6075-L6083) · [Before (L5962-L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L5962-L5971)

```diff
-     function rD(DD, ED, aD) {
-       return ED = BD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === AD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, qD() ? Reflect.construct(ED, aD || [], BD(DD).constructor) : ED.apply(DD, aD))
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

#### 444. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6005-L6015` → after: `L6130-L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6130-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6130-L6142) · [Before (L6005-L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6005-L6015)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != AD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != AD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == AD(ED) ? ED : ED + ""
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

#### 445. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6019-L6022` → after: `L6146-L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6146-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6146-L6147) · [Before (L6019-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6019-L6022)

```diff
-         var DD;
-         ! function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED);
+         var UU, aU, EU, cU;
+         NU(this, pU);
```

#### 446. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6024` → after: `L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6149) · [Before (L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6024)

```diff
-         return RD(DD = rD(this, ED, [].concat(cD)), "state", {
+         return aU = this, EU = pU, cU = [].concat(dU), EU = jU(EU), tU(UU = GU(aU, iU() ? Reflect.construct(EU, cU || [], jU(aU).constructor) : EU.apply(aU, cU)), "state", {
```

#### 447. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6042` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6167) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6042)

```diff
-         })), RD(DD, "id", (0, VD.O)("recharts-line-")), RD(DD, "pathRef", (function(ED) {
+         })), tU(UU, "id", (0, bU.G)("recharts-line-")), tU(UU, "pathRef", (function(pU) {
```

#### 448. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6054-L6065` → after: `L6179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6179) · [Before (L6054-L6065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6054-L6065)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && JD(DD, ED)
-       }(ED, DD), aD = ED, kD = [{
+       return eU(pU, UU), aU = pU, XU = [{
```

#### 449. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6105` → after: `L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6219) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6105)

```diff
-             sD = (0, eD.f)(nD, jD.c);
+             hU = (0, CU.g)(sU, VU.e);
```

#### 450. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6112` → after: `L6226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6226) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6112)

```diff
-                 errorVal: (0, WD.X)(DD.payload, ED)
+                 errorVal: (0, TU.jb)(UU.payload, pU)
```

#### 451. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6118` → after: `L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6232) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6118)

```diff
-           return cD.createElement(CD.b, uD, sD.map((function(DD) {
+           return EU.createElement(MU.e, vU, hU.map((function(UU) {
```

#### 452. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6137-L6138` → after: `L6251-L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6251-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6251-L6252) · [Before (L6137-L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6137-L6138)

```diff
-             sD = (0, eD.e)(this.props, !1),
-             ID = (0, eD.e)(TD, !0),
+             hU = (0, CU.c)(this.props, !1),
+             DU = (0, CU.c)(dU, !0),
```

#### 453. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6157` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6271) · [Before (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6157)

```diff
-           return cD.createElement(CD.b, ND({
+           return EU.createElement(MU.e, FU({
```

#### 454. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6170` → after: `L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6284) · [Before (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6170)

```diff
-             ID = tD(tD(tD({}, (0, eD.e)(sD, !0)), {}, {
+             DU = IU(IU(IU({}, (0, CU.c)(hU, !0)), {}, {
```

#### 455. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6202-L6203` → after: `L6316-L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6316-L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6316-L6317) · [Before (L6202-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6202-L6203)

```diff
-           return cD.createElement(mD.b, {
-             Fy: sD,
+           return EU.createElement(cU.c, {
+             nA: hU,
```

#### 456. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6224-L6225` → after: `L6338-L6339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6338-L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6338-L6339) · [Before (L6224-L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6224-L6225)

```diff
-                       TD = (0, VD.y)(cD.x, DD.x),
-                       vD = (0, VD.y)(cD.y, DD.y);
+                       dU = (0, bU.s)(EU.x, UU.x),
+                       HU = (0, bU.s)(EU.y, UU.y);
```

#### 457. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6232-L6233` → after: `L6346-L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6346-L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6346-L6347) · [Before (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6232-L6233)

```diff
-                     var nD = (0, VD.y)(2 * CD, DD.x),
-                       sD = (0, VD.y)(FD / 2, DD.y);
+                     var sU = (0, bU.s)(2 * MU, UU.x),
+                       hU = (0, bU.s)(KU / 2, UU.y);
```

#### 458. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6246` → after: `L6360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6360) · [Before (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6246)

```diff
-             var sD, ID = (0, VD.y)(0, bD)(mD);
+             var hU, DU = (0, bU.s)(0, rU)(cU);
```

#### 459. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6293` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6407) · [Before (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6293)

```diff
-             tD = null !== (DD = (0, eD.e)(mD, !1)) && void 0 !== DD ? DD : {
+             PU = null !== (UU = (0, CU.c)(cU, !1)) && void 0 !== UU ? UU : {
```

#### 460. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6301` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6415) · [Before (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6301)

```diff
-             qD = ((0, eD.m)(mD) ? mD : {}).clipDot,
+             BU = ((0, CU.q)(cU) ? cU : {}).clipDot,
```

#### 461. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6304` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6418) · [Before (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6304)

```diff
-           return cD.createElement(CD.b, {
+           return EU.createElement(MU.e, {
```

#### 462. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6309-L6312` → after: `L6423-L6426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6423-L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6423-L6426) · [Before (L6309-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6309-L6312)

```diff
-             x: AD ? yD : yD - SD / 2,
-             y: PD ? ID : ID - jD / 2,
-             width: AD ? SD : 2 * SD,
-             height: PD ? jD : 2 * jD
+             x: qU ? AU : AU - nU / 2,
+             y: lU ? DU : DU - VU / 2,
+             width: qU ? nU : 2 * nU,
+             height: lU ? VU : 2 * VU
```

#### 463. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6320` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6434) · [Before (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6320)

```diff
-           }))) : null, !wD && this.renderCurve(ND, GD), this.renderErrorBar(ND, GD), (wD || mD) && this.renderDots(ND, BD, GD), (!VD || WD) && FD.e.renderCallByParent(this.props, kD))
+           }))) : null, !fU && this.renderCurve(RU, FU), this.renderErrorBar(RU, FU), (fU || cU) && this.renderDots(RU, uU, FU), (!bU || TU) && KU.b.renderCallByParent(this.props, XU))
```

#### 464. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6349` → after: `L6463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6463) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6349)

```diff
-             aD = cD.createElement(SD.c, ND({
+             aU = EU.createElement(nU.e, FU({
```

#### 465. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6373` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6487) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6373)

```diff
-       isAnimationActive: !bD.e.isSsr,
+       isAnimationActive: !rU.b.isSsr,
```

#### 466. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6393` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6507) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6393)

```diff
-           var sD = (0, WD.X)(DD, TD);
+           var hU = (0, TU.jb)(UU, dU);
```

#### 467. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6422` → after: `L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6536) · [Before (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6422)

```diff
-   10128: (DD, ED, aD) => {
+   10239: (UU, pU, aU) => {
```

#### 468. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6424` → after: `L6538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6538) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6424)

```diff
-       e: () => rD
+       c: () => jU
```

#### 469. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6426-L6427` → after: `L6540-L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6540-L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6540-L6541) · [Before (L6426-L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6426-L6427)

```diff
-     var cD = aD(70),
-       mD = aD(9091),
+     var EU = aU(76),
+       cU = aU(9141),
```

#### 470. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6429` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6543) · [Before (L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6429)

```diff
-       TD = aD(10132),
+       dU = aU(10243),
```

#### 471. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6431-L6439` → after: `L6545-L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6545-L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6545-L6553) · [Before (L6431-L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6431-L6439)

```diff
-       nD = aD(8868),
-       sD = aD(9772),
-       ID = aD(10032),
-       uD = aD(10041),
-       yD = aD(8966),
-       SD = aD(10046),
-       CD = aD(9250),
-       FD = aD(9258),
-       jD = aD(10146);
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

#### 472. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6456-L6465` → after: `L6574-L6582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6574-L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6574-L6582) · [Before (L6456-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6456-L6465)

```diff
-     function bD(DD, ED, aD) {
-       return ED = wD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === VD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, WD() ? Reflect.construct(ED, aD || [], wD(DD).constructor) : ED.apply(DD, aD))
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

#### 473. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6522-L6532` → after: `L6652-L6653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6652-L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6652-L6653) · [Before (L6522-L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6522-L6532)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != VD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != VD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == VD(ED) ? ED : ED + ""
+       var pU = xU(UU, "string");
+       return "symbol" == bU(pU) ? pU : pU + ""
```

#### 474. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6536-L6562` → after: `L6657-L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6657-L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6657-L6672) · [Before (L6536-L6562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6536-L6562)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
-           try {
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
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

#### 475. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6565-L6570` → after: `L6675-L6676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6675-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6675-L6676) · [Before (L6565-L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6565-L6570)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return KD(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? uU(UU, pU) : void 0
+       }
```

#### 476. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6588-L6604` → after: `L6723-L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6723-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6723-L6728) · [Before (L6588-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6588-L6604)

```diff
- 
-     function QD(DD) {
-       var ED = DD.x,
-         aD = DD.y,
-         mD = DD.segment,
-         TD = DD.xAxisId,
-         VD = DD.yAxisId,
-         eD = DD.shape,
-         bD = DD.className,
-         WD = DD.alwaysShow,
-         wD = (0, jD.p)(),
-         MD = (0, jD.w)(TD),
-         AD = (0, jD.y)(VD),
-         ND = (0, jD.t)();
-       if (!wD || !ND) return null;
-       (0, CD.e)(void 0 === WD, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
- ... (1 more removed lines; see GitHub link above)
+     var GU = function(UU, pU) {
+         return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : XU()(UU) ? UU(pU) : EU.createElement("line", LU({}, pU, {
+           className: "recharts-reference-line-line"
+         }))
+       },
+       SU = function(UU, pU, aU, EU, cU, XU, dU, sU, hU) {
```

#### 477. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6614` → after: `L6738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6738) · [Before (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6614)

```diff
-           if ((0, uD.b)(sD, "discard") && !DD.y.isInRange(jD)) return null;
+           if ((0, vU.d)(hU, "discard") && !UU.y.isInRange(VU)) return null;
```

#### 478. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6629` → after: `L6753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6753) · [Before (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6629)

```diff
-           if ((0, uD.b)(sD, "discard") && !DD.x.isInRange(bD)) return null;
+           if ((0, vU.d)(hU, "discard") && !UU.x.isInRange(rU)) return null;
```

#### 479. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6645` → after: `L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6769) · [Before (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6645)

```diff
-           return (0, uD.b)(sD, "discard") && vD()(wD, (function(ED) {
+           return (0, vU.d)(hU, "discard") && HU()(fU, (function(pU) {
```

#### 480. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6650-L6653` → after: `L6774-L6798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6774-L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6774-L6798) · [Before (L6650-L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6650-L6653)

```diff
-       }((0, SD.d)({
-         x: MD.scale,
-         y: AD.scale
-       }), (0, yD.C)(ED), (0, yD.C)(aD), mD && 2 === mD.length, ND, DD.position, MD.orientation, AD.orientation, DD);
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

#### 481. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6655` → after: `L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6800) · [Before (L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6655)

```diff
-       var KD = tD(GD, 2),
+       var ZU, xU, uU = (xU = 2, NU(ZU = IU) || YU(ZU, xU) || BU(ZU, xU) || zU()),
```

#### 482. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6663-L6664` → after: `L6808-L6809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6808-L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6808-L6809) · [Before (L6663-L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6663-L6664)

```diff
-           clipPath: (0, uD.b)(DD, "hidden") ? "url(#".concat(wD, ")") : void 0
-         }, (0, FD.e)(DD, !0)), {}, {
+           clipPath: (0, vU.d)(UU, "hidden") ? "url(#".concat(rU, ")") : void 0
+         }, (0, KU.c)(UU, !0)), {}, {
```

#### 483. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6670` → after: `L6815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6815) · [Before (L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6670)

```diff
-       return cD.createElement(sD.b, {
+       return EU.createElement(hU.e, {
```

#### 484. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6672-L6676` → after: `L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6817) · [Before (L6672-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6672-L6676)

```diff
-       }, function(DD, ED) {
-         return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : kD()(DD) ? DD(ED) : cD.createElement("line", HD({}, ED, {
-           className: "recharts-reference-line-line"
-         }))
-       }(eD, XD), ID.b.renderCallByParent(DD, (0, SD.h)({
+       }, GU(HU, JU), DU.d.renderCallByParent(UU, (0, nU.h)({
```

#### 485. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6685-L6687` → after: `L6826-L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6826-L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6826-L6827) · [Before (L6685-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6685-L6687)

```diff
-         return function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED), bD(this, ED, arguments)
+         return CU(this, pU), UU = this, EU = arguments, aU = qU(aU = pU), TU(UU, WU() ? Reflect.construct(aU, EU || [], qU(UU).constructor) : aU.apply(UU, EU));
+         var UU, aU, EU
```

#### 486. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6689-L6700` → after: `L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6829) · [Before (L6689-L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6689-L6700)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && MD(DD, ED)
-       }(ED, DD), aD = ED, (mD = [{
+       return lU(pU, UU), aU = pU, (cU = [{
```

#### 487. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6722` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6851) · [Before (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6722)

```diff
-   10193: (DD, ED, aD) => {
+   10284: (UU, pU, aU) => {
```

#### 488. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6724` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6853) · [Before (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6724)

```diff
-       b: () => eD
+       c: () => WU
```

#### 489. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6726-L6730` → after: `L6855-L6859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6855-L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6855-L6859) · [Before (L6726-L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6726-L6730)

```diff
-     var cD = aD(70),
-       mD = aD(8868),
-       kD = aD(10146),
-       TD = aD(10199),
-       vD = aD(9943);
+     var EU = aU(76),
+       cU = aU(8964),
+       XU = aU(10254),
+       dU = aU(10288),
+       HU = aU(10046);
```

#### 490. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6747-L6756` → after: `L6880-L6888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6880-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6880-L6888) · [Before (L6747-L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6747-L6756)

```diff
-     function ID(DD, ED, aD) {
-       return ED = yD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === nD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, uD() ? Reflect.construct(ED, aD || [], yD(DD).constructor) : ED.apply(DD, aD))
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

#### 491. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6790-L6800` → after: `L6935-L6947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6935-L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6935-L6947) · [Before (L6790-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6790-L6800)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != nD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != nD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == nD(ED) ? ED : ED + ""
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

#### 492. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6815-L6818` → after: `L6962-L6965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6962-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6962-L6965) · [Before (L6815-L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6815-L6818)

```diff
-         aD = (0, kD.o)(),
-         nD = (0, kD.l)(),
-         sD = (0, kD.w)(ED);
-       return null == sD ? null : cD.createElement(TD.e, jD({}, sD, {
+         aU = (0, XU.m)(),
+         sU = (0, XU.i)(),
+         hU = (0, XU.v)(pU);
+       return null == hU ? null : EU.createElement(dU.c, TU({}, hU, {
```

#### 493. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6827` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6974) · [Before (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6827)

```diff
-           return (0, vD.R)(DD, !0)
+           return (0, HU.cb)(UU, !0)
```

#### 494. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6833-L6835` → after: `L6980-L6981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6980-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6980-L6981) · [Before (L6833-L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6833-L6835)

```diff
-         return function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED), ID(this, ED, arguments)
+         return hU(this, pU), UU = this, EU = arguments, aU = MU(aU = pU), vU(UU, nU() ? Reflect.construct(aU, EU || [], MU(UU).constructor) : aU.apply(UU, EU));
+         var UU, aU, EU
```

#### 495. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6837-L6848` → after: `L6983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L6983) · [Before (L6837-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6837-L6848)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && SD(DD, ED)
-       }(ED, DD), aD = ED, (mD = [{
+       return KU(pU, UU), aU = pU, (cU = [{
```

#### 496. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6878` → after: `L7013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7013) · [Before (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6878)

```diff
-   10209: (DD, ED, aD) => {
+   10298: (UU, pU, aU) => {
```

#### 497. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6880` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7015) · [Before (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6880)

```diff
-       e: () => eD
+       b: () => WU
```

#### 498. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6882-L6886` → after: `L7017-L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7017-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7017-L7021) · [Before (L6882-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6882-L6886)

```diff
-     var cD = aD(70),
-       mD = aD(8868),
-       kD = aD(10146),
-       TD = aD(10199),
-       vD = aD(9943);
+     var EU = aU(76),
+       cU = aU(8964),
+       XU = aU(10254),
+       dU = aU(10288),
+       HU = aU(10046);
```

#### 499. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6903-L6912` → after: `L7042-L7050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7042-L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7042-L7050) · [Before (L6903-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6903-L6912)

```diff
-     function ID(DD, ED, aD) {
-       return ED = yD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === nD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, uD() ? Reflect.construct(ED, aD || [], yD(DD).constructor) : ED.apply(DD, aD))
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

#### 500. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6946-L6956` → after: `L7097-L7109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7097-L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7097-L7109) · [Before (L6946-L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6946-L6956)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != nD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != nD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == nD(ED) ? ED : ED + ""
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

#### 501. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6970-L6973` → after: `L7123-L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7123-L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7123-L7126) · [Before (L6970-L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6970-L6973)

```diff
-           aD = (0, kD.o)(),
-           nD = (0, kD.l)(),
-           sD = (0, kD.y)(ED);
-         return null == sD ? null : cD.createElement(TD.e, jD({}, sD, {
+           aU = (0, XU.m)(),
+           sU = (0, XU.i)(),
+           hU = (0, XU.x)(pU);
+         return null == hU ? null : EU.createElement(dU.c, TU({}, hU, {
```

#### 502. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6982` → after: `L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7135) · [Before (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6982)

```diff
-             return (0, vD.R)(DD, !0)
+             return (0, HU.cb)(UU, !0)
```

#### 503. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6988-L6990` → after: `L7141-L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7141-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7141-L7142) · [Before (L6988-L6990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6988-L6990)

```diff
-           return function(DD, ED) {
-             if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-           }(this, ED), ID(this, ED, arguments)
+           return hU(this, pU), UU = this, EU = arguments, aU = MU(aU = pU), vU(UU, nU() ? Reflect.construct(aU, EU || [], MU(UU).constructor) : aU.apply(UU, EU));
+           var UU, aU, EU
```

#### 504. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6992-L7003` → after: `L7144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7144) · [Before (L6992-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L6992-L7003)

```diff
-         return function(DD, ED) {
-           if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-           DD.prototype = Object.create(ED && ED.prototype, {
-             constructor: {
-               value: DD,
-               writable: !0,
-               configurable: !0
-             }
-           }), Object.defineProperty(DD, "prototype", {
-             writable: !1
-           }), ED && SD(DD, ED)
-         }(ED, DD), aD = ED, (mD = [{
+         return KU(pU, UU), aU = pU, (cU = [{
```

#### 505. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7033` → after: `L7174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7174) · [Before (L7033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7033)

```diff
-   10204: (DD, ED, aD) => {
+   10292: (UU, pU, aU) => {
```

#### 506. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7035` → after: `L7176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7176) · [Before (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7035)

```diff
-       d: () => FD
+       b: () => qU
```

#### 507. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7037` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7178) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7037)

```diff
-     var cD = aD(9091),
+     var EU = aU(9141),
```

#### 508. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7039-L7042` → after: `L7180-L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7180-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7180-L7183) · [Before (L7039-L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7039-L7042)

```diff
-       kD = aD(8966),
-       TD = aD(9935),
-       vD = aD(9781),
-       nD = aD(10046);
+       XU = aU(9051),
+       dU = aU(10038),
+       HU = aU(9882),
+       sU = aU(10160);
```

#### 509. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7092-L7104` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7278) · [Before (L7092-L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7092-L7104)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != uD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != uD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == uD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = rU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 510. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7113` → after: `L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7361) · [Before (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7113)

```diff
-       var cD = DD.My,
+       var EU = UU.rA,
```

#### 511. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7123-L7128` → after: `L7371-L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7371-L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7371-L7373) · [Before (L7123-L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7123-L7128)

```diff
-       if ((0, kD.E)(jD) || vD.e.isSsr) return function(DD, ED) {
-         return sD(DD, ED + 1)
-       }(uD, "number" === typeof jD && (0, kD.E)(jD) ? jD : 0);
-       var WD = [],
-         wD = "top" === FD || "bottom" === FD ? "width" : "height",
-         MD = eD && "width" === wD ? (0, TD.d)(eD, {
+       if ((0, XU.y)(VU) || HU.b.isSsr) return nU(sU, "number" === typeof VU && (0, XU.y)(VU) ? VU : 0);
+       var TU = "top" === KU || "bottom" === KU ? "width" : "height",
+         qU = CU && "width" === TU ? (0, dU.g)(CU, {
```

#### 512. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7137-L7143` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7382) · [Before (L7137-L7143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7137-L7143)

```diff
-           return "width" === wD ? function(DD, ED, aD) {
-             var cD = {
-               width: DD.width + ED.width,
-               height: DD.height + ED.height
-             };
-             return (0, nD.f)(cD, aD)
-           }((0, TD.d)(kD, {
+           return "width" === TU ? DU((0, dU.g)(XU, {
```

#### 513. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7146` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7385) · [Before (L7146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7146)

```diff
-           }), MD, bD) : (0, TD.d)(kD, {
+           }), qU, rU) : (0, dU.g)(XU, {
```

#### 514. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7151-L7236` → after: `L7390-L7392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7390-L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7390-L7392) · [Before (L7151-L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7151-L7236)

```diff
-         PD = uD.length >= 2 ? (0, kD.L)(uD[1].coordinate - uD[0].coordinate) : 1,
-         ND = function(DD, ED, aD) {
-           var cD = "width" === aD,
-             mD = DD.x,
-             kD = DD.y,
-             TD = DD.width,
-             vD = DD.height;
-           return 1 === ED ? {
-             start: cD ? mD : kD,
-             end: cD ? mD + TD : kD + vD
-           } : {
-             start: cD ? mD + TD : kD + vD,
-             end: cD ? mD : kD
-           }
-         }(yD, PD, wD);
-       return "equidistantPreserveStart" === jD ? function(DD, ED, aD, cD, mD) {
- ... (70 more removed lines; see GitHub link above)
+         RU = sU.length >= 2 ? (0, XU.D)(sU[1].coordinate - sU[0].coordinate) : 1,
+         FU = vU(hU, RU, TU);
+       return "equidistantPreserveStart" === VU ? MU(RU, FU, lU, sU, AU) : ("preserveStart" === VU || "preserveStartEnd" === VU ? WU(RU, FU, lU, sU, AU, "preserveStartEnd" === VU) : fU(RU, FU, lU, sU, AU)).filter((function(UU) {
```

#### 515. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7238` → after: `L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7394) · [Before (L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7238)

```diff
-       })))
+       }))
```

#### 516. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7241` → after: `L7397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7397) · [Before (L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7241)

```diff
-   10223: (DD, ED, aD) => {
+   10310: (UU, pU, aU) => {
```

#### 517. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7243` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7399) · [Before (L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7243)

```diff
-       e: () => nD
+       d: () => sU
```

#### 518. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7245-L7250` → after: `L7401-L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7401-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7401-L7406) · [Before (L7245-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7245-L7250)

```diff
-     var cD = aD(9289),
-       mD = aD(10087),
-       kD = aD(10193),
-       TD = aD(10209),
-       vD = aD(10046),
-       nD = (0, cD.b)({
+     var EU = aU(9344),
+       cU = aU(10186),
+       XU = aU(10284),
+       dU = aU(10298),
+       HU = aU(10160),
+       sU = (0, EU.d)({
```

#### 519. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7252` → after: `L7408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7408) · [Before (L7252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7252)

```diff
-         GraphicalChild: mD.b,
+         GraphicalChild: cU.e,
```

#### 520. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7257` → after: `L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7413) · [Before (L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7257)

```diff
-           AxisComp: kD.b
+           AxisComp: XU.c
```

#### 521. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7260` → after: `L7416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7416) · [Before (L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7260)

```diff
-           AxisComp: TD.e
+           AxisComp: dU.b
```

#### 522. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7262` → after: `L7418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7418) · [Before (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7262)

```diff
-         formatAxisMap: vD.e
+         formatAxisMap: HU.d
```

#### 523. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7265` → after: `L7421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7421) · [Before (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7265)

```diff
-   9281: (DD, ED, aD) => {
+   9342: (UU, pU, aU) => {
```

#### 524. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7267` → after: `L7423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7423) · [Before (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7267)

```diff
-       d: () => mE
+       b: () => np
```

#### 525. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7269-L7275` → after: `L7425-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7425-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7425-L7431) · [Before (L7269-L7275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7269-L7275)

```diff
-     var cD = aD(9289),
-       mD = aD(10185),
-       kD = aD(10087),
-       TD = aD(10188),
-       vD = aD(70),
-       nD = aD(9922),
-       sD = aD(9241),
+     var EU = aU(9344),
+       cU = aU(10276),
+       XU = aU(10186),
+       dU = aU(10280),
+       HU = aU(76),
+       sU = aU(10032),
+       hU = aU(9292),
```

#### 526. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7277` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7433) · [Before (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7277)

```diff
-       uD = aD(10003),
+       vU = aU(10111),
```

#### 527. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7279` → after: `L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7435) · [Before (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7279)

```diff
-       SD = aD(9091),
+       nU = aU(9141),
```

#### 528. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7281-L7285` → after: `L7437-L7441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7437-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7437-L7441) · [Before (L7281-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7281-L7285)

```diff
-       FD = aD(8868),
-       jD = aD(9772),
-       VD = aD(10093),
-       eD = aD(9258),
-       bD = aD(9781);
+       KU = aU(8964),
+       VU = aU(9868),
+       bU = aU(10193),
+       CU = aU(9306),
+       rU = aU(9882);
```

#### 529. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7302-L7311` → after: `L7462-L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7462-L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7462-L7470) · [Before (L7302-L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7302-L7311)

```diff
-     function MD(DD, ED, aD) {
-       return ED = PD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === WD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, AD() ? Reflect.construct(ED, aD || [], PD(DD).constructor) : ED.apply(DD, aD))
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

#### 530. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7345-L7355` → after: `L7517-L7529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7517-L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7517-L7529) · [Before (L7345-L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7345-L7355)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != WD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != WD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == WD(ED) ? ED : ED + ""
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

#### 531. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7359-L7361` → after: `L7533-L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7533-L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7533-L7534) · [Before (L7359-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7359-L7361)

```diff
-         return function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED), MD(this, ED, arguments)
+         return fU(this, pU), UU = this, EU = arguments, aU = FU(aU = pU), qU(UU, RU() ? Reflect.construct(aU, EU || [], FU(UU).constructor) : aU.apply(UU, EU));
+         var UU, aU, EU
```

#### 532. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7363-L7374` → after: `L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7536) · [Before (L7363-L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7363-L7374)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && ND(DD, ED)
-       }(ED, DD), aD = ED, (cD = [{
+       return PU(pU, UU), aU = pU, (EU = [{
```

#### 533. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7390-L7397` → after: `L7552-L7559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7552-L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7552-L7559) · [Before (L7390-L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7390-L7397)

```diff
-     var HD = aD(10180),
-       QD = aD(10017),
-       rD = aD(10090),
-       qD = aD(8966),
-       BD = aD(9943),
-       JD = aD(9278),
-       RD = aD(9839),
-       XD = aD(10101),
+     var uU = aU(10273),
+       YU = aU(10120),
+       NU = aU(10188),
+       LU = aU(9051),
+       GU = aU(10046),
+       SU = aU(9336),
+       iU = aU(9958),
+       jU = aU(10207),
```

#### 534. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7412-L7420` → after: `L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7574) · [Before (L7412-L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7412-L7420)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = JU(UU, pU);
```

#### 535. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7433` → after: `L7597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7597) · [Before (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7433)

```diff
-         option: vD.createElement(RD.d, LD({
+         option: HU.createElement(iU.c, QU({
```

#### 536. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7493-L7502` → after: `L7661-L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7661-L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7661-L7669) · [Before (L7493-L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7493-L7502)

```diff
-     function UD(DD, ED, aD) {
-       return ED = gD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === zD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, pD() ? Reflect.construct(ED, aD || [], gD(DD).constructor) : ED.apply(DD, aD))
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

#### 537. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7536-L7546` → after: `L7716-L7728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7716-L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7716-L7728) · [Before (L7536-L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7536-L7546)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != zD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != zD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == zD(ED) ? ED : ED + ""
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

#### 538. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7550-L7553` → after: `L7732-L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7732-L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7732-L7733) · [Before (L7550-L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7550-L7553)

```diff
-         var DD;
-         ! function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED);
+         var UU, aU, EU, cU;
+         wU(this, pU);
```

#### 539. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7555` → after: `L7735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7735) · [Before (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7555)

```diff
-         return OD(DD = UD(this, ED, [].concat(cD)), "state", {
+         return aU = this, EU = pU, cU = [].concat(dU), EU = Ep(EU), dp(UU = Up(aU, ap() ? Reflect.construct(EU, cU || [], Ep(aU).constructor) : EU.apply(aU, cU)), "state", {
```

#### 540. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7565` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7745) · [Before (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7565)

```diff
-         })), OD(DD, "id", (0, qD.O)("recharts-scatter-")), DD
+         })), dp(UU, "id", (0, LU.G)("recharts-scatter-")), UU
```

#### 541. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7567-L7578` → after: `L7747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7747) · [Before (L7567-L7578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7567-L7578)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && ZD(DD, ED)
-       }(ED, DD), aD = ED, cD = [{
+       return cp(pU, UU), aU = pU, EU = [{
```

#### 542. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7586` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7755) · [Before (L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7586)

```diff
-             TD = (0, eD.e)(this.props, !1);
+             dU = (0, CU.c)(this.props, !1);
```

#### 543. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7589` → after: `L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7758) · [Before (L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7589)

```diff
-               sD = nD ? mD : cD,
+               hU = sU ? cU : EU,
```

#### 544. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7591` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7760) · [Before (L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7591)

```diff
-             return vD.createElement(jD.b, fD({
+             return HU.createElement(VU.e, oU({
```

#### 545. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7594` → after: `L7763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7763) · [Before (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7594)

```diff
-             }, (0, JD.p)(ED.props, DD, aD), {
+             }, (0, SU.r)(pU.props, UU, aU), {
```

#### 546. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7615-L7616` → after: `L7784-L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7784-L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7784-L7785) · [Before (L7615-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7615-L7616)

```diff
-           return vD.createElement(nD.b, {
-             Fy: mD,
+           return HU.createElement(sU.c, {
+             nA: cU,
```

#### 547. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7634-L7636` → after: `L7803-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7803-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7803-L7805) · [Before (L7634-L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7634-L7636)

```diff
-                   var mD = (0, qD.y)(aD.cx, DD.cx),
-                     kD = (0, qD.y)(aD.cy, DD.cy),
-                     TD = (0, qD.y)(aD.size, DD.size);
+                   var cU = (0, LU.s)(aU.cx, UU.cx),
+                     XU = (0, LU.s)(aU.cy, UU.cy),
+                     dU = (0, LU.s)(aU.size, UU.size);
```

#### 548. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7643` → after: `L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7812) · [Before (L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7643)

```diff
-                 var vD = (0, qD.y)(0, DD.size);
+                 var HU = (0, LU.s)(0, UU.size);
```

#### 549. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7648` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7817) · [Before (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7648)

```diff
-             return vD.createElement(jD.b, null, DD.renderSymbolsStatically(mD))
+             return HU.createElement(VU.e, null, UU.renderSymbolsStatically(cU))
```

#### 550. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7669` → after: `L7838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7838) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7669)

```diff
-             kD = (0, eD.f)(mD, QD.c);
+             XU = (0, CU.g)(cU, YU.e);
```

#### 551. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7685` → after: `L7854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7854) · [Before (L7685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7685)

```diff
-                   errorVal: (0, BD.X)(DD, ED)
+                   errorVal: (0, GU.jb)(UU, pU)
```

#### 552. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7699-L7700` → after: `L7868-L7869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7868-L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7868-L7869) · [Before (L7699-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7699-L7700)

```diff
-             nD = (0, eD.e)(this.props, !1),
-             sD = (0, eD.e)(mD, !1);
+             sU = (0, CU.c)(this.props, !1),
+             hU = (0, CU.c)(cU, !1);
```

#### 553. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7708` → after: `L7877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7877) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7708)

```diff
-             var ID = (0, qD.n)(cD),
+             var DU = (0, LU.m)(EU),
```

#### 554. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7732` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7901) · [Before (L7732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7732)

```diff
-           })), vD.createElement(jD.b, {
+           })), HU.createElement(VU.e, {
```

#### 555. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7760` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7929) · [Before (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7760)

```diff
-           return vD.createElement(jD.b, {
+           return HU.createElement(VU.e, {
```

#### 556. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7766-L7770` → after: `L7935-L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7935-L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7935-L7939) · [Before (L7766-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7766-L7770)

```diff
-             x: WD ? nD : nD - uD / 2,
-             y: wD ? sD : sD - yD / 2,
-             width: WD ? uD : 2 * uD,
-             height: wD ? yD : 2 * yD
-           }))) : null, cD && this.renderLine(), this.renderErrorBar(), vD.createElement(jD.b, {
+             x: TU ? sU : sU - vU / 2,
+             y: fU ? hU : hU - AU / 2,
+             width: TU ? vU : 2 * vU,
+             height: fU ? AU : 2 * AU
+           }))) : null, EU && this.renderLine(), this.renderErrorBar(), HU.createElement(VU.e, {
```

#### 557. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7772` → after: `L7941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7941) · [Before (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7772)

```diff
-           }, this.renderSymbols()), (!CD || eD) && VD.e.renderCallByParent(this.props, aD))
+           }, this.renderSymbols()), (!MU || CU) && bU.b.renderCallByParent(this.props, aU))
```

#### 558. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7800` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7969) · [Before (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7800)

```diff
-       isAnimationActive: !bD.e.isSsr,
+       isAnimationActive: !rU.b.isSsr,
```

#### 559. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7814` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7983) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7814)

```diff
-         uD = (0, eD.f)(mD.props.children, rD.e),
+         vU = (0, CU.g)(cU.props.children, NU.c),
```

#### 560. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7823-L7825` → after: `L7992-L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7992-L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7992-L7994) · [Before (L7823-L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7823-L7825)

```diff
-           var nD = (0, BD.X)(DD, yD),
-             FD = (0, BD.X)(DD, SD),
-             eD = !ID()(CD) && (0, BD.X)(DD, CD) || "-",
+           var sU = (0, GU.jb)(UU, AU),
+             KU = (0, GU.jb)(UU, nU),
+             CU = !DU()(MU) && (0, GU.jb)(UU, MU) || "-",
```

#### 561. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7895-L7898` → after: `L8064-L8067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8064-L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8064-L8067) · [Before (L7895-L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7895-L7898)

```diff
-     var EE = aD(10193),
-       aE = aD(10209),
-       cE = aD(10046),
-       mE = (0, cD.b)({
+     var Dp = aU(10284),
+       vp = aU(10298),
+       Ap = aU(10160),
+       np = (0, EU.d)({
```

#### 562. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7900` → after: `L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8069) · [Before (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7900)

```diff
-         GraphicalChild: [TD.d, mD.e, kD.b, DE],
+         GraphicalChild: [dU.d, cU.c, XU.e, hp],
```

#### 563. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7903` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8072) · [Before (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7903)

```diff
-           AxisComp: EE.b
+           AxisComp: Dp.c
```

#### 564. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7906` → after: `L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8075) · [Before (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7906)

```diff
-           AxisComp: aE.e
+           AxisComp: vp.b
```

#### 565. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7911` → after: `L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8080) · [Before (L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7911)

```diff
-         formatAxisMap: cE.e
+         formatAxisMap: Ap.d
```

#### 566. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7914` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8083) · [Before (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7914)

```diff
-   9289: (DD, ED, aD) => {
+   9344: (UU, pU, aU) => {
```

#### 567. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7916` → after: `L8085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8085) · [Before (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7916)

```diff
-       b: () => La
+       d: () => LE
```

#### 568. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7918-L7919` → after: `L8087-L8088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8087-L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8087-L8088) · [Before (L7918-L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7918-L7919)

```diff
-     var cD = aD(70),
-       mD = aD(9241),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 569. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7921` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8090) · [Before (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7921)

```diff
-       TD = aD(9091),
+       dU = aU(9141),
```

#### 570. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7923` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8092) · [Before (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7923)

```diff
-       nD = aD(9293),
+       sU = aU(9348),
```

#### 571. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7925` → after: `L8094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8094) · [Before (L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7925)

```diff
-       ID = aD(9003),
+       DU = aU(9075),
```

#### 572. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7927` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8096) · [Before (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7927)

```diff
-       yD = aD(9339),
+       AU = aU(9388),
```

#### 573. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7929` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8098) · [Before (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7929)

```diff
-       CD = aD(8872),
+       MU = aU(8969),
```

#### 574. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7931-L7939` → after: `L8100-L8104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8100-L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8100-L8104) · [Before (L7931-L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7931-L7939)

```diff
-       jD = aD(8868),
-       VD = aD(9763),
-       eD = aD(9767),
-       bD = aD(9772),
-       WD = aD(9777),
-       wD = aD(9833),
-       MD = aD(9906),
-       AD = aD(9914),
-       PD = aD(9258),
+       VU = aU(8964),
+       bU = aU(9860),
+       CU = aU(9862),
+       rU = aU(9868),
+       TU = aU(9877),
```

#### 575. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7941-L7943` → after: `L8106-L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8106-L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8106-L8112) · [Before (L7941-L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7941-L7943)

```diff
-       GD = aD(9926),
-       tD = aD(9943),
-       KD = aD(8966);
+       WU = aU(10016),
+       qU = aU(10024),
+       lU = aU(9306),
+       RU = aU(10052),
+       FU = aU(10036),
+       PU = aU(10046),
+       IU = aU(9051);
```

#### 576. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7977-L7989` → after: `L8146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8146) · [Before (L7977-L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7977-L7989)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != HD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != HD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == HD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = uU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 577. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7996` → after: `L8153-L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8153-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8153-L8179) · [Before (L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L7996)

```diff
-     var BD = ["Webkit", "Moz", "O", "ms"];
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

#### 578. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8046-L8055` → after: `L8233-L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8233-L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8233-L8241) · [Before (L8046-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8046-L8055)

```diff
-     function xD(DD, ED, aD) {
-       return ED = zD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === JD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, iD() ? Reflect.construct(ED, aD || [], zD(DD).constructor) : ED.apply(DD, aD))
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

#### 579. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8089-L8099` → after: `L8288-L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8288-L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8288-L8300) · [Before (L8089-L8099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8089-L8099)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != JD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != JD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == JD(ED) ? ED : ED + ""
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

#### 580. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8106-L8109` → after: `L8331-L8332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8331-L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8331-L8332) · [Before (L8106-L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8106-L8109)

```diff
-           var aD;
-           return function(DD, ED) {
-             if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-           }(this, ED), lD(aD = xD(this, ED, [DD]), "handleDrag", (function(DD) {
+           var aU, EU, cU, XU;
+           return eU(this, pU), EU = this, XU = [UU], cU = kU(cU = pU), mU(aU = tU(EU, yU() ? Reflect.construct(cU, XU || [], kU(EU).constructor) : cU.apply(EU, XU)), "handleDrag", (function(UU) {
```

#### 581. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8149-L8160` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8372) · [Before (L8149-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8149-L8160)

```diff
-         return function(DD, ED) {
-           if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-           DD.prototype = Object.create(ED && ED.prototype, {
-             constructor: {
-               value: DD,
-               writable: !0,
-               configurable: !0
-             }
-           }), Object.defineProperty(DD, "prototype", {
-             writable: !1
-           }), ED && fD(DD, ED)
-         }(ED, DD), aD = ED, mD = [{
+         return oU(pU, UU), aU = pU, cU = [{
```

#### 582. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8180` → after: `L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8392) · [Before (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8180)

```diff
-               endIndex: uD === vD ? vD : uD - uD % TD
+               endIndex: vU === HU ? HU : vU - vU % dU
```

#### 583. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8190` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8402) · [Before (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8190)

```diff
-               kD = (0, tD.X)(aD[DD], mD, DD);
+               XU = (0, PU.jb)(aU[UU], cU, UU);
```

#### 584. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8264-L8266` → after: `L8476-L8477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8476-L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8476-L8477) · [Before (L8264-L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8264-L8266)

```diff
-               eD = jD.endIndex;
-             this.setState(lD(lD({}, cD, TD + FD), "brushMoveStartX", DD.pageX), (function() {
-               uD && function() {
+               CU = VU.endIndex,
+               rU = function() {
```

#### 585. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8269` → after: `L8480-L8482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8480-L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8480-L8482) · [Before (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8269)

```diff
-               }() && uD(jD)
+               };
+             this.setState(mU(mU({}, EU, dU + KU), "brushMoveStartX", UU.pageX), (function() {
+               vU && rU() && vU(VU)
```

#### 586. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8350` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8563) · [Before (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8350)

```diff
-               VD = oD(oD({}, (0, PD.e)(this.props, !1)), {}, {
+               bU = jU(jU({}, (0, lU.c)(this.props, !1)), {}, {
```

#### 587. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8357` → after: `L8570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8570) · [Before (L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8357)

```diff
-             return cD.createElement(bD.b, {
+             return EU.createElement(rU.e, {
```

#### 588. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8430` → after: `L8643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8643) · [Before (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8430)

```diff
-             return cD.createElement(bD.b, {
+             return EU.createElement(rU.e, {
```

#### 589. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8432` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8645) · [Before (L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8432)

```diff
-             }, cD.createElement(GD.c, RD({
+             }, EU.createElement(FU.e, SU({
```

#### 590. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8437` → after: `L8650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8650) · [Before (L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8437)

```diff
-             }, uD), this.getTextOfTick(ED)), cD.createElement(GD.c, RD({
+             }, vU), this.getTextOfTick(pU)), EU.createElement(FU.e, SU({
```

#### 591. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8463` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8676) · [Before (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8463)

```diff
-             if (!ED || !ED.length || !(0, KD.E)(kD) || !(0, KD.E)(TD) || !(0, KD.E)(vD) || !(0, KD.E)(nD) || vD <= 0 || nD <= 0) return null;
+             if (!pU || !pU.length || !(0, IU.y)(XU) || !(0, IU.y)(dU) || !(0, IU.y)(HU) || !(0, IU.y)(sU) || HU <= 0 || sU <= 0) return null;
```

#### 592. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8466-L8476` → after: `L8679-L8680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8679-L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8679-L8680) · [Before (L8466-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8466-L8476)

```diff
-               wD = function(DD, ED) {
-                 if (!DD) return null;
-                 var aD = DD.replace(/(\w)/, (function(DD) {
-                     return DD.toUpperCase()
-                   })),
-                   cD = BD.reduce((function(DD, cD) {
-                     return rD(rD({}, DD), {}, qD({}, cD + aD, ED))
-                   }), {});
-                 return cD[DD] = ED, cD
-               }("userSelect", "none");
-             return cD.createElement(bD.b, {
+               fU = LU("userSelect", "none");
+             return EU.createElement(rU.e, {
```

#### 593. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8536-L8559` → after: `L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8740) · [Before (L8536-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8536-L8559)

```diff
-             }, aD && aD.length ? function(DD) {
-               var ED = DD.data,
-                 aD = DD.startIndex,
-                 cD = DD.endIndex,
-                 mD = DD.x,
-                 kD = DD.width,
-                 TD = DD.travellerWidth;
-               if (!ED || !ED.length) return {};
-               var vD = ED.length,
-                 nD = (0, ND.h)().domain(sD()(0, vD)).range([mD, mD + kD - TD]),
-                 ID = nD.domain().map((function(DD) {
-                   return nD(DD)
-                 }));
-               return {
-                 isTextActive: !1,
-                 isSlideMoving: !1,
- ... (8 more removed lines; see GitHub link above)
+             }, aU && aU.length ? Up({
```

#### 594. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8593` → after: `L8774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8774) · [Before (L8593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8593)

```diff
-               DD[mD] > ED ? cD = mD : aD = mD
+               UU[cU] > pU ? EU = cU : aU = cU
```

#### 595. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8595` → after: `L8776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8776) · [Before (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8595)

```diff
-             return ED >= DD[cD] ? cD : aD
+             return pU >= UU[EU] ? EU : aU
```

#### 596. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8617-L8622` → after: `L8798-L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8798-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8798-L8803) · [Before (L8617-L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8617-L8622)

```diff
-     var pD = aD(9935),
-       gD = aD(10020),
-       ZD = aD(10032),
-       OD = aD(10041),
-       dD = aD(10046),
-       DE = aD(9250);
+     var Ep = aU(10038),
+       cp = aU(10124),
+       Xp = aU(10141),
+       dp = aU(10158),
+       Hp = aU(10160),
+       sp = aU(9297);
```

#### 597. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8672-L8681` → after: `L8857-L8865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8857-L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8857-L8865) · [Before (L8672-L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8672-L8681)

```diff
-     function TE(DD, ED, aD) {
-       return ED = nE(ED),
-         function(DD, ED) {
-           if (ED && ("object" === aE(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, vE() ? Reflect.construct(ED, aD || [], nE(DD).constructor) : ED.apply(DD, aD))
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

#### 598. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8715-L8725` → after: `L8912-L8913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8912-L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8912-L8913) · [Before (L8715-L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8715-L8725)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != aE(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != aE(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == aE(ED) ? ED : ED + ""
+       var pU = qp(UU, "string");
+       return "symbol" == Dp(pU) ? pU : pU + ""
```

#### 599. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8727-L8731` → after: `L8915-L8922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8915-L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8915-L8922) · [Before (L8727-L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8727-L8731)

```diff
-     var yE = function(DD) {
-       function ED() {
-         return function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED), TE(this, ED, arguments)
+ 
+     function qp(UU, pU) {
+       if ("object" != Dp(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != Dp(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 600. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8733-L8756` → after: `L8924-L8961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8924-L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8924-L8961) · [Before (L8733-L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8733-L8756)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && sE(DD, ED)
-       }(ED, DD), aD = ED, (mD = [{
-         key: "render",
-         value: function() {
-           var DD = this.props,
-             aD = DD.x,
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

#### 601. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8759-L8769` → after: `L8964-L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8964-L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8964-L8971) · [Before (L8759-L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8759-L8769)

```diff
-               cD = DD.xAxis,
-               mD = DD.yAxis,
-               kD = (0, dD.d)({
-                 x: cD.scale,
-                 y: mD.scale
-               }),
-               TD = kD.apply({
-                 x: ED,
-                 y: aD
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

#### 602. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8771-L8798` → after: `L8973-L8986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8973-L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8973-L8986) · [Before (L8771-L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8771-L8798)

```diff
-             return (0, OD.b)(DD, "discard") && !kD.isInRange(TD) ? null : TD
-           }(this.props);
-           if (!ID) return null;
-           var uD = ID.x,
-             yD = ID.y,
-             SD = this.props,
-             CD = SD.shape,
-             FD = SD.className,
-             VD = mE(mE({
-               clipPath: (0, OD.b)(this.props, "hidden") ? "url(#".concat(vD, ")") : void 0
-             }, (0, PD.e)(this.props, !0)), {}, {
-               cx: uD,
-               cy: yD
-             });
-           return cD.createElement(bD.b, {
-             className: (0, jD.d)("recharts-reference-dot", FD)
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

#### 603. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8810` → after: `L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8998) · [Before (L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8810)

```diff
-       return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : vD()(DD) ? DD(ED) : cD.createElement(MD.c, EE({}, ED, {
+       return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(WU.e, hp({}, pU, {
```

#### 604. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8816` → after: `L9004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9004) · [Before (L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8816)

```diff
-     var SE = aD(10128);
+     var Fp = aU(10239);
```

#### 605. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8866-L8875` → after: `L9058-L9066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9058-L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9058-L9066) · [Before (L8866-L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8866-L8875)

```diff
-     function bE(DD, ED, aD) {
-       return ED = wE(ED),
-         function(DD, ED) {
-           if (ED && ("object" === FE(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, WE() ? Reflect.construct(ED, aD || [], wE(DD).constructor) : ED.apply(DD, aD))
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

#### 606. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8893-L8896` → after: `L9084-L9200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9084-L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9084-L9200) · [Before (L8893-L8896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8893-L8896)

```diff
-     function ME(DD, ED) {
-       return ME = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
-         return DD.__proto__ = ED, DD
-       }, ME(DD, ED)
+     function Sp(UU, pU) {
+       if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
+       UU.prototype = Object.create(pU && pU.prototype, {
+         constructor: {
+           value: UU,
+           writable: !0,
+           configurable: !0
+         }
+       }), Object.defineProperty(UU, "prototype", {
+         writable: !1
+       }), pU && ip(UU, pU)
+     }
+ 
+     function ip(UU, pU) {
+       return ip = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
+         return UU.__proto__ = pU, UU
+ ... (101 more added lines; see GitHub link above)
```

#### 607. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8899-L8905` → after: `L9203-L9208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9203-L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9203-L9208) · [Before (L8899-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8899-L8905)

```diff
-     function AE(DD, ED, aD) {
-       return (ED = PE(ED)) in DD ? Object.defineProperty(DD, ED, {
-         value: aD,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : DD[ED] = aD, DD
+     function op(UU, pU) {
+       if (UU) {
+         if ("string" === typeof UU) return wp(UU, pU);
+         var aU = Object.prototype.toString.call(UU).slice(8, -1);
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? wp(UU, pU) : void 0
+       }
```

#### 608. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8909-L8919` → after: `L9212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9212) · [Before (L8909-L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L8909-L8919)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != FE(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != FE(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == FE(ED) ? ED : ED + ""
+       if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
```

#### 609. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9001-L9014` → after: `L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9216) · [Before (L9001-L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9001-L9014)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return tE(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || function(DD, ED) {
-         if (!DD) return;
-         if ("string" === typeof DD) return tE(DD, ED);
-         var aD = Object.prototype.toString.call(DD).slice(8, -1);
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return tE(DD, ED)
-       }(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       if (Array.isArray(UU)) return wp(UU)
```

#### 610. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9033` → after: `L9235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9235) · [Before (L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9033)

```diff
-       return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : vD()(DD) ? DD(ED) : cD.createElement(AD.b, CE({}, ED, {
+       return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(qU.c, Pp({}, pU, {
```

#### 611. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9038-L9039` → after: `L9240-L9241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9240-L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9240-L9241) · [Before (L9038-L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9038-L9039)

```diff
-         var kD = (0, PD.f)(DD, SE.e),
-           TD = (0, PD.f)(DD, yE),
+         var XU = (0, lU.g)(UU, Fp.c),
+           dU = (0, lU.g)(UU, Rp),
```

#### 612. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9041` → after: `L9243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9243) · [Before (L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9041)

```diff
-           nD = (0, PD.f)(DD, NE),
+           sU = (0, lU.g)(UU, Jp),
```

#### 613. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9046` → after: `L9248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9248) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9046)

```diff
-             if (ED.props[sD] === aD && (0, OD.b)(ED.props, "extendDomain") && (0, KD.E)(ED.props[ID])) {
+             if (pU.props[hU] === aU && (0, dp.d)(pU.props, "extendDomain") && (0, IU.y)(pU.props[DU])) {
```

#### 614. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9055` → after: `L9257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9257) · [Before (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9055)

```diff
-             if (ED.props[sD] === aD && (0, OD.b)(ED.props, "extendDomain") && (0, KD.E)(ED.props[yD]) && (0, KD.E)(ED.props[SD])) {
+             if (pU.props[hU] === aU && (0, dp.d)(pU.props, "extendDomain") && (0, IU.y)(pU.props[AU]) && (0, IU.y)(pU.props[nU])) {
```

#### 615. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9064` → after: `L9266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9266) · [Before (L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9064)

```diff
-           return (0, KD.E)(ED) ? [Math.min(DD[0], ED), Math.max(DD[1], ED)] : DD
+           return (0, IU.y)(pU) ? [Math.min(UU[0], pU), Math.max(UU[1], pU)] : UU
```

#### 616. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9067-L9069` → after: `L9269-L9271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9269-L9271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9269-L9271) · [Before (L9067-L9069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9067-L9069)

```diff
-       HE = aD(10037),
-       QE = aD(9269),
-       rE = aD(35),
+       Ua = aU(10150),
+       pa = aU(9327),
+       aa = aU(37),
```

#### 617. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9072` → after: `L9274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9274) · [Before (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9072)

```diff
-       JE = aD(9278);
+       Xa = aU(9336);
```

#### 618. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9099-L9109` → after: `L9305-L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9305-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9305-L9317) · [Before (L9099-L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9099-L9109)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != RE(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != RE(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == RE(ED) ? ED : ED + ""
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

#### 619. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9113-L9115` → after: `L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9321) · [Before (L9113-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9113-L9115)

```diff
-         ! function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, DD), oE(this, "activeIndex", 0), oE(this, "coordinateList", []), oE(this, "layout", "horizontal")
+         Ha(this, UU), ha(this, "activeIndex", 0), ha(this, "coordinateList", []), ha(this, "layout", "horizontal")
```

#### 620. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9129` → after: `L9335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9335) · [Before (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9129)

```diff
-           this.coordinateList = null !== (ED = null !== cD && void 0 !== cD ? cD : this.coordinateList) && void 0 !== ED ? ED : [], this.container = null !== kD && void 0 !== kD ? kD : this.container, this.layout = null !== vD && void 0 !== vD ? vD : this.layout, this.offset = nu … [truncated]
+           this.coordinateList = null !== (pU = null !== EU && void 0 !== EU ? EU : this.coordinateList) && void 0 !== pU ? pU : [], this.container = null !== XU && void 0 !== XU ? XU : this.container, this.layout = null !== HU && void 0 !== HU ? HU : this.layout, this.offset = nu … [truncated]
```

#### 621. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9179-L9180` → after: `L9385-L9395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9385-L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9385-L9395) · [Before (L9179-L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9179-L9180)

```diff
-     var iE = aD(10101),
-       zE = aD(10180);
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

#### 622. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9213-L9225` → after: `L9440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9440) · [Before (L9213-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9213-L9225)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != fE(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != fE(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == fE(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = Wa(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 623. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9235-L9243` → after: `L9466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9466) · [Before (L9235-L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9235-L9243)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = Ra(UU, pU);
```

#### 624. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9267-L9277` → after: `L9500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9500) · [Before (L9267-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9267-L9277)

```diff
-           FD = function(DD) {
-             for (var ED = 1; ED < arguments.length; ED++) {
-               var aD = null != arguments[ED] ? arguments[ED] : {};
-               ED % 2 ? YE(Object(aD), !0).forEach((function(ED) {
-                 UE(DD, ED, aD[ED])
-               })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : YE(Object(aD)).forEach((function(ED) {
-                 Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
-               }))
-             }
-             return DD
-           }({
+           KU = Ta({
```

#### 625. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9285` → after: `L9508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9508) · [Before (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9285)

```diff
-         return (0, KD.E)(aD) && (0, KD.E)(kD) && (0, KD.E)(uD) && (0, KD.E)(SD) && (0, KD.E)(vD) && (0, KD.E)(sD) ? cD.createElement("path", hE({}, (0, PD.e)(FD, !0), {
+         return (0, IU.y)(aU) && (0, IU.y)(XU) && (0, IU.y)(vU) && (0, IU.y)(nU) && (0, IU.y)(HU) && (0, IU.y)(hU) ? EU.createElement("path", Ca({}, (0, lU.c)(KU, !0), {
```

#### 626. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9298` → after: `L9533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9533) · [Before (L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9298)

```diff
-         points: [(0, HE.f)(ED, aD, cD, mD), (0, HE.f)(ED, aD, cD, kD)],
+         points: [(0, Ua.j)(pU, aU, EU, cU), (0, Ua.j)(pU, aU, EU, XU)],
```

#### 627. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9306` → after: `L9541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9541) · [Before (L9306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9306)

```diff
-     var dE = aD(10123);
+     var xa = aU(10230);
```

#### 628. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9319-L9320` → after: `L9554-L9555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9554-L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9554-L9555) · [Before (L9319-L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9319-L9320)

```diff
-           yD = (0, HE.f)(vD, nD, sD, uD),
-           SD = (0, HE.f)(vD, nD, ID, uD);
+           AU = (0, Ua.j)(HU, sU, hU, vU),
+           nU = (0, Ua.j)(HU, sU, DU, vU);
```

#### 629. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9364-L9376` → after: `L9599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9599) · [Before (L9364-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9364-L9376)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != Ea(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != Ea(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == Ea(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = La(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 630. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9395` → after: `L9634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9634) · [Before (L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9395)

```diff
-         FD = null !== (ED = kD.props.cursor) && void 0 !== ED ? ED : null === (aD = kD.type.defaultProps) || void 0 === aD ? void 0 : aD.cursor;
+         KU = null !== (pU = XU.props.cursor) && void 0 !== pU ? pU : null === (aU = XU.type.defaultProps) || void 0 === aU ? void 0 : aU.cursor;
```

#### 631. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9399-L9409` → after: `L9638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9638) · [Before (L9399-L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9399-L9409)

```diff
-       else if ("BarChart" === CD) mD = function(DD, ED, aD, cD) {
-         var mD = cD / 2;
-         return {
-           stroke: "none",
-           fill: "#ccc",
-           x: "horizontal" === DD ? ED.x - mD : aD.left + .5,
-           y: "horizontal" === DD ? aD.top + .5 : ED.y - mD,
-           width: "horizontal" === DD ? cD : aD.width - 1,
-           height: "horizontal" === DD ? aD.height - 1 : cD
-         }
-       }(SD, nD, ID, yD), VD = AD.b;
+       else if ("BarChart" === MU) cU = Ia(nU, sU, DU, AU), bU = qU.c;
```

#### 632. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9429` → after: `L9658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9658) · [Before (L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9429)

```diff
-       }, ID), mD), (0, PD.e)(FD, !1)), {}, {
+       }, DU), cU), (0, lU.c)(KU, !1)), {}, {
```

#### 633. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9436` → after: `L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9665) · [Before (L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9436)

```diff
-     var Ta = aD(10146),
+     var ia = aU(10254),
```

#### 634. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9459-L9466` → after: `L9688-L9709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9688-L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9688-L9709) · [Before (L9459-L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9459-L9466)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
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

#### 635. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9468-L9474` → after: `L9711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9711) · [Before (L9468-L9474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9468-L9474)

```diff
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
+             if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
```

#### 636. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9476-L9480` → after: `L9713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9713) · [Before (L9476-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9476-L9480)

```diff
-             try {
-               if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
-             } finally {
-               if (sD) throw mD
-             }
+             if (hU) throw cU
```

#### 637. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9484-L9486` → after: `L9716-L9721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9716-L9721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9716-L9721) · [Before (L9484-L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9484-L9486)

```diff
-       }(DD, ED) || ba(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return HU
+       }
+     }
+ 
+     function oa(UU) {
+       if (Array.isArray(UU)) return UU
```

#### 638. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9491-L9499` → after: `L9726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9726) · [Before (L9491-L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9491-L9499)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = ma(UU, pU);
```

#### 639. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9514-L9523` → after: `L9755-L9763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9755-L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9755-L9763) · [Before (L9514-L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9514-L9523)

```diff
-     function Ca(DD, ED, aD) {
-       return ED = ja(ED),
-         function(DD, ED) {
-           if (ED && ("object" === sa(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, Fa() ? Reflect.construct(ED, aD || [], ja(DD).constructor) : ED.apply(DD, aD))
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

#### 640. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9548-L9554` → after: `L9801-L9805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9801-L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9801-L9805) · [Before (L9548-L9554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9548-L9554)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return Wa(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || ba(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return DE(UU) || hE(UU) || sE(UU) || HE()
+     }
+ 
+     function HE() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
```

#### 641. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9604-L9614` → after: `L9863-L9875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9863-L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9863-L9875) · [Before (L9604-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9604-L9614)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != sa(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != sa(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == sa(ED) ? ED : ED + ""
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

#### 642. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9633-L9641` → after: `L9894-L9935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9894-L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9894-L9935) · [Before (L9633-L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9633-L9641)

```diff
-       var aD = ED.graphicalItems,
-         cD = ED.dataStartIndex,
-         mD = ED.dataEndIndex,
-         kD = (null !== aD && void 0 !== aD ? aD : []).reduce((function(DD, ED) {
-           var aD = ED.props.data;
-           return aD && aD.length ? [].concat(ea(DD), ea(aD)) : DD
-         }), []);
-       return kD.length > 0 ? kD : DD && DD.length && (0, KD.E)(cD) && (0, KD.E)(mD) ? DD.slice(cD, mD + 1) : []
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

#### 643. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9651` → after: `L9945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9945) · [Before (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9651)

```diff
-           var nD, sD, ID = null !== (nD = vD.props.data) && void 0 !== nD ? nD : ED;
+           var sU, hU, DU = null !== (sU = HU.props.data) && void 0 !== sU ? sU : pU;
```

#### 644. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9653-L9654` → after: `L9947-L9948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9947-L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9947-L9948) · [Before (L9653-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9653-L9654)

```diff
-             var uD = void 0 === ID ? TD : ID;
-             sD = (0, KD.g)(uD, kD.dataKey, cD)
+             var vU = void 0 === DU ? dU : DU;
+             hU = (0, IU.h)(vU, XU.dataKey, EU)
```

#### 645. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9656` → after: `L9950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9950) · [Before (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9656)

```diff
-           return sD ? [].concat(ea(mD), [(0, tD.U)(vD, sD)]) : mD
+           return hU ? [].concat(dE(cU), [(0, PU.gb)(HU, hU)]) : cU
```

#### 646. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9664-L9666` → after: `L9958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9958) · [Before (L9664-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9664-L9666)

```diff
-           kD = function(DD, ED) {
-             return "horizontal" === ED ? DD.x : "vertical" === ED ? DD.y : "centric" === ED ? DD.angle : DD.radius
-           }(mD, aD),
+           XU = fE(cU, aU),
```

#### 647. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9670` → after: `L9962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9962) · [Before (L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9670)

```diff
-           sD = (0, tD.f)(kD, TD, nD, vD);
+           hU = (0, PU.g)(XU, dU, sU, HU);
```

#### 648. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9672-L9703` → after: `L9964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9964) · [Before (L9672-L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9672-L9703)

```diff
-           var ID = nD[sD] && nD[sD].value,
-             uD = ra(DD, ED, sD, ID),
-             yD = function(DD, ED, aD, cD) {
-               var mD = ED.find((function(DD) {
-                 return DD && DD.index === aD
-               }));
-               if (mD) {
-                 if ("horizontal" === DD) return {
-                   x: mD.coordinate,
-                   y: cD.y
-                 };
-                 if ("vertical" === DD) return {
-                   x: cD.x,
-                   y: mD.coordinate
-                 };
-                 if ("centric" === DD) {
- ... (16 more removed lines; see GitHub link above)
+           var DU = sU[hU] && sU[hU].value;
```

#### 649. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9707-L9708` → after: `L9968-L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9968-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9968-L9969) · [Before (L9707-L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9707-L9708)

```diff
-             activePayload: uD,
-             activeCoordinate: yD
+             activePayload: RE(UU, pU, hU, DU),
+             activeCoordinate: WE(aU, dU, hU, cU)
```

#### 650. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9724` → after: `L9985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9985) · [Before (L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9724)

```diff
-           CD = (0, tD.Y)(uD, mD);
+           MU = (0, PU.kb)(vU, cU);
```

#### 651. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9745-L9752` → after: `L10006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10006) · [Before (L9745-L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9745-L9752)

```diff
-           (function(DD, ED, aD) {
-             if ("number" === aD && !0 === ED && Array.isArray(DD)) {
-               var cD = null === DD || void 0 === DD ? void 0 : DD[0],
-                 mD = null === DD || void 0 === DD ? void 0 : DD[1];
-               if (cD && mD && (0, KD.E)(cD) && (0, KD.E)(mD)) return !0
-             }
-             return !1
-           })(jD.domain, bD, VD) && (ND = (0, tD.db)(jD.domain, null, bD), !CD || "number" !== VD && "auto" === wD || (HD = (0, tD.H)(QD, eD, "category")));
+           na(VU.domain, rU, bU) && (RU = (0, PU.vb)(VU.domain, null, rU), !MU || "number" !== bU && "auto" === fU || (ZU = (0, PU.M)(xU, CU, "category")));
```

#### 652. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9755` → after: `L10009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10009) · [Before (L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9755)

```diff
-             var BD, JD = null !== (BD = jD.domain) && void 0 !== BD ? BD : qD;
+             var uU, YU = null !== (uU = VU.domain) && void 0 !== uU ? uU : BU;
```

#### 653. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9757-L9760` → after: `L10011-L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10011-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10011-L10014) · [Before (L9757-L9760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9757-L9760)

```diff
-               if (ND = (0, tD.H)(QD, eD, VD), "category" === VD && CD) {
-                 var RD = (0, KD.v)(ND);
-                 WD && RD ? (GD = ND, ND = sD()(0, rD)) : WD || (ND = (0, tD.Z)(JD, ND, aD).reduce((function(DD, ED) {
-                   return DD.indexOf(ED) >= 0 ? DD : [].concat(ea(DD), [ED])
+               if (RU = (0, PU.M)(xU, CU, bU), "category" === bU && MU) {
+                 var NU = (0, IU.o)(RU);
+                 TU && NU ? (FU = RU, RU = hU()(0, zU)) : TU || (RU = (0, PU.ob)(YU, RU, aU).reduce((function(UU, pU) {
+                   return UU.indexOf(pU) >= 0 ? UU : [].concat(dE(UU), [pU])
```

#### 654. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9764-L9765` → after: `L10018-L10019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10018-L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10018-L10019) · [Before (L9764-L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9764-L9765)

```diff
-               })) : (0, tD.Z)(JD, ND, aD).reduce((function(DD, ED) {
-                 return DD.indexOf(ED) >= 0 || "" === ED || kD()(ED) ? DD : [].concat(ea(DD), [ED])
+               })) : (0, PU.ob)(YU, RU, aU).reduce((function(UU, pU) {
+                 return UU.indexOf(pU) >= 0 || "" === pU || XU()(pU) ? UU : [].concat(dE(UU), [pU])
```

#### 655. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9768` → after: `L10022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10022) · [Before (L9768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9768)

```diff
-                 var XD = (0, tD.ab)(QD, cD.filter((function(DD) {
+                 var LU = (0, PU.rb)(xU, EU.filter((function(UU) {
```

#### 656. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9774-L9775` → after: `L10028-L10029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10028-L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10028-L10029) · [Before (L9774-L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9774-L9775)

```diff
-               }!CD || "number" !== VD && "auto" === wD || (HD = (0, tD.H)(QD, eD, "category"))
-             } else ND = CD ? sD()(0, rD) : vD && vD[PD] && vD[PD].hasStack && "number" === VD ? "expand" === SD ? [0, 1] : (0, tD.K)(vD[PD].stackGroups, nD, ID) : (0, tD.J)(QD, cD.filter((function(DD) {
+               }!MU || "number" !== bU && "auto" === fU || (ZU = (0, PU.M)(xU, CU, "category"))
+             } else RU = MU ? hU()(0, zU) : HU && HU[lU] && HU[lU].hasStack && "number" === bU ? "expand" === nU ? [0, 1] : (0, PU.S)(HU[lU].stackGroups, sU, DU) : (0, PU.P)(xU, EU.filter((function(UU) {
```

#### 657. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9780` → after: `L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10034) · [Before (L9780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9780)

```diff
-             if ("number" === VD) ND = KE(yD, ND, PD, mD, MD), JD && (ND = (0, tD.db)(JD, ND, bD));
+             if ("number" === bU) RU = Op(AU, RU, lU, cU, WU), YU && (RU = (0, PU.vb)(YU, RU, rU));
```

#### 658. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9793` → after: `L10047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10047) · [Before (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9793)

```diff
-             originalDomain: null !== (FD = jD.domain) && void 0 !== FD ? FD : qD,
+             originalDomain: null !== (KU = VU.domain) && void 0 !== KU ? KU : BU,
```

#### 659. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9809` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10100) · [Before (L9809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9809)

```diff
-           SD = (0, PD.f)(ID, mD),
+           vU = (0, lU.g)(hU, cU),
```

#### 660. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9814-L9855` → after: `L10105-L10110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10105-L10110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10105-L10110) · [Before (L9814-L9855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9814-L9855)

```diff
-           axisType: cD,
-           axisIdKey: yD,
-           stackGroups: TD,
-           dataStartIndex: vD,
-           dataEndIndex: nD
-         }) : kD && kD.length && (CD = function(DD, ED) {
-           var aD = ED.graphicalItems,
-             cD = ED.Axis,
-             mD = ED.axisType,
-             kD = ED.axisIdKey,
-             TD = ED.stackGroups,
-             vD = ED.dataStartIndex,
-             nD = ED.dataEndIndex,
-             ID = DD.layout,
-             yD = DD.children,
-             SD = Ha(DD.data, {
- ... (26 more removed lines; see GitHub link above)
+           axisType: EU,
+           axisIdKey: DU,
+           stackGroups: dU,
+           dataStartIndex: HU,
+           dataEndIndex: sU
+         }) : XU && XU.length && (AU = IE(UU, {
```

#### 661. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9868` → after: `L10135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10135) · [Before (L9868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9868)

```diff
-           cD = (0, PD.g)(ED, UD),
+           EU = (0, lU.i)(pU, ap),
```

#### 662. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9924-L9929` → after: `L10238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10238) · [Before (L9924-L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9924-L9929)

```diff
-               bD = function(DD) {
-                 return !(!DD || !DD.length) && DD.some((function(DD) {
-                   var ED = (0, PD.k)(DD && DD.type);
-                   return ED && ED.indexOf("Bar") >= 0
-                 }))
-               }(aD),
+               rU = BE(aU),
```

#### 663. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9947` → after: `L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10256) · [Before (L9947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9947)

```diff
-                   return Ma(Ma({}, DD), {}, Aa(Aa({}, aD.axisType, kD), "".concat(aD.axisType, "Ticks"), (0, tD.R)(kD)))
+                   return nE(nE({}, UU), {}, ME(ME({}, aU.axisType, XU), "".concat(aU.axisType, "Ticks"), (0, PU.cb)(XU)))
```

#### 664. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9951-L9953` → after: `L10260-L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10260-L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10260-L10262) · [Before (L9951-L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9951-L9953)

```diff
-                 qD = cD && cD[GD] && cD[GD].hasStack && (0, tD.P)(aD, cD[GD].stackGroups),
-                 BD = (0, PD.k)(aD.type).indexOf("Bar") >= 0,
-                 JD = (0, tD.q)(QD, rD),
+                 BU = EU && EU[FU] && EU[FU].hasStack && (0, PU.bb)(aU, EU[FU].stackGroups),
+                 uU = (0, lU.l)(aU.type).indexOf("Bar") >= 0,
+                 YU = (0, PU.r)(xU, zU),
```

#### 665. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9955` → after: `L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10264) · [Before (L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9955)

```diff
-                 XD = bD && (0, tD.u)({
+                 LU = rU && (0, PU.v)({
```

#### 666. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9961-L9963` → after: `L10270-L10272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10270-L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10270-L10272) · [Before (L9961-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9961-L9963)

```diff
-                 var oD, LD, xD = kD()(ND) ? CD : ND,
-                   iD = null !== (oD = null !== (LD = (0, tD.q)(QD, rD, !0)) && void 0 !== LD ? LD : xD) && void 0 !== oD ? oD : 0;
-                 RD = (0, tD.s)({
+                 var GU, SU, iU = XU()(RU) ? MU : RU,
+                   jU = null !== (GU = null !== (SU = (0, PU.r)(xU, zU, !0)) && void 0 !== SU ? SU : iU) && void 0 !== GU ? GU : 0;
+                 NU = (0, PU.t)({
```

#### 667. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9966` → after: `L10275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10275) · [Before (L9966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9966)

```diff
-                   bandSize: iD !== JD ? iD : JD,
+                   bandSize: jU !== YU ? jU : YU,
```

#### 668. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9994` → after: `L10303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10303) · [Before (L9994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L9994)

```diff
-                 childIndex: (0, PD.r)(aD, DD.children),
+                 childIndex: (0, lU.x)(aU, UU.children),
```

#### 669. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10004` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10313) · [Before (L10004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10004)

```diff
-             if (!(0, PD.x)({
+             if (!(0, lU.B)({
```

#### 670. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10015-L10016` → after: `L10324-L10325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10324-L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10324-L10325) · [Before (L10015-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10015-L10016)

```diff
-               WD = (0, PD.f)(nD, aD),
-               MD = (0, tD.O)(FD, WD, "".concat(eD, "Id"), "".concat(bD, "Id"), yD, jD),
+               CU = (0, lU.g)(sU, aU),
+               rU = (0, PU._)(AU, CU, "".concat(VU, "Id"), "".concat(bU, "Id"), vU, MU),
```

#### 671. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10026-L10066` → after: `L10335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10335) · [Before (L10026-L10066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10026-L10066)

```diff
-               ND = function(DD, ED) {
-                 var aD = DD.props,
-                   cD = DD.graphicalItems,
-                   mD = DD.xAxisMap,
-                   kD = void 0 === mD ? {} : mD,
-                   TD = DD.yAxisMap,
-                   vD = void 0 === TD ? {} : TD,
-                   nD = aD.width,
-                   sD = aD.height,
-                   ID = aD.children,
-                   yD = aD.margin || {},
-                   SD = (0, PD.g)(ID, UD),
-                   CD = (0, PD.g)(ID, wD.c),
-                   FD = Object.keys(vD).reduce((function(DD, ED) {
-                     var aD = vD[ED],
-                       cD = aD.orientation;
- ... (25 more removed lines; see GitHub link above)
+               WU = YE(nE(nE({}, TU), {}, {
```

#### 672. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10073-L10084` → after: `L10342-L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10342-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10342-L10343) · [Before (L10073-L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10073-L10084)

```diff
-             var HD = function(DD) {
-                 var ED = (0, KD.j)(DD),
-                   aD = (0, tD.R)(ED, !1, !0);
-                 return {
-                   tooltipTicks: aD,
-                   orderedTooltipTicks: SD()(aD, (function(DD) {
-                     return DD.coordinate
-                   })),
-                   tooltipAxis: ED,
-                   tooltipAxisBandSize: (0, tD.q)(ED, aD)
-                 }
-               }(AD["".concat(bD, "Map")]),
+             var qU = TU["".concat(bU, "Map")],
+               RU = xE(qU),
```

#### 673. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10102-L10105` → after: `L10361-L10362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10361-L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10361-L10362) · [Before (L10102-L10105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10102-L10105)

```diff
-               var mD, TD, nD;
-               return function(DD, ED) {
-                 if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-               }(this, aD), Aa(nD = Ca(this, aD, [DD]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), Aa(nD, "accessibilityManager", new xE), Aa(nD, "handleLegendBBoxUpdate", (function(DD) {
+               var cU, dU, sU, hU, DU, nU;
+               return wa(this, aU), hU = this, nU = [UU], DU = EE(DU = aU), ME(sU = UE(hU, aE() ? Reflect.construct(DU, nU || [], EE(hU).constructor) : DU.apply(hU, nU)), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), ME(sU, "accessibilityManager", new Aa), ME(sU, "handleL … [truncated]
```

#### 674. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10196` → after: `L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10453) · [Before (L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10196)

```diff
-                 var ED, aD = (0, PD.l)(DD),
+                 var pU, aU = (0, lU.m)(UU),
```

#### 675. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10198` → after: `L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10455) · [Before (L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10198)

```diff
-                 aD && vD()(cD) && cD(null !== (ED = /.*touch.*/i.test(aD) ? nD.getMouseInfo(DD.changedTouches[0]) : nD.getMouseInfo(DD)) && void 0 !== ED ? ED : {}, DD)
+                 aU && HU()(EU) && EU(null !== (pU = /.*touch.*/i.test(aU) ? sU.getMouseInfo(UU.changedTouches[0]) : sU.getMouseInfo(UU)) && void 0 !== pU ? pU : {}, UU)
```

#### 676. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10272` → after: `L10529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10529) · [Before (L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10272)

```diff
-                       y: "horizontal" === aD ? VD : SD[ID].coordinate
+                       y: "horizontal" === aU ? bU : nU[DU].coordinate
```

#### 677. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10290` → after: `L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10547) · [Before (L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10290)

```diff
-                   SD = null !== (aD = DD.props.active) && void 0 !== aD ? aD : kD,
+                   nU = null !== (aU = UU.props.active) && void 0 !== aU ? aU : XU,
```

#### 678. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10315` → after: `L10572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10572) · [Before (L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10315)

```diff
-                   ticks: (0, tD.R)(sD, !0)
+                   ticks: (0, PU.cb)(hU, !0)
```

#### 679. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10325-L10326` → after: `L10582-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10582-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10582-L10583) · [Before (L10325-L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10325-L10326)

```diff
-                   ID = (0, KD.j)(vD),
-                   uD = (0, KD.j)(sD),
+                   DU = (0, IU.i)(HU),
+                   vU = (0, IU.i)(hU),
```

#### 680. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10332` → after: `L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10589) · [Before (L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10332)

```diff
-                   polarAngles: Array.isArray(mD) ? mD : (0, tD.R)(uD, !0).map((function(DD) {
+                   polarAngles: Array.isArray(cU) ? cU : (0, PU.cb)(vU, !0).map((function(UU) {
```

#### 681. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10335` → after: `L10592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10592) · [Before (L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10335)

```diff
-                   polarRadius: Array.isArray(kD) ? kD : (0, tD.R)(ID, !0).map((function(DD) {
+                   polarRadius: Array.isArray(XU) ? XU : (0, PU.cb)(DU, !0).map((function(UU) {
```

#### 682. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10353` → after: `L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10610) · [Before (L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10353)

```diff
-                   sD = (0, gD.e)({
+                   hU = (0, cp.b)({
```

#### 683. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10372` → after: `L10629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10629) · [Before (L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10372)

```diff
-                   kD = (0, PD.g)(aD, WD.e);
+                   XU = (0, lU.i)(aU, TU.c);
```

#### 684. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10380` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10637) · [Before (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10380)

```diff
-                   SD = null !== (DD = kD.props.active) && void 0 !== DD ? DD : vD;
+                   nU = null !== (UU = XU.props.active) && void 0 !== UU ? UU : HU;
```

#### 685. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10388` → after: `L10645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10645) · [Before (L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10388)

```diff
-                   payload: SD ? ID : [],
+                   payload: nU ? DU : [],
```

#### 686. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10405-L10407` → after: `L10662-L10664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10662-L10664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10662-L10664) · [Before (L10405-L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10405-L10407)

```diff
-                   x: (0, KD.E)(DD.props.x) ? DD.props.x : TD.left,
-                   y: (0, KD.E)(DD.props.y) ? DD.props.y : TD.top + TD.height + TD.brushBottom - (aD.bottom || 0),
-                   width: (0, KD.E)(DD.props.width) ? DD.props.width : TD.width,
+                   x: (0, IU.y)(UU.props.x) ? UU.props.x : dU.left,
+                   y: (0, IU.y)(UU.props.y) ? UU.props.y : dU.top + dU.height + dU.brushBottom - (aU.bottom || 0),
+                   width: (0, IU.y)(UU.props.width) ? UU.props.width : dU.width,
```

#### 687. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10453` → after: `L10710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10710) · [Before (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10453)

```diff
-                     fill: (0, tD.N)(ED.item),
+                     fill: (0, PU.W)(pU.item),
```

#### 688. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10458` → after: `L10715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10715) · [Before (L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10458)

```diff
-                   }, (0, PD.e)(ID, !1)), (0, JE.l)(ID));
+                   }, (0, lU.c)(DU, !1)), (0, Xa.o)(DU));
```

#### 689. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10473` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10730) · [Before (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10473)

```diff
-                   CD = (0, PD.g)(SD, WD.e),
+                   MU = (0, lU.i)(nU, TU.c),
```

#### 690. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10494` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10751) · [Before (L10494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10494)

```diff
-                     var rD, qD = (null !== (rD = nD.getItemByXY(nD.state.activeCoordinate)) && void 0 !== rD ? rD : {
+                     var zU, BU = (null !== (zU = sU.getItemByXY(sU.state.activeCoordinate)) && void 0 !== zU ? zU : {
```

#### 691. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10498` → after: `L10755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10755) · [Before (L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10498)

```diff
-                       JD = void 0 === BD ? DD : BD,
+                       YU = void 0 === uU ? UU : uU,
```

#### 692. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10510` → after: `L10767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10767) · [Before (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10510)

```diff
-                     oD = (0, KD.g)(jD, xD, yD), LD = VD && eD && (0, KD.g)(eD, xD, yD)
+                     GU = (0, IU.h)(VU, iU, AU), SU = bU && CU && (0, IU.h)(CU, iU, AU)
```

#### 693. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10596` → after: `L10853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10853) · [Before (L10596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10596)

```diff
-               }), nD.clipPathId = "".concat(null !== (mD = DD.id) && void 0 !== mD ? mD : (0, KD.O)("recharts"), "-clip"), nD.throttleTriggeredAfterMouseMove = FD()(nD.triggeredAfterMouseMove, null !== (TD = DD.throttleDelay) && void 0 !== TD ? TD : 1e3 / 60), nD.state = {}, nD
+               }), sU.clipPathId = "".concat(null !== (cU = UU.id) && void 0 !== cU ? cU : (0, IU.G)("recharts"), "-clip"), sU.throttleTriggeredAfterMouseMove = KU()(sU.triggeredAfterMouseMove, null !== (dU = UU.throttleDelay) && void 0 !== dU ? dU : 1e3 / 60), sU.state = {}, sU
```

#### 694. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10598-L10609` → after: `L10855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10855) · [Before (L10598-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10598-L10609)

```diff
-             return function(DD, ED) {
-               if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-               DD.prototype = Object.create(ED && ED.prototype, {
-                 constructor: {
-                   value: DD,
-                   writable: !0,
-                   configurable: !0
-                 }
-               }), Object.defineProperty(DD, "prototype", {
-                 writable: !1
-               }), ED && Va(DD, ED)
-             }(aD, DD), mD = aD, nD = [{
+             return cE(aU, UU), cU = aU, sU = [{
```

#### 695. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10616-L10617` → after: `L10862-L10863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10862-L10863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10862-L10863) · [Before (L10616-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10616-L10617)

```diff
-                     left: null !== (DD = this.props.margin.left) && void 0 !== DD ? DD : 0,
-                     top: null !== (ED = this.props.margin.top) && void 0 !== ED ? ED : 0
+                     left: null !== (UU = this.props.margin.left) && void 0 !== UU ? UU : 0,
+                     top: null !== (pU = this.props.margin.top) && void 0 !== pU ? pU : 0
```

#### 696. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10632` → after: `L10878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10878) · [Before (L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10632)

```diff
-                   kD = (0, PD.g)(ED, WD.e);
+                   XU = (0, lU.i)(pU, TU.c);
```

#### 697. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10671-L10672` → after: `L10917-L10918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10917-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10917-L10918) · [Before (L10671-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10671-L10672)

```diff
-                     left: null !== (aD = this.props.margin.left) && void 0 !== aD ? aD : 0,
-                     top: null !== (cD = this.props.margin.top) && void 0 !== cD ? cD : 0
+                     left: null !== (aU = this.props.margin.left) && void 0 !== aU ? aU : 0,
+                     top: null !== (EU = this.props.margin.top) && void 0 !== EU ? EU : 0
```

#### 698. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10680` → after: `L10926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10926) · [Before (L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10680)

```diff
-                 (0, PD.q)([(0, PD.g)(DD.children, WD.e)], [(0, PD.g)(this.props.children, WD.e)]) || this.displayDefaultTooltip()
+                 (0, lU.u)([(0, lU.i)(UU.children, TU.c)], [(0, lU.i)(this.props.children, TU.c)]) || this.displayDefaultTooltip()
```

#### 699. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10690` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10936) · [Before (L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10690)

```diff
-                 var DD = (0, PD.g)(this.props.children, WD.e);
+                 var UU = (0, lU.i)(this.props.children, TU.c);
```

#### 700. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10693` → after: `L10939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10939) · [Before (L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10693)

```diff
-                   return sD.indexOf(ED) >= 0 ? ED : TD
+                   return hU.indexOf(pU) >= 0 ? pU : dU
```

#### 701. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10703` → after: `L10949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10949) · [Before (L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10703)

```diff
-                   cD = (0, pD.b)(aD),
+                   EU = (0, Ep.e)(aU),
```

#### 702. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10717-L10718` → after: `L10963-L10964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10963-L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10963-L10964) · [Before (L10717-L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10717-L10718)

```diff
-                   var yD = (0, KD.j)(nD).scale,
-                     SD = (0, KD.j)(sD).scale,
+                   var AU = (0, IU.i)(sU).scale,
+                     nU = (0, IU.i)(hU).scale,
```

#### 703. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10746-L10747` → after: `L10992-L10993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10992-L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10992-L10993) · [Before (L10746-L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10746-L10747)

```diff
-                   var ID = (0, KD.j)(nD);
-                   return (0, HE.e)({
+                   var DU = (0, IU.i)(sU);
+                   return (0, Ua.f)({
```

#### 704. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10759` → after: `L11005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11005) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10759)

```diff
-                   aD = (0, PD.g)(DD, WD.e),
+                   aU = (0, lU.i)(UU, TU.c),
```

#### 705. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10772` → after: `L11018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11018) · [Before (L10772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10772)

```diff
-                 }), Ma(Ma({}, (0, JE.l)(this.props, this.handleOuterEvent)), cD)
+                 }), nE(nE({}, (0, Xa.o)(this.props, this.handleOuterEvent)), EU)
```

#### 706. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10789` → after: `L11035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11035) · [Before (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10789)

```diff
-                   if (TD.item === DD || TD.props.key === DD.key || ED === (0, PD.k)(TD.item.type) && aD === TD.childIndex) return TD
+                   if (dU.item === UU || dU.props.key === UU.key || pU === (0, lU.l)(dU.item.type) && aU === dU.childIndex) return dU
```

#### 707. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10857` → after: `L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11103) · [Before (L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10857)

```diff
-                       ID = (0, PD.k)(nD.type);
+                       DU = (0, lU.l)(sU.type);
```

#### 708. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10860` → after: `L11106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11106) · [Before (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10860)

```diff
-                         return (0, AD.d)(DD, ED)
+                         return (0, qU.f)(UU, pU)
```

#### 709. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10868` → after: `L11114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11114) · [Before (L10868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10868)

```diff
-                         return (0, HE.e)(DD, ED)
+                         return (0, Ua.f)(UU, pU)
```

#### 710. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10874-L10875` → after: `L11120-L11121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11120-L11121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11120-L11121) · [Before (L10874-L10875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10874-L10875)

```diff
-                     } else if ((0, iE.h)(TD, cD) || (0, iE.l)(TD, cD) || (0, iE.o)(TD, cD)) {
-                       var SD = (0, iE.g)({
+                     } else if ((0, Ma.k)(dU, EU) || (0, Ma.n)(dU, EU) || (0, Ma.p)(dU, EU)) {
+                       var nU = (0, Ma.h)({
```

#### 711. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10880` → after: `L11126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11126) · [Before (L10880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10880)

```diff
-                         CD = void 0 === sD.activeIndex ? SD : sD.activeIndex;
+                         MU = void 0 === hU.activeIndex ? nU : hU.activeIndex;
```

#### 712. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10885` → after: `L11131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11131) · [Before (L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10885)

```diff
-                         payload: (0, iE.o)(TD, cD) ? sD.data[SD] : TD.props.data[SD]
+                         payload: (0, Ma.p)(dU, EU) ? hU.data[nU] : dU.props.data[nU]
```

#### 713. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10895` → after: `L11141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11141) · [Before (L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10895)

```diff
-                 if (!(0, PD.x)(this)) return null;
+                 if (!(0, lU.B)(this)) return null;
```

#### 714. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10906-L10907` → after: `L11152-L11153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11152-L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11152-L11153) · [Before (L10906-L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10906-L10907)

```diff
-                   CD = (0, PD.e)(SD, !1);
-                 if (ID) return cD.createElement(Ta.e, {
+                   MU = (0, lU.c)(nU, !1);
+                 if (DU) return EU.createElement(ia.b, {
```

#### 715. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10912` → after: `L11158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11158) · [Before (L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10912)

```diff
-                 }, cD.createElement(eD.b, Ia({}, CD, {
+                 }, EU.createElement(CU.d, ta({}, MU, {
```

#### 716. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10917-L10918` → after: `L11163-L11164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11163-L11164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11163-L11164) · [Before (L10917-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10917-L10918)

```diff
-                 }), this.renderClipPath(), (0, PD.u)(kD, this.renderMap)));
-                 this.props.accessibilityLayer && (CD.tabIndex = null !== (ED = this.props.tabIndex) && void 0 !== ED ? ED : 0, CD.role = null !== (aD = this.props.role) && void 0 !== aD ? aD : "application", CD.onKeyDown = function(ED) {
+                 }), this.renderClipPath(), (0, lU.A)(XU, this.renderMap)));
+                 this.props.accessibilityLayer && (MU.tabIndex = null !== (pU = this.props.tabIndex) && void 0 !== pU ? pU : 0, MU.role = null !== (aU = this.props.role) && void 0 !== aU ? aU : "application", MU.onKeyDown = function(pU) {
```

#### 717. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10924` → after: `L11170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11170) · [Before (L10924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10924)

```diff
-                 return cD.createElement(Ta.e, {
+                 return EU.createElement(ia.b, {
```

#### 718. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10941` → after: `L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11187) · [Before (L10941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10941)

```diff
-                 }), cD.createElement(eD.b, Ia({}, CD, {
+                 }), EU.createElement(CU.d, ta({}, MU, {
```

#### 719. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10947` → after: `L11193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11193) · [Before (L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L10947)

```diff
-                 }), this.renderClipPath(), (0, PD.u)(kD, this.renderMap)), this.renderLegend(), this.renderTooltip()))
+                 }), this.renderClipPath(), (0, lU.A)(XU, this.renderMap)), this.renderLegend(), this.renderTooltip()))
```

#### 720. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11021-L11024` → after: `L11267-L11270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11267-L11270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11267-L11270) · [Before (L11021-L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11021-L11024)

```diff
-           if (!(0, PD.q)(mD, ED.prevChildren)) {
-             var eD, bD, WD, wD, MD = (0, PD.g)(mD, UD),
-               AD = MD && null !== (eD = null === (bD = MD.props) || void 0 === bD ? void 0 : bD.startIndex) && void 0 !== eD ? eD : uD,
-               ND = MD && null !== (WD = null === (wD = MD.props) || void 0 === wD ? void 0 : wD.endIndex) && void 0 !== WD ? WD : yD,
+           if (!(0, lU.u)(cU, pU.prevChildren)) {
+             var CU, rU, TU, fU, WU = (0, lU.i)(cU, ap),
+               qU = WU && null !== (CU = null === (rU = WU.props) || void 0 === rU ? void 0 : rU.startIndex) && void 0 !== CU ? CU : vU,
+               FU = WU && null !== (TU = null === (fU = WU.props) || void 0 === fU ? void 0 : fU.endIndex) && void 0 !== TU ? TU : AU,
```

#### 721. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11044` → after: `L11290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11290) · [Before (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11044)

```diff
-           return mD = (0, cD.isValidElement)(DD) ? (0, cD.cloneElement)(DD, ED) : vD()(DD) ? DD(ED) : cD.createElement(MD.c, ED), cD.createElement(bD.b, {
+           return cU = (0, EU.isValidElement)(UU) ? (0, EU.cloneElement)(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(WU.e, pU), EU.createElement(rU.e, {
```

#### 722. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11057` → after: `L11303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11303) · [Before (L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11057)

```diff
-   10090: (DD, ED, aD) => {
+   10188: (UU, pU, aU) => {
```

#### 723. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11059` → after: `L11305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11305) · [Before (L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11059)

```diff
-       e: () => cD
+       c: () => EU
```

#### 724. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11066` → after: `L11312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11312) · [Before (L11066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11066)

```diff
-   10032: (DD, ED, aD) => {
+   10141: (UU, pU, aU) => {
```

#### 725. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11068` → after: `L11314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11314) · [Before (L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11068)

```diff
-       b: () => HD
+       d: () => LU
```

#### 726. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11070-L11071` → after: `L11316-L11317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11316-L11317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11316-L11317) · [Before (L11070-L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11070-L11071)

```diff
-     var cD = aD(70),
-       mD = aD(9241),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 727. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11073` → after: `L11319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11319) · [Before (L11073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11073)

```diff
-       TD = aD(9091),
+       dU = aU(9141),
```

#### 728. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11075` → after: `L11321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11321) · [Before (L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11075)

```diff
-       nD = aD(8890),
+       sU = aU(8981),
```

#### 729. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11077-L11081` → after: `L11323-L11327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11323-L11327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11323-L11327) · [Before (L11077-L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11077-L11081)

```diff
-       ID = aD(8868),
-       uD = aD(9926),
-       yD = aD(9258),
-       SD = aD(8966),
-       CD = aD(10037);
+       DU = aU(8964),
+       vU = aU(10036),
+       AU = aU(9306),
+       nU = aU(9051),
+       MU = aU(10150);
```

#### 730. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11092-L11098` → after: `L11338-L11343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11338-L11343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11338-L11343) · [Before (L11092-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11092-L11098)

```diff
-     function VD(DD) {
-       return function(DD) {
-         if (Array.isArray(DD)) return eD(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || function(DD, ED) {
-         if (!DD) return;
+     function bU() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function CU(UU, pU) {
+       if (UU) {
```

#### 731. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11101-L11106` → after: `L11346-L11355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11346-L11355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11346-L11355) · [Before (L11101-L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11101-L11106)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return eD(DD, ED)
-       }(DD) || function() {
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

#### 732. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11117-L11125` → after: `L11366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11366) · [Before (L11117-L11125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11117-L11125)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = qU(UU, pU);
```

#### 733. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11157-L11169` → after: `L11408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11408) · [Before (L11157-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11157-L11169)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != FD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != FD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == FD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = PU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 734. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11189` → after: `L11444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11444) · [Before (L11189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11189)

```diff
-           cD = kD()(DD.children) ? ED : DD.children;
+           EU = XU()(UU.children) ? pU : UU.children;
```

#### 735. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11206-L11208` → after: `L11464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11464) · [Before (L11206-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11206-L11208)

```diff
-           PD = function(DD, ED) {
-             return (0, SD.L)(ED - DD) * Math.min(Math.abs(ED - DD), 360)
-           }(bD, WD),
+           qU = zU(rU, TU),
```

#### 736. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11210-L11212` → after: `L11466-L11468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11466-L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11466-L11468) · [Before (L11210-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11210-L11212)

```diff
-         "insideStart" === vD ? (mD = bD + ND * sD, TD = wD) : "insideEnd" === vD ? (mD = WD - ND * sD, TD = !wD) : "end" === vD && (mD = WD + ND * sD, TD = wD), TD = PD <= 0 ? TD : !TD;
-         var GD = (0, CD.f)(FD, jD, MD, mD),
-           tD = (0, CD.f)(FD, jD, MD, mD + 359 * (TD ? 1 : -1)),
+         "insideStart" === HU ? (cU = rU + lU * hU, dU = fU) : "insideEnd" === HU ? (cU = TU - lU * hU, dU = !fU) : "end" === HU && (cU = TU + lU * hU, dU = fU), dU = qU <= 0 ? dU : !dU;
+         var RU = (0, MU.j)(KU, VU, WU, cU),
+           FU = (0, MU.j)(KU, VU, WU, cU + 359 * (dU ? 1 : -1)),
```

#### 737. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11214` → after: `L11470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11470) · [Before (L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11214)

```diff
-           HD = kD()(DD.id) ? (0, SD.O)("recharts-radial-line-") : DD.id;
+           IU = XU()(UU.id) ? (0, nU.G)("recharts-radial-line-") : UU.id;
```

#### 738. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11236` → after: `L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11492) · [Before (L11236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11236)

```diff
-           var ID = (0, CD.f)(kD, TD, nD + aD, sD),
+           var DU = (0, MU.j)(XU, dU, sU + aU, hU),
```

#### 739. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11264` → after: `L11520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11520) · [Before (L11264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11264)

```diff
-           SD = (0, CD.f)(kD, TD, yD, sD);
+           nU = (0, MU.j)(XU, dU, AU, hU);
```

#### 740. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11376-L11378` → after: `L11632-L11634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11632-L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11632-L11634) · [Before (L11376-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11376-L11378)

```diff
-         }, AD) : sD()(mD) && ((0, SD.E)(mD.x) || (0, SD.I)(mD.x)) && ((0, SD.E)(mD.y) || (0, SD.I)(mD.y)) ? wD({
-           x: TD + (0, SD.r)(mD.x, nD),
-           y: vD + (0, SD.r)(mD.y, ID),
+         }, WU) : hU()(cU) && ((0, nU.y)(cU.x) || (0, nU.B)(cU.x)) && ((0, nU.y)(cU.y) || (0, nU.B)(cU.y)) ? RU({
+           x: dU + (0, nU.n)(cU.x, sU),
+           y: HU + (0, nU.n)(cU.y, DU),
```

#### 741. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11389` → after: `L11645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11645) · [Before (L11389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11389)

```diff
-         return "cx" in DD && (0, SD.E)(DD.cx)
+         return "cx" in UU && (0, nU.y)(UU.cx)
```

#### 742. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11411` → after: `L11667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11667) · [Before (L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11411)

```diff
-         MD = (0, yD.e)(mD, !0);
+         TU = (0, AU.c)(cU, !0);
```

#### 743. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11414` → after: `L11670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11670) · [Before (L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11414)

```diff
-       return cD.createElement(uD.c, AD({
+       return EU.createElement(vU.e, ZU({
```

#### 744. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11422-L11447` → after: `L11678-L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11678-L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11678-L11710) · [Before (L11422-L11447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11422-L11447)

```diff
-       var ED = DD.cx,
-         aD = DD.cy,
-         cD = DD.angle,
-         mD = DD.startAngle,
-         kD = DD.endAngle,
-         TD = DD.r,
-         vD = DD.radius,
-         nD = DD.innerRadius,
-         sD = DD.outerRadius,
-         ID = DD.x,
-         uD = DD.y,
-         yD = DD.top,
-         CD = DD.left,
-         FD = DD.width,
-         jD = DD.height,
-         VD = DD.clockWise,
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

#### 745. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11450-L11481` → after: `L11713-L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11713-L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11713-L11725) · [Before (L11450-L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11450-L11481)

```diff
-           width: FD,
-           height: jD
-         }
-       }
-       return (0, SD.E)(ID) && (0, SD.E)(uD) ? {
-         x: ID,
-         y: uD,
-         width: 0,
-         height: 0
-       } : (0, SD.E)(ED) && (0, SD.E)(aD) ? {
-         cx: ED,
-         cy: aD,
-         startAngle: mD || cD || 0,
-         endAngle: kD || cD || 0,
-         innerRadius: nD || 0,
-         outerRadius: sD || vD || TD || 0,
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

#### 746. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11485` → after: `L11729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11729) · [Before (L11485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11485)

```diff
-         }) : (0, SD.C)(DD) ? cD.createElement(HD, {
+         }) : (0, nU.w)(UU) ? EU.createElement(LU, {
```

#### 747. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11505-L11506` → after: `L11749-L11761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11749-L11761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11749-L11761) · [Before (L11505-L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11505-L11506)

```diff
-       }(DD.label, ED || kD);
-       return [nD].concat(VD(TD))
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

#### 748. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11509` → after: `L11764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11764) · [Before (L11509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11509)

```diff
-   10093: (DD, ED, aD) => {
+   10193: (UU, pU, aU) => {
```

#### 749. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11511` → after: `L11766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11766) · [Before (L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11511)

```diff
-       e: () => tD
+       b: () => uU
```

#### 750. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11513-L11514` → after: `L11768-L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11768-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11768-L11769) · [Before (L11513-L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11513-L11514)

```diff
-     var cD = aD(70),
-       mD = aD(9241),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 751. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11516` → after: `L11771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11771) · [Before (L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11516)

```diff
-       TD = aD(8890),
+       dU = aU(8981),
```

#### 752. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11518` → after: `L11773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11773) · [Before (L11518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11518)

```diff
-       nD = aD(9091),
+       sU = aU(9141),
```

#### 753. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11520` → after: `L11775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11775) · [Before (L11520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11520)

```diff
-       ID = aD(10099),
+       DU = aU(10200),
```

#### 754. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11522-L11525` → after: `L11777-L11780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11777-L11780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11777-L11780) · [Before (L11522-L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11522-L11525)

```diff
-       yD = aD(10032),
-       SD = aD(9772),
-       CD = aD(9258),
-       FD = aD(9943);
+       AU = aU(10141),
+       nU = aU(9868),
+       MU = aU(9306),
+       KU = aU(10046);
```

#### 755. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11537-L11543` → after: `L11792-L11797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11792-L11797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11792-L11797) · [Before (L11537-L11543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11537-L11543)

```diff
-     function bD(DD) {
-       return function(DD) {
-         if (Array.isArray(DD)) return WD(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || function(DD, ED) {
-         if (!DD) return;
+     function rU() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function TU(UU, pU) {
+       if (UU) {
```

#### 756. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11546-L11551` → after: `L11800-L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11800-L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11800-L11809) · [Before (L11546-L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11546-L11551)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return WD(DD, ED)
-       }(DD) || function() {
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

#### 757. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11594-L11606` → after: `L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11852) · [Before (L11594-L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11594-L11606)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != jD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != jD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == jD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = IU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 758. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11616-L11624` → after: `L11878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11878) · [Before (L11616-L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11616-L11624)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = zU(UU, pU);
```

#### 759. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11637` → after: `L11901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11901) · [Before (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11637)

```diff
-         aD = void 0 === ED ? GD : ED,
+         aU = void 0 === pU ? BU : pU,
```

#### 760. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11645` → after: `L11909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11909) · [Before (L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11645)

```diff
-       return TD && TD.length ? cD.createElement(SD.b, {
+       return dU && dU.length ? EU.createElement(nU.e, {
```

#### 761. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11648` → after: `L11912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11912) · [Before (L11648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11648)

```diff
-         var mD = kD()(vD) ? aD(DD, ED) : (0, FD.X)(DD && DD.payload, vD),
+         var cU = XU()(HU) ? aU(UU, pU) : (0, KU.jb)(UU && UU.payload, HU),
```

#### 762. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11652` → after: `L11916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11916) · [Before (L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11652)

```diff
-         return cD.createElement(yD.b, wD({}, (0, CD.e)(DD, !0), uD, TD, {
+         return EU.createElement(AU.d, lU({}, (0, MU.c)(UU, !0), vU, dU, {
```

#### 763. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11656` → after: `L11920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11920) · [Before (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11656)

```diff
-           viewBox: yD.b.parseViewBox(kD()(nD) ? DD : AD(AD({}, DD), {}, {
+           viewBox: AU.d.parseViewBox(XU()(sU) ? UU : FU(FU({}, UU), {}, {
```

#### 764. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11667-L11668` → after: `L11946-L11947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11946-L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11946-L11947) · [Before (L11667-L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11667-L11668)

```diff
-       var mD = DD.children,
-         kD = (0, CD.f)(mD, tD).map((function(DD, aD) {
+       var cU, XU = UU.children,
+         dU = (0, MU.g)(XU, uU).map((function(UU, aU) {
```

#### 765. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11674-L11687` → after: `L11953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11953) · [Before (L11674-L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11674-L11687)

```diff
-       return aD ? [function(DD, ED) {
-         return DD ? !0 === DD ? cD.createElement(tD, {
-           key: "labelList-implicit",
-           data: ED
-         }) : cD.isValidElement(DD) || sD()(DD) ? cD.createElement(tD, {
-           key: "labelList-implicit",
-           data: ED,
-           content: DD
-         }) : vD()(DD) ? cD.createElement(tD, wD({
-           data: ED
-         }, DD, {
-           key: "labelList-implicit"
-         })) : null : null
-       }(DD.label, ED)].concat(bD(kD)) : kD
+       return aU ? [YU(UU.label, pU)].concat(WU(cU = dU) || fU(cU) || TU(cU) || rU()) : dU
```

#### 766. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11690` → after: `L11956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11956) · [Before (L11690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11690)

```diff
-   9833: (DD, ED, aD) => {
+   9950: (UU, pU, aU) => {
```

#### 767. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11692` → after: `L11958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11958) · [Before (L11692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11692)

```diff
-       c: () => LD
+       b: () => mU
```

#### 768. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11694-L11695` → after: `L11960-L11961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11960-L11961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11960-L11961) · [Before (L11694-L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11694-L11695)

```diff
-     var cD = aD(70),
-       mD = aD(9091),
+     var EU = aU(76),
+       cU = aU(9141),
```

#### 769. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11697-L11701` → after: `L11963-L11967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11963-L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11963-L11967) · [Before (L11697-L11701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11697-L11701)

```diff
-       TD = aD(8868),
-       vD = aD(9250),
-       nD = aD(9767),
-       sD = aD(9839),
-       ID = aD(9278);
+       dU = aU(8964),
+       HU = aU(9297),
+       sU = aU(9862),
+       hU = aU(9958),
+       DU = aU(9336);
```

#### 770. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11739-L11748` → after: `L12021-L12029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12021-L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12021-L12029) · [Before (L11739-L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11739-L11748)

```diff
-     function FD(DD, ED, aD) {
-       return ED = VD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === uD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, jD() ? Reflect.construct(ED, aD || [], VD(DD).constructor) : ED.apply(DD, aD))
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

#### 771. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11782-L11792` → after: `L12076-L12088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12076-L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12076-L12088) · [Before (L11782-L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11782-L11792)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != uD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != uD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == uD(ED) ? ED : ED + ""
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

#### 772. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11797-L11799` → after: `L12093-L12094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12093-L12094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12093-L12094) · [Before (L11797-L11799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11797-L11799)

```diff
-           return function(DD, ED) {
-             if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-           }(this, ED), FD(this, ED, arguments)
+           return KU(this, pU), UU = this, EU = arguments, aU = TU(aU = pU), bU(UU, rU() ? Reflect.construct(aU, EU || [], TU(UU).constructor) : aU.apply(UU, EU));
+           var UU, aU, EU
```

#### 773. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11801-L11812` → after: `L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12096) · [Before (L11801-L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11801-L11812)

```diff
-         return function(DD, ED) {
-           if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-           DD.prototype = Object.create(ED && ED.prototype, {
-             constructor: {
-               value: DD,
-               writable: !0,
-               configurable: !0
-             }
-           }), Object.defineProperty(DD, "prototype", {
-             writable: !1
-           }), ED && eD(DD, ED)
-         }(ED, DD), aD = ED, mD = [{
+         return fU(pU, UU), aU = pU, (cU = [{
```

#### 774. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11819` → after: `L12103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12103) · [Before (L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11819)

```diff
-               TD = DD.inactive ? ED : DD.color;
+               dU = UU.inactive ? pU : UU.color;
```

#### 775. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11845-L11855` → after: `L12129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12129) · [Before (L11845-L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11845-L11855)

```diff
-               var vD = function(DD) {
-                 for (var ED = 1; ED < arguments.length; ED++) {
-                   var aD = null != arguments[ED] ? arguments[ED] : {};
-                   ED % 2 ? SD(Object(aD), !0).forEach((function(ED) {
-                     bD(DD, ED, aD[ED])
-                   })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : SD(Object(aD)).forEach((function(ED) {
-                     Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
-                   }))
-                 }
-                 return DD
-               }({}, DD);
+               var HU = MU({}, UU);
```

#### 776. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11858` → after: `L12132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12132) · [Before (L11858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11858)

```diff
-             return cD.createElement(sD.d, {
+             return EU.createElement(hU.c, {
```

#### 777. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11900` → after: `L12174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12174) · [Before (L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11900)

```diff
-               var WD = ED.inactive ? SD : ED.color;
+               var rU = pU.inactive ? nU : pU.color;
```

#### 778. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11905` → after: `L12179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12179) · [Before (L11905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11905)

```diff
-               }, (0, ID.p)(DD.props, ED, aD)), cD.createElement(nD.b, {
+               }, (0, DU.r)(UU.props, pU, aU)), EU.createElement(sU.d, {
```

#### 779. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11929` → after: `L12203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12203) · [Before (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11929)

```diff
-               textAlign: "horizontal" === aD ? mD : "left"
+               textAlign: "horizontal" === aU ? cU : "left"
```

#### 780. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11936` → after: `L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12210) · [Before (L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11936)

```diff
-         }], mD && CD(aD.prototype, mD), uD && CD(aD, uD), Object.defineProperty(aD, "prototype", {
+         }]) && VU(aU.prototype, cU), vU && VU(aU, vU), Object.defineProperty(aU, "prototype", {
```

#### 781. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11948-L11949` → after: `L12222-L12223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12222-L12223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12222-L12223) · [Before (L11948-L11949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11948-L11949)

```diff
-     var AD = aD(8966),
-       PD = aD(9788);
+     var IU = aU(9051),
+       ZU = aU(9884);
```

#### 782. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11990-L11999` → after: `L12268-L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12268-L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12268-L12276) · [Before (L11990-L11999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L11990-L11999)

```diff
-     function QD(DD, ED, aD) {
-       return ED = qD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === ND(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, rD() ? Reflect.construct(ED, aD || [], qD(DD).constructor) : ED.apply(DD, aD))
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

#### 783. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12033-L12043` → after: `L12323-L12335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12323-L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12323-L12335) · [Before (L12033-L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12033-L12043)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != ND(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != ND(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == ND(ED) ? ED : ED + ""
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

#### 784. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12048-L12056` → after: `L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12340) · [Before (L12048-L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12048-L12056)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = kU(UU, pU);
```

#### 785. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12069-L12072` → after: `L12371-L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12371-L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12371-L12372) · [Before (L12069-L12072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12069-L12072)

```diff
-         var DD;
-         ! function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED);
+         var UU, aU, EU, cU;
+         YU(this, pU);
```

#### 786. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12074` → after: `L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12374) · [Before (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12074)

```diff
-         return JD(DD = QD(this, ED, [].concat(cD)), "lastBoundingBox", {
+         return aU = this, EU = pU, cU = [].concat(dU), EU = iU(EU), QU(UU = LU(aU, SU() ? Reflect.construct(EU, cU || [], iU(aU).constructor) : EU.apply(aU, cU)), "lastBoundingBox", {
```

#### 787. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12079-L12090` → after: `L12379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12379) · [Before (L12079-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12079-L12090)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && BD(DD, ED)
-       }(ED, DD), aD = ED, kD = [{
+       return jU(pU, UU), aU = pU, XU = [{
```

#### 788. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12094` → after: `L12383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12383) · [Before (L12094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12094)

```diff
-           return "vertical" === aD && (0, AD.E)(DD.props.height) ? {
+           return "vertical" === aU && (0, IU.y)(UU.props.height) ? {
```

#### 789. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12180-L12187` → after: `L12469-L12470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12469-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12469-L12470) · [Before (L12180-L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12180-L12187)

```diff
-           }, function(DD, ED) {
-             if (cD.isValidElement(DD)) return cD.cloneElement(DD, ED);
-             if ("function" === typeof DD) return cD.createElement(DD, ED);
-             ED.ref;
-             var aD = XD(ED, GD);
-             return cD.createElement(MD, aD)
-           }(aD, KD(KD({}, this.props), {}, {
-             payload: (0, PD.e)(nD, vD, oD)
+           }, gU(aU, uU(uU({}, this.props), {}, {
+             payload: (0, ZU.c)(sU, HU, oU)
```

#### 790. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12202` → after: `L12485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12485) · [Before (L12202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12202)

```diff
-   8861: (DD, ED, aD) => {
+   8955: (UU, pU, aU) => {
```

#### 791. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12206-L12208` → after: `L12489-L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12489-L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12489-L12491) · [Before (L12206-L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12206-L12208)

```diff
-     var cD = aD(8868),
-       mD = aD(70),
-       kD = aD(8872),
+     var EU = aU(8964),
+       cU = aU(76),
+       XU = aU(8969),
```

#### 792. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12210-L12212` → after: `L12493-L12495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12493-L12495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12493-L12495) · [Before (L12210-L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12210-L12212)

```diff
-       vD = aD(8966),
-       nD = aD(9250),
-       sD = aD(9258);
+       HU = aU(9051),
+       sU = aU(9297),
+       hU = aU(9306);
```

#### 793. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12246-L12258` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12529) · [Before (L12246-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12246-L12258)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != ID(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != ID(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == ID(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = MU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 794. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12267-L12293` → after: `L12543-L12558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12543-L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12543-L12558) · [Before (L12267-L12293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12267-L12293)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
-           try {
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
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

#### 795. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12296-L12301` → after: `L12561-L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12561-L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12561-L12562) · [Before (L12296-L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12296-L12301)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return FD(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? CU(UU, pU) : void 0
+       }
```

#### 796. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12329` → after: `L12619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12619) · [Before (L12329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12329)

```diff
-         GD = DD.cW,
+         ZU = UU.mV,
```

#### 797. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12342` → after: `L12632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12632) · [Before (L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12342)

```diff
-       var rD = CD((0, mD.useState)({
+       var YU, NU, LU = (0, cU.useState)({
```

#### 798. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12345` → after: `L12635-L12636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12635-L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12635-L12636) · [Before (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12345)

```diff
-         }), 2),
+         }),
+         GU = (NU = 2, TU(YU = LU) || rU(YU, NU) || bU(YU, NU) || VU()),
```

#### 799. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12352` → after: `L12643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12643) · [Before (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12352)

```diff
-             return aD.containerWidth === cD && aD.containerHeight === mD ? aD : {
+             return aU.containerWidth === EU && aU.containerHeight === cU ? aU : {
```

#### 800. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12382-L12386` → after: `L12673-L12677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12673-L12677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12673-L12677) · [Before (L12382-L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12382-L12386)

```diff
-         (0, nD.e)((0, vD.I)(SD) || (0, vD.I)(jD), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", SD, jD), (0, nD.e)(!aD || aD > 0, "The aspect(%s) must be greater than zero.", aD);
-         var cD = (0, vD.I)(SD) ? DD : SD,
-           kD = (0, vD.I)(jD) ? ED : jD;
-         aD && aD > 0 && (cD ? kD = cD / aD : kD && (cD = kD * aD), WD && kD > WD && (kD = WD)), (0, nD.e)(cD > 0 || kD > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       … [truncated]
-         var TD = !Array.isArray(wD) && (0, sD.k)(wD.type).endsWith("Chart");
+         (0, sU.e)((0, HU.B)(nU) || (0, HU.B)(KU), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", nU, KU), (0, sU.e)(!aU || aU > 0, "The aspect(%s) must be greater than zero.", aU);
+         var EU = (0, HU.B)(nU) ? UU : nU,
+           XU = (0, HU.B)(KU) ? pU : KU;
+         aU && aU > 0 && (EU ? XU = EU / aU : XU && (EU = XU * aU), qU && XU > qU && (XU = qU)), (0, sU.e)(EU > 0 || XU > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       … [truncated]
+         var dU = !Array.isArray(lU) && (0, hU.l)(lU.type).endsWith("Chart");
```

#### 801. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12415` → after: `L12706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12706) · [Before (L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12415)

```diff
-   9926: (DD, ED, aD) => {
+   10036: (UU, pU, aU) => {
```

#### 802. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12417` → after: `L12708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12708) · [Before (L12417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12417)

```diff
-       c: () => xD
+       e: () => ap
```

#### 803. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12419-L12420` → after: `L12710-L12711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12710-L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12710-L12711) · [Before (L12419-L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12419-L12420)

```diff
-     var cD = aD(70),
-       mD = aD(9241),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 804. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12422-L12426` → after: `L12713-L12717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12713-L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12713-L12717) · [Before (L12422-L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12422-L12426)

```diff
-       TD = aD(8868),
-       vD = aD(8966),
-       nD = aD(9781),
-       sD = aD(9258),
-       ID = aD(9935);
+       dU = aU(8964),
+       HU = aU(9051),
+       sU = aU(9882),
+       hU = aU(9306),
+       DU = aU(10038);
```

#### 805. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12437-L12463` → after: `L12728-L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12728-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12728-L12736) · [Before (L12437-L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12437-L12463)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
-           try {
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
- ... (11 more removed lines; see GitHub link above)
+       return bU(UU) || VU(UU, pU) || MU(UU, pU) || nU()
+     }
+ 
+     function nU() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function MU(UU, pU) {
+       if (UU) {
```

#### 806. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12466-L12471` → after: `L12739-L12740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12739-L12740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12739-L12740) · [Before (L12466-L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/157.js#L12466-L12471)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return SD(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? KU(UU, pU) : void 0
+       }
```
