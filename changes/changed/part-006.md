# Changed — Bundle Modifications Report (Part 006 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `6 / 77` (**278** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1103-L1104` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L157-L159) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1103-L1104)

```diff
-       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.ed), nO(yO.Sd), nO(yO.policy), nO(yO.Md), zO(yO.OB, (OO => nO(OO)))];
-       var yO
+       return BD = Object.setPrototypeOf ? Object.getPrototypeOf : function(DD) {
+         return DD.__proto__ || Object.getPrototypeOf(DD)
+       }, BD(DD)
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1107-L1127` → after: `L162-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L162-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L162-L200) · [Before (L1107-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1107-L1127)

```diff
-     function fO(OO) {
-       return hO(OO)
-     }
- 
-     function GO(OO) {
-       return hO(OO)
-     }
- 
-     function ZO(OO) {
-       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.zd)];
-       var yO
-     }
- 
-     function vO(OO) {
-       return OO
-     }
- ... (5 more removed lines; see GitHub link above)
+     function LD(DD, JD, FD) {
+       return JD in DD ? Object.defineProperty(DD, JD, {
+         value: FD,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : DD[JD] = FD, DD
+     }
+     var SD = {
+         orientation: {
+           horizontal: {
+             dimension: "width",
+             direction: "left",
+             reverseDirection: "right",
+             coordinate: "x"
+           },
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1129-L1130` → after: `L202-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L202-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L202-L465) · [Before (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1129-L1130)

```diff
-     function pO(OO) {
-       return nO(OO)
+         function xD(DD, JD) {
+           var FD;
+           return function(DD, JD) {
+             if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
+           }(this, xD), LD(GD(FD = UD.call(this, DD, JD)), "handleFormat", (function(DD) {
+             var JD = FD.props.format;
+             return JD ? JD(DD) : DD
+           })), LD(GD(FD), "handleUpdate", (function() {
+             if (FD.slider) {
+               var DD = FD.props.orientation,
+                 JD = (0, uD.capitalize)(SD.orientation[DD].dimension),
+                 kD = FD.slider["offset".concat(JD)],
+                 sD = FD.handle["offset".concat(JD)];
+               FD.setState({
+                 limit: kD - sD,
+                 grab: sD / 2
+ ... (248 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1133-L1135` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L471) · [Before (L1133-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1133-L1135)

```diff
-     function mO(OO) {
-       return VO(OO)
-     }
+     function sD() {}
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1137-L1139` → after: `L473-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L473-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L473-L480) · [Before (L1137-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1137-L1139)

```diff
-     function jO(OO) {
-       return VO(OO)
-     }
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
+         }
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1141-L1143` → after: `L482-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L482-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L482-L509) · [Before (L1141-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1141-L1143)

```diff
-     function sO(OO) {
-       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.nd)];
-       var yO
+       function JD() {
+         return DD
+       }
+       DD.isRequired = DD;
+       var FD = {
+         array: DD,
+         bigint: DD,
+         bool: DD,
+         func: DD,
+         number: DD,
+         object: DD,
+         string: DD,
+         symbol: DD,
+         any: DD,
+         arrayOf: JD,
+         element: DD,
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1146-L1151` → after: `L581-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L581-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L581-L583) · [Before (L1146-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1146-L1151)

```diff
-     function oO(OO) {
-       return (QO ??= (0, kO.c)().map((OO => OO.name)), QO).map((yO => {
-         return "string" === typeof(EO = OO[yO]) ? nO(EO) : zO(EO, HO);
-         var EO
-       }))
-     }
+             function UD() {
+               FD && (FD = !1, DD()), kD && uD()
+             }
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1153-L1155` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L585-L587) · [Before (L1153-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1153-L1155)

```diff
-     function iO(OO) {
-       return nO(OO)
-     }
+             function dD() {
+               xD(UD)
+             }
```

#### 21. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1157-L1160` → after: `L589-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L589-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L589-L649) · [Before (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1157-L1160)

```diff
-     function lO(OO) {
-       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.WB), nO(yO.AB)];
-       var yO
-     }
+             function uD() {
+               var DD = Date.now();
+               if (FD) {
+                 if (DD - sD < 2) return;
+                 kD = !0
+               } else FD = !0, kD = !1, setTimeout(dD, JD);
+               sD = DD
+             }
+             return uD
+           }(this.refresh.bind(this), 20)
+         }
+         return DD.prototype.addObserver = function(DD) {
+           ~this.observers_.indexOf(DD) || this.observers_.push(DD), this.connected_ || this.connect_()
+         }, DD.prototype.removeObserver = function(DD) {
+           var JD = this.observers_,
+             FD = JD.indexOf(DD);
+ ... (45 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1163-L1169` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L652) · [Before (L1163-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1163-L1169)

```diff
-       return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.kB, yO.LB, yO.zB];
-       var yO
-     }
-   },
-   41634: (OO, yO, EO) => {
-     function kO(OO) {
-       return OO.includes("Leaf Bed")
+       return parseFloat(DD) || 0
```

#### 23. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1173` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L656-L659) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1173)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(OO) && !kO(OO)
+       for (var JD = [], FD = 1; FD < arguments.length; FD++) JD[FD - 1] = arguments[FD];
+       return JD.reduce((function(JD, FD) {
+         return JD + eD(DD["border-" + FD + "-width"])
+       }), 0)
```

#### 24. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1177` → after: `L663-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L663-L686) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1177)

```diff
-       return OO.includes(" Strongbed")
+       var JD = DD.clientWidth,
+         FD = DD.clientHeight;
+       if (!JD && !FD) return tD;
+       var kD = jD(DD).getComputedStyle(DD),
+         sD = function(DD) {
+           for (var JD = {}, FD = 0, kD = ["top", "right", "bottom", "left"]; FD < kD.length; FD++) {
+             var sD = kD[FD],
+               UD = DD["padding-" + sD];
+             JD[sD] = eD(UD)
+           }
+           return JD
+         }(kD),
+         UD = sD.left + sD.right,
+         xD = sD.top + sD.bottom,
+         dD = eD(kD.width),
+         uD = eD(kD.height);
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1181` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L695-L698) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1181)

```diff
-       return kO(OO) || LO(OO) || zO(OO)
+       return sD ? rD(DD) ? function(DD) {
+         var JD = DD.getBBox();
+         return BD(0, 0, JD.width, JD.height)
+       }(DD) : hD(DD) : tD
```

#### 26. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1198-L1211` → after: `L701-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L701-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L701-L707) · [Before (L1198-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1198-L1211)

```diff
-     function nO() {
-       if (null !== zO) return zO;
-       const OO = [],
-         yO = [],
-         EO = [],
-         nO = [];
-       for (const zO of Object.keys(LO.n))(0, kO.e)(zO) ? OO.push(zO) : (0, kO.g)(zO) && yO.push(zO), (0, kO.f)(zO) && EO.push(zO), (zO.includes(" Bed Head") || zO.includes(" Strongbed Head")) && nO.push(zO);
-       return zO = {
-         leafBeds: OO,
-         woolBeds: yO,
-         strongBeds: EO,
-         beds: [...OO, ...yO, ...EO],
-         bedHeads: nO
-       }, zO
+     function BD(DD, JD, FD, kD) {
+       return {
+         x: DD,
+         y: JD,
+         width: FD,
+         height: kD
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1213-L1227` → after: `L709-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L709-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L709-L743) · [Before (L1213-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1213-L1227)

```diff
-     const dO = {
-       get leafBeds() {
-         return nO().leafBeds
-       },
-       get woolBeds() {
-         return nO().woolBeds
-       },
-       get strongBeds() {
-         return nO().strongBeds
-       },
-       get beds() {
-         return nO().beds
-       },
-       get bedHeads() {
-         return nO().bedHeads
+     var LD = function() {
+         function DD(DD) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = BD(0, 0, 0, 0), this.target = DD
+         }
+         return DD.prototype.isActive = function() {
+           var DD = GD(this.target);
+           return this.contentRect_ = DD, DD.width !== this.broadcastWidth || DD.height !== this.broadcastHeight
+         }, DD.prototype.broadcastRect = function() {
+           var DD = this.contentRect_;
+           return this.broadcastWidth = DD.width, this.broadcastHeight = DD.height, DD
+         }, DD
+       }(),
+       SD = function(DD, JD) {
+         var FD = function(DD) {
+           var JD = DD.x,
+             FD = DD.y,
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L1229-L1280` → after: `L745-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L745-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/156.js#L745-L799) · [Before (L1229-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/156.js#L1229-L1280)

```diff
-       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
-     }
-   },
-   42875: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => zO,
-       i: () => dO
-     });
-     var kO = EO(404),
-       LO = EO(12386);
-     const zO = new Set(LO.m),
-       nO = new Map;
- 
-     function dO(OO, yO) {
-       let EO = nO.get(yO);
-       void 0 === EO && (EO = new Map, nO.set(yO, EO));
- ... (36 more removed lines; see GitHub link above)
+       fD = function() {
+         function DD(DD, JD, FD) {
+           if (this.activeObservations_ = [], this.observations_ = new kD, "function" !== typeof DD) throw new TypeError("The callback provided as parameter 1 is not a function.");
+           this.callback_ = DD, this.controller_ = JD, this.callbackCtx_ = FD
+         }
+         return DD.prototype.observe = function(DD) {
+           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
+           if ("undefined" !== typeof Element && Element instanceof Object) {
+             if (!(DD instanceof jD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
+             var JD = this.observations_;
+             JD.has(DD) || (JD.set(DD, new LD(DD)), this.controller_.addObserver(this), this.controller_.refresh())
+           }
+         }, DD.prototype.unobserve = function(DD) {
+           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
+           if ("undefined" !== typeof Element && Element instanceof Object) {
+             if (!(DD instanceof jD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L21` → after: `L5-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L5-L14) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L4-L21)

```diff
-   9303: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => nO,
-       f: () => dO
-     });
-     var kO = EO(92);
-     const LO = "AW-16469618203",
-       zO = !(0, kO.isMobileApp)();
- 
-     function nO() {
-       zO && window.gtag("config", LO)
-     }
- 
-     function dO() {
-       zO && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${LO}/ipUBCJKWoJUZEJvcqa09`
- ... (2 more removed lines; see GitHub link above)
+   41276: (DD, JD) => {
+     var FD = "anchor",
+       kD = [9875],
+       sD = "f13d",
+       UD = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     JD.e = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [576, 512, kD, sD, UD]
+     }, JD.h = JD.e
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L23-L27` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L16-L18) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L23-L27)

```diff
-   41137: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => zO,
-       g: () => nO,
-       j: () => dO
+   9838: (DD, JD) => {
+     Object.defineProperty(JD, "__esModule", {
+       value: !0
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L29-L45` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L20-L28) · [Before (L29-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L29-L45)

```diff
-     let kO = !1;
-     const LO = [];
- 
-     function zO() {
-       return kO
-     }
- 
-     function nO(OO) {
-       if (kO === OO) return !1;
-       kO = OO;
-       for (const yO of LO) yO();
-       return !0
-     }
- 
-     function dO(OO) {
-       LO.push(OO)
- ... (1 more removed lines; see GitHub link above)
+     var FD = "bolt",
+       kD = [9889, "zap"],
+       sD = "f0e7",
+       UD = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     JD.definition = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [448, 512, kD, sD, UD]
+     }, JD.faBolt = JD.definition, JD.prefix = "fas", JD.iconName = FD, JD.width = 448, JD.height = 512, JD.ligatures = kD, JD.unicode = sD, JD.svgPathData = UD, JD.aliases = kD
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L47-L80` → after: `L30-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L30-L39) · [Before (L47-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L47-L80)

```diff
-   41128: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => dO,
-       e: () => nO,
-       h: () => BO
-     });
-     var kO = EO(41130);
-     let LO = 0;
-     const zO = new Set;
- 
-     function nO(OO) {
-       LO++;
-       const yO = (0, kO.g)(),
-         EO = () => {
-           if (yO(), LO--, 0 === LO)
-             for (const OO of [...zO]) OO()
- ... (18 more removed lines; see GitHub link above)
+   9929: (DD, JD) => {
+     var FD = "circle",
+       kD = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       sD = "f111",
+       UD = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     JD.b = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [512, 512, kD, sD, UD]
+     }, JD.f = JD.b
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L82-L102` → after: `L41-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L41-L50) · [Before (L82-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L82-L102)

```diff
-   41118: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => nO,
-       f: () => zO
-     });
-     const kO = 2;
- 
-     function LO(OO) {
-       var yO;
-       return !0 !== (null === OO || void 0 === OO ? void 0 : OO.saveData) && !/2g$/.test(null !== (yO = null === OO || void 0 === OO ? void 0 : OO.effectiveType) && void 0 !== yO ? yO : "")
-     }
- 
-     function zO() {
-       return LO(navigator.connection)
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+   41285: (DD, JD) => {
+     var FD = "cloud",
+       kD = [9729],
+       sD = "f0c2",
+       UD = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     JD.d = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [576, 512, kD, sD, UD]
+     }, JD.h = JD.d
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L104-L666` → after: `L52-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L52-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L52-L61) · [Before (L104-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L104-L666)

```diff
-   41109: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       loadCharacterCustomisationUI: () => ly,
-       loadCharacterPreview: () => Ty,
-       loadGameAheadOfCode: () => iy,
-       matchmakeAndPlay: () => Ny,
-       matchmakeForAhead: () => zy,
-       setUpGame: () => uy
-     });
-     var kO = EO(1391),
-       LO = EO(685),
-       zO = EO(21),
-       nO = EO(6738),
-       dO = EO(41118),
-       BO = EO(910),
-       HO = EO(6086),
- ... (547 more removed lines; see GitHub link above)
+   41287: (DD, JD) => {
+     var FD = "club",
+       kD = [9827],
+       sD = "f327",
+       UD = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     JD.e = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [512, 512, kD, sD, UD]
+     }, JD.i = JD.e
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L668-L671` → after: `L63-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L63-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L63-L120) · [Before (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L668-L671)

```diff
-   8978: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => QO,
-       h: () => tO
+   41293: (DD, JD) => {
+     var FD = "diamond",
+       kD = [9830],
+       sD = "f219",
+       UD = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     JD.d = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [512, 512, kD, sD, UD]
+     }, JD.e = JD.d
+   },
+   10280: (DD, JD) => {
+     var FD = "flag",
+       kD = [127988, 61725],
+       sD = "f024",
+       UD = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+ ... (42 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L673-L824` → after: `L122-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L122-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L122-L200) · [Before (L673-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L673-L824)

```diff
-     var kO = EO(8983),
-       LO = EO(32),
-       zO = EO(741),
-       nO = EO(1378),
-       dO = EO(2306),
-       BO = EO(8980),
-       HO = EO(2231);
-     const QO = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
-       hO = "gameServerRoute";
-     async function VO(OO) {
-       if (!OO.ok) {
-         const yO = await OO.text().catch((() => ""));
-         return 403 === OO.status && yO === kO.d ? "ipv6Refused" : "other"
-       }
-       const yO = await OO.json().catch((() => null));
-       return "object" === typeof yO && null !== yO && Number.isFinite(yO.version) ? "ours" : "other"
- ... (136 more removed lines; see GitHub link above)
+     var FD = "plus",
+       kD = [10133, 61543, "add"],
+       sD = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     JD.definition = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [448, 512, kD, "2b", sD]
+     }, JD.faPlus = JD.definition, JD.prefix = "fas", JD.iconName = FD, JD.width = 448, JD.height = 512, JD.ligatures = kD, JD.unicode = "2b", JD.svgPathData = sD, JD.aliases = kD
+   },
+   10872: (DD, JD) => {
+     var FD = "snowflake",
+       kD = [10052, 10054],
+       sD = "f2dc",
+       UD = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     JD.c = {
+       prefix: "fas",
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L826-L827` → after: `L202-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L202-L215) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L826-L827)

```diff
-       store(OO) {
-         this.deps.storage.setItem(hO, OO)
+       if ("number" === typeof DD) return xD[DD];
+       var FD, UD = String(DD);
+       return (FD = kD[UD.toLowerCase()]) ? FD : (FD = sD[UD.toLowerCase()]) || (1 === UD.length ? UD.charCodeAt(0) : void 0)
+     }
+     FD.isEventKey = function(DD, JD) {
+       if (DD && "object" === typeof DD) {
+         var FD = DD.which || DD.keyCode || DD.charCode;
+         if (null === FD || void 0 === FD) return !1;
+         if ("string" === typeof JD) {
+           var UD;
+           if (UD = kD[JD.toLowerCase()]) return UD === FD;
+           if (UD = sD[JD.toLowerCase()]) return UD === FD
+         } else if ("number" === typeof JD) return JD === FD;
+         return !1
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L829-L845` → after: `L217-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L217-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L217-L261) · [Before (L829-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L829-L845)

```diff
-     }({
-       storage: LO.i,
-       probe: async function(OO, yO) {
-         const EO = performance.now(),
-           kO = await (0, nO.r)(OO, {
-             cache: "no-store"
-           }, yO, (async OO => {
-             const yO = Math.round(performance.now() - EO);
-             return {
-               answer: await VO(OO),
-               ms: yO
-             }
-           }));
-         return null !== kO && void 0 !== kO ? kO : {
-           answer: "none",
-           ms: 0
- ... (1 more removed lines; see GitHub link above)
+     };
+     var kD = (JD = DD.exports = FD).code = JD.codes = {
+         backspace: 8,
+         tab: 9,
+         enter: 13,
+         shift: 16,
+         ctrl: 17,
+         alt: 18,
+         "pause/break": 19,
+         "caps lock": 20,
+         esc: 27,
+         space: 32,
+         "page up": 33,
+         "page down": 34,
+         end: 35,
+         home: 36,
+ ... (29 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L847-L856` → after: `L263-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L263-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L263-L291) · [Before (L847-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L847-L856)

```diff
-       Dh: HO.D,
-       enabled: !(0, zO.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: OO => new Promise((yO => {
-         setTimeout(yO, OO)
-       })),
-       sleep: dO.d,
-       seatLegs: BO.h
-     })
+       sD = JD.aliases = {
+         windows: 91,
+         "\u21e7": 16,
+         "\u2325": 18,
+         "\u2303": 17,
+         "\u2318": 91,
+         ctl: 17,
+         control: 17,
+         option: 18,
+         pause: 19,
+         break: 19,
+         caps: 20,
+         return: 13,
+         escape: 27,
+         spc: 32,
+         spacebar: 32,
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L858-L880` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L293-L294) · [Before (L858-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L858-L880)

```diff
-   41126: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => VO,
-       h: () => QO,
-       k: () => tO,
-       n: () => hO
-     });
-     var kO = EO(404),
-       LO = EO(1048),
-       zO = EO(1140),
-       nO = EO(32);
-     const dO = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
- ... (7 more removed lines; see GitHub link above)
+   7736: (DD, JD, FD) => {
+     var kD = FD(7739);
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L882-L889` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L296) · [Before (L882-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L882-L889)

```diff
-     function hO() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).setItem(HO, !0)
-     }
- 
-     function VO() {
-       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
-       return (0, zO.c)(OO, dO)
-     }
+     function sD() {}
```

#### 14. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L891-L944` → after: `L298-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L298-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L298-L305) · [Before (L891-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L891-L944)

```diff
-     function tO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO.k;
-       const EO = (0, zO.c)(yO, dO),
-         QO = function(OO) {
-           const yO = OO.getItem(BO);
-           return "string" !== typeof yO ? null : yO
-         }(yO),
-         hO = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).getItem(HO)
-         }(yO);
-       let VO;
-       return VO = null !== EO && null !== QO && (0, zO.d)(yO, dO) && function(OO, yO, EO) {
-           const LO = (0, kO.Cb)(OO),
-             zO = (0, kO.Cb)(yO),
-             nO = (0, kO.Ab)(OO),
-             dO = (0, kO.Ab)(yO);
- ... (38 more removed lines; see GitHub link above)
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
+         }
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L946-L997` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L307-L308) · [Before (L946-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L946-L997)

```diff
-     function ZO(OO, yO, EO, ZO, vO) {
-       const JO = (0, kO.k)(yO) ? (0, kO.r)(yO) : null,
-         pO = OO.isLoggedIn() && void 0 !== (0, LO.e)(zO.l, gO.siteUsed) ? (0, cO.d)() : null,
-         {
-           review: mO
-         } = (0, fO.e)(),
-         jO = {
-           cookies: (0, wO.getAllCookiesForGameNameWithVariation)(yO),
-           isMobile: (0, tO.isMobile)(),
-           isUsingCustomGameTexturePack: null !== JO && vO(JO),
-           generalCookies: {
-             joinDiscord: !!UO.i.getItem("DiscordPressed"),
-             newGo: VO.c,
-             ...(0, KO.d)(OO.getMetricsCookies()),
-             trafficCode: ZO,
-             compliance: tO.compliance
- ... (36 more removed lines; see GitHub link above)
+       function JD() {
+         return DD
```

#### 16. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L1001-L1021` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L337-L338) · [Before (L1001-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L1001-L1021)

```diff
-   41142: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => LO
-     });
-     var kO = EO(1484);
- 
-     function LO(OO) {
-       const yO = Math.round(performance.now());
-       if ("finish" === OO.step) {
-         const {
-           tookMs: EO,
-           ...LO
-         } = OO;
-         (0, kO.logClientMeasurement)("wasm_load_ahead", {
-           ms: yO,
-           took: Math.round(EO)
- ... (5 more removed lines; see GitHub link above)
+   7727: (DD, JD, FD) => {
+     DD.exports = FD(7736)()
```

#### 17. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L1023-L1048` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L340-L341) · [Before (L1023-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L1023-L1048)

```diff
-   8983: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => BO,
-       e: () => LO,
-       h: () => zO,
-       i: () => nO,
-       k: () => dO
-     });
-     const kO = "cf-";
- 
-     function LO(OO) {
-       return `${kO}${OO}`
-     }
- 
-     function zO(OO) {
-       return OO.slice(kO.length)
- ... (10 more removed lines; see GitHub link above)
+   7739: DD => {
+     DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 18. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L1050` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L343) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L1050)

```diff
-   41132: (OO, yO, EO) => {
+   42176: (DD, JD, FD) => {
```

#### 19. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L1052` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L345) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L1052)

```diff
-       d: () => LO
+       c: () => xD
```

#### 20. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L1054-L1058` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/157.js#L347-L366) · [Before (L1054-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/157.js#L1054-L1058)

```diff
-     var kO = EO(111);
- 
-     function LO(OO) {
-       var yO, EO;
-       return null !== (yO = null === (EO = (0, kO.p)(OO)) || void 0 === EO ? void 0 : EO.defaultListedVariation) && void 0 !== yO ? yO : OO
+     var kD = FD(66);
+     const sD = kD.useLayoutEffect;
+     const UD = function(DD) {
+       var JD = (0, kD.useRef)(DD);
+       return sD((function() {
+         JD.current = DD
+       })), JD
+     };
+     var xD = function(DD) {
+       var JD = UD(DD);
+       (0, kD.useEffect)((function() {
+         var DD = function(DD) {
+           var FD;
+           if (null != JD.current && (FD = JD.current(DD)), DD.defaultPrevented && (DD.returnValue = ""), "string" === typeof FD) return DD.returnValue = FD, FD
+         };
+         return window.addEventListener("beforeunload", DD),
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158];
+ export const ids = [158, 159];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/158.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/158.js#L4)

```diff
-   8980: (OO, yO, EO) => {
+   7748: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L7-L64` → after: `L7-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L7-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/158.js#L7-L27) · [Before (L7-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/158.js#L7-L64)

```diff
-       e: () => LO,
-       h: () => zO
-     });
-     var kO = EO(1056);
-     class LO extends Error {
-       constructor(OO) {
-         super("The game server didn't answer in time"), this.leg = OO, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const zO = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
- ... (42 more removed lines; see GitHub link above)
+       d: () => UD
+     });
+     var kD = FD(1455),
+       sD = FD(1927);
+     async function UD(DD, JD) {
+       try {
+         return await sD.b.getGame(DD, JD, !0)
+       } catch (FD) {
+         if ((0, sD.e)(FD)) throw FD;
+         return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
+       }
+     }
+     async function xD(DD) {
+       const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
+         headers: {
+           Accept: "application/json"
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L67-L80` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/158.js#L30) · [Before (L67-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/158.js#L67-L80)

```diff
-   40436: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => kO,
-       i: () => LO,
-       m: () => zO
-     });
-     const kO = 1024,
-       LO = 1024 * kO;
- 
-     function zO(OO) {
-       return (OO / LO).toFixed(1)
-     }
-   },
-   40699: (OO, yO, EO) => {
+   12317: (DD, JD, FD) => {
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L85-L110` → after: `L35-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L35-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/158.js#L35-L137) · [Before (L85-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/158.js#L85-L110)

```diff
-       i: () => nO,
-       m: () => HO,
-       p: () => QO
-     });
-     var kO = EO(809);
-     const LO = 32 * EO(40436).i,
-       zO = 6144,
-       nO = 4608,
-       dO = 512,
-       BO = function() {
-         const OO = VO(kO.i.maxChunkHorizAddDistance + 1, kO.i.maxChunkVertAddDistance + 1);
-         let yO = OO;
-         for (; hO(yO) < OO;) yO++;
-         return yO
-       }();
- 
- ... (10 more removed lines; see GitHub link above)
+       k: () => jD,
+       m: () => eD
+     });
+     var kD = FD(708),
+       sD = FD(1490),
+       UD = FD(2514);
+     const xD = 5e3;
+ 
+     function dD(DD) {
+       return DD.code !== kD.g.REQUEST_TO_MATCHMAKING || !0 === DD.debugResult.yD ? null : void 0 !== DD.debugResult.error ? (0, UD.f)(DD.debugResult.error) ? "unreachable" : null : DD.message === kD.i || DD.message === kD.f ? "noServer" : null
+     }
+ 
+     function uD(DD, JD) {
+       return sD.d.errorWithCode(DD, kD.g.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== JD && Number.isFinite(JD) ? {
+ ... (87 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L112-L133` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/158.js#L139-L141) · [Before (L112-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/158.js#L112-L133)

```diff
-         horizontal: EO,
-         vertical: LO
-       }
-     }
- 
-     function hO(OO) {
-       return OO - Math.floor(OO / 6)
-     }
- 
-     function VO(OO, yO) {
-       const EO = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && yO >= 2 && OO >= 2.5,
-         kO = Math.max(OO, yO);
-       let LO = 0;
-       for (let zO = -kO; zO <= kO; zO++)
-         for (let nO = -kO; nO <= kO; nO++)
-           for (let dO = -kO; dO <= kO; dO++) tO(OO, yO, zO, EO && 1 === Math.abs(nO) ? 0 : nO, dO) && LO++;
- ... (6 more removed lines; see GitHub link above)
+         packKey: async JD => (await (0, kD.d)(DD, JD)).customTexturePackKey,
+         fetchPack: kD.b
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L136-L177` → after: `L144-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L144-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/158.js#L144-L238) · [Before (L136-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/158.js#L136-L177)

```diff
-   40714: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => ZO,
-       g: () => cO,
-       h: () => UO,
-       i: () => fO,
-       n: () => VO
-     });
-     var kO = EO(40436),
-       LO = EO(40699);
-     const zO = 64 * kO.e,
-       nO = 40 * kO.i,
-       dO = 36 * kO.i,
-       BO = 20 * kO.i,
-       HO = 2 * kO.i,
-       QO = 5 * kO.i;
- ... (26 more removed lines; see GitHub link above)
+   56451: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       fetchGuestContext: () => yD,
+       guestJoinTarget: () => fD,
+       guestJoinWithPack: () => rD,
+       guestPackForGame: () => hD,
+       invalidateGuestTrafficCode: () => SD
+     });
+     var kD = FD(1490),
+       sD = FD(1455),
+       UD = FD(1927),
+       xD = FD(105),
+       dD = FD(41842),
+       uD = FD(12317),
+       pD = FD(1393),
+       zD = FD(41482),
+ ... (79 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L179-L401` → after: `L240-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L240-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/158.js#L240-L247) · [Before (L179-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/158.js#L179-L401)

```diff
- 
-     function cO(OO) {
-       return OO >= LO.c ? RO : KO
-     }
-     const FO = 2 * zO;
- 
-     function fO(OO, yO, EO) {
-       return OO + yO + FO > EO
-     }
-     const GO = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? OO => {
-         requestIdleCallback(OO)
-       } : null
-     };
-     class ZO {
- ... (207 more removed lines; see GitHub link above)
+       return {
+         target: {
+           ...await (0, tD.g)(zD, rD, FD, !1),
+           postCookies: LD
+         },
+         matchedAt: yD,
+         freshMs: tD.d
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   40901: (OO, yO, EO) => {
+   7748: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L295` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/159.js#L6-L7) · [Before (L6-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/159.js#L6-L295)

```diff
-       e: () => KO
-     });
-     var kO = EO(1431),
-       LO = EO(1228),
-       zO = EO(1230),
-       nO = EO.n(zO),
-       dO = EO(58),
-       BO = EO(1812),
-       HO = EO(4684),
-       QO = EO(1358),
-       hO = EO(3875),
-       VO = EO(1772),
-       tO = EO(4626),
-       gO = EO(4358),
-       wO = EO(4740),
-       bO = EO(1284),
- ... (274 more removed lines; see GitHub link above)
+       b: () => xD,
+       d: () => UD
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L297-L669` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/159.js#L9-L16) · [Before (L297-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/159.js#L297-L669)

```diff
-     var kO = EO(1431),
-       LO = EO(399),
-       zO = EO(4856),
-       nO = EO(4804),
-       dO = EO(4876),
-       BO = EO(6079),
-       HO = EO(1358),
-       QO = EO(32),
-       hO = EO(2158),
-       VO = EO(1643),
-       tO = EO(1768),
-       gO = EO(1230),
-       wO = EO.n(gO),
-       bO = EO(2086),
-       DO = EO(58),
-       UO = EO(74),
- ... (357 more removed lines; see GitHub link above)
+     var kD = FD(1455),
+       sD = FD(1927);
+     async function UD(DD, JD) {
+       try {
+         return await sD.b.getGame(DD, JD, !0)
+       } catch (FD) {
+         if ((0, sD.e)(FD)) throw FD;
+         return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L672-L965` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/159.js#L19-L22) · [Before (L672-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/159.js#L672-L965)

```diff
- 
-     function ly(OO) {
-       var yO, EO, kO;
-       return null !== (yO = null !== (EO = (0, my.j)() ? function(OO) {
-         for (const [yO, EO] of Object.entries(jy)) {
-           const kO = [yO, ...EO.map((OO => (0, Oy.Bb)(yO, OO)))];
-           if (kO.includes(OO)) return kO
-         }
-         return null
-       }(OO) : null) && void 0 !== EO ? EO : null === (kO = dy.b[OO]) || void 0 === kO ? void 0 : kO.listedVariations) && void 0 !== yO ? yO : null
-     }
-     const Ty = (0, By.b)() ? (0, DO.lazy)((() => Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(282)]).then((() => EO(54022))))) : null;
- 
-     function uy() {
-       const {
-         gameNameWithVariation: OO
- ... (278 more removed lines; see GitHub link above)
+     async function xD(DD) {
+       const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
+         headers: {
+           Accept: "application/json"
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L991-L1423` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/159.js#L25-L27) · [Before (L991-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/159.js#L991-L1423)

```diff
-       return (0, lO.jsx)(lO.Fragment, {
-         children: (0, lO.jsxs)("article", {
-           className: wO()("GameInformation", {
-             GameInformationFadeIn: ey,
-             GameInformationReleaseCountdown: "releaseCountdown" === (null === (gO = Ay.countdownInformation) || void 0 === gO ? void 0 : gO.type)
-           }),
-           children: [ZE && (0, lO.jsx)(cO.d, {
-             meta: ZE
-           }), (0, lO.jsxs)("div", {
-             className: "GameInformationInner",
-             children: [(0, lO.jsxs)("div", {
-               className: "GameInformationTop",
-               children: [(0, lO.jsxs)("div", {
-                 className: "GameInformationTopBackgroundContainer",
-                 children: [(0, lO.jsx)("div", {
-                   className: "GameInformationTopBackgroundColor"
- ... (417 more removed lines; see GitHub link above)
+       if (404 === JD.status || 403 === JD.status) return null;
+       if (!JD.ok) throw new Error(`Failed to download the texture pack (${JD.status})`);
+       return await JD.json()
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1426-L1428` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/159.js#L30-L32) · [Before (L1426-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/159.js#L1426-L1428)

```diff
-   8996: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => RO
+   44226: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       gamePackSource: () => sD
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1430-L1500` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/159.js#L34) · [Before (L1430-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/159.js#L1430-L1500)

```diff
-     var kO = EO(58),
-       LO = EO(1768),
-       zO = EO(1812),
-       nO = EO(2762),
-       dO = EO(1284),
-       BO = EO(1772),
-       HO = EO(1643),
-       QO = EO(1674),
-       hO = EO(1230),
-       VO = EO.n(hO),
-       tO = EO(8989),
-       gO = EO(1265);
- 
-     function wO(OO) {
-       let {
-         info: yO,
- ... (55 more removed lines; see GitHub link above)
+     var kD = FD(7748);
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1618-L1670` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/159.js#L38-L39) · [Before (L1618-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/159.js#L1618-L1670)

```diff
-         statusText: yO => OO(zO[yO]),
-         rowText: EO => {
-           const zO = (OO, EO) => (0, kO.W)((0, LO.q)(yO.code, OO), 0, EO),
-             nO = (yO, EO) => null === EO ? yO : OO("studio:approvalWithMinDays", {
-               value: yO,
-               days: EO
-             });
-           switch (EO.kind) {
-             case "ownerAccountAge": {
-               const yO = EO.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
-                 label: OO("studio:approvalAccountAgeLabel"),
-                 value: nO(OO(yO, {
-                   age: zO(yO, EO.accountAgeMs)
-                 }), EO.minAccountAgeDays)
-               }
- ... (37 more removed lines; see GitHub link above)
+         packKey: async JD => (await (0, kD.d)(DD, JD)).customTexturePackKey,
+         fetchPack: kD.b
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   37654: (OO, yO, EO) => {
+   7781: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L7-L11` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L7) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L7-L11)

```diff
-       h: () => VO,
-       i: () => QO,
-       m: () => dO,
-       p: () => hO,
-       s: () => nO
+       f: () => pD
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L13-L26` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L9-L14) · [Before (L13-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L13-L26)

```diff
-     var kO = EO(2158);
-     let LO = !1;
-     const zO = [];
- 
-     function nO(OO) {
-       if (OO !== LO) {
-         LO = OO;
-         for (const OO of zO) OO()
-       }
-     }
- 
-     function dO(OO) {
-       zO.push(OO)
-     }
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1447),
+       xD = FD(105),
+       dD = FD(5864),
+       uD = FD(1349);
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L29-L43` → after: `L17-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L17-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L17-L52) · [Before (L29-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L29-L43)

```diff
-       return LO
-     }
-     const HO = [];
- 
-     function QO() {
-       for (const OO of HO) OO()
-     }
- 
-     function hO(OO) {
-       HO.push(OO)
-     }
- 
-     function VO() {
-       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return LO || (0, kO.isTextEntry)(OO)
+       return !(0, xD.isMobile)()
+     }
+ 
+     function zD(DD) {
+       let {
+         disabled: JD,
+         openFolderPicker: FD,
+         onFiles: xD
+       } = DD;
+       const {
+         t: zD
+       } = (0, UD.I)(), jD = (0, kD.useRef)(null);
+       return (0, uD.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, uD.jsx)("input", {
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L46` → after: `L55-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L55-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L55-L126) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L46)

```diff
-   11625: (OO, yO, EO) => {
+   9466: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => dD,
+       g: () => uD
+     });
+     var kD = FD(1788),
+       sD = FD(7772),
+       UD = FD(1349);
+     const xD = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L51-L54` → after: `L131-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L131-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L131-L224) · [Before (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L51-L54)

```diff
-     var kO = EO(2411);
-     const LO = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       zO = OO => "string" === typeof OO.icon && "" !== OO.icon && "string" === typeof OO.keycode && LO.test(OO.keycode),
-       nO = OO => "Space" === OO ? "_" : kO.i[OO]
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(7723),
+       dD = FD(1875),
+       uD = FD(1788),
+       pD = FD(1447),
+       zD = FD(9476),
+       jD = FD(5924),
+       tD = FD(7772),
+       eD = FD(7781),
+       yD = FD(1349);
+ 
+     function hD(DD) {
+       let {
+         busy: JD,
+ ... (78 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L56` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L226) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L56)

```diff
-   41137: (OO, yO, EO) => {
+   7772: (DD, JD, FD) => {
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L59-L60` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L229-L230) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L59-L60)

```diff
-       g: () => nO,
-       j: () => dO
+       d: () => xD,
+       f: () => UD
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L62-L65` → after: `L232-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L232-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L232-L268) · [Before (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L62-L65)

```diff
-     let kO = !1;
-     const LO = [];
- 
-     function zO() {
+     var kD = FD(5579);
+     const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];
+ 
+     function UD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kD = {};
+       for (const sD in FD) kD[sD] = `\0${sD}\0`;
+       return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
+     }
+ 
+     function xD(DD) {
+       return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
+     }
+ 
+     function dD(DD) {
+       const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L69-L77` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L272-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L272-L279) · [Before (L69-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L69-L77)

```diff
-     function nO(OO) {
-       if (kO === OO) return !1;
-       kO = OO;
-       for (const yO of LO) yO();
-       return !0
-     }
- 
-     function dO(OO) {
-       LO.push(OO)
+     function jD(DD, JD) {
+       const FD = new Map;
+       for (const sD of DD) {
+         var kD;
+         const DD = JD(sD);
+         FD.set(DD, [...null !== (kD = FD.get(DD)) && void 0 !== kD ? kD : [], sD])
+       }
+       return [...FD.values()]
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L80-L134` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L282) · [Before (L80-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L80-L134)

```diff
-   41814: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => kO
-     });
-     class kO {
-       constructor(OO) {
-         this.events = OO, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(OO, yO) {
-         if (null === OO) return this.recent.length = 0, void this.endEpisode(yO);
-         if (this.sampleSum += OO, this.sampleCount++, this.recent.push(OO), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, OO), this.episode.sum += OO, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const EO = function(OO) {
-           let yO = 0;
-           for (const EO of OO) yO += EO;
-           return yO / OO.length
-         }(this.recent);
- ... (39 more removed lines; see GitHub link above)
+   9526: (DD, JD, FD) => {
```

#### 12. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L138-L141` → after: `L286-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L286-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L286-L511) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L138-L141)

```diff
-     var kO = EO(1516);
- 
-     function LO(OO) {
-       if ("error" === OO.type) {
+     var kD = FD(66),
+       sD = FD(7637),
+       UD = FD(1447),
+       xD = FD(7630),
+       dD = FD(1349);
+     const uD = "\ue000",
+       pD = "\ue001",
+       zD = new RegExp(`([${uD}${pD}])`);
+ 
+     function jD(DD) {
+       let {
+         href: JD,
+         text: FD
+       } = DD;
+       return (0, dD.jsx)("a", {
+         className: "ShaderPackHelpLink",
+ ... (210 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L143-L146` → after: `L513-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L513-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L513-L533) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L143-L146)

```diff
-           error: yO,
-           filename: EO
-         } = OO;
-         return yO instanceof Error && (EO.startsWith(window.location.origin) || EO.startsWith("wasm://"))
+           forWarnings: DD,
+           errors: JD,
+           warnings: FD
+         } = (0, rD.d)(sD);
+         return (0, LD.jsxs)(LD.Fragment, {
+           children: [(0, LD.jsxs)("div", {
+             className: "ShaderPackPublishNote Error",
+             children: [(0, LD.jsx)(dD.e, {
+               name: "triangle-exclamation"
+             }), " ", kD(DD ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
+           }), (0, LD.jsx)(jD.d, {
+             diagnostics: JD,
+             more: sD.moreErrors,
+             t: kD
+           }), (0, LD.jsx)(jD.g, {
+             className: "ShaderPackPublishNote Warning",
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L148-L152` → after: `L535-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L535-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L535-L580) · [Before (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L148-L152)

```diff
-       const yO = OO.reason;
-       if (yO instanceof Error) {
-         var EO;
-         const OO = `${yO.name}: ${yO.message}`;
-         return !(0, kO.q)(null !== (EO = yO.stack) && void 0 !== EO ? EO : "") && !(0, kO.i)(OO) && !(0, kO.m)(OO)
+       return (0, LD.jsxs)(LD.Fragment, {
+         children: [(0, LD.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, LD.jsx)(dD.e, {
+             name: "circle-check"
+           }), " ", kD("shaderPackListing:publishReady")]
+         }), (0, LD.jsx)(jD.g, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:offInStrict",
+           diagnostics: sD.offInStrict,
+           t: kD
+         }), (0, LD.jsx)(jD.g, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:notEveryBrowser",
+           diagnostics: null !== (JD = sD.warnings) && void 0 !== JD ? JD : [],
+           t: kD
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L154-L205` → after: `L582-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L582-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L582-L632) · [Before (L154-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L154-L205)

```diff
-       return "string" === typeof yO && !(0, kO.i)(yO)
-     }
-   },
-   41790: (OO, yO, EO) => {
-     EO.d(yO, {
-       c: () => sO
-     });
-     var kO = EO(21),
-       LO = EO(2463),
-       zO = EO(41137),
-       nO = EO(24),
-       dO = EO(1962),
-       BO = EO(41797),
-       HO = EO(37654),
-       QO = EO(11625),
-       hO = EO(2070),
- ... (36 more removed lines; see GitHub link above)
+     }
+ 
+     function jD(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
+       return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
+     }
+     async function tD(DD, JD, FD, sD) {
+       if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
+       const UD = await
+       function(DD) {
+         return (0, dD.b)(DD, "validate the shader pack")
+       }(sD);
+       if (!UD) return null;
+       if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
+       const xD = await async function(DD) {
+         try {
+ ... (35 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L207-L250` → after: `L634-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L634-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L634-L646) · [Before (L207-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L207-L250)

```diff
-       onKey(OO) {
-         return vO(this.keyListeners, OO)
-       }
-       onUnboundKey(OO) {
-         return this.onKey(((yO, EO, kO, LO, zO, nO) => {
-           EO && LO && !kO && OO(yO, nO)
-         }))
-       }
-       onActions(OO) {
-         return vO(this.actionsListeners, OO)
-       }
-       onPointerLock(OO) {
-         return vO(this.pointerLockListeners, OO)
-       }
-       getActionBits() {
-         return this.actionBits
- ... (28 more removed lines; see GitHub link above)
+     }
+     async function eD(DD, JD) {
+       var FD, kD;
+       let uD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JD.rY((0, UD.storedShaderPackFiles)(DD), (0, xD.shaderPackTextures)());
+       if (!(0, UD.shaderPackNeedsCheck)(DD, JD) || (0, UD.isOtherApiVersion)(DD) || null !== (FD = DD.validation) && void 0 !== FD && FD.failedInGame) return DD;
+       const pD = await tD(JD, uD(), (0, sD.shippedPresetOf)(DD), (0, dD.p)());
+       if (!pD) return DD;
+       const zD = !1 === (null === (kD = DD.validation) || void 0 === kD ? void 0 : kD.ok) && !DD.validation.fromRecheck,
+         jD = {
+           ...DD,
+           validation: zD ? pD : {
+             ...pD,
+             fromRecheck: !0
```

#### 17. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L253-L270` → after: `L649-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L649-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/160.js#L649-L659) · [Before (L253-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/160.js#L253-L270)

```diff
-         OO.addEventListener("pointerdown", kO, EO), OO.addEventListener("pointermove", kO, EO), OO.addEventListener("pointerup", kO, EO), OO.addEventListener("pointercancel", (OO => {
-           this.pointersDown.delete(OO.pointerId)
-         }), EO), OO.addEventListener("focusin", (OO => {
-           this.updateTyping(ZO(OO))
-         }), EO), OO.addEventListener("focusout", (OO => {
-           this.updateTyping(OO.relatedTarget)
-         }), EO), OO.addEventListener("blur", (yO => {
-           yO.target === OO && this.releaseAll()
-         }), EO), yO.addEventListener("visibilitychange", (() => {
-           yO.hidden && this.releaseAll()
-         })), yO.addEventListener("pointerlockchange", (() => {
-           const OO = null !== yO.pointerLockElement;
-           if (OO !== this.pointerLocked) {
-             this.pointerLocked = OO;
-             const yO = this.source.now();
-             for (const EO of this.pointerLockListeners) EO(OO, yO)
- ... (2 more removed lines; see GitHub link above)
+       return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
+     }
+ 
+     function yD(DD, JD, FD) {
+       return {
+         headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
+         ok: 0 === JD.length,
+         errors: JD.slice(0, uD),
+         moreErrors: Math.max(0, JD.length - uD),
+         offInStrict: FD.offInStrict,
+         warnings: FD.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L7` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L5-L13) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L4-L7)

```diff
-   9055: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => dO,
-       h: () => BO
+   9203: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       Graph: () => RD,
+       debug: () => bF,
+       default: () => iF,
+       graphlib: () => UD,
+       layout: () => eF,
+       util: () => TF,
+       version: () => UJ
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L24` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L15-L36) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L9-L24)

```diff
-     var kO = EO(4684),
-       LO = EO(3871),
-       zO = EO(4849),
-       nO = EO(1265);
- 
-     function dO(OO) {
-       let {
-         item: yO
-       } = OO;
-       if ("giftVoucher" === yO.kind) {
-         const OO = (0, kO.c)(yO.pack);
-         return null === OO ? null : (0, nO.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: OO,
-           alt: "",
-           draggable: !1
+     var kD = Object.defineProperty,
+       sD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? kD(DD, JD, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FD
+       }) : DD[JD] = FD)(DD, "symbol" != typeof JD ? JD + "" : JD, FD),
+       UD = {};
+     ((DD, JD) => {
+       for (var FD in JD) kD(DD, FD, {
+         get: JD[FD],
+         enumerable: !0
+       })
+     })(UD, {
+       Graph: () => RD,
+       alg: () => GD
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L26-L31` → after: `L38-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L38-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L38-L161) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L26-L31)

```diff
-       }
-       const EO = function(OO) {
-         switch (OO.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: OO.multiplier
+       },
+       uD = class {
+         constructor(DD) {
+           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
+         }
+         isDirected() {
+           return this._isDirected
+         }
+         isMultigraph() {
+           return this._isMultigraph
+         }
+         isCompound() {
+           return this._isCompound
+         }
+         setGraph(DD) {
+           return this._label = DD, this
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L33-L35` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L163-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L163-L193) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L33-L35)

```diff
-           case "gameGold":
-             return {
-               kind: "gameCurrency", currency: OO.currency, amount: OO.amount
+           return this._isCompound && JD.nodes().forEach((DD => JD.setParent(DD, kD(DD)))), JD
+         }
+         setDefaultEdgeLabel(DD) {
+           return this._defaultEdgeLabelFn = "function" != typeof DD ? () => DD : DD, this
+         }
+         edgeCount() {
+           return this._edgeCount
+         }
+         edges() {
+           return Object.values(this._edgeObjs)
+         }
+         setPath(DD, JD) {
+           return DD.reduce(((DD, FD) => (void 0 !== JD ? this.setEdge(DD, FD, JD) : this.setEdge(DD, FD), FD))), this
+         }
+         setEdge(DD, JD, FD, kD) {
+           let sD, UD, xD, dD, uD = !1;
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L37-L38` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L195-L197) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L37-L38)

```diff
-           default:
-             return null
+             return kD && (xD.name = kD), xD
+           }(this._isDirected, sD, UD, xD);
+           return sD = tD.v, UD = tD.w, Object.freeze(tD), this._edgeObjs[zD] = tD, pD(this._preds[UD], sD), pD(this._sucs[sD], UD), this._in[UD][zD] = tD, this._out[sD][zD] = tD, this._edgeCount++, this
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L40-L43` → after: `L199-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L199-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L199-L259) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L40-L43)

```diff
-       }(yO);
-       return null === EO ? null : (0, nO.jsx)(zO.b, {
-         reward: EO
-       })
+         edge(DD, JD, FD) {
+           let kD = 1 === arguments.length ? tD(this._isDirected, DD) : jD(this._isDirected, DD, JD, FD);
+           return this._edgeLabels[kD]
+         }
+         edgeAsObj(DD, JD, FD) {
+           let kD = 1 === arguments.length ? this.edge(DD) : this.edge(DD, JD, FD);
+           return "object" != typeof kD || null === kD ? {
+             label: kD
+           } : kD
+         }
+         hasEdge(DD, JD, FD) {
+           return (1 === arguments.length ? tD(this._isDirected, DD) : jD(this._isDirected, DD, JD, FD)) in this._edgeLabels
+         }
+         removeEdge(DD, JD, FD) {
+           let kD = 1 === arguments.length ? tD(this._isDirected, DD) : jD(this._isDirected, DD, JD, FD),
+             sD = this._edgeObjs[kD];
+ ... (45 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L47-L50` → after: `L263-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L263-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L263-L285) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L47-L50)

```diff
-       switch (OO.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, LO.f)(OO.pack), detail: yO("metaInventory:voucherDetail")
+       return jD(DD, JD.v, JD.w, JD.name)
+     }
+ 
+     function eD(DD) {
+       let JD = {
+           options: {
+             directed: DD.isDirected(),
+             multigraph: DD.isMultigraph(),
+             compound: DD.isCompound()
+           },
+           nodes: yD(DD),
+           edges: hD(DD)
+         },
+         FD = DD.graph();
+       return void 0 !== FD && (JD.value = structuredClone(FD)), JD
+     }
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L52-L58` → after: `L287-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L287-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L287-L296) · [Before (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L52-L58)

```diff
-         case "xpBoost":
-           return {
-             title: yO("metaInventory:xpBoostTitle", {
-               multiplier: OO.multiplier
-             }), detail: yO("metaInventory:xpBoostDetail", {
-               minutes: OO.minutes
-             })
+         return void 0 !== FD && (sD.value = FD), void 0 !== kD && (sD.parent = kD), sD
+       }))
+     }
+ 
+     function hD(DD) {
+       return DD.edges().map((JD => {
+         let FD = DD.edge(JD),
+           kD = {
+             v: JD.v,
+             w: JD.w
```

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L60-L66` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L298-L299) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L60-L66)

```diff
-         case "gameGold":
-           return {
-             title: yO(`metaInventory:goldTitle_${OO.currency}`, {
-               amount: OO.amount
-             }), detail: yO(`metaInventory:goldArrives_${OO.currency}`)
-           }
-       }
+         return void 0 !== JD.name && (kD.name = JD.name), void 0 !== FD && (kD.value = FD), kD
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L68-L71` → after: `L301-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L301-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L301-L316) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L68-L71)

```diff
-   },
-   9035: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       default: () => uO
+ 
+     function rD(DD) {
+       let JD = new uD(DD.options);
+       return void 0 !== DD.value && JD.setGraph(DD.value), DD.nodes.forEach((DD => {
+         JD.setNode(DD.v, DD.value), DD.parent && JD.setParent(DD.v, DD.parent)
+       })), DD.edges.forEach((DD => {
+         JD.setEdge({
+           v: DD.v,
+           w: DD.w,
+           name: DD.name
+         }, DD.value)
+       })), JD
+     }
+     dD({}, {
+       read: () => rD,
+       write: () => eD
```

#### 11. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L73-L96` → after: `L318-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L318-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L318-L379) · [Before (L73-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L73-L96)

```diff
-     EO(9043);
-     var kO = EO(58),
-       LO = EO(1836),
-       zO = EO(704),
-       nO = EO(2436),
-       dO = EO(9052),
-       BO = EO(1358),
-       HO = EO(1986),
-       QO = EO(1674),
-       hO = EO(1772),
-       VO = EO(1829),
-       tO = EO(1768),
-       gO = EO(6534),
-       wO = EO(1284),
-       bO = EO(6180),
-       DO = EO(1418),
- ... (8 more removed lines; see GitHub link above)
+     var GD = {};
+     dD(GD, {
+       CycleException: () => bD,
+       bellmanFord: () => LD,
+       components: () => SD,
+       dijkstra: () => qD,
+       dijkstraAll: () => ID,
+       findCycles: () => CD,
+       floydWarshall: () => VD,
+       isAcyclic: () => iD,
+       postorder: () => YD,
+       preorder: () => MD,
+       prim: () => ND,
+       shortestPaths: () => aD,
+       tarjan: () => cD,
+       topsort: () => TD
+ ... (46 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L99-L117` → after: `L382-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L382-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L382-L423) · [Before (L99-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L99-L117)

```diff
-       let {
-         item: yO,
-         close: EO
-       } = OO;
-       const {
-         t: LO
-       } = (0, BO.B)(), {
-         userContext: zO
-       } = (0, wO.d)(), {
-         friends: nO
-       } = (0, UO.l)(), dO = (0, kO.useMemo)((() => (0, UO.g)(nO).slice(0, 5)), [nO]), [hO, VO] = (0, kO.useState)(""), [gO, bO] = (0, kO.useState)(null), [RO, vO] = (0, kO.useState)(null), JO = (0, kO.useRef)(null), pO = async OO => {
-         const kO = OO.trim();
-         if ("" === kO || null !== gO) return;
-         bO(kO), vO(null);
-         const nO = await (0, GO.g)(zO, yO.id, kO);
-         if (bO(null), "gifted" === nO) return HO.k.showMessage({
- ... (3 more removed lines; see GitHub link above)
+       let JD, FD = {},
+         kD = [];
+ 
+       function sD(kD) {
+         var UD, xD;
+         kD in FD || (FD[kD] = !0, JD.push(kD), null == (UD = DD.successors(kD)) || UD.forEach(sD), null == (xD = DD.predecessors(kD)) || xD.forEach(sD))
+       }
+       return DD.nodes().forEach((function(DD) {
+         JD = [], sD(DD), JD.length && kD.push(JD)
+       })), kD
+     }
+     var fD = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+ ... (26 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L119-L129` → after: `L425-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L425-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L425-L558) · [Before (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L119-L129)

```diff
-         }), void EO();
-         vO(LO(`metaInventory:giftError_${nO}`))
-       };
-       return (0, ZO.jsxs)("div", {
-         className: "PromptGenericPopup MetaInventoryGiftPopup",
-         children: [(0, ZO.jsxs)("div", {
-           className: "MetaInventoryGiftPopupHead",
-           children: [(0, ZO.jsx)("div", {
-             className: "MetaInventoryItemArt",
-             children: (0, ZO.jsx)(fO.e, {
-               item: yO
+           return !1
+         }
+         removeMin() {
+           if (0 === this.size()) throw new Error("Queue underflow");
+           this._swap(0, this._arr.length - 1);
+           let DD = this._arr.pop();
+           return delete this._keyIndices[DD.key], this._heapify(0), DD.key
+         }
+         decrease(DD, JD) {
+           let FD = this._keyIndices[DD];
+           if (void 0 === FD) throw new Error(`Key not found: ${DD}`);
+           let kD = this._arr[FD].priority;
+           if (JD > kD) throw new Error(`New priority is greater than current priority. Key: ${DD} Old: ${kD} New: ${JD}`);
+           this._arr[FD].priority = JD, this._decrease(FD)
+         }
+         _heapify(DD) {
+ ... (118 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L131-L168` → after: `L560-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L560-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L560-L565) · [Before (L131-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L131-L168)

```diff
-           }), (0, ZO.jsxs)("div", {
-             children: [(0, ZO.jsx)("div", {
-               className: "PromptGenericPopupTitle SmallTextBold",
-               children: LO("metaInventory:giftTitle", {
-                 name: (0, KO.f)(yO.pack)
-               })
-             }), (0, ZO.jsx)("div", {
-               className: "MetaInventoryItemDetail",
-               children: LO("metaInventory:giftFree")
-             })]
-           })]
-         }), dO.map((OO => OO.isError ? null : (0, ZO.jsx)(cO.f, {
-           playerSocialPreview: OO,
-           isFriend: !0,
-           hideFriendBadge: !0,
-           opensProfileCard: !1,
- ... (22 more removed lines; see GitHub link above)
+           })), FD(DD).forEach((function(FD) {
+             let kD = FD.v === DD ? FD.w : FD.v,
+               sD = JD(FD);
+             UD[kD] = {
+               distance: sD,
+               predecessor: DD
```

#### 15. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L170-L183` → after: `L567-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L567-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L567-L585) · [Before (L170-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L170-L183)

```diff
-           }), (0, ZO.jsx)(tO.d, {
-             disabled: null !== gO || "" === hO.trim(),
-             loading: null !== gO && gO === hO.trim(),
-             onClick: () => {
-               pO(hO)
-             },
-             children: LO("metaInventory:gift")
-           })]
-         }), null !== RO && (0, ZO.jsxs)("div", {
-           className: "MetaInventoryGiftPopupError SmallTextBold",
-           children: [(0, ZO.jsx)(QO.c, {
-             name: "triangle-exclamation"
-           }), " ", RO]
-         })]
+           }))
+         })), sD.forEach((function(DD) {
+           let JD = kD[DD];
+           JD && sD.forEach((function(FD) {
+             let UD = kD[FD];
+             UD && sD.forEach((function(FD) {
+               let kD = UD[DD],
+                 sD = JD[FD],
+                 xD = UD[FD];
+               if (kD && sD && xD) {
+                 let DD = kD.distance + sD.distance;
+                 DD < xD.distance && (xD.distance = DD, xD.predecessor = sD.predecessor)
+               }
+             }))
+           }))
+         })), kD
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L186` → after: `L588-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L588-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L588-L633) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L186)

```diff
-     var JO = EO(4802);
+     var bD = class extends Error {
+       constructor(DD) {
+         super(DD), this.name = "CycleException"
+       }
+     };
+ 
+     function TD(DD) {
+       let JD = {},
+         FD = {},
+         kD = [];
+       if (DD.sinks().forEach((function sD(UD) {
+           var xD;
+           if (UD in FD) throw new bD;
+           UD in JD || (FD[UD] = !0, JD[UD] = !0, null == (xD = DD.predecessors(UD)) || xD.forEach(sD), delete FD[UD], kD.push(UD))
+         })), Object.keys(JD).length !== DD.nodeCount()) throw new bD;
+       return kD
+ ... (30 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L189-L195` → after: `L636-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L636-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L636-L704) · [Before (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L189-L195)

```diff
-       if (null === OO.expiresAt) return yO("metaInventory:noExpiry");
-       if (OO.expiresAt <= EO) return yO("metaInventory:expired");
-       const kO = (0, JO.c)(Math.ceil((OO.expiresAt - EO) / 6e4));
-       return "blockPass" === OO.source ? yO("metaInventory:expiresWithSeason", {
-         time: kO
-       }) : yO("metaInventory:expiresIn", {
-         time: kO
+       return mD(DD, JD, FD, (function(DD, JD) {
+         return DD.push(JD), DD
+       }), [])
+     }
+ 
+     function YD(DD, JD) {
+       return ED(DD, JD, "post")
+     }
+ 
+     function MD(DD, JD) {
+       return ED(DD, JD, "pre")
+     }
+ 
+     function ND(DD, JD) {
+       var FD;
+       let kD, sD = new uD,
+ ... (53 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L198-L199` → after: `L707-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L707-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L707-L713) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L198-L199)

```diff
-     var mO = EO(9060),
-       jO = EO(9069);
+     var RD = uD;
+ 
+     function HD(DD, JD, FD, kD) {
+       let sD = kD;
+       for (; DD.hasNode(sD);) sD = AD(kD);
+       return FD.dummy = JD, DD.setNode(sD, FD), sD
+     }
```

#### 19. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L202-L227` → after: `L716-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L716-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L716-L736) · [Before (L202-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L202-L227)

```diff
-       let {
-         item: yO,
-         busy: EO,
-         onAct: kO
-       } = OO;
-       const {
-         t: LO
-       } = (0, BO.B)(), zO = () => {
-         kO(yO)
-       };
-       switch (yO.kind) {
-         case "xpBoost":
-           return (0, ZO.jsx)(tO.j, {
-             className: "MetaInventoryItemAction",
-             disabled: EO,
-             onClick: zO,
- ... (10 more removed lines; see GitHub link above)
+       let JD = new RD({
+         multigraph: DD.isMultigraph()
+       }).setGraph(DD.graph());
+       return DD.nodes().forEach((FD => {
+         DD.children(FD).length || JD.setNode(FD, DD.node(FD))
+       })), DD.edges().forEach((FD => {
+         JD.setEdge(FD, DD.edge(FD))
+       })), JD
+     }
+ 
+     function gD(DD, JD) {
+       let FD, kD, sD = DD.x,
+         UD = DD.y,
+         xD = JD.x - sD,
+         dD = JD.y - UD,
+         uD = DD.width / 2,
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L233-L245` → after: `L741-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L741-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L741-L752) · [Before (L233-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L233-L245)

```diff
-       let {
-         stack: yO,
-         busy: EO,
-         newIds: LO,
-         onAct: zO
-       } = OO;
-       const {
-         t: nO
-       } = (0, BO.B)(), [dO, HO] = (0, kO.useState)(!1), [QO] = yO.items, hO = yO.items.some((OO => LO.has(OO.id))), {
-         title: VO,
-         detail: gO
-       } = (0, fO.h)(QO, nO), wO = () => {
-         HO((OO => !OO))
+       let JD = DJ(QD(DD) + 1).map((() => []));
+       return DD.nodes().forEach((FD => {
+         let kD = DD.node(FD),
+           sD = kD.rank;
+         void 0 !== sD && (JD[sD] || (JD[sD] = []), JD[sD][kD.order] = FD)
+       })), JD
+     }
+ 
+     function PD(DD, JD, FD, kD) {
+       let sD = {
+         width: 0,
+         height: 0
```

#### 21. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L247-L290` → after: `L754-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L754-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L754-L771) · [Before (L247-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L247-L290)

```diff
-       return (0, ZO.jsxs)("div", {
-         className: "MetaInventoryItem",
-         onClick: wO,
-         children: [hO && (0, ZO.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: nO("metaInventory:new")
-         }), (0, ZO.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, ZO.jsx)(fO.e, {
-             item: QO
-           }), yO.items.length > 1 && (0, ZO.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", yO.items.length]
-           })]
-         }), (0, ZO.jsxs)("div", {
-           ...(0, tO.gb)(),
- ... (28 more removed lines; see GitHub link above)
+       return arguments.length >= 4 && (sD.rank = FD, sD.order = kD), HD(DD, "border", sD, JD)
+     }
+     var lD = 65535;
+ 
+     function OD(DD, JD) {
+       if (JD.length > lD) {
+         let FD = function(DD) {
+           let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lD,
+             FD = [];
+           for (let kD = 0; kD < DD.length; kD += JD) {
+             let sD = DD.slice(kD, kD + JD);
+             FD.push(sD)
+           }
+           return FD
+         }(JD);
+         return DD(...FD.map((JD => DD(...JD))))
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L294-L306` → after: `L775-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L775-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L775-L788) · [Before (L294-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L294-L306)

```diff
-       let {
-         boost: yO
-       } = OO;
-       const {
-         t: EO
-       } = (0, BO.B)();
-       return (0, ZO.jsx)("span", {
-         className: "MetaInventorySectionNote",
-         children: EO("metaInventory:running", {
-           multiplier: yO.multiplier,
-           minutes: Math.max(1, Math.ceil(yO.endsInMs / 6e4))
-         })
-       })
+       let JD = DD.nodes().map((JD => {
+         let FD = DD.node(JD).rank;
+         return void 0 === FD ? Number.MIN_VALUE : FD
+       }));
+       return OD(Math.max, JD)
+     }
+ 
+     function XD(DD, JD) {
+       let FD = Date.now();
+       try {
+         return JD()
+       } finally {
+         console.log(DD + " time: " + (Date.now() - FD) + "ms")
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L310-L332` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L797) · [Before (L310-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L310-L332)

```diff
-       let {
-         title: yO,
-         stacks: EO,
-         busy: kO,
-         newIds: LO,
-         onAct: zO,
-         note: nO
-       } = OO;
-       return 0 === EO.length ? null : (0, ZO.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, ZO.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [yO, nO]
-         }), (0, ZO.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: EO.map((OO => (0, ZO.jsx)(iO, {
- ... (7 more removed lines; see GitHub link above)
+       return DD + "" + ++WD
```

#### 24. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L335-L377` → after: `L800-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L800-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L800-L925) · [Before (L335-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L335-L377)

```diff
-     function uO() {
-       const {
-         t: OO
-       } = (0, BO.B)(), yO = (0, VO.useNavigatePreserveSearch)(), EO = (0, LO.s)(), {
-         userContext: DO,
-         isUserContextUpdating: UO
-       } = (0, wO.d)(), KO = (0, GO.E)(DO), cO = (0, GO.p)(), [FO, fO] = (0, kO.useState)(!1);
-       (0, kO.useEffect)((() => {
-         nO.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), (0, mO.b)()
-       }), [EO.key]);
-       const JO = () => {
-         const OO = (0, VO.getPreviousLocation)();
-         null === OO || OO.startsWith("/play") ? yO((0, zO.i)({
-           name: DO.getPlayerName()
- ... (27 more removed lines; see GitHub link above)
+     function DJ(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == JD && (JD = DD, DD = 0);
+       let kD = DD => DD < JD;
+       FD < 0 && (kD = DD => JD < DD);
+       let sD = [];
+       for (let UD = DD; kD(UD); UD += FD) sD.push(UD);
+       return sD
+     }
+ 
+     function JJ(DD, JD) {
+       let FD = {};
+       for (let kD of JD) void 0 !== DD[kD] && (FD[kD] = DD[kD]);
+       return FD
+     }
+ 
+ ... (110 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L379-L387` → after: `L927-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L927-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L927-L981) · [Before (L379-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L379-L387)

```diff
-             } : {
-               translationKey: `metaInventory:useError_${yO}`
-             })
-           } else {
-             const yO = await (0, GO.c)(DO, OO.id);
-             HO.k.showMessage("claimed" === yO ? {
-               translationKey: `metaInventory:goldClaimed_${OO.currency}`,
-               params: {
-                 amount: String(OO.amount)
+         }
+         return UD
+       }(FD.graph, FD.buckets, FD.zeroIdx).flatMap((JD => DD.outEdges(JD.v, JD.w) || []))
+     }
+ 
+     function jJ(DD, JD, FD, kD, sD) {
+       let UD = [],
+         xD = sD ? UD : void 0;
+       return (DD.inEdges(kD.v) || []).forEach((kD => {
+         let xD = DD.edge(kD),
+           dD = DD.node(kD.v);
+         sD && UD.push({
+           v: kD.v,
+           w: kD.w
+         }), dD.out -= xD, tJ(JD, FD, dD)
+       })), (DD.outEdges(kD.v) || []).forEach((kD => {
+ ... (39 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L389-L399` → after: `L983-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L983-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L983-L1085) · [Before (L389-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L389-L399)

```diff
-             } : {
-               translationKey: `metaInventory:claimError_${yO}`
-             })
-           }
-           fO(!1)
-         } else ! function(OO) {
-           RO.NotificationProvider.showCustomPopup({
-             body: yO => (0, ZO.jsx)(vO, {
-               item: OO,
-               close: yO
-             })
+               return sD(JD)
+             }(DD, sD.w, sD) ? FD.push(sD) : xD(sD.w)
+           })), delete kD[UD])
+         }
+         let dD = UD;
+         return JD && "function" == typeof JD.node && (dD = xD), DD.sources().forEach(dD), DD.nodes().forEach(dD), FD
+       }(DD, null != JD ? JD : null)).forEach((JD => {
+         let FD = DD.edge(JD);
+         DD.removeEdge(JD), FD.forwardName = JD.name, FD.reversed = !0, DD.setEdge(JD.w, JD.v, FD, AD("rev"))
+       }))
+     }
+ 
+     function yJ(DD) {
+       DD.graph().dummyChains = [], DD.edges().forEach((JD => function(DD, JD) {
+         let FD, kD, sD, UD = JD.v,
+           xD = DD.node(UD).rank,
+ ... (87 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L401-L415` → after: `L1087-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1087-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L1087-L1207) · [Before (L401-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L401-L415)

```diff
-         }(OO)
-       }, qO = OO => {
-         uO(OO)
-       }, xO = null === KO ? [] : (0, jO.b)(KO.items), NO = function() {
-         for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
-         return xO.filter((OO => yO.includes(OO.items[0].kind)))
-       }, IO = null === KO && (!cO || UO), YO = null !== sO && void 0 !== sO ? sO : oO;
-       return (0, ZO.jsxs)("div", {
-         className: "MetaInventoryPage",
-         children: [(0, ZO.jsx)("div", {
-           className: "MetaInventoryPageBackground",
-           children: (0, ZO.jsx)("div", {
-             className: "MetaInventoryPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${dO})`
+         })), JD
+       }(DD), hJ(DD);
+       let JD, FD, kD = GJ(DD);
+       for (ZJ(kD), cJ(kD, DD); JD = bJ(kD);) FD = TJ(kD, DD, JD), iJ(kD, DD, JD, FD)
+     }
+ 
+     function cJ(DD, JD) {
+       let FD = nJ(DD, DD.nodes());
+       FD = FD.slice(0, FD.length - 1), FD.forEach((FD => function(DD, JD, FD) {
+         let kD = DD.node(FD).parent,
+           sD = DD.edge(FD, kD);
+         sD.cutvalue = CJ(DD, JD, FD)
+       }(DD, JD, FD)))
+     }
+ 
+     function CJ(DD, JD, FD) {
+ ... (105 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L417-L481` → after: `L1209-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1209-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L1209-L1307) · [Before (L417-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L417-L481)

```diff
-           })
-         }), (0, ZO.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, ZO.jsx)(tO.c, {
-             onClick: JO,
-             children: OO("general:back")
-           })
-         }), (0, ZO.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, ZO.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, ZO.jsx)(bO.d, {}), OO("metaInventory:title")]
-           }), IO && (0, ZO.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, ZO.jsx)(hO.d, {})
-           }), null === KO && !IO && (0, ZO.jsxs)("div", {
- ... (49 more removed lines; see GitHub link above)
+           }
+           return DD.children(kJ).forEach(kD), JD
+         }(DD),
+         FD = DD.graph();
+       if (!Array.isArray(FD.dummyChains)) return;
+       FD.dummyChains.forEach((FD => {
+         let kD = DD.node(FD),
+           sD = kD.edgeObj,
+           UD = function(DD, JD, FD, kD) {
+             let sD, UD = [],
+               xD = [],
+               dD = Math.min(JD[FD].low, JD[kD].low),
+               uD = Math.max(JD[FD].lim, JD[kD].lim);
+             sD = FD;
+             do {
+               sD = DD.parent(sD), UD.push(sD)
+ ... (83 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L484-L516` → after: `L1310-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1310-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L1310-L1331) · [Before (L484-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L484-L516)

```diff
-   },
-   9060: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => QO,
-       e: () => HO
-     });
-     var kO = EO(58),
-       LO = EO(399),
-       zO = EO(1235),
-       nO = EO(1245),
-       dO = EO(1631),
-       BO = EO(4976);
- 
-     function HO() {
-       const OO = (0, zO.h)();
-       if (function() {
- ... (17 more removed lines; see GitHub link above)
+     var RJ = function(DD) {
+       DD.children(kJ).forEach((function JD(FD) {
+         let kD = DD.children(FD),
+           sD = DD.node(FD);
+         if (kD.length && kD.forEach(JD), sD && Object.hasOwn(sD, "minRank")) {
+           sD.borderLeft = [], sD.borderRight = [];
+           for (let JD = sD.minRank, kD = sD.maxRank + 1; JD < kD; ++JD) HJ(DD, "borderLeft", "_bl", FD, sD, JD), HJ(DD, "borderRight", "_br", FD, sD, JD)
+         }
+       }))
+     };
+ 
+     function HJ(DD, JD, FD, kD, sD, UD) {
+       let xD = {
+           width: 0,
+           height: 0,
+           rank: UD,
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L519-L520` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L1334) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L519-L520)

```diff
-   },
-   9069: (OO, yO, EO) => {
+ 
```

#### 31. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L522-L528` → after: `L1336-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1336-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L1336-L1501) · [Before (L522-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L522-L528)

```diff
-       switch (OO.kind) {
-         case "giftVoucher":
-           return `voucher:${OO.pack}`;
-         case "xpBoost":
-           return `boost:${OO.multiplier}:${OO.minutes}`;
-         case "gameGold":
-           return `gold:${OO.currency}:${OO.amount}`
+       var JD;
+       let FD = null == (JD = DD.graph().rankdir) ? void 0 : JD.toLowerCase();
+       ("bt" === FD || "rl" === FD) && function(DD) {
+         DD.nodes().forEach((JD => PJ(DD.node(JD)))), DD.edges().forEach((JD => {
+           var FD;
+           let kD = DD.edge(JD);
+           null == (FD = kD.points) || FD.forEach(PJ), Object.hasOwn(kD, "y") && PJ(kD)
+         }))
+       }(DD), ("lr" === FD || "rl" === FD) && (function(DD) {
+         DD.nodes().forEach((JD => lJ(DD.node(JD)))), DD.edges().forEach((JD => {
+           var FD;
+           let kD = DD.edge(JD);
+           null == (FD = kD.points) || FD.forEach(lJ), Object.hasOwn(kD, "x") && lJ(kD)
+         }))
+       }(DD), gJ(DD))
+     }
+ ... (150 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L533-L537` → after: `L1645-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1645-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L1645-L1658) · [Before (L533-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L533-L537)

```diff
-       const yO = new Map;
-       for (const LO of OO) {
-         var EO;
-         const OO = kO(LO);
-         yO.set(OO, [...null !== (EO = yO.get(OO)) && void 0 !== EO ? EO : [], LO])
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof JD.customOrder) return void JD.customOrder(DD, FF);
+       let kD = QD(DD),
+         sD = kF(DD, DJ(1, kD + 1), "inEdges"),
+         UD = kF(DD, DJ(kD - 1, -1, -1), "outEdges"),
+         xD = OJ(DD, FD);
+       if (UF(DD, xD), JD.disableOptimalOrderHeuristic) return;
+       let dD, uD = Number.POSITIVE_INFINITY,
+         pD = JD.constraints || [];
+       for (let zD = 0, jD = 0; jD < 4; ++zD, ++jD) {
+         sF(zD % 2 ? sD : UD, zD % 4 >= 2, pD, FD), xD = vD(DD);
+         let JD = QJ(DD, xD);
+         JD < uD ? (jD = 0, dD = Object.assign({}, xD), uD = JD) : JD === uD && (dD = structuredClone(xD))
```

#### 33. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L539-L543` → after: `L1660-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1660-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L1660-L1954) · [Before (L539-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L539-L543)

```diff
-       return [...yO.entries()].map((OO => {
-         let [yO, EO] = OO;
-         return {
-           key: yO,
-           items: [...EO].sort(((OO, yO) => {
+       UF(DD, dD)
+     }
+ 
+     function kF(DD, JD, FD) {
+       let kD = new Map,
+         sD = (DD, JD) => {
+           kD.has(DD) || kD.set(DD, []), kD.get(DD).push(JD)
+         };
+       for (let UD of DD.nodes()) {
+         let JD = DD.node(UD);
+         if ("number" == typeof JD.rank && sD(JD.rank, UD), "number" == typeof JD.minRank && "number" == typeof JD.maxRank)
+           for (let DD = JD.minRank; DD <= JD.maxRank; DD++) DD !== JD.rank && sD(DD, UD)
+       }
+       return JD.map((function(JD) {
+         return JF(DD, JD, FD, kD.get(JD) || [])
+       }))
+ ... (279 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L545` → after: `L1956-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L1956-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L1956-L2151) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L545)

```diff
-             return (null !== (EO = OO.expiresAt) && void 0 !== EO ? EO : 1 / 0) - (null !== (kO = yO.expiresAt) && void 0 !== kO ? kO : 1 / 0) || OO.createdAt - yO.createdAt
+             if (JD) {
+               let FD = JD.toLowerCase(),
+                 sD = DD[FD];
+               if (sD && void 0 !== sD[kD]) return sD[kD]
+             }
+             let xD = Object.values(DD).map((DD => {
+               let JD = DD[kD];
+               return void 0 !== JD ? JD : 0
+             })).sort(((DD, JD) => DD - JD));
+             return ((null != (sD = xD[1]) ? sD : 0) + (null != (UD = xD[2]) ? UD : 0)) / 2
+           })) : {}
+         }(UD, DD.graph().align)
+     }
+ 
+     function zF(DD, JD, FD) {
+       var kD;
+ ... (180 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L550-L556` → after: `L2218-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2218-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/161.js#L2218-L2596) · [Before (L550-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/161.js#L550-L556)

```diff
-     EO.d(yO, {
-       b: () => LO
-     })
-   },
-   9043: () => {},
-   9052: OO => {
-     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+ 
+     function rF(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       var sD, UD;
+       let xD = !1 !== (null == FD ? void 0 : FD.useDynamic),
+         dD = xD && null != (sD = null == kD ? void 0 : kD.graph) ? sD : null,
+         uD = xD && null != (UD = null == kD ? void 0 : kD.rawNodes) ? UD : null;
+       JD("    makeSpaceForEdgeLabels", (() => function(DD) {
+         let JD = DD.graph();
+         JD.ranksep /= 2, DD.edges().forEach((FD => {
+           var kD;
+           let sD = DD.edge(FD);
+           sD.minlen *= 2, "c" !== (null != (kD = sD.labelpos) ? kD : "r").toLowerCase() && ("TB" === JD.rankdir || "BT" === JD.rankdir ? sD.width += sD.labeloffset : sD.height += sD.labeloffset)
+         }))
+       }(DD))), JD("    removeSelfEdges", (() => function(DD) {
+         DD.edges().forEach((JD => {
+ ... (363 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4-L25` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L4-L28) · [Before (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L4-L25)

```diff
-   9055: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => dO,
-       h: () => BO
-     });
-     var kO = EO(4684),
-       LO = EO(3871),
-       zO = EO(4849),
-       nO = EO(1265);
- 
-     function dO(OO) {
-       let {
-         item: yO
-       } = OO;
-       if ("giftVoucher" === yO.kind) {
-         const OO = (0, kO.c)(yO.pack);
- ... (6 more removed lines; see GitHub link above)
+     9281: (DD, JD, FD) => {
+       FD.d(JD, {
+         A: () => hD,
+         D: () => TD,
+         c: () => ED,
+         f: () => pD,
+         j: () => tD,
+         l: () => CD,
+         m: () => RD,
+         p: () => GD,
+         t: () => jD,
+         x: () => uD
+       });
+       var kD = FD(9217),
+         sD = FD(9289);
+       const UD = {
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L27-L38` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L30-L44) · [Before (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L27-L38)

```diff
-       const EO = function(OO) {
-         switch (OO.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: OO.multiplier
-             };
-           case "gameGold":
-             return {
-               kind: "gameCurrency", currency: OO.currency, amount: OO.amount
-             };
-           default:
-             return null
+ 
+       function uD(DD, JD) {
+         const FD = [];
+         let kD = 0,
+           sD = null,
+           UD = JD;
+         for (let xD = JD; xD < DD.length; xD++) {
+           const JD = DD[xD];
+           if (null !== sD) "\\" === JD ? xD++ : JD === sD && (sD = null);
+           else if ('"' === JD || "'" === JD || "`" === JD) sD = JD;
+           else if ("([{".includes(JD)) kD++;
+           else if (")]}".includes(JD)) {
+             if (0 === kD) return FD.push(DD.slice(UD, xD).trim()), FD;
+             kD--
+           } else "," === JD && 0 === kD && (FD.push(DD.slice(UD, xD).trim()), UD = xD + 1)
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L40-L65` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L46) · [Before (L40-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L40-L65)

```diff
-       }(yO);
-       return null === EO ? null : (0, nO.jsx)(zO.b, {
-         reward: EO
-       })
-     }
- 
-     function BO(OO, yO) {
-       switch (OO.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, LO.f)(OO.pack), detail: yO("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: yO("metaInventory:xpBoostTitle", {
-               multiplier: OO.multiplier
- ... (10 more removed lines; see GitHub link above)
+         return null
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L67-L77` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L48-L53) · [Before (L67-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L67-L77)

```diff
-     }
-   },
-   9069: (OO, yO, EO) => {
-     function kO(OO) {
-       switch (OO.kind) {
-         case "giftVoucher":
-           return `voucher:${OO.pack}`;
-         case "xpBoost":
-           return `boost:${OO.multiplier}:${OO.minutes}`;
-         case "gameGold":
-           return `gold:${OO.currency}:${OO.amount}`
+ 
+       function pD(DD, JD) {
+         var FD, kD, sD, UD;
+         const xD = null !== (FD = null !== (kD = null === (sD = /^\[\s*(.*?)\s*\]$/.exec(null !== DD && void 0 !== DD ? DD : "")) || void 0 === sD ? void 0 : sD[1]) && void 0 !== kD ? kD : DD) && void 0 !== FD ? FD : "",
+           dD = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(xD);
+         return null !== dD ? dD[2] : null !== (UD = JD.get(xD)) && void 0 !== UD ? UD : null
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L81-L86` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L56-L58) · [Before (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L81-L86)

```diff
-     function LO(OO) {
-       const yO = new Map;
-       for (const LO of OO) {
-         var EO;
-         const OO = kO(LO);
-         yO.set(OO, [...null !== (EO = yO.get(OO)) && void 0 !== EO ? EO : [], LO])
+       function zD(DD) {
+         const JD = /\bapi\.\w+\s*\(/.exec(DD);
+         return null === JD ? null : uD(DD, JD.index + JD[0].length)
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L88-L185` → after: `L60-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L60-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L60-L73) · [Before (L88-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L88-L185)

```diff
-       return [...yO.entries()].map((OO => {
-         let [yO, EO] = OO;
-         return {
-           key: yO,
-           items: [...EO].sort(((OO, yO) => {
-             var EO, kO;
-             return (null !== (EO = OO.expiresAt) && void 0 !== EO ? EO : 1 / 0) - (null !== (kO = yO.expiresAt) && void 0 !== kO ? kO : 1 / 0) || OO.createdAt - yO.createdAt
-           }))
-         }
-       }))
-     }
-     EO.d(yO, {
-       b: () => LO
-     })
-   },
-   40983: (OO, yO, EO) => {
- ... (82 more removed lines; see GitHub link above)
+ 
+       function jD(DD, JD, FD, kD) {
+         var sD, UD;
+         const xD = null === (sD = zD(JD)) || void 0 === sD ? void 0 : sD[0];
+         if (void 0 === DD || void 0 === xD) return !1;
+         if (DD.replace(/\s+/g, "") === xD.replace(/\s+/g, "")) return !0;
+         const dD = null === (UD = kD.callbacks.find((DD => {
+             let {
+               name: JD
+             } = DD;
+             return JD === FD
+           }))) || void 0 === UD ? void 0 : UD.params,
+           uD = (null !== dD && void 0 !== dD ? dD : []).filter((DD => null !== DD && /player|id$|^p$/i.test(DD)));
+         return void 0 !== dD && 1 === uD.length
```

#### 7. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L187-L225` → after: `L75-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L75-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L75-L112) · [Before (L187-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L187-L225)

```diff
-       return kO
-     }
-     const XO = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function aO(OO) {
-       return OO instanceof HTMLElement && void 0 !== OO.dataset.day ? {
-         element: OO,
-         day: Number(OO.dataset.day)
-       } : null
-     }
-     const CO = (0, kO.memo)((function(OO) {
-         var yO, EO, LO, nO;
- ... (23 more removed lines; see GitHub link above)
+ 
+       function tD(DD, JD, FD) {
+         let zD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === DD || null === JD || null === FD || void 0 === FD || DD.length > kD.u || /\breplace\b/i.test(JD)) return null;
+         const tD = new Set(FD.callbacks.map((DD => {
+             let {
+               name: JD
+             } = DD;
+             return JD
+           }))),
+           eD = [...JD.matchAll(sD.g)].map((DD => {
+             let [JD] = DD;
+             return JD
+           })).filter((DD => tD.has(DD)));
+         if (1 !== new Set(eD).size) return null;
+         const yD = eD[0],
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L227-L236` → after: `L114-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L114-L119) · [Before (L227-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L227-L236)

```diff
-         }), [dO, HO]), pO = (0, kO.useMemo)((() => new Set(null === tO || void 0 === tO ? void 0 : tO.savedPlayDays)), [null === tO || void 0 === tO ? void 0 : tO.savedPlayDays]), jO = (0, kO.useMemo)((() => new Set(null === tO || void 0 === tO ? void 0 : tO.frozenPlayDays)), [nu … [truncated]
-           if (!CO) return null;
-           const OO = function(OO, yO) {
-             let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-             for (let kO = yO - 1; kO >= yO - EO; kO--)
-               if (!OO.has(kO)) return OO.has(kO - 1) ? kO : null;
-             return null
-           }(new Set((0, TO.m)(dO)), JO);
-           return null !== OO && null !== wO && OO >= wO.first && OO <= wO.last ? null : OO
-         }), [CO, dO, JO, wO]), rO = null !== PO || null !== lO, [WO, AO] = (0, kO.useState)(0), eO = (0, kO.useMemo)((() => {
+           if (!xD.has(JD)) continue;
+           const fD = tD.flatMap((DD => {
+               const JD = pD(DD, hD);
+               return null === JD ? [] : [JD]
+             })),
+             nD = 0 === fD.length ? void 0 : (null !== (rD = FD.calls) && void 0 !== rD ? rD : []).find((DD => DD.name === JD && (0, sD.k)(DD.where) === yD && DD.strings.join("\n") === fD.join("\n") && (void 0 === DD.line || jD(tD[0], DD.line, yD, FD)) && (zD || void 0 === DD.line … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L238-L250` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L121-L124) · [Before (L238-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L238-L250)

```diff
-           const yO = null === wO ? null : null !== (OO = wO.endedAt) && void 0 !== OO ? OO : Date.now(),
-             EO = Math.max(Date.now() + gO, null === yO ? 0 : yO + 3e5);
-           return EO > Date.now() ? EO : null
-         }), [gO, wO, dO, WO]);
-         (0, kO.useEffect)((() => {
-           if (null === eO || !rO) return;
-           const OO = setTimeout((() => {
-             bO().finally((() => {
-               AO((OO => OO + 1))
-             }))
-           }), eO - Date.now());
-           return () => {
-             clearTimeout(OO)
+           if (void 0 !== nD) return {
+             where: nD.where,
+             line: null !== (LD = nD.line) && void 0 !== LD ? LD : null,
+             text: nD.strings.join(", ")
```

#### 10. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L462-L476` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L127) · [Before (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L462-L476)

```diff
-       },
-       rO = (Object.keys(PO), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);
- 
-     function WO(OO) {
-       if ("string" !== typeof OO) return null;
-       const yO = OO.indexOf(":"),
-         EO = OO.slice(0, yO),
-         kO = OO.slice(yO + 1);
-       return yO <= 0 || ! function(OO) {
-         return "string" === typeof OO && Object.prototype.hasOwnProperty.call(PO, OO)
-       }(EO) || ! function(OO) {
-         return "string" === typeof OO && rO.test(OO)
-       }(kO) ? null : {
-         family: EO,
-         month: kO
+         return null
```

#### 11. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L478-L515` → after: `L129-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L129-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L129-L151) · [Before (L478-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L478-L515)

```diff
-     }
- 
-     function AO(OO) {
-       return null !== WO(OO)
-     }
- 
-     function eO(OO) {
-       return PO[WO(OO).family]
-     }
- 
-     function SO(OO) {
-       const [yO, EO] = OO.split("-").map(Number);
-       return Date.UTC(yO, EO - 1, 1)
-     }
-     var MO = EO(1631),
-       Oy = EO(4668);
- ... (22 more removed lines; see GitHub link above)
+       const eD = /^\s*api\.\w+\s*\(/,
+         yD = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+       function hD(DD, JD, FD) {
+         if (null === DD || DD.length > kD.u) return null;
+         const sD = DD.split("\n"),
+           UD = [],
+           xD = [];
+         let dD = "";
+         for (const kD of sD) {
+           const DD = rD(kD) && !BD(dD) ? tD(kD, JD, FD) : null;
+           null !== DD && LD(kD, DD, FD) ? UD.push({
+             line: kD.trim(),
+             done: DD
+           }) : xD.push(kD), "" === kD.trim() || /^\s*\/\//.test(kD) || (dD = kD)
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L517-L565` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L153-L158) · [Before (L517-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L517-L565)

```diff
-     }
- 
-     function ky(OO) {
-       var yO;
-       let {
-         profileTags: EO
-       } = OO;
-       const {
-         t: kO
-       } = (0, DO.B)(), LO = Ey(), zO = null !== (yO = null === EO || void 0 === EO ? void 0 : EO.tags.filter(AO)) && void 0 !== yO ? yO : [];
-       return EO && 0 !== zO.length ? (0, oO.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, oO.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: kO("homePage:profileTagsTitle")
-         }), (0, oO.jsx)("div", {
- ... (33 more removed lines; see GitHub link above)
+ 
+       function rD(DD) {
+         const JD = eD.exec(DD);
+         if (null === JD) return !1;
+         const FD = GD(DD, JD[0].length);
+         return null !== FD && /^\s*;?\s*(?:\/\/.*)?$/.test(DD.slice(FD + 1))
```

#### 13. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L567-L643` → after: `L160-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L160-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L160-L196) · [Before (L567-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L567-L643)

```diff
-     };
- 
-     function zy(OO) {
-       let {
-         tag: yO,
-         holders: EO,
-         detail: kO
-       } = OO;
-       const {
-         t: LO
-       } = (0, DO.B)(), zO = Ey(), {
-         rarity: nO,
-         descriptionKey: dO
-       } = eO(yO), BO = function(OO) {
-         const {
-           t: yO
- ... (61 more removed lines; see GitHub link above)
+ 
+       function GD(DD, JD) {
+         let FD = 0,
+           kD = null;
+         for (let sD = JD; sD < DD.length; sD++) {
+           const JD = DD[sD];
+           if (null !== kD) "\\" === JD ? sD++ : JD === kD && (kD = null);
+           else if ('"' === JD || "'" === JD || "`" === JD) kD = JD;
+           else if ("([{".includes(JD)) FD++;
+           else if (")]}".includes(JD)) {
+             if (0 === FD) return sD;
+             FD--
+           }
+         }
+         return null
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L645-L696` → after: `L198-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L198-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L198-L210) · [Before (L645-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L645-L696)

```diff
-             return (0, oO.jsxs)("div", {
-               className: "PlayerProfilePrivacySection",
-               children: [(0, oO.jsx)("div", {
-                 className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-                 children: LO(hy[OO])
-               }), (0, oO.jsx)(Hy.c, {
-                 options: nO,
-                 value: null !== (yO = null === zO || void 0 === zO ? void 0 : zO[OO]) && void 0 !== yO ? yO : null,
-                 onChange: yO => {
-                   EO(OO, yO)
-                 },
-                 ariaLabel: LO(hy[OO])
-               })]
-             }, OO)
-           }))
-         })]
- ... (36 more removed lines; see GitHub link above)
+             return null !== (JD = pD(DD, FD)) && void 0 !== JD ? JD : DD.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let zD = 1; zD < Math.max(DD.length, xD.length); zD++) {
+           var jD, tD;
+           const JD = null !== (jD = DD[zD]) && void 0 !== jD ? jD : dD[zD],
+             kD = null !== (tD = xD[zD]) && void 0 !== tD ? tD : dD[zD];
+           if (void 0 === JD || void 0 === kD) return !1;
+           if ((!UD || null === pD(JD, FD)) && uD(JD) !== uD(kD)) return !1
+         }
+         return !0
+       }
+       const fD = {
+           giveItem: [void 0, void 0, "1"]
```

#### 15. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L698-L799` → after: `L212-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L212-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L212-L230) · [Before (L698-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L698-L799)

```diff
-         children: [(0, oO.jsx)("span", {
-           className: "PlayerProfilePrivacyRowIcon",
-           children: (0, oO.jsx)(jO.c, {
-             name: "lock"
-           })
-         }), (0, oO.jsxs)("span", {
-           className: "PlayerProfilePrivacyRowText",
-           children: [(0, oO.jsx)("span", {
-             className: "PlayerProfilePrivacyRowTitle SmallTextBold",
-             children: LO("homePage:profilePrivacy")
-           }), (0, oO.jsx)("span", {
-             className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
-             children: LO("homePage:profilePrivacyRowSubtitle")
-           })]
-         }), (0, oO.jsx)(jO.c, {
-           name: "caret-right",
- ... (86 more removed lines; see GitHub link above)
+         nD = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         qD = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         ID = /`([^`\n]+)`/g,
+         cD = 1e3;
+ 
+       function CD(DD, JD) {
+         if (null === JD || void 0 === JD || DD.length > cD || !DD.includes("api.")) return null;
+         const FD = new Set([...DD.matchAll(sD.g)].map((DD => {
+           let [JD] = DD;
+           return JD
+         })));
+         if (FD.size > 1 || 0 === FD.size && !qD.test(DD)) return null;
+         const kD = 1 === FD.size ? [...FD][0] : "onPlayerJoin",
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L801-L810` → after: `L232-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L232-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L232-L237) · [Before (L801-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L801-L810)

```diff
-             const zO = (null === (kO = VO.current) || void 0 === kO ? void 0 : kO.userContext) === OO ? VO.current.bySection : {};
-             VO.current = {
-               userContext: OO,
-               bySection: {
-                 ...zO,
-                 [yO]: EO
-               }
-             }, nO() && LO()
-           }), (EO => {
-             if (console.error("Failed to set profile visibility", yO, EO), nO()) {
+             const FD = DD[1],
+               jD = Object.hasOwn(nD, FD) ? nD[FD] : void 0,
+               tD = void 0 === jD ? null : uD(zD, DD.index + DD[0].length),
+               eD = null === tD || void 0 === jD ? null : pD(tD[jD], UD);
+             if (null === eD) continue;
+             const yD = (null !== (xD = JD.calls) && void 0 !== xD ? xD : []).find((DD => {
```

#### 17. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L812-L821` → after: `L239-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L239-L245) · [Before (L812-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L812-L821)

```diff
-               if (gO.current) wO(OO, yO, (() => {
-                 var EO;
-                 return (null === (EO = VO.current) || void 0 === EO ? void 0 : EO.userContext) === OO ? VO.current.bySection[yO] : void 0
-               })()), MO.NotificationProvider.showAlertPopup({
-                 title: null !== (kO = null === EO || void 0 === EO ? void 0 : EO.errorMessageForUser) && void 0 !== kO ? kO : "general:error",
-                 confirmText: "general:ok"
-               });
-               LO().then((EO => {
-                 EO && gO.current && nO() && wO(OO, yO, void 0)
-               }))
+               return DD.name === FD && (0, sD.k)(DD.where) === kD && (null === (JD = DD.strings[0]) || void 0 === JD ? void 0 : JD.trim().toLowerCase()) === eD.trim().toLowerCase()
+             }));
+             var dD;
+             if (void 0 !== yD) return {
+               where: yD.where,
+               line: null !== (dD = yD.line) && void 0 !== dD ? dD : null,
+               text: yD.strings[0]
```

#### 18. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L823-L835` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L247-L248) · [Before (L823-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L823-L835)

```diff
-           }))
-         }), [OO, LO, wO]);
-       return {
-         privacy: (0, kO.useMemo)((() => {
-           if (null === EO) return null;
-           const yO = {
-               ...EO
-             },
-             kO = (null === zO || void 0 === zO ? void 0 : zO.userContext) === OO ? zO.bySection : {};
-           for (const [OO, EO] of Object.entries(kO)) void 0 !== EO && (yO[OO] = EO);
-           return yO
-         }), [EO, zO, OO]),
-         setVisibility: bO
+           }
+         return null
```

#### 19. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L837-L864` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L250-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L250-L278) · [Before (L837-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L837-L864)

```diff
-     }
-     var Fy = EO(6423),
-       fy = EO(1235),
-       Gy = EO(2436),
-       Zy = EO(4802),
-       vy = EO(2492),
-       Jy = EO(6127),
-       py = EO(92),
-       my = EO(6534),
-       jy = EO(1238);
-     const sy = [vO],
-       oy = (0, RO.b)() ? (0, kO.lazy)((() => jy.b ? Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(337), EO.e(335), EO.e(186)]).then((() => EO(54340))) : Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(337), EO.e(345), EO.e(209)]).then((() => EO(54360 … [truncated]
- 
-     function iy(OO) {
-       var yO;
-       let {
- ... (12 more removed lines; see GitHub link above)
+       const ZD = 4,
+         VD = 2,
+         bD = 50;
+ 
+       function TD(DD) {
+         var JD, FD;
+         if (null === DD || void 0 === DD) return null;
+         const kD = (null !== (JD = DD.calls) && void 0 !== JD ? JD : []).flatMap((DD => {
+             let {
+               name: JD,
+               strings: FD,
+               where: kD
+             } = DD;
+             return "onPlayerJoin" !== (0, sD.k)(kD) || void 0 === FD[0] ? [] : "giveItem" === JD ? [FD[0]] : "applyEffect" === JD ? [`the ${FD[0]} effect`] : []
+           })),
+           UD = (null !== (FD = DD.messages) && void 0 !== FD ? FD : []).filter((DD => {
+ ... (13 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L866-L932` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L280-L281) · [Before (L866-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L866-L932)

```diff
-       let dO = kO("homePage:profileUnknown");
-       EO.accountCreatedAt && (dO = new Date(EO.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
-       const BO = null !== (yO = EO.matchesPlayed) && void 0 !== yO ? yO : 0;
-       return (0, oO.jsxs)("div", {
-         className: "PlayerProfileStats",
-         children: [!0 !== EO.timePlayedHidden && (0, oO.jsx)(iO, {
-           tone: "indigo",
-           icon: "hourglass",
-           label: kO("homePage:profileTimePlayed"),
-           value: (0, Zy.c)(EO.totalPlayMinutes)
-         }), (0, oO.jsx)(iO, {
-           tone: "teal",
- ... (51 more removed lines; see GitHub link above)
+ 
+       function iD(DD) {
```

#### 21. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L934-L972` → after: `L283-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L283-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L283-L320) · [Before (L934-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L934-L972)

```diff
-         if (XO) return;
-         if (!qO) return void MO({
-           status: "notFound",
-           playerKey: xO
-         });
-         const yO = "urlId" in qO && (null === (OO = PO.current) || void 0 === OO ? void 0 : OO.urlId) === qO.urlId && rO.current === YO;
-         if (yO && WO.current) return;
-         const EO = yO ? null : ZO.b.peek(YO, qO);
-         let kO = !1;
-         const LO = OO => "loaded" === OO.status && (OO.playerKey === xO || "urlId" in qO && OO.profile.urlId === qO.urlId);
-         return EO ? (rO.current = YO, WO.current = !1, MO({
-           status: "loaded",
-           profile: EO,
-           playerKey: xO
-         }), ZO.b.invalidate(qO)) : MO((OO => LO(OO) ? OO : {
-           status: "loading"
- ... (23 more removed lines; see GitHub link above)
+         return DD.length <= 1 ? null !== (JD = DD[0]) && void 0 !== JD ? JD : "" : `${DD.slice(0,-1).join(", ")} and ${DD[DD.length-1]}`
+       }
+       const mD = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function KD(DD) {
+         return new Set(DD.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((DD => "" === DD || mD.has(DD) ? [] : /^(?:minutes?|mins?)$/.test(DD) ? ["min"] : /^(?:seconds?|secs?)$/.test(DD) ? ["sec"] : [DD.length > 3 && DD … [truncated]
+       }
+ 
+       function ED(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const kD = KD(DD),
+           sD = KD(JD);
+         return kD.size >= 2 && kD.size >= FD * sD.size && [...kD].every((DD => sD.has(DD)))
+       }
+ 
+       function YD(DD) {
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L974-L982` → after: `L322-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L322-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L322-L335) · [Before (L974-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L974-L982)

```diff
-       }), [XO, xO, YO, Oy]);
-       const Ly = "loading" === SO.status || SO.playerKey === xO || "loaded" === SO.status && !!qO && "urlId" in qO && SO.profile.urlId === qO.urlId ? SO : {
-           status: "loading"
-         },
-         zy = "loaded" === Ly.status ? Ly.profile : null,
-         ny = "loading" === Ly.status ? null : function(OO) {
-           if ("loaded" === OO.status) {
-             const {
-               profile: yO
+         if (/\breplace\b/i.test(JD)) {
+           var GD, BD, LD;
+           const DD = null === (GD = /`([^`\n]+)`/.exec(JD)) || void 0 === GD || null === (BD = GD[1]) || void 0 === BD ? void 0 : BD.replace(/\s+/g, " ").trim(),
+             FD = void 0 === DD ? void 0 : yD.find((JD => void 0 !== JD.line && JD.line.replace(/\s+/g, " ").trim() === DD));
+           return void 0 !== FD && 1 === rD.length && YD(FD.line) === rD[0].name && ED(rD[0].text, FD.text, MD) && dD(rD[0].text) !== dD(FD.text) ? {
+             kind: "sameWords",
+             where: FD.where,
+             line: null !== (LD = FD.line) && void 0 !== LD ? LD : null,
+             text: FD.text
+           } : null
+         }
+         const SD = new Set(zD.callbacks.map((DD => {
+             let {
+               name: JD
```

#### 23. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L984-L989` → after: `L337-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L337-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L337-L348) · [Before (L984-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L984-L989)

```diff
-             return (0, HO.U)({
-               urlId: yO.urlId,
-               name: yO.player.name,
-               ranks: yO.player.ranks,
-               socialLinks: yO.socialLinks
-             })
+             return JD
+           }))),
+           fD = new Set([...JD.matchAll(sD.g)].map((DD => {
+             let [JD] = DD;
+             return JD
+           })).filter((DD => SD.has(DD))));
+         if (1 !== fD.size) return null;
+         const nD = [...fD][0],
+           qD = yD.filter((DD => (0, sD.k)(DD.where) === nD));
+         for (const {
+             name: kD,
+             text: sD
```

#### 24. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L991-L1022` → after: `L350-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L350-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L350-L357) · [Before (L991-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L991-L1022)

```diff
-           return "notFound" === OO.status ? (0, HO.$)() : null
-         }(Ly),
-         dy = null !== zy && void 0 !== zy && zy.urlId ? (0, nO.i)({
-           urlId: zy.urlId,
-           name: zy.player.name
-         }) : null;
-       (0, gO.e)(dy);
-       const By = null !== zy && void 0 !== zy && zy.player.cosmetics.profileEffect ? JO.c[zy.player.cosmetics.profileEffect] : void 0,
-         Hy = null !== zy && !XO && YO.getPlayerName().toLowerCase() === zy.player.name.toLowerCase(),
-         Qy = (0, vy.e)(null === zy || void 0 === zy ? void 0 : zy.player.name),
-         hy = Hy && YO.playerHasRank("youtuber");
-       PO.current = zy;
-       const Vy = (0, kO.useCallback)((() => {
-           if (!qO) return Promise.resolve(!1);
-           ZO.b.invalidate(qO);
-           const OO = ZO.b.get(YO, qO).then((yO => {
- ... (16 more removed lines; see GitHub link above)
+           of rD) {
+           const DD = qD.find((DD => YD(DD.line) === kD && ED(sD, DD.text) && dD(sD) !== dD(DD.text)));
+           var ID;
+           if (void 0 !== DD) return {
+             kind: "sameWords",
+             where: DD.where,
+             line: null !== (ID = DD.line) && void 0 !== ID ? ID : null,
+             text: DD.text
```

#### 25. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1024-L1033` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L359-L361) · [Before (L1024-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1024-L1033)

```diff
-         }(zy)), [zy]),
-         {
-           privacy: wy,
-           setVisibility: by
-         } = cy(YO, null !== (OO = null === zy || void 0 === zy ? void 0 : zy.player.name) && void 0 !== OO ? OO : null, gy, Vy),
-         Dy = (0, kO.useCallback)((OO => {
-           by("playDays", OO)
-         }), [by]);
-       (0, IO.j)(Hy ? zy : null, YO, Vy);
-       const Uy = (0, kO.useCallback)((() => {
+         }
+         const cD = qD.find((DD => void 0 !== DD.line && /\bapi\.sendMessage\b/.test(DD.line))),
+           CD = ND.test(`${null!==FD&&void 0!==FD?FD:""}\n${xD}`);
```

#### 26. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1035-L1042` → after: `L363-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L363-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L363-L372) · [Before (L1035-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1035-L1042)

```diff
-         const yO = PO.current;
-         return !(!yO || null === (OO = aO.current) || void 0 === OO || !OO.isReady()) && (aO.current.setAllCosmetics(yO.player.cosmetics), !0)
-       }), []);
-       return (0, kO.useEffect)((() => {
-         if (!zy) return;
-         let OO, yO = !1;
-         const EO = () => {
-           yO || Uy() || (OO = setTimeout(EO, 100))
+         if ("onPlayerJoin" === nD && void 0 !== cD && CD && rD.some((DD => {
+             let {
+               name: JD
+             } = DD;
+             return "sendMessage" === JD
+           }))) return {
+           kind: "secondMessage",
+           where: cD.where,
+           line: null !== (ZD = cD.line) && void 0 !== ZD ? ZD : null,
+           text: cD.text
```

#### 27. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1044-L1217` → after: `L374-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L374-L379) · [Before (L1044-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1044-L1217)

```diff
-         return EO(), () => {
-           yO = !0, clearTimeout(OO)
-         }
-       }), [zy, Uy]), (0, oO.jsxs)("div", {
-         className: mO()("PlayerProfile", {
-           PlayerProfilePortrait: sO
-         }),
-         children: [ny && (0, oO.jsx)(dO.d, {
-           meta: ny
-         }), (0, oO.jsxs)("div", {
-           className: "PlayerProfileBackgroundContainer",
-           children: [By && (0, oO.jsx)(By, {}), !By && (0, oO.jsx)("div", {
-             className: "PlayerProfileBackground",
-             style: {
-               backgroundImage: `url(${eO.current})`
-             }
- ... (158 more removed lines; see GitHub link above)
+         const VD = (null !== (eD = zD.calls) && void 0 !== eD ? eD : []).filter((DD => "giveItem" === DD.name && (0, sD.k)(DD.where) === nD && void 0 !== DD.strings[0]));
+         return aD.test(null !== FD && void 0 !== FD ? FD : "") && DD.split("\n").some((DD => /\bapi\.giveItem\s*\(/.test(DD) && null !== tD(DD, JD, zD, !0))) && VD.length > 0 ? {
+           kind: "gives",
+           where: nD,
+           items: [...new Set(VD.map((DD => DD.strings[0])))]
+         } : null
```

#### 28. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1219-L1252` → after: `L381-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L381-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L381-L415) · [Before (L1219-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1219-L1252)

```diff
-     };
- 
-     function wO(OO) {
-       let {
-         platform: yO
-       } = OO;
-       const EO = "youtube" === yO;
-       return (0, tO.jsxs)("span", {
-         className: LO()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: EO
-         }),
-         children: [EO && (0, tO.jsx)(hO.d, {
-           variant: "white"
-         }), !EO && (0, tO.jsx)(dO.c, {
-           name: gO[yO].icon,
-           kit: "brands"
- ... (18 more removed lines; see GitHub link above)
+ 
+       function HD(DD) {
+         return new Map(DD.flatMap((DD => {
+           var JD;
+           let {
+             name: FD,
+             value: kD
+           } = DD;
+           const sD = null === (JD = /^(["'`])(.*)\1$/.exec(kD)) || void 0 === JD ? void 0 : JD[2];
+           return void 0 === sD ? [] : [
+             [FD, sD]
+           ]
+         })))
+       }
+     },
+     9289: (DD, JD, FD) => {
+ ... (19 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1254-L1277` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L417-L423) · [Before (L1254-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1254-L1277)

```diff
-         if (!LO || !hO) return;
-         QO.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: DO.name
-             }
-           },
-           prefixText: zO.s[yO],
-           placeholderText: "playBloxd",
-           initialValue: null !== (OO = null === EO || void 0 === EO ? void 0 : EO.handle) && void 0 !== OO ? OO : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: EO ? "general:remove" : void 0
-         }).getResult().then((async OO => {
-           if ("notificationTornDown" !== OO && null !== OO) try {
- ... (8 more removed lines; see GitHub link above)
+         const FD = DD.trim(),
+           kD = null === (JD = /^\((.*)\)$/.exec(FD)) || void 0 === JD ? void 0 : JD[1];
+         if (void 0 === kD) return FD;
+         let sD = 0;
+         for (const UD of kD)
+           if (sD += "(" === UD ? 1 : ")" === UD ? -1 : 0, sD < 0) return FD;
+         return kD.trim()
```

#### 30. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1279-L1323` → after: `L425-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L425-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L425-L442) · [Before (L1279-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1279-L1323)

```diff
-       if (EO) {
-         const OO = `@${EO.handle}`;
-         return (0, tO.jsxs)(VO.b, {
-           as: "a",
-           level: 3,
-           interactive: !0,
-           className: "PlayerProfileSocialLink",
-           style: {
-             "--boxBackground": DO.color
-           },
-           href: EO.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, tO.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
-             children: [(0, tO.jsx)(wO, {
- ... (29 more removed lines; see GitHub link above)
+     },
+     9274: (DD, JD, FD) => {
+       FD.d(JD, {
+         c: () => cD,
+         f: () => CD
+       });
+       var kD = FD(9217),
+         sD = FD(7627);
+       const UD = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
+         xD = /(<=|>=|<|>)\s*$/,
+         dD = /^\s*(<=|>=|<|>)(?![<>=])/,
+         uD = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
+         pD = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
+         zD = 50,
+         jD = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1325-L1332` → after: `L444-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L444-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L444-L467) · [Before (L1325-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1325-L1332)

```diff
-       return (0, tO.jsxs)(VO.b, {
-         as: "button",
-         level: 3,
-         interactive: !0,
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           "--boxBackground": DO.color
+ 
+       function eD(DD, JD, FD) {
+         let kD = 0,
+           sD = JD;
+         for (; sD >= 0 && sD < DD.length; sD += FD) {
+           const JD = DD[sD],
+             UD = 1 === FD ? ")]}" : "([{";
+           if ((1 === FD ? "([{" : ")]}").includes(JD)) kD++;
+           else if (UD.includes(JD)) {
+             if (0 === kD) break;
+             kD--
+           } else if (0 === kD) {
+             const kD = 1 === FD ? DD.slice(sD, sD + 2) : DD.slice(sD - 1, sD + 1),
+               UD = ">" === JD && "=" === DD[sD - 1];
+             if ("&&" === kD || "||" === kD || "?:,;".includes(JD) || "=" === JD && "<=" !== kD && ">=" !== kD || UD) break;
+             if ("!" === JD && -1 === FD && "=" !== DD[sD + 1]) return null
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1334-L1336` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L469-L471) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1334-L1336)

```diff
-         ...(0, BO.gb)(),
-         onClick: () => {
-           UO()
+         hD = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
```

#### 33. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1338-L1393` → after: `L473-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L473-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L473-L480) · [Before (L1338-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1338-L1393)

```diff
-         children: [(0, tO.jsx)(wO, {
-           platform: yO
-         }), (0, tO.jsxs)("span", {
-           className: "PlayerProfileSocialLinkText",
-           children: [(0, tO.jsx)("span", {
-             className: "PlayerProfileSocialLinkName SmallTextBold",
-             children: DO.name
-           }), (0, tO.jsx)("span", {
-             className: "PlayerProfileSocialLinkCount SmallTextLight",
-             children: bO("homePage:profileSocialLinkAdd")
-           })]
-         }), (0, tO.jsx)(VO.b, {
-           as: "span",
-           level: 3,
-           className: "PlayerProfileSocialLinkEditButton",
-           children: (0, tO.jsx)(dO.c, {
- ... (40 more removed lines; see GitHub link above)
+         rD = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         GD = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function BD(DD) {
+         return DD.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
```

#### 34. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1395-L1399` → after: `L482-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L482-L491) · [Before (L1395-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1395-L1399)

```diff
-       set(OO) {
-         if (OO !== this.value) {
-           this.value = OO;
-           for (const OO of this.listeners) OO()
-         }
+ 
+       function LD(DD) {
+         const JD = BD(DD);
+         return /^(?:cost|price)$/.test(JD.at(-1)) ? {
+           bigger: "bigger = costs more",
+           smaller: "smaller = costs less"
+         } : /^(?:need|needed|required)$/.test(JD[0]) || /^(?:needed|required)$/.test(JD.at(-1)) ? {
+           bigger: "bigger = players need more",
+           smaller: "smaller = players need less"
+         } : null
```

#### 35. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1401-L1403` → after: `L493-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L493-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L493-L534) · [Before (L1401-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1401-L1403)

```diff
-       claim(OO) {
-         return this.set(OO), () => {
-           this.value === OO && this.set(null)
+       const SD = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
+       const fD = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         nD = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
+ 
+       function qD(DD, JD, FD) {
+         let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           xD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (JD.length > zD) return null;
+         if (kD) return {
+           hint: `a bigger ${DD} makes \`${JD}\` true later, so it lasts longer`,
+           ...yD
+         };
+         const dD = `a bigger ${DD} makes \`${JD}\` true ${FD?"more":"less"} often`,
+           uD = function(DD, JD, FD, kD) {
+ ... (26 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1406-L1407` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L537-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L537-L569) · [Before (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1406-L1407)

```diff
-       get() {
-         return this.value
+ 
+       function ID(DD, JD) {
+         const FD = (0, kD.h)(DD);
+         if (function(DD, JD) {
+             const FD = new RegExp(`^\\s*${(0,kD.h)(DD)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...JD.matchAll(/\bsetTimeout\s*\(/g)].some((DD => {
+               const kD = function(DD, JD) {
+                 let FD = 0,
+                   kD = null,
+                   sD = -1;
+                 for (let UD = JD; UD < DD.length; UD++) {
+                   const JD = DD[UD];
+                   if (null !== kD) "\\" === JD ? UD++ : JD === kD && (kD = null);
+                   else if ('"' === JD || "'" === JD || "`" === JD) kD = JD;
+                   else if ("([{".includes(JD)) FD++;
+                   else if (")]}".includes(JD)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1409-L1412` → after: `L571-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L571-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L571-L602) · [Before (L1409-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1409-L1412)

```diff
-       subscribe(OO) {
-         return this.listeners.add(OO), () => {
-           this.listeners.delete(OO)
-         }
+ 
+       function cD(DD, JD) {
+         var FD;
+         return null !== (FD = function(DD, JD, FD) {
+           const UD = `${(0,kD.h)(DD)}(?![\\w$])`,
+             zD = DD => (0, sD.g)(DD, new RegExp(UD), sD.q).length > 0;
+           for (const kD of (0, sD.g)(JD, new RegExp(UD, "g"), sD.q)) {
+             const UD = JD.slice(0, kD.index),
+               yD = JD.slice(kD.index + DD.length),
+               hD = (0, sD.g)(UD, xD, (0, sD.n)("<>=!"))[0];
+             if (void 0 !== hD && uD.test(yD)) {
+               const kD = hD[1],
+                 sD = eD(JD, UD.length - hD[0].length - 1, -1);
+               if (null !== sD && !zD(sD)) {
+                 const JD = kD.startsWith(">") && tD(DD) && jD.test(sD);
+                 return qD(DD, `${sD} ${kD} ${DD}`, kD.startsWith("<"), JD, sD, FD, SD.test(yD))
+ ... (16 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1414-L1429` → after: `L604-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L604-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/162.js#L604-L1193) · [Before (L1414-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/162.js#L1414-L1429)

```diff
-     }
- 
-     function zO(OO) {
-       const [yO, EO] = (0, kO.useState)((() => OO.get()));
-       return (0, kO.useEffect)((() => (EO(OO.get()), OO.subscribe((() => {
-         EO(OO.get())
-       })))), [OO]), yO
-     }
-   },
-   9043: () => {},
-   9052: OO => {
-     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
-   }
- };
- Object.freeze(modules);
- for (const OO in modules) Object.freeze(modules[OO]);
+     },
+     9265: (DD, JD, FD) => {
+         FD.d(JD, {
+           B: () => ED,
+           D: () => hD,
+           F: () => rD,
+           G: () => gD,
+           H: () => BD,
+           e: () => yD,
+           i: () => zD,
+           j: () => HD,
+           k: () => MD,
+           o: () => uD,
+           p: () => bD,
+           q: () => iD,
+           t: () => nD,
+ ... (574 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/163.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/163.js#L4-L6)

```diff
-   37667: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       MetaInventoryTutorial: () => mO
+   9263: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => kD
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L26-L28` → after: `L9-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L9-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/163.js#L9-L48) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/163.js#L26-L28)

```diff
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L30-L164` → after: `L50-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L50-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/163.js#L50-L177) · [Before (L30-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/163.js#L30-L164)

```diff
-       KO = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
-       cO = ".PauseMenuHub .PauseMenuSettings",
-       FO = DO.b ? ".EverythingMenuCloseButton" : ".EverythingMenuTabSettings",
-       fO = ".AccountSettingsViewProfile",
-       GO = '[data-menu-tab="account"]',
-       ZO = ".MenuBarTabsDropdown",
-       vO = "[data-meta-inventory-row]";
-     let JO = !1;
- 
-     function pO(OO) {
-       let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       for (const EO of document.querySelectorAll(OO)) {
-         const OO = EO.getBoundingClientRect(),
-           kO = OO.width > 0 && OO.height > 0 && (yO || OO.bottom > 0 && OO.right > 0 && OO.top < window.innerHeight && OO.left < window.innerWidth),
-           LO = "function" !== typeof EO.checkVisibility || EO.checkVisibility({
-             opacityProperty: !0,
- ... (119 more removed lines; see GitHub link above)
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+       survivalOnboarding: null,
+ ... (112 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L167` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/163.js#L180) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/163.js#L167)

```diff
-   9060: (OO, yO, EO) => {
+   9259: (DD, JD, FD) => {
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L557-L561` → after: `L184-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L184-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/163.js#L184-L188) · [Before (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/163.js#L557-L561)

```diff
-       l: () => dO,
-       p: () => oO,
-       t: () => vO,
-       u: () => FO,
-       x: () => sO
+       k: () => uD,
+       o: () => UD,
+       r: () => pD,
+       s: () => kD,
+       u: () => dD
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L563-L709` → after: `L190-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L190-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/163.js#L190-L212) · [Before (L563-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/163.js#L563-L709)

```diff
-     var kO = EO(32);
-     const LO = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       zO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       nO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       dO = zO.filter((OO => "docsButton" !== OO)),
-       BO = nO.filter((OO => "aiHelperButton" !== OO)),
-       HO = "codeEditorTutorials",
-       QO = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       hO = {
-         welcome: "welcomeComplete",
- ... (131 more removed lines; see GitHub link above)
+     let kD = function(DD) {
+         return DD[DD.DEFAULT = 0] = "DEFAULT", DD[DD.BOAT = 1] = "BOAT", DD[DD.GLIDER = 2] = "GLIDER", DD[DD.BALLOON = 3] = "BALLOON", DD[DD.SLEEPING = 4] = "SLEEPING", DD[DD.RIDING_MOB = 5] = "RIDING_MOB", DD[DD.CAR = 6] = "CAR", DD[DD.HOVERCRAFT = 7] = "HOVERCRAFT", DD
+       }({}),
+       sD = function(DD) {
+         return DD[DD.WOOD = 0] = "WOOD", DD[DD.OBSIDIAN = 1] = "OBSIDIAN", DD[DD.SPEED = 2] = "SPEED", DD
+       }({}),
+       UD = function(DD) {
+         return DD[DD.WOOD = 0] = "WOOD", DD[DD.IRON = 1] = "IRON", DD[DD.GOLD = 2] = "GOLD", DD[DD.DIAMOND = 3] = "DIAMOND", DD
+       }({}),
+       xD = function(DD) {
+         return DD[DD.YELLOW = 0] = "YELLOW", DD[DD.WHITE = 1] = "WHITE", DD[DD.RED = 2] = "RED", DD[DD.PURPLE = 3] = "PURPLE", DD[DD.PINK = 4] = "PINK", DD[DD.ORANGE = 5] = "ORANGE", DD[DD.MAGENTA = 6] = "MAGENTA", DD[DD.LIME = 7] = "LIME", DD[DD.LIGHT_GRAY = 8] = "LIGHT_GRAY", D … [truncated]
+       }({}),
+       dD = function(DD) {
+         return DD[DD.ROTATION_1 = 0] = "ROTATION_1", DD[DD.ROTATION_2 = 1] = "ROTATION_2", DD[DD.ROTATION_3 = 2] = "ROTATION_3", DD[DD.ROTATION_4 = 3] = "ROTATION_4", DD
+       }({}),
+       uD = function(DD) {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 165];
+ export const ids = [164, 268];
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   9087: (OO, yO, EO) => {
+   42150: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L34-L36` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L7) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L34-L36)

```diff
-       h: () => HO,
-       i: () => BO,
-       m: () => dO
+       h: () => ID
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L38-L47` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L9-L24) · [Before (L38-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L38-L47)

```diff
-     var kO = EO(1358),
-       LO = EO(9087),
-       zO = EO(1265);
-     const nO = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       dO = "https://openai.com/policies/terms-of-use/",
-       BO = "https://openai.com/policies/privacy-policy/",
-       HO = "https://openai.com/enterprise-privacy/",
-       QO = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function hO() {
+     FD(38623);
+     var kD = FD(66),
+       sD = FD(1855),
+       UD = FD(2711),
+       xD = FD(2772),
+       dD = FD(18),
+       uD = FD(4150),
+       pD = FD(42157),
+       zD = FD(42159),
+       jD = FD(38585),
+       tD = FD(38617),
+       eD = FD(38652),
+       yD = FD(38644);
+     var hD = FD(1349);
+     const rD = (0, kD.memo)((function() {
+       var DD;
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L49-L50` → after: `L26-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L26-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L26-L76) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L49-L50)

```diff
-         t: OO
-       } = (0, kO.B)();
+         isTouchScreen: JD,
+         clientEscMenuOptions: FD,
+         scriptedCameraFacing: UD,
+         crosshairShownOverride: rD,
+         crosshairGameView: BD
+       } = (0, dD.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), LD = (0, uD.n)("gunshotOrigin"), SD = (0, kD.useRef)(null), fD = (0, kD.useRef)(!1), [nD, qD] = (0, kD.useState)(GD);
+       (0, sD.f)("cameraZoomSet", qD), (0, kD.useEffect)((() => {
+         qD(GD())
+       }), []);
+       const cD = (0, xD.l)("heldItemAim"),
+         CD = (0, eD.k)(),
+         ZD = (0, uD.n)("_spectatorHud"),
+         bD = null !== (DD = null === ZD || void 0 === ZD ? void 0 : ZD.watchingId) && void 0 !== DD ? DD : null,
+         TD = !0 === (null === ZD || void 0 === ZD ? void 0 : ZD.close),
+         iD = null === ZD || void 0 === ZD ? void 0 : ZD.viewedCrosshair,
+         mD = null === ZD || void 0 === ZD ? void 0 : ZD.holdsGun,
+ ... (35 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L52-L57` → after: `L78-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L78-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L78-L86) · [Before (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L52-L57)

```diff
-         children: [OO("aiHelperSafetyCheck:notice"), " ", (0, zO.jsx)(LO.e, {
-           href: HO,
-           children: OO("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, zO.jsx)(LO.e, {
-           href: QO,
-           children: OO("aiHelperSafetyCheck:privacyPolicy")
+         children: [ED && (0, hD.jsx)(VD, {
+           custom: YD.forGuns && "shapes" === YD.style ? YD : null,
+           touch: JD,
+           watched: null !== KD
+         }), !ED && (0, hD.jsx)(tD.e, {
+           settings: YD,
+           touch: JD,
+           pressRef: SD,
+           pressed: "shapes" === YD.style ? aD : fD.current
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L60` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L89) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L60)

```diff
-     }
+     }));
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L63-L71` → after: `L92-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L92-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L92-L114) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L63-L71)

```diff
-       const {
-         t: OO
-       } = (0, kO.B)();
-       return (0, zO.jsxs)(zO.Fragment, {
-         children: [OO("superBotXd:deepSeekNotice"), " ", (0, zO.jsx)(LO.e, {
-           href: nO,
-           children: OO("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       return UD.gameBridge.lookup("cameraZoom", null)
+     }
+     const BD = [{
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }],
+       LD = {
+         current: null
+       },
+       SD = {
+         current: null
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L75-L86` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L118) · [Before (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L75-L86)

```diff
-       const {
-         t: OO
-       } = (0, kO.B)();
-       return (0, zO.jsxs)(zO.Fragment, {
-         children: [OO("aiHelperChatGpt:notice"), " ", (0, zO.jsx)(LO.e, {
-           href: dO,
-           children: OO("aiHelperChatGpt:terms")
-         }), " ", (0, zO.jsx)(LO.e, {
-           href: BO,
-           children: OO("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+       return qD ? 0 : nD
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L108-L223` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L122) · [Before (L108-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: yO
-       } = OO;
-       return (0, wO.jsxs)(wO.Fragment, {
-         children: [(0, wO.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, wO.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, wO.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, wO.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, wO.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, wO.jsxs)("table", {
-           children: [(0, wO.jsxs)("tr", {
- ... (100 more removed lines; see GitHub link above)
+       return ((0, pD.f)(DD) - (0, pD.f)(0)) * window.innerHeight / 100
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L227-L585` → after: `L126-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L126-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L126-L131) · [Before (L227-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: yO
-       } = OO;
-       return (0, wO.jsxs)(wO.Fragment, {
-         children: [(0, wO.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, wO.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, wO.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, wO.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, wO.jsxs)("table", {
-           children: [(0, wO.jsxs)("tr", {
-             children: [(0, wO.jsx)("td", {
-               children: (0, wO.jsx)("p", {
- ... (343 more removed lines; see GitHub link above)
+       var JD;
+       if (null === (JD = SD.current) || void 0 === JD || JD.call(SD, CD(DD)), BD[0].current) {
+         const JD = `${(0,pD.f)(DD)}vh`;
+         BD[0].current.style.transform = `translateX(calc(0px - ${JD}))`, BD[1].current.style.transform = `translateX(calc(0px + ${JD}))`, BD[2].current.style.transform = `translateY(calc(0px - ${JD}))`, BD[3].current.style.transform = `translateY(calc(0px + ${JD}))`
+       }
+       LD.current && (LD.current.style.filter = `blur(${Math.round(DD/10)}px)`)
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L591` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L136-L138) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L591)

```diff
-         allowsPersonalizedAds: yO
+         custom: JD,
+         touch: FD,
+         watched: UD
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L593-L1035` → after: `L140-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L140-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L140-L165) · [Before (L593-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L593-L1035)

```diff
-       return (0, wO.jsxs)(wO.Fragment, {
-         children: [(0, wO.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, wO.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, wO.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, wO.jsxs)("table", {
-           children: [(0, wO.jsxs)("tr", {
-             children: [(0, wO.jsx)("td", {
-               children: (0, wO.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, wO.jsx)("td", {
-               children: (0, wO.jsx)("p", {
-                 children: "What They Collect"
- ... (427 more removed lines; see GitHub link above)
+       const xD = (0, sD.i)("aimingOverlay", "none"),
+         dD = "1.2vh",
+         uD = "0.3vh";
+       (0, kD.useEffect)((() => {
+         fD && !qD && ZD(fD)
+       }), []);
+       const pD = (0, kD.useRef)(null !== JD),
+         zD = (0, kD.useRef)(!1);
+       return (0, kD.useLayoutEffect)((() => {
+         var DD;
+         (qD = UD, JD) ? null === (DD = SD.current) || void 0 === DD || DD.call(SD, CD(cD())): (pD.current || UD || zD.current) && ZD(cD());
+         pD.current = null !== JD, zD.current = UD
+       }), [JD, UD]), (0, kD.useLayoutEffect)((() => () => {
+         qD = !1
+       }), []), (0, hD.jsxs)(hD.Fragment, {
+         children: ["sniper" === xD && (0, hD.jsxs)("div", {
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1037-L1069` → after: `L167-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L167-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L167-L212) · [Before (L1037-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1037-L1069)

```diff
-         }), (0, wO.jsx)("h4", {
-           children: "Platform Integrations"
-         }), (0, wO.jsxs)("table", {
-           children: [(0, wO.jsxs)("tr", {
-             children: [(0, wO.jsx)("td", {
-               children: (0, wO.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, wO.jsx)("td", {
-               children: (0, wO.jsx)("p", {
-                 children: "Information Processed"
-               })
-             }), (0, wO.jsx)("td", {
-               children: (0, wO.jsx)("p", {
-                 children: "What They Do"
-               })
- ... (17 more removed lines; see GitHub link above)
+         }), (0, hD.jsxs)("div", {
+           className: "GunCrosshairWrapper",
+           style: {
+             opacity: "sniper" === xD ? 0 : 1
+           },
+           children: [JD && (0, hD.jsx)(tD.e, {
+             settings: JD,
+             touch: FD,
+             spreadRef: SD
+           }), !JD && (0, hD.jsxs)(hD.Fragment, {
+             children: [(0, hD.jsx)("div", {
+               className: "GunCrosshair",
+               style: {
+                 width: dD,
+                 height: uD,
+                 top: "49.85vh",
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1076-L1251` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L244-L246) · [Before (L1076-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1076-L1251)

```diff
-         CA: {
-           name: "Canada",
-           status: "bySubdivision"
-         },
-         US: {
-           name: "the United States",
-           status: "bySubdivision"
-         },
-         AT: {
-           name: "Austria",
-           status: "off"
-         },
-         AX: {
-           name: "\xc5land",
-           status: "off"
-         },
- ... (160 more removed lines; see GitHub link above)
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1254-L1272` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L249-L251) · [Before (L1254-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1254-L1272)

```diff
-         "CA-QC": {
-           name: "Quebec",
-           status: "linked"
-         },
-         "CA-AB": {
-           name: "Alberta",
-           status: "linked"
-         },
-         "CA-BC": {
-           name: "British Columbia",
-           status: "linked"
-         },
-         "CA-MB": {
-           name: "Manitoba",
-           status: "linked"
-         },
- ... (3 more removed lines; see GitHub link above)
+         crosshairAccuracy: DD => {
+           const JD = sD.crosshairAccuracy.at(-1);
+           JD ? JD.hook(DD) : kD = DD
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1274-L1276` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L253-L255) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1274-L1276)

```diff
-         "CA-NL": {
-           name: "Newfoundland and Labrador",
-           status: "linked"
+         turnDamageIndicators: DD => {
+           var JD;
+           null === (JD = sD.turnDamageIndicators.at(-1)) || void 0 === JD || JD.hook(DD)
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1278-L1508` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L257-L259) · [Before (L1278-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1278-L1508)

```diff
-         "CA-NS": {
-           name: "Nova Scotia",
-           status: "linked"
-         },
-         "CA-NT": {
-           name: "the Northwest Territories",
-           status: "linked"
-         },
-         "CA-NU": {
-           name: "Nunavut",
-           status: "linked"
-         },
-         "CA-ON": {
-           name: "Ontario",
-           status: "linked"
-         },
- ... (215 more removed lines; see GitHub link above)
+         turnSoundCues: DD => {
+           var JD;
+           null === (JD = sD.turnSoundCues.at(-1)) || void 0 === JD || JD.hook(DD)
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1514` → after: `L264-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L264-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L264-L274) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1514)

```diff
-       return OO.replace(/^the /, "").localeCompare(yO.replace(/^the /, ""))
+       const FD = {
+           hook: JD
+         },
+         xD = sD[DD];
+       if (xD.push(FD), "crosshairAccuracy" === DD && null !== kD) {
+         const DD = kD;
+         kD = null, UD.crosshairAccuracy(DD)
+       }
+       return () => {
+         const DD = xD.indexOf(FD); - 1 !== DD && xD.splice(DD, 1)
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1521-L1566` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L278) · [Before (L1521-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1521-L1566)

```diff
-       const {
-         countries: OO,
-         subdivisions: yO
-       } = function(OO) {
-         const yO = [],
-           EO = [];
-         for (const [kO, LO] of Object.entries(KO))
-           if ("bySubdivision" === LO.status) {
-             const yO = Object.entries(cO).filter((yO => {
-               let [EO, LO] = yO;
-               return EO.startsWith(`${kO}-`) && OO(LO)
-             })).map((OO => {
-               let [, yO] = OO;
-               return yO.name
-             }));
-             yO.length > 0 && EO.push({
- ... (30 more removed lines; see GitHub link above)
+       return UD
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1568-L1603` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L280-L283) · [Before (L1568-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1568-L1603)

```diff
- 
-     function ZO() {
-       return (0, wO.jsxs)(wO.Fragment, {
-         children: [(0, wO.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, wO.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, wO.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, wO.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, wO.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, wO.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
- ... (20 more removed lines; see GitHub link above)
+   },
+   12071: (DD, JD, FD) => {
+     function kD(DD, JD) {
+       return 0 === DD.length ? 0 : DD[Math.min(DD.length - 1, Math.floor(JD * DD.length))]
```

#### 22. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1606-L1615` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L286-L287) · [Before (L1606-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1606-L1615)

```diff
-     function vO() {
-       return (0, wO.jsxs)(wO.Fragment, {
-         children: [(0, wO.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, wO.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, wO.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+     function sD(DD) {
+       return DD.toFixed(1)
```

#### 23. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1618-L1698` → after: `L300-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L300-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L300-L568) · [Before (L1618-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1618-L1698)

```diff
-     function JO() {
-       return (0, wO.jsxs)(wO.Fragment, {
-         children: [(0, wO.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, wO.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, wO.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, wO.jsxs)("ul", {
-           children: [(0, wO.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, wO.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, wO.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, wO.jsx)("li", {
- ... (65 more removed lines; see GitHub link above)
+     function sD(DD) {
+       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+     }
+   },
+   38034: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       soundManager: () => ZD,
+       soundVolumes: () => ID
+     });
+     var kD = FD(12619),
+       sD = FD(870),
+       UD = FD(7616),
+       xD = FD(12612),
+       dD = FD(38040),
+       uD = FD(38095),
+       pD = FD(38043),
+ ... (253 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1702-L1741` → after: `L579-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L579-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L579-L593) · [Before (L1702-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1702-L1741)

```diff
-       let {
-         section: yO
-       } = OO;
-       return (0, wO.jsxs)(wO.Fragment, {
-         children: [(0, wO.jsxs)("h3", {
-           children: [yO, " The AI Helper in the Code Editor"]
-         }), (0, wO.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, wO.jsxs)("ul", {
-           children: [(0, wO.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: UO.h,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, wO.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       return (0, kD.b)(sD, DD)
+     }
+   },
+   42235: (DD, JD, FD) => {
+     function kD(DD, JD) {
+       var FD, kD, sD, UD, xD, dD, uD, pD;
+       return DD.name === JD.name && ((null === (FD = DD.attributes) || void 0 === FD || null === (kD = FD.customAttributes) || void 0 === kD ? void 0 : kD.stackKey) === (null === (sD = JD.attributes) || void 0 === sD || null === (UD = sD.customAttributes) || void 0 === UD ? void  … [truncated]
+     }
+     FD.d(JD, {
+       e: () => kD
+     })
+   },
+   42404: (DD, JD, FD) => {
+     function kD(DD) {
+       return DD.includes("Leaf Bed")
```

#### 25. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1745-L1833` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L597) · [Before (L1745-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1745-L1833)

```diff
-       let {
-         section: yO
-       } = OO;
-       return (0, wO.jsxs)(wO.Fragment, {
-         children: [(0, wO.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, wO.jsxs)("table", {
-           children: [(0, wO.jsxs)("tr", {
-             children: [(0, wO.jsx)("td", {
-               children: (0, wO.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, wO.jsx)("td", {
-               children: (0, wO.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       return / Bed(?: Head)?(?:\||$)/.test(DD) && !kD(DD)
```

#### 26. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1836-L1995` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L600-L601) · [Before (L1836-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1836-L1995)

```diff
-     function jO() {
-       const {
-         t: OO
-       } = (0, zO.B)(), yO = !(0, dO.shouldUseUkPrivacyPolicy)(), EO = tO.c ? "2.7" : "2.5";
-       return (0, wO.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, wO.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: OO("homePage:privacyPolicy")
-         }), (0, wO.jsx)("p", {
-           children: (0, wO.jsxs)("em", {
-             children: ["Last updated: ", VO.g.toLocaleDateString()]
-           })
-         }), (0, wO.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, wO.jsx)("h2", {
- ... (144 more removed lines; see GitHub link above)
+     function UD(DD) {
+       return DD.includes(" Strongbed")
```

#### 27. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1998-L2015` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L604-L605) · [Before (L1998-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L1998-L2015)

```diff
-     function sO() {
-       const {
-         adMobPrivacyOptionsRequired: OO
-       } = (0, QO.r)(["adMobPrivacyOptionsRequired"]);
-       if (!OO) return null;
-       return (0, wO.jsx)(BO.d, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await hO.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (OO) {
-               console.error("Failed to open AdMob privacy options:", OO)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function xD(DD) {
+       return kD(DD) || sD(DD) || UD(DD)
```

#### 28. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2019-L2035` → after: `L623-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L623-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/164.js#L623-L653) · [Before (L2019-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/164.js#L2019-L2035)

```diff
-       return (0, LO.useEffect)((() => {
-         const OO = window.location.hash.slice(1);
-         var yO;
-         "" !== OO && (null === (yO = document.getElementById(OO)) || void 0 === yO || yO.scrollIntoView())
-       }), []), (0, wO.jsxs)(wO.Fragment, {
-         children: [(0, nO.isDiscordClient)() && (0, wO.jsx)(wO.Fragment, {
-           children: (0, wO.jsx)(BO.d, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, HO.o)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, wO.jsx)(sO, {}), (0, wO.jsx)(gO.e, {
-           className: "PrivacyPolicyLinks"
-         }), (0, wO.jsx)(jO, {})]
- ... (1 more removed lines; see GitHub link above)
+       if (null !== UD) return UD;
+       const DD = [],
+         JD = [],
+         FD = [],
+         xD = [];
+       for (const UD of Object.keys(sD.k))(0, kD.g)(UD) ? DD.push(UD) : (0, kD.j)(UD) && JD.push(UD), (0, kD.i)(UD) && FD.push(UD), (UD.includes(" Bed Head") || UD.includes(" Strongbed Head")) && xD.push(UD);
+       return UD = {
+         leafBeds: DD,
+         woolBeds: JD,
+         strongBeds: FD,
+         beds: [...DD, ...JD, ...FD],
+         bedHeads: xD
+       }, UD
+     }
+     const dD = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   9085: (OO, yO, EO) => {
+   42390: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L11-L13` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/165.js#L7) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/165.js#L11-L13)

```diff
-       h: () => HO,
-       i: () => BO,
-       m: () => dO
+       i: () => SD
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L15-L22` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/165.js#L9-L26) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/165.js#L15-L22)

```diff
-     var kO = EO(1358),
-       LO = EO(9087),
-       zO = EO(1265);
-     const nO = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       dO = "https://openai.com/policies/terms-of-use/",
-       BO = "https://openai.com/policies/privacy-policy/",
-       HO = "https://openai.com/enterprise-privacy/",
-       QO = "https://legal.mistral.ai/terms/privacy-policy";
+     var kD = FD(3897),
+       sD = FD(1855),
+       UD = FD(66),
+       xD = FD(9259),
+       dD = FD(3860),
+       uD = FD(1564),
+       pD = FD(2711),
+       zD = FD(2677),
+       jD = FD(1862),
+       tD = FD(1447),
+       eD = FD(42398),
+       yD = FD(1319),
+       hD = FD.n(yD),
+       rD = FD(1710),
+       GD = FD(1788),
+       BD = FD(1536),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L27-L35` → after: `L31-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L31-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/165.js#L31-L138) · [Before (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/165.js#L27-L35)

```diff
-       } = (0, kO.B)();
-       return (0, zO.jsxs)(zO.Fragment, {
-         children: [OO("aiHelperSafetyCheck:notice"), " ", (0, zO.jsx)(LO.e, {
-           href: HO,
-           children: OO("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, zO.jsx)(LO.e, {
-           href: QO,
-           children: OO("aiHelperSafetyCheck:privacyPolicy")
-         })]
+       } = (0, tD.I)(), [JD, FD] = (0, UD.useState)(!1), [yD, fD] = (0, UD.useState)(null), [qD, ID] = (0, UD.useState)(1), [cD, CD] = (0, UD.useState)(!1), [ZD, VD] = (0, UD.useState)(!1), bD = (0, UD.useRef)(0), TD = (0, UD.useRef)(!1), iD = (0, UD.useRef)(!1), mD = (0, UD.useRe … [truncated]
+ 
+       function ED() {
+         const DD = null !== yD && void 0 !== yD ? yD : "Rested Speed";
+         pD.gameBridge.send("wakeUp", ZD ? DD : null), KD.current = null, FD(!1), fD(null), ID(1), CD(!1), VD(!1)
+       }
+ 
+       function YD() {
+         return !cD && (ED(), !0)
+       }
+       return (0, sD.f)("PlayerPhysicsTypeUpdate", (DD => {
+         DD !== KD.current && (KD.current = DD, DD === xD.s.SLEEPING ? (iD.current || (bD.current = pD.gameBridge.lookup("cameraZoom", null), iD.current = !0), TD.current = !0, pD.gameBridge.send("setCameraZoom", 3), FD(!0), ID(function() {
+           for (const DD of pD.gameBridge.lookup("blocksStandingOn", null)) {
+             if (eD.b.leafBeds.includes(DD)) return console.log(`Found leaf bed: ${DD}`), 1;
+             if (eD.b.woolBeds.includes(DD)) return console.log(`Found woold bed: ${DD}`), 2;
+             if (eD.b.strongBeds.includes(DD)) return console.log(`Found strong bed ${DD}`), 3
+ ... (92 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L40-L48` → after: `L932-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L932-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/165.js#L932-L1060) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/165.js#L40-L48)

```diff
-       const {
-         t: OO
-       } = (0, kO.B)();
-       return (0, zO.jsxs)(zO.Fragment, {
-         children: [OO("superBotXd:deepSeekNotice"), " ", (0, zO.jsx)(LO.e, {
-           href: nO,
-           children: OO("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       var DD;
+       null === (DD = kD) || void 0 === DD || DD()
+     }
+   },
+   43835: (DD, JD, FD) => {
+     FD.d(JD, {
+       A: () => cD,
+       E: () => qD,
+       F: () => bD,
+       J: () => SD,
+       K: () => fD,
+       N: () => rD,
+       P: () => CD,
+       R: () => iD,
+       S: () => yD,
+       U: () => YD,
+ ... (113 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L52-L63` → after: `L1164-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L1164-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/165.js#L1164-L1194) · [Before (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/165.js#L52-L63)

```diff
-       const {
-         t: OO
-       } = (0, kO.B)();
-       return (0, zO.jsxs)(zO.Fragment, {
-         children: [OO("aiHelperChatGpt:notice"), " ", (0, zO.jsx)(LO.e, {
-           href: dO,
-           children: OO("aiHelperChatGpt:terms")
-         }), " ", (0, zO.jsx)(LO.e, {
-           href: BO,
-           children: OO("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+       if (null !== UD) return UD;
+       const DD = [],
+         JD = [],
+         FD = [],
+         xD = [];
+       for (const UD of Object.keys(sD.k))(0, kD.g)(UD) ? DD.push(UD) : (0, kD.j)(UD) && JD.push(UD), (0, kD.i)(UD) && FD.push(UD), (UD.includes(" Bed Head") || UD.includes(" Strongbed Head")) && xD.push(UD);
+       return UD = {
+         leafBeds: DD,
+         woolBeds: JD,
+         strongBeds: FD,
+         beds: [...DD, ...JD, ...FD],
+         bedHeads: xD
+       }, UD
+     }
+     const dD = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [165, 166, 709];
+ export const ids = [166];
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/166.js#L4-L1050) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   9087: (OO, yO, EO) => {
+   9622: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD,
+       g: () => dD
+     });
+     var kD = FD(105);
+     const sD = "AW-16469618203",
+       UD = !(0, kD.isMobileApp)();
+ 
+     function xD() {
+       UD && window.gtag("config", sD)
+     }
+ 
+     function dD() {
+       UD && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${sD}/ipUBCJKWoJUZEJvcqa09`
+ ... (1031 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L86` → after: `L1054-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1054-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/166.js#L1054-L1058) · [Before (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/166.js#L8-L86)

```diff
-     var kO = EO(1265);
- 
-     function LO(OO) {
-       let {
-         href: yO,
-         children: EO
-       } = OO;
-       return (0, kO.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: yO,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [EO, " ", (0, kO.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
- ... (63 more removed lines; see GitHub link above)
+     var kD = FD(128);
+ 
+     function sD(DD) {
+       var JD, FD;
+       return null !== (JD = null === (FD = (0, kD.m)(DD)) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : DD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/167.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/167.js#L4-L6)

```diff
-   9091: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       default: () => zO
+   9311: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD,
+       g: () => sD,
+       k: () => UD
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L8-L22` → after: `L10-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/167.js#L10-L39) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/167.js#L8-L22)

```diff
-     var kO = EO(1358),
-       LO = EO(1265);
- 
-     function zO() {
-       const {
-         t: OO
-       } = (0, kO.B)();
-       return (0, LO.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, LO.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: OO("homePage:termsOfService")
-         }), (0, LO.jsx)("p", {
-           children: (0, LO.jsx)("em", {
-             children: "Last updated: December 1, 2026"
+     var kD = FD(1104);
+     class sD extends Error {
+       constructor(DD) {
+         super("The game server didn't answer in time"), this.leg = DD, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const UD = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L24-L240` → after: `L41-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L41-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/167.js#L41-L401) · [Before (L24-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/167.js#L24-L240)

```diff
-         }), (0, LO.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, LO.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, LO.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, LO.jsx)("h3", {
-           children: "2. Definitions"
-         }), (0, LO.jsx)("p", {
-           children: (0, LO.jsxs)("ul", {
-             children: [(0, LO.jsx)("li", {
-               children: '"Account" means the account you create to access the Services.'
-             }), (0, LO.jsx)("li", {
-               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
-             }), (0, LO.jsx)("li", {
-               children: '"Services" includes the Bloxd.io website, our iOS and Android apps, games, content, and related services provided by us.'
- ... (201 more removed lines; see GitHub link above)
+         }))
+       }
+     };
+     class xD {
+       constructor(DD) {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kD.b(45e3, DD), this.slow = new kD.b(8e3, (() => {
+           this.countedSlow = !0, UD.add()
+         }))
+       }
+       restart() {
+         UD.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       }
+       answered() {
+ ... (345 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/168.js#L4)

```diff
-   9094: (OO, yO, EO) => {
+   42790: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/168.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/168.js#L6)

```diff
-       default: () => VO
+       getShaderKitDownloads: () => zD
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L16` → after: `L8-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L8-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/168.js#L8-L79) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/168.js#L8-L16)

```diff
-     var kO = EO(1772),
-       LO = EO(58),
-       zO = EO(104),
-       nO = EO(1836),
-       dO = EO(395),
-       BO = EO(399),
-       HO = EO(2264);
-     const QO = new URL(dO.q[BO.d.PRODUCTION]).origin;
-     var hO = EO(1265);
+     var kD = FD(9321);
+     const sD = "low high ultra".split(" ");
+ 
+     function UD(DD, JD) {
+       var FD, kD;
+       const sD = null !== (FD = null === (kD = /^\/\/ ?(.*)$/m.exec(JD)) || void 0 === kD ? void 0 : kD[1]) && void 0 !== FD ? FD : "";
+       return {
+         name: DD,
+         fileName: DD,
+         detail: /^[^.]*\.?/.exec(sD)[0],
+         blob: () => new Blob([JD], {
+           type: "text/plain"
+         })
+       }
+     }
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L19-L25` → after: `L82-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L82-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/168.js#L82-L108) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/168.js#L19-L25)

```diff
-       const OO = (0, nO.z)();
-       return (0, LO.useEffect)((() => {
-         const yO = zO.currentUrl.getSearchParam("code");
-         zO.currentUrl.removeSearchParam("code"), null === yO && (console.error("No authorization code found in the URL"), window.close());
-         const EO = {
-           type: `oauth_authentication_${OO.providerName}`,
-           code: yO
+       return uD(new Map(pD.keys().filter((DD => DD.startsWith("./"))).sort().map((DD => [DD.slice(2), pD(DD)]))))
+     }
+   },
+   9321: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => UD
+     });
+     const kD = Array.from({
+       length: 256
+     }, ((DD, JD) => {
+       let FD = JD;
+       for (let kD = 0; kD < 8; kD++) FD = 1 & FD ? 3988292384 ^ FD >>> 1 : FD >>> 1;
+       return FD >>> 0
+     }));
+ 
+     function sD(DD) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L27-L41` → after: `L110-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L110-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/168.js#L110-L193) · [Before (L27-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/168.js#L27-L41)

```diff
-         for (const OO of (LO = window.location.origin) === QO ? [LO, `https://${HO.b}`] : [LO]) {
-           var kO;
-           null === (kO = window.opener) || void 0 === kO || kO.postMessage(EO, OO)
-         }
-         var LO;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, hO.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, hO.jsx)(kO.d, {
-           showFace: !0,
-           loading: !0
-         })
-       })
+       var UD;
+       const xD = [],
+         dD = [];
+       let uD = 0;
+       for (const eD of DD) {
+         const DD = FD.encode(eD.name),
+           JD = FD.encode(eD.text),
+           UD = sD(JD),
+           pD = new DataView(new ArrayBuffer(30));
+         pD.setUint32(0, 67324752, !0), pD.setUint16(4, 20, !0), pD.setUint16(6, 2048, !0), pD.setUint16(8, 0, !0), pD.setUint16(10, kD.time, !0), pD.setUint16(12, kD.date, !0), pD.setUint32(14, UD, !0), pD.setUint32(18, JD.length, !0), pD.setUint32(22, JD.length, !0), pD.setUint1 … [truncated]
+         const zD = new DataView(new ArrayBuffer(46));
+         zD.setUint32(0, 33639248, !0), zD.setUint16(4, 20, !0), zD.setUint16(6, 20, !0), zD.setUint16(8, 2048, !0), zD.setUint16(10, 0, !0), zD.setUint16(12, kD.time, !0), zD.setUint16(14, kD.date, !0), zD.setUint32(16, UD, !0), zD.setUint32(20, JD.length, !0), zD.setUint32(24, J … [truncated]
+       }
+       const pD = dD.reduce(((DD, JD) => DD + JD.length), 0),
+         zD = new DataView(new ArrayBuffer(22));
+       zD.setUint32(0, 101010256, !0), zD.setUint16(8, DD.length, !0), zD.setUint16(10, DD.length, !0), zD.setUint32(12, pD, !0), zD.setUint32(16, uD, !0);
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L4-L6)

```diff
-   9096: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       default: () => uO
+   41642: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => SD
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L8-L10)

```diff
-     var kO = EO(58),
-       LO = EO(1836),
-       zO = EO(1230),
+     var kD = FD(1530),
+       sD = FD(1313),
+       UD = FD(1319),
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L12-L33` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L12-L24) · [Before (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L12-L33)

```diff
-       dO = EO(399),
-       BO = EO(9106),
-       HO = EO(1674),
-       QO = EO(1829),
-       hO = EO(6539),
-       VO = EO(1768),
-       tO = EO(5107),
-       gO = EO(6544),
-       wO = EO(2086),
-       bO = EO(6534),
-       DO = EO(1284),
-       UO = EO(1235),
-       RO = EO(1812),
-       KO = EO(1363),
-       cO = EO(92),
-       FO = EO(1358),
- ... (6 more removed lines; see GitHub link above)
+       dD = FD(66),
+       uD = FD(1927),
+       pD = FD(4801),
+       zD = FD(1447),
+       jD = FD(3945),
+       tD = FD(1875),
+       eD = FD(4724),
+       yD = FD(4467),
+       hD = FD(4850),
+       rD = FD(1385),
+       GD = FD(1349);
+     const BD = 15e3,
+       LD = 2500;
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L37-L40` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L29-L31) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L37-L40)

```diff
-         pack: yO,
-         view: EO,
-         favourite: kO,
-         notice: LO
+         eventName: FD,
+         inPlace: UD = !1,
+         children: SD
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L43-L50` → after: `L34-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L34-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L34-L116) · [Before (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L43-L50)

```diff
-         width: zO,
-         height: dO
-       } = BO.z.thumb, {
-         live: hO
-       } = yO;
-       return (0, pO.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, pO.jsxs)(JO.b, {
+         t: nD
+       } = (0, zD.I)(), qD = sD.c[FD], [ID, cD] = (0, dD.useState)((() => Date.now() >= qD.endsAt.getTime())), [CD, ZD] = (0, dD.useState)("overall"), VD = function(DD, JD) {
+         const {
+           userContext: FD,
+           isUserContextUpdating: kD
+         } = (0, rD.b)(), sD = `${DD}:${JD}`, [UD, xD] = (0, dD.useState)({
+           requestKey: sD,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, dD.useEffect)((() => {
+           if (kD) return;
+           let UD, dD = !1;
+           const pD = async () => {
+             if ("visible" === document.visibilityState) try {
+ ... (67 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L53-L73` → after: `L119-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L119-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L119-L143) · [Before (L53-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L53-L73)

```diff
-           interactive: !0,
-           surface: "raised",
-           className: "ShaderPackCardTile",
-           children: [(0, pO.jsxs)(QO.LinkPreserveSearch, {
-             to: (0, ZO._)(yO.packId),
-             className: "ShaderPackCardLink",
-             children: [hO && (0, pO.jsx)("img", {
-               className: "ShaderPackCardImage",
-               src: (0, BO.D)(KO.clientSideServerUrls.s3Url, hO, EO, "thumb"),
-               width: zO,
-               height: dO,
-               loading: "lazy",
-               alt: "",
-               draggable: !1
-             }), hO && (0, pO.jsx)(vO.b, {
-               item: hO
- ... (5 more removed lines; see GitHub link above)
+           className: "GameEventPanelCard",
+           children: [(0, GD.jsxs)("div", {
+             className: "GameEventPanelInfo",
+             children: [(0, GD.jsxs)("div", {
+               className: "GameEventPanelStatus",
+               children: [(0, GD.jsxs)("span", {
+                 className: "GameEventPanelLive",
+                 children: [(0, GD.jsx)("span", {
+                   className: "GameEventPanelLiveDot"
+                 }), nD("gameEvents:live")]
+               }), (0, GD.jsxs)("span", {
+                 className: "GameEventPanelEndsIn",
+                 children: [nD("gameEvents:endsIn"), (0, GD.jsx)(yD.d, {
+                   toTime: qD.endsAt,
+                   onReachEndOfCountdown: () => {
+                     cD(!0)
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L75-L83` → after: `L145-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L145-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L145-L167) · [Before (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L75-L83)

```diff
-               className: "ShaderPackCardText",
-               children: [LO && (0, pO.jsx)("div", {
-                 className: nO()("ShaderPackCardNotice", {
-                   Warning: "warning" === LO.tone
-                 }),
-                 children: LO.text
-               }), (0, pO.jsx)("div", {
-                 className: "ShaderPackCardName SmallTextBold",
-                 children: yO.name
+               className: "GameEventPanelPrize",
+               children: [(0, GD.jsxs)("div", {
+                 className: "GameEventPanelPrizeSummary",
+                 children: [(iD || mD) && (0, GD.jsxs)("div", {
+                   className: "GameEventPanelPrizePreview",
+                   children: [iD && (0, GD.jsx)(iD, {}), mD && (0, GD.jsx)("img", {
+                     className: "GameEventPanelPrizeImage",
+                     src: mD,
+                     alt: ""
+                   })]
+                 }), (0, GD.jsxs)("div", {
+                   className: "GameEventPanelPrizeText",
+                   children: [(0, GD.jsx)("div", {
+                     className: "GameEventPanelPrizeLabel",
+                     children: nD("gameEvents:prize")
+                   }), (0, GD.jsx)("div", {
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L86-L87` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L170-L171) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L86-L87)

```diff
-           }), hO && (0, pO.jsxs)("div", {
-             className: "ShaderPackCardStats",
+           }), (0, GD.jsxs)("div", {
+             className: "GameEventPanelLeaderboard",
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L89-L96` → after: `L173-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L173-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L173-L238) · [Before (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L89-L96)

```diff
-               className: "ShaderPackCardUses SmallTextBold",
-               children: [(0, pO.jsx)(HO.c, {
-                 name: "download"
-               }), (0, GO.K)(hO.downloads)]
-             }), kO && (0, pO.jsx)(VO.u, {
-               onClick: kO.onToggle,
-               isLiked: !0 === kO.isFavourite,
-               isLoading: null === kO.isFavourite
+               className: "GameEventPanelLeaderboardHeader",
+               children: [(0, GD.jsx)("h3", {
+                 className: "GameEventPanelLeaderboardTitle",
+                 children: nD(qD.leaderboard.titleKey)
+               }), (0, GD.jsx)(hD.c, {
+                 ariaLabel: nD("gameEvents:leaderboardScope"),
+                 options: sD.b.map((DD => ({
+                   value: DD,
+                   label: nD(`gameEvents:${DD}Scope`)
+                 }))),
+                 value: CD,
+                 onChange: ZD
+               })]
+             }), "loading" === VD.status && (0, GD.jsx)("div", {
+               className: "GameEventPanelLeaderboardLoader AnimFadeIn",
+               children: (0, GD.jsx)(tD.c, {})
+ ... (50 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L98` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L240) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L98)

```diff
-           })]
+           }), SD]
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L106-L111` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L247-L248) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L106-L111)

```diff
-         results: yO,
-         loading: EO,
-         failed: kO,
-         onRetry: LO,
-         view: zO,
-         previewView: dO
+         event: JD,
+         progress: FD
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L115-L153` → after: `L252-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L252-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L252-L287) · [Before (L115-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L115-L153)

```diff
-       } = (0, FO.B)(), HO = (0, jO.k)(), QO = Date.now(), hO = null === yO ? 0 : "owned" === yO.kind ? yO.packs.length : yO.page.results.length;
-       return (0, pO.jsxs)("div", {
-         className: nO()("ShaderPackBrowseResults", {
-           Loading: EO && null !== yO
-         }),
-         children: [EO && null === yO && (0, pO.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, pO.jsx)(fO.d, {})
-         }), kO && (0, pO.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [BO("shaderPackListing:loadFailed"), (0, pO.jsx)(VO.d, {
-             onClick: LO,
-             children: BO("general:tryAgain")
-           })]
-         }), "listing" === (null === yO || void 0 === yO ? void 0 : yO.kind) && hO > 0 && (0, pO.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
- ... (23 more removed lines; see GitHub link above)
+       } = (0, zD.I)(), sD = null !== FD && JD.prizeGoals.some(((DD, JD) => FD[JD] >= DD.target));
+       let UD = 1 === JD.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return sD && (UD = "gameEvents:prizeEarned"), (0, GD.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, GD.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: kD(UD)
+         }), (0, GD.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: JD.prizeGoals.map(((DD, JD) => {
+             const sD = null === FD ? null : Math.min(FD[JD], DD.target);
+             return (0, GD.jsxs)(dD.Fragment, {
+               children: [JD > 0 && (0, GD.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: kD("gameEvents:goalsOr")
+               }), (0, GD.jsxs)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L163` → after: `L473-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L473-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L473-L494) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L163)

```diff
-       return "mine" === OO.section ? "shaderPackListing:noOwnPacks" : (0, ZO.v)(OO) ? "general:noResults" : "favourites" === OO.section ? "shaderPackListing:noFavourites" : "general:noResults"
+       let {
+         preview: JD,
+         isBroken: FD
+       } = DD;
+       const kD = null === JD ? null : (0, xD.f)(JD, "small"),
+         sD = (0, UD.e)(null !== kD && void 0 !== kD ? kD : xD.p);
+       return null === JD ? (0, TD.jsx)("div", {
+         className: hD()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: FD
+         }),
+         children: (0, TD.jsx)(RD.e, {
+           name: FD ? "triangle-exclamation" : "star"
+         })
+       }) : (0, TD.jsx)("div", {
+         className: hD()("FeaturedGamesPopupSlotThumbnail", uD.i),
+         style: (0, uD.h)(sD),
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L165-L169` → after: `L496-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L496-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L496-L521) · [Before (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L165-L169)

```diff
-     var iO = EO(9131);
-     const lO = 24,
-       TO = {
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
+ 
+     function rJ(DD) {
+       let {
+         schematicId: JD,
+         gameName: FD
+       } = DD;
+       const {
+         userContext: kD
+       } = (0, nD.b)(), UD = (0, eJ.b)(), [xD, dD] = (0, GD.useState)(null), [uD, pD] = (0, GD.useState)(null), [zD, jD] = (0, GD.useState)(!1), tD = (0, GD.useCallback)((() => {
+         pD(null), oD.b.getFeaturedGames(kD).then((DD => {
+           UD.current && dD(DD.slots)
+         })).catch((DD => {
+           console.error("Failed to get featured games", DD), UD.current && pD("Failed to load featured games")
+         }))
+       }), [kD, UD]);
+       (0, GD.useEffect)((() => {
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L173` → after: `L650-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L650-L663) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L173)

```diff
-       var OO, yO, EO, zO;
+       const {
+         gameNameWithVariation: DD
+       } = (0, lD.u)();
+       if ((0, GD.useEffect)(ZJ.l, []), DD && (0, DJ.v)(DD)) return (0, TD.jsx)(YJ, {
+         urlId: DD
+       }, DD);
+       const JD = DD && (0, JJ.n)(DD) ? DD : "firstParty";
+       return (0, TD.jsx)(NJ, {}, JD)
+     }
+ 
+     function YJ(DD) {
+       let {
+         urlId: JD
+       } = DD;
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L176` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L666) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L176)

```diff
-       } = (0, FO.B)(), GO = (0, QO.useNavigatePreserveSearch)(), vO = (0, LO.s)(), {
+       } = (0, pD.I)(), {
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L179-L181` → after: `L669-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L669-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L669-L677) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L179-L181)

```diff
-       } = (0, DO.d)(), [oO, uO] = (0, jO.j)(), [qO, xO] = (0, jO.h)(), NO = (0, kO.useRef)(!1), [IO, YO] = (0, hO.n)(), XO = (0, ZO.G)(IO), [aO, CO] = (0, kO.useState)(null !== (OO = XO.searchQuery) && void 0 !== OO ? OO : ""), PO = (0, kO.useRef)(null), {
-         searchQuery: rO
-       } = XO;
+       } = (0, nD.b)(), UD = (0, GD.useMemo)((() => (0, PD.i)(JD)), [JD]);
+       (0, GD.useMemo)((() => {
+         if (null === UD) return;
+         const DD = gD.userContextManager.peekCurrentUserContext();
+         (null !== DD ? oD.b.getGame(DD, UD.schematicId) : gD.userContextManager.getCurrentUserContext().then((DD => oD.b.getGame(DD, UD.schematicId)))).catch((DD => {
+           null === (0, oD.h)(DD) && console.error(`Failed to get the custom game ${UD.schematicId}`, DD), (0, PD.f)(JD)
+         }))
+       }), [UD, JD]);
+       const [xD, dD] = (0, GD.useState)(null), uD = (0, vD.d)();
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L183-L185` → after: `L679-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L679-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L679-L698) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L183-L185)

```diff
-         CO(null !== rO && void 0 !== rO ? rO : ""), PO.current && (PO.current.value = null !== rO && void 0 !== rO ? rO : "")
-       }), [rO]);
-       const [WO, AO] = (0, kO.useState)(null), [eO, SO] = (0, kO.useState)(!1), [MO, Oy] = (0, kO.useState)(!1), [yy, Ey] = (0, kO.useState)(0), ky = (0, kO.useRef)(0), Ly = JSON.stringify(XO), zy = (0, ZO.n)();
+         if (null !== UD || sD) return;
+         let DD = !0;
+         return oD.b.getGameByUrlId(kD, JD).then((kD => {
+           DD && (kD.takenDown ? MJ(FD, kD) : dD({
+             urlId: JD,
+             game: kD
+           }))
+         })).catch((kD => {
+           const sD = null !== (0, oD.h)(kD);
+           sD || console.error(`Failed to find the custom game with urlId ${JD}`, kD), DD && (sD ? MJ(FD, null) : (0, OD.navigateToHomePage)())
+         })), () => {
+           DD = !1
+         }
+       }), [JD, UD, sD, kD, FD]);
+       const zD = null !== UD && void 0 !== UD ? UD : (null === xD || void 0 === xD ? void 0 : xD.urlId) === JD ? xD.game : null;
+       return null === zD ? (0, TD.jsx)(aD.c, {}) : uD ? (0, TD.jsx)(NJ, {
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L187-L191` → after: `L700-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L700-L702) · [Before (L187-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L187-L191)

```diff
-       function ny() {
-         null !== zy ? (GO(zy), UO.c.openPage(dO.m.SETTINGS, {
-           openSettingsCategory: "fV"
-         })) : GO("/")
-       }
+     function MJ(DD, JD) {
+       (0, OD.navigateToHomePage)(), (0, iJ.e)(DD, JD)
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L193-L195` → after: `L704-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L704-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L704-L728) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L193-L195)

```diff
-       function dy(OO) {
-         YO((yO => {
-           (0, ZO.nb)(yO, {
+     function NJ(DD) {
+       var JD, FD, xD, dD, zD, yD, LD, bD;
+       let {
+         gameNameWithVariation: KD,
+         knownCustomGame: ED = null
+       } = DD;
+       const {
+         t: YD
+       } = (0, pD.I)();
+       (0, uJ.k)();
+       const MD = (0, uJ.q)(),
+         {
+           userContext: aD,
+           isUserContextUpdating: gD
+         } = (0, nD.b)(),
+         vD = (0, CJ.g)(),
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L197-L209` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L730) · [Before (L197-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L197-L209)

```diff
-             pageNumber: 1,
-             ...OO
-           })
-         }))
-       }
- 
-       function By() {
-         const OO = aO.trim() || null;
-         dy({
-           searchQuery: OO,
-           ...null !== OO && !NO.current && (0, ZO.r)(XO) && {
-             withFeatures: [],
-             withoutFeatures: []
+             gameNameWithVariation: DD
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L212-L219` → after: `L738-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L738-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L738-L771) · [Before (L212-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L212-L219)

```diff
-       }(0, bO.b)(ny), (0, jO.d)(), (0, kO.useEffect)((() => {
-         if (mO) return;
-         const OO = ++ky.current,
-           yO = JSON.parse(Ly);
-         SO(!0), Oy(!1), async function(OO) {
-           if ("mine" === OO.section) return {
-             kind: "owned",
-             packs: await RO.d.getOwnedShaderPacks(JO)
+       }), [eJ.gameNameWithVariation, zJ.gameNameWithVariation, PD]);
+       const yJ = (0, bJ.k)({
+         kind: "play",
+         gameNameWithVariation: eJ.gameNameWithVariation,
+         lobbyName: null
+       });
+       var hJ;
+       hJ = zJ.gameNameWithVariation, (0, GD.useEffect)((() => (TJ.c.setViewingGame(hJ), () => {
+         TJ.c.setViewingGame(null)
+       })), [hJ]);
+       const [SJ, fJ] = (0, GD.useState)(""), nJ = GD.useRef(null), [ZJ, iJ] = (0, GD.useState)(), EJ = (0, JJ.n)(eJ.gameNameWithVariation), YJ = (0, GD.useMemo)((() => EJ ? null : (0, mJ.j)(eJ.gameNameWithVariation, MD, YD)), [EJ, eJ.gameNameWithVariation, MD, YD]), [NJ, RJ] = (0 … [truncated]
+         keepPrevious: !0,
+         decode: !0
+       }), {
+         recentlyPlayedPublicLobbies: QJ,
+         recentlyPlayedCustomLobbies: XJ
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L221-L235` → after: `L773-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L773-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L773-L800) · [Before (L221-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L221-L235)

```diff
-           const yO = "favourites" === OO.section,
-             EO = yO && (0, ZO.r)(OO),
-             kO = await RO.d.getShaderPacks(JO, {
-               sort: yO ? ZO.g : OO.sort,
-               features: EO ? [] : OO.withFeatures,
-               withoutFeatures: EO ? [] : OO.withoutFeatures,
-               searchQuery: OO.searchQuery,
-               pageNumber: OO.pageNumber,
-               pageSize: lO,
-               onlyFavourites: yO,
-               banned: (0, ZO.s)(JO) ? (0, ZO.d)(OO.banned) : void 0
-             });
-           return {
-             kind: "listing",
-             page: kO
+         return document.addEventListener("pointerdown", DD, !0), document.addEventListener("keydown", JD, !0), () => {
+           document.removeEventListener("pointerdown", DD, !0), document.removeEventListener("keydown", JD, !0)
+         }
+       }), []), (0, qD.c)("Enter", (DD => {
+         const JD = DD.target instanceof Element ? DD.target : null;
+         if (DD.defaultPrevented || null !== JD && void 0 !== JD && JD.closest("input, textarea, select")) return;
+         const FD = null === JD || void 0 === JD ? void 0 : JD.closest("a, button");
+         FD && FD !== dF.current || (DD.preventDefault(), BF())
+       })), (0, ID.c)(OD.navigateToHomePage);
+       const uF = QJ.length > 0 || XJ.length > 0,
+         pF = QJ[0],
+         zF = yJ.asksLeader || !PJ.useRejoinLastLobbyButton || 0 === QJ.length,
+         jF = EJ && null === PJ.ownerSocialPreviewWithoutLocation,
+         tF = aD.getPlayerName() === (null === ZJ || void 0 === ZJ || null === (JD = ZJ.owner) || void 0 === JD ? void 0 : JD.name),
+         eF = null !== (FD = null === (xD = PJ.badges.find((DD => "event" === DD.type))) || void 0 === xD ? void 0 : xD.event) && void 0 !== FD ? FD : null,
+         yF = zF ? eD.q : eD.h,
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L237-L238` → after: `L802-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L802-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L802-L832) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L237-L238)

```diff
-         }(yO).then((yO => {
-           ky.current === OO && AO(yO)
+         }(SJ, pF, !zF, YD),
+         rF = (0, TD.jsx)(tD.f, {
+           tooltipInner: (0, TD.jsx)("div", {
+             children: YD("homePage:quickPlayInfo")
+           }),
+           hoverOnly: !0,
+           children: (0, TD.jsx)(yF, {
+             className: "GameInformationButton",
+             padDefaultFocus: zF,
+             disabled: yJ.requested,
+             onClick: () => {
+               BF()
+             },
+             children: (0, TD.jsxs)("div", {
+               className: "GameInformationButtonInner",
+               children: [zF && !yJ.requested && (0, TD.jsxs)(TD.Fragment, {
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L240-L245` → after: `L834-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L834-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L834-L893) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L240-L245)

```diff
-           ky.current === OO && (console.error("Failed to get shader packs", yO), AO(null), Oy(!0))
-         })).finally((() => {
-           ky.current === OO && SO(!1)
-         }))
-       }), [Ly, JO, mO, yy]);
-       const [Hy, Qy] = (0, kO.useState)(null), hy = null !== (EO = null === (zO = ("listing" === (null === WO || void 0 === WO ? void 0 : WO.kind) ? WO.page.results : (null !== (yO = null === WO || void 0 === WO ? void 0 : WO.packs) && void 0 !== yO ? yO : []).flatMap((OO => OO.l … [truncated]
+           const FD = null !== (0, oD.h)(JD);
+           FD || console.error("Failed to get Custom Game information", JD), DD && (FD ? oJ({
+             ownGame: null
+           }) : (0, OD.navigateToHomePage)())
+         })), oD.b.getFavouriteGames(aD).then((FD => {
+           DD && vJ((DD => ({
+             ...DD,
+             isFavourite: FD.includes(JD)
+           })))
+         })).catch((JD => {
+           console.error("Failed to get favourite games", JD), DD && RJ(!0)
+         })), () => {
+           DD = !1
+         }
+       }), [EJ, gD, eJ.gameNameWithVariation, xF, aD]), (0, GD.useEffect)((() => {
+         null !== HJ && MJ(YD, HJ.ownGame)
+ ... (44 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L247` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L895) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L247)

```diff
-         null !== hy && Qy(hy)
+         nF && (0, WD.g)()
```

#### 27. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L249-L285` → after: `L897-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L897-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L897-L1221) · [Before (L249-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L249-L285)

```diff
-       const Vy = "mine" === XO.section,
-         ty = (0, ZO.s)(JO),
-         gy = OO => {
-           "explore" !== XO.section && (OO.stopPropagation(), OO.preventDefault(), dy({
-             section: "explore"
-           }))
-         };
-       return (0, pO.jsxs)("div", {
-         className: "ShaderPackBrowse AnimFadeIn",
-         children: [(0, pO.jsx)(VO.c, {
-           onClick: ny,
-           children: fO(null === zy ? "homePage:backToGames" : "shaderPackListing:backToSettings")
-         }), (0, pO.jsxs)("div", {
-           className: "ShaderPackBrowseHeader",
-           children: [(0, pO.jsxs)("div", {
-             className: "ShaderPackBrowseHeaderRow",
- ... (21 more removed lines; see GitHub link above)
+       const qF = (0, TD.jsx)("div", {
+         className: "GameInformationPageContentAnchor",
+         children: (0, TD.jsx)(ND, {
+           gameNameWithVariation: eJ.gameNameWithVariation
+         })
+       });
+       return (0, TD.jsx)(TD.Fragment, {
+         children: (0, TD.jsxs)("article", {
+           className: hD()("GameInformation", {
+             GameInformationFadeIn: lJ,
+             GameInformationReleaseCountdown: "releaseCountdown" === (null === (dD = PJ.countdownInformation) || void 0 === dD ? void 0 : dD.type)
+           }),
+           children: [fF && (0, TD.jsx)(fD.b, {
+             meta: fF
+           }), (0, TD.jsx)(BJ.c, {
+             inPage: !0
+ ... (309 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L287` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1223) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L287)

```diff
-                   }
+                   })
```

#### 29. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L289-L293` → after: `L1225-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1225-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1225-L1234) · [Before (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L289-L293)

```diff
-               }), Object.keys(TO).map((OO => (0, pO.jsx)(VO.X, {
-                 active: XO.section === OO,
-                 onClick: () => {
-                   dy({
-                     section: OO
+               }), PJ.description && (0, TD.jsx)("p", {
+                 className: "GameInformationDescription GameInformationDescriptionBelow",
+                 children: PJ.description
+               }), KJ && null === eF && !EJ && (0, TD.jsx)(iD, {
+                 leaderboard: !1,
+                 children: (0, TD.jsx)(GD.Suspense, {
+                   fallback: null,
+                   children: (0, TD.jsx)(KJ, {
+                     gameNameWithVariation: eJ.gameNameWithVariation,
+                     inEventPanel: !1
```

#### 30. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L319-L364` → after: `L1238-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1238-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1238-L1284) · [Before (L319-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L319-L364)

```diff
-             }), !Vy && (0, pO.jsxs)(VO.X, {
-               className: nO()("ShaderPackBrowseFilterToggle", {
-                 Open: qO
-               }),
-               pressed: qO,
-               onClick: () => {
-                 xO(!qO)
-               },
-               children: [fO("shaderPackListing:filter"), " ", (0, pO.jsx)(HO.c, {
-                 name: qO ? "angle-up" : "angle-down"
-               })]
-             }), (0, pO.jsx)("div", {
-               className: "ShaderPackBrowseSpace"
-             }), cO.featureFlags.settings.canUseShaderPacks && (0, pO.jsxs)(VO.j, {
-               onClick: () => {
-                 GO(ZO.$)
- ... (30 more removed lines; see GitHub link above)
+             }), nF && (0, TD.jsx)("div", {
+               className: "GameInformationBottom",
+               children: (0, TD.jsxs)("section", {
+                 className: "LobbyCollection",
+                 children: [(0, TD.jsxs)("div", {
+                   className: hD()("LobbyCollectionHeader", {
+                     SandboxWorldsLobbyCollectionHeader: !0 === PJ.showWorldsInsteadOfCustomLobbies
+                   }),
+                   children: [!0 === PJ.showWorldsInsteadOfCustomLobbies && (0, TD.jsxs)("h2", {
+                     className: "LobbyCollectionTitle",
+                     children: [(0, TD.jsx)(RD.e, {
+                       name: "planet-ringed",
+                       kit: "duotone"
+                     }), (0, TD.jsxs)("div", {
+                       className: "LobbyCollectionTitleText",
+                       children: [(0, TD.jsx)("div", {
+ ... (31 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L366-L394` → after: `L1286-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1286-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1286-L1302) · [Before (L366-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L366-L394)

```diff
-                 })
-               }, OO)
-             })), ty && (0, pO.jsx)(VO.X, {
-               className: nO()("ShaderPackBrowseFeature", {
-                 Without: "without" === XO.banned
-               }),
-               active: "with" === XO.banned,
-               pressed: null !== XO.banned,
-               onClick: () => {
-                 const OO = "without" === XO.banned && !NO.current && (0, ZO.r)(XO);
-                 dy({
-                   banned: (0, ZO.F)(XO.banned),
-                   ...OO && {
-                     withFeatures: [],
-                     withoutFeatures: []
-                   }
- ... (13 more removed lines; see GitHub link above)
+                 }), (0, TD.jsxs)("div", {
+                   className: "CustomLobbyList",
+                   children: [(0, TD.jsxs)("div", {
+                     className: "CustomLobbyListInner",
+                     children: [(0, TD.jsx)(LJ.e, {
+                       label: "Create",
+                       gameNameWithVariation: eJ.gameNameWithVariation,
+                       onClick: () => {
+                         (0, WD.f)(eJ.gameNameWithVariation)
+                       }
+                     }), !0 === wJ && (0, TD.jsx)(LJ.g, {}), !1 === wJ && (0, TD.jsx)(qJ, {
+                       customLobbies: AJ,
+                       favouriteLobbies: JF,
+                       toggleLikeLobby: LF,
+                       showReport: HD.featureFlags.useSocialFeatures && "owned" !== kF
+                     })]
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L398-L430` → after: `L1306-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1306-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1306-L1344) · [Before (L398-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L398-L430)

```diff
-           })]
-         }), (!Vy || null !== Hy) && (0, pO.jsx)("div", {
-           className: "ShaderPackBrowseScenes",
-           children: (0, pO.jsx)(iO.d, {
-             selected: oO,
-             onSelect: uO,
-             imageUrl: OO => null === Hy ? null : (0, BO.v)(KO.clientSideServerUrls.s3Url, Hy, OO, "thumb")
-           })
-         }), (0, pO.jsx)(sO, {
-           results: WO,
-           loading: eO,
-           failed: MO,
-           onRetry: () => {
-             Ey((OO => OO + 1))
-           },
-           view: XO,
- ... (17 more removed lines; see GitHub link above)
+           }), !nF && qF]
+         })
+       })
+     }
+ 
+     function aJ(DD) {
+       let {
+         variation: JD,
+         isSelected: FD,
+         children: sD
+       } = DD;
+       const pD = pJ.b[JD],
+         jD = (0, xD.n)(JD, (0, xD.o)(pD)),
+         tD = (0, UD.e)(jD),
+         eD = (0, dD.c)([(0, xD.j)(JD, (0, xD.c)(pD))]);
+       return (0, TD.jsxs)(kD.e, {
+ ... (23 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L434` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1348) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L434)

```diff
-   9115: (OO, yO, EO) => {
+   9334: (DD, JD, FD) => {
```

#### 34. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L438` → after: `L1352-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1352-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1352-L1360) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L438)

```diff
-     var kO = EO(1230),
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1927),
+       xD = FD(3016),
+       dD = FD(1385),
+       uD = FD(1875),
+       pD = FD(1761),
+       zD = FD(1788),
+       jD = FD(1319),
```

#### 35. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L440-L441` → after: `L1362-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1362-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1362-L1363) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L440-L441)

```diff
-       zO = EO(1358),
-       nO = EO(1265);
+       eD = FD(9325),
+       yD = FD(1349);
```

#### 36. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L445` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1367) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L445)

```diff
-         item: yO,
+         info: JD,
```

#### 37. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L450-L456` → after: `L1432-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1432-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1432-L1597) · [Before (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L450-L456)

```diff
-       } = (0, zO.B)();
-       return null === yO.renderId || yO.previewsOutdated ? (0, nO.jsx)("div", {
-         className: LO()("ShaderPackPreviewsNotice", EO),
-         children: (0, nO.jsx)("span", {
-           children: kO(null === yO.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       } = (0, rD.I)(), {
+         userContext: eD
+       } = (0, dD.b)(), GD = (0, xD.b)(), [LD, SD] = (0, kD.useState)(null), [fD, nD] = (0, kD.useState)(null), [qD, ID] = (0, kD.useState)(!1), cD = (0, kD.useCallback)((() => {
+         nD(null), UD.b.getGameApprovalInfo(eD, JD).then((DD => {
+           GD.current && SD(DD)
+         })).catch((DD => {
+           console.error("Failed to get game approval info", DD), GD.current && nD(tD("studio:approvalLoadFailed"))
+         }))
+       }), [eD, JD, GD, tD]);
+       (0, kD.useEffect)((() => {
+         cD()
+       }), [cD]);
+       const CD = DD => {
+         qD || (ID(!0), UD.b.setGameApproval(eD, JD, DD).then((() => {
+           null === jD || void 0 === jD || jD(), GD.current && cD()
+         })).catch((DD => {
+ ... (150 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L459` → after: `L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1600) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L459)

```diff
-   9131: (OO, yO, EO) => {
+   38871: (DD, JD, FD) => {
```

#### 39. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L463-L468` → after: `L1604-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1604-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1604-L1728) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L463-L468)

```diff
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(9106),
-       nO = EO(1358),
-       dO = EO(9098),
-       BO = EO(1265);
+     var kD = FD(66),
+       sD = FD(6184);
+ 
+     function UD() {
+       const [DD, JD] = (0, kD.useState)(!1);
+       return (0, kD.useLayoutEffect)((() => {
+         let DD = !0;
+         return (0, sD.g)().then((() => {
+           DD && JD(!0)
+         })), () => {
+           DD = !1
+         }
+       }), []), DD
+     }
+   },
+   12649: (DD, JD, FD) => {
+ ... (109 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L471-L475` → after: `L1731-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1731-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1731-L1783) · [Before (L471-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L471-L475)

```diff
-       let {
-         selected: yO,
-         onSelect: EO,
-         imageUrl: kO
-       } = OO;
+       var JD, FD, kD;
+       return null !== (JD = null !== (FD = (0, UD.i)() ? function(DD) {
+         for (const [JD, FD] of Object.entries(uD)) {
+           const kD = [JD, ...FD.map((DD => (0, dD.$b)(JD, DD)))];
+           if (kD.includes(DD)) return kD
+         }
+         return null
+       }(DD) : null) && void 0 !== FD ? FD : null === (kD = zD.b[DD]) || void 0 === kD ? void 0 : kD.listedVariations) && void 0 !== JD ? JD : null
+     }
+ 
+     function SD(DD) {
+       var JD, FD;
+       const kD = LD(DD);
+       if (!kD || 0 === kD.length || kD.includes(DD)) return DD;
+       const sD = tD.h.getItem((0, yD.n)(DD));
+       return sD && kD.includes(sD) ? sD : null !== (JD = null === (FD = zD.b[DD]) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : kD[0]
+ ... (37 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L477-L502` → after: `L1785-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1785-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/169.js#L1785-L1833) · [Before (L477-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/169.js#L477-L502)

```diff
-         t: HO
-       } = (0, nO.B)();
-       return (0, BO.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: zO.L.map((OO => {
-           const zO = kO(OO);
-           return (0, BO.jsxs)("button", {
-             type: "button",
-             "aria-pressed": OO === yO,
-             className: LO()("ShaderPackViewOption", {
-               Selected: OO === yO
-             }),
-             onClick: () => {
-               EO(OO)
-             },
-             children: [null !== zO && (0, BO.jsx)("img", {
- ... (10 more removed lines; see GitHub link above)
+         joinFailure: xD
+       } = JD.debugResult, zD = "refused" === (null === xD || void 0 === xD ? void 0 : xD.at) ? xD.code : null;
+       return zD === sD.d.reviewLobbyEmpty.code ? (fD(DD, DD("general:cantJoinThisGame"), sD.d.reviewLobbyEmpty.text), !0) : zD === sD.d.schematicNotPublished.code ? (async function(DD, JD) {
+         const FD = BD(),
+           kD = await SD(FD);
+         if (null === kD || kD.gamePublished || !await async function(DD) {
+             const JD = await tD.userContextManager.getCurrentUserContext();
+             return !JD.playerHasRank("developer") || JD.getPlayerName() === DD.owner.name
+           }(kD)) return void fD(DD, DD("general:cantJoinThisGame"), JD);
+         await LD(DD, "rocket-launch", DD("studio:gameNotPublishedTitle", {
+           game: kD.name
+         }), DD("studio:publishInStudio"), FD)
+       }(DD, JD.message), !0) : (zD === sD.d.schematicBanned.code || zD === sD.d.customGameTakenDown.code) && (SD(BD()).then((JD => {
+         GD(DD, JD)
+       })), !0)
+     }
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L6` → after: `L4-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/170.js#L4-L424) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/170.js#L4-L6)

```diff
-   9123: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => VO,
+   38193: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => uD,
+       e: () => tD,
+       i: () => zD,
+       l: () => dD,
+       o: () => jD,
+       r: () => xD
+     });
+     var kD = FD(2481);
+     let sD = !1;
+     const UD = [];
+ 
+     function xD(DD) {
+       if (DD !== sD) {
+         sD = DD;
+ ... (405 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L95-L108` → after: `L428-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L428-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/170.js#L428-L436) · [Before (L95-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/170.js#L95-L108)

```diff
-       nb: () => pO,
-       r: () => jO,
-       s: () => tO,
-       v: () => sO,
-       z: () => xO
-     });
-     var kO = EO(9106),
-       LO = EO(685),
-       zO = EO(6539);
-     const nO = "/shader-packs",
-       dO = `${nO}/publish`;
- 
-     function BO(OO) {
-       return `${nO}/${encodeURIComponent(OO)}`
+       o: () => tD
+     });
+     var kD = FD(41981);
+     const sD = "data-camera-fade",
+       UD = "data-catches-game-presses",
+       xD = "data-camera-fade-layer";
+ 
+     function dD(DD) {
+       return DD instanceof Element && DD.hasAttribute(UD)
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L117-L181` → after: `L445-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L445-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/170.js#L445-L559) · [Before (L117-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/170.js#L117-L181)

```diff
-       return HO
-     }
- 
-     function VO() {
-       HO = null
-     }
- 
-     function tO(OO) {
-       return OO.playerHasRank("developer") || OO.playerHasRank("admin")
-     }
-     const gO = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       wO = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
- ... (49 more removed lines; see GitHub link above)
+       const DD = document.createElement("div"),
+         {
+           style: JD
+         } = DD;
+       return JD.position = "absolute", JD.left = "0", JD.right = "0", JD.pointerEvents = "none", DD
+     }
+ 
+     function jD(DD) {
+       const JD = zD();
+       return JD.style[DD] = "0", JD.style.height = 100 * kD.e + "%", JD.style.background = "#000000", JD.style.pointerEvents = "auto", tD(JD), JD
+     }
+ 
+     function tD(DD) {
+       DD.setAttribute(UD, "");
+       const JD = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       DD.addEventListener("mousedown", yD), DD.addEventListener("contextmenu", eD);
+ ... (99 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L183-L303` → after: `L561-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L561-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/170.js#L561-L576) · [Before (L183-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/170.js#L183-L303)

```diff
-       const kO = oO(yO);
-       (0, zO.h)(OO, KO, "explore" === yO.section ? null : yO.section), (0, zO.h)(OO, cO, yO.sort === ZO ? null : yO.sort), (0, zO.h)(OO, FO, kO === vO ? null : kO), (0, zO.h)(OO, fO, yO.searchQuery), (0, zO.h)(OO, GO, null !== (EO = UO(yO.banned)) && void 0 !== EO ? EO : null), ( … [truncated]
-     }
- 
-     function mO(OO) {
-       const yO = new URLSearchParams;
-       return pO(yO, {
-         section: "explore",
-         sort: ZO,
-         withFeatures: "strict" === OO ? [OO] : [OO, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${nO}?${yO.toString()}`
-     }
- ... (105 more removed lines; see GitHub link above)
+       return kD.set(DD, (null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : 0) + 1), UD(), () => {
+         const JD = kD.get(DD) - 1;
+         0 === JD ? kD.delete(DD) : kD.set(DD, JD), UD()
+       }
+     }
+ 
+     function dD() {
+       return [...kD.keys()]
+     }
+ 
+     function uD(DD) {
+       sD.push(DD)
+     }
+   },
+   42593: (DD, JD, FD) => {
+     FD.d(JD, {
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L305-L306` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/170.js#L578-L579) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/170.js#L305-L306)

```diff
-       f: () => DO,
-       g: () => bO,
+       e: () => dD,
+       h: () => jD,
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L309-L332` → after: `L582-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L582-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/170.js#L582-L634) · [Before (L309-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/170.js#L309-L332)

```diff
-       s: () => gO,
-       v: () => fO,
-       w: () => BO,
-       z: () => LO
-     });
-     const kO = ["forest", "desert", "water", "night", "cave"];
-     const LO = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
- ... (8 more removed lines; see GitHub link above)
+       q: () => zD,
+       t: () => uD
+     });
+     let kD = null,
+       sD = null,
+       UD = null;
+ 
+     function xD(DD) {
+       kD = DD
+     }
+ 
+     function dD() {
+       return kD
+     }
+ 
+     function uD(DD) {
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L335-L363` → after: `L637-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L637-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/170.js#L637-L654) · [Before (L335-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/170.js#L335-L363)

```diff
-       return OO.slice(0, yO).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const QO = 64,
-       hO = 512,
-       VO = 18e5;
- 
-     function tO(OO) {
-       const yO = OO,
-         EO = null === yO || void 0 === yO ? void 0 : yO.files;
-       return "number" === typeof(null === yO || void 0 === yO ? void 0 : yO.apiVersion) && "string" === typeof yO.name && (null === yO.author || "string" === typeof yO.author) && (void 0 === yO.keepCircleShadows || "boolean" === typeof yO.keepCircleShadows) && "object" === typeof … [truncated]
-     }
- 
-     function gO(OO, yO) {
-       return {
-         apiVersion: yO.apiVersion,
-         name: OO.name,
- ... (13 more removed lines; see GitHub link above)
+       return dD(JD) > dD(DD) ? JD : DD
+     }
+   },
+   9349: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD,
+       i: () => UD,
+       j: () => dD,
+       l: () => pD
+     });
+     const kD = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((DD => `Key${DD}`)), ...Array.from({
+         length: 10
+       }, ((DD, JD) => `Digit${JD}`)), ...Array.from({
+         length: 12
+       }, ((DD, JD) => `F${JD+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L367-L379` → after: `L658-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L658-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/170.js#L658-L668) · [Before (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/170.js#L367-L379)

```diff
-       return OO === UO || null !== (yO = null === OO || void 0 === OO ? void 0 : OO.startsWith(RO)) && void 0 !== yO && yO
-     }
- 
-     function cO(OO, yO) {
-       return `shaderPacks/${OO}/${yO}.json`
-     }
- 
-     function FO(OO, yO, EO, kO) {
-       return null === yO.renderId ? fO(OO, yO.baselineVersion, EO, kO) : `${OO}/${function(OO,yO,EO,kO){return`shaderPacks/${OO}/${yO}/${EO}-${kO}.webp`}(yO.packId,yO.renderId,EO,kO)}`
-     }
- 
-     function fO(OO, yO, EO, kO) {
-       return `${OO}/${function(OO,yO,EO){return`shaderPacks/baseline/${OO}/${yO}-${EO}.webp`}(yO,EO,kO)}`
+       return null !== (JD = sD.get(DD)) && void 0 !== JD ? JD : 0
+     }
+     const xD = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
+ 
+     function dD(DD) {
+       return /^Key[A-Z]$/.test(DD) ? "letter" : /^(Digit|Numpad)\d$/.test(DD) ? "digit" : xD.has(DD) ? "symbol" : null
+     }
+     const uD = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
+ 
+     function pD(DD) {
+       return 1 << uD.indexOf(DD)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L144` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L4) · [Before (L4-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L4-L144)

```diff
-   43405: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => HO
-     });
-     var kO = EO(9195),
-       LO = EO(4740),
-       zO = EO(7483),
-       nO = EO(43413),
-       dO = EO(1265);
-     const BO = {
-       none: {
-         title: "shaderPack:choiceNone",
-         subtitle: "shaderPack:noneSubtitle"
-       },
-       low: {
-         title: "shaderPack:choiceLow",
- ... (125 more removed lines; see GitHub link above)
+   9375: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L149-L160` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L9-L12) · [Before (L149-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L149-L160)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
-       zO = EO.n(LO),
-       nO = EO(7438),
-       dO = EO(1772),
-       BO = EO(1674),
-       HO = EO(1358),
-       QO = EO(9156),
-       hO = EO(5700),
-       VO = EO(7483),
-       tO = EO(7491),
-       gO = EO(1265);
+     var kD = FD(4801),
+       sD = FD(3940),
+       UD = FD(4975),
+       xD = FD(1349);
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L164-L166` → after: `L16-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L16-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L16-L102) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L164-L166)

```diff
-         busy: yO,
-         disabled: EO,
-         onFiles: kO
+         item: JD
+       } = DD;
+       if ("giftVoucher" === JD.kind) {
+         const DD = (0, kD.e)(JD.pack);
+         return null === DD ? null : (0, xD.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: DD,
+           alt: "",
+           draggable: !1
+         })
+       }
+       const FD = function(DD) {
+         switch (DD.kind) {
+           case "xpBoost":
+             return {
+               kind: "xpBoost", multiplier: DD.multiplier
+ ... (71 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L170-L181` → after: `L106-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L106-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L106-L122) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L170-L181)

```diff
-       } = (0, HO.B)(), {
-         getRootProps: QO,
-         getInputProps: hO,
-         isDragActive: VO,
-         open: wO
-       } = (0, nO.b)({
-         onDrop: kO,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: EO
-       });
+       } = (0, uD.I)(), {
+         userContext: UD
+       } = (0, rD.b)(), {
+         friends: xD
+       } = (0, LD.j)(), dD = (0, kD.useMemo)((() => (0, LD.f)(xD).slice(0, 5)), [xD]), [jD, tD] = (0, kD.useState)(""), [yD, hD] = (0, kD.useState)(null), [GD, SD] = (0, kD.useState)(null), ZD = (0, kD.useRef)(null), VD = async DD => {
+         const kD = DD.trim();
+         if ("" === kD || null !== yD) return;
+         hD(kD), SD(null);
+         const xD = await (0, cD.f)(UD, JD.id, kD);
+         if (hD(null), "gifted" === xD) return pD.h.showMessage({
+           translationKey: "metaInventory:gifted",
+           params: {
+             name: kD
+           }
+         }), void FD();
+         SD(sD(`metaInventory:giftError_${xD}`))
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L183-L186` → after: `L124-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L124-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L124-L154) · [Before (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L183-L186)

```diff
-         ...QO({
-           className: zO()("ShaderPackDropZone", {
-             ActiveDrag: VO,
-             Disabled: EO
+         className: "PromptGenericPopup MetaInventoryGiftPopup",
+         children: [(0, CD.jsxs)("div", {
+           className: "MetaInventoryGiftPopupHead",
+           children: [(0, CD.jsx)("div", {
+             className: "MetaInventoryItemArt",
+             children: (0, CD.jsx)(ID.d, {
+               item: JD
+             })
+           }), (0, CD.jsxs)("div", {
+             children: [(0, CD.jsx)("div", {
+               className: "PromptGenericPopupTitle SmallTextBold",
+               children: sD("metaInventory:giftTitle", {
+                 name: (0, fD.j)(JD.pack)
+               })
+             }), (0, CD.jsx)("div", {
+               className: "MetaInventoryItemDetail",
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L188-L191` → after: `L156-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L156-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L156-L227) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L188-L191)

```diff
-         }),
-         children: [(0, gO.jsx)("input", {
-           ...hO({
-             webkitdirectory: "true"
+         }, DD.name))), (0, CD.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, CD.jsx)(qD.b, {
+             className: "MetaInventoryGiftPopupInput",
+             domRef: ZD,
+             placeholderText: sD("metaInventory:giftSearch"),
+             maxLength: BD.l,
+             ariaLabel: sD("metaInventory:giftSearch"),
+             stopPropagation: !0,
+             onValueChange: DD => {
+               tD(DD)
+             },
+             onEnter: () => {
+               VD(jD)
+             }
+           }), (0, CD.jsx)(eD.h, {
+ ... (56 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L193` → after: `L229-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L229-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L229-L269) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L193)

```diff
-         }), yO && (0, gO.jsx)(dO.d, {}), !yO && (0, gO.jsxs)(gO.Fragment, {
+       }
+     }
+     const KD = new Set;
+ 
+     function ED(DD) {
+       let {
+         stack: JD,
+         busy: FD,
+         newIds: sD,
+         onAct: UD
+       } = DD;
+       const {
+         t: xD
+       } = (0, uD.I)(), [dD, pD] = (0, kD.useState)(!1), [zD] = JD.items, jD = JD.items.some((DD => sD.has(DD.id))), {
+         title: tD,
+         detail: yD
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L195-L197` → after: `L271-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L271-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L271-L381) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L195-L197)

```diff
-             className: "ShaderPackDropZoneIcon",
-             children: (0, gO.jsx)(BO.c, {
-               name: "up-from-bracket"
+             className: "MetaInventoryItemTitle",
+             children: tD
+           }), (0, CD.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: yD
+           }), dD && (0, CD.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: bD(zD, xD, Date.now())
+           })]
+         }), (0, CD.jsx)("div", {
+           className: "MetaInventoryItemActionSlot",
+           onClick: DD => {
+             DD.stopPropagation()
+           },
+           children: (0, CD.jsx)(mD, {
+             item: zD,
+ ... (95 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L199-L205` → after: `L383-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L383-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L383-L480) · [Before (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L199-L205)

```diff
-           }), (0, gO.jsx)("div", {
-             className: "ShaderPackDropZoneInstructions",
-             children: LO((0, tO.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-           }), (0, gO.jsx)(tO.b, {
-             disabled: EO,
-             openFolderPicker: wO,
-             onFiles: kO
+           } else {
+             const JD = await (0, cD.b)(BD, DD.id);
+             pD.h.showMessage("claimed" === JD ? {
+               translationKey: `metaInventory:goldClaimed_${DD.currency}`,
+               params: {
+                 amount: String(DD.amount)
+               }
+             } : {
+               translationKey: `metaInventory:claimError_${JD}`
+             })
+           }
+           ID(!1)
+         } else ! function(DD) {
+           SD.NotificationProvider.showCustomPopup({
+             body: JD => (0, CD.jsx)(ZD, {
+               item: DD,
+ ... (82 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L234-L714` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L486) · [Before (L234-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L234-L714)

```diff
-   43418: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => DO,
-       g: () => UO
-     });
-     var kO = EO(58),
-       LO = EO(1836),
-       zO = EO(1829),
-       nO = EO(21),
-       dO = EO(2436),
-       BO = EO(1962),
-       HO = EO(104),
-       QO = EO(92),
-       hO = EO(38402),
-       VO = EO(9098),
-       tO = EO(1265);
- ... (465 more removed lines; see GitHub link above)
+   9381: (DD, JD, FD) => {
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L717-L718` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L489) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L717-L718)

```diff
-       f: () => tO,
-       j: () => hO
+       f: () => pD
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L720-L739` → after: `L491-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L491-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L491-L529) · [Before (L720-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L720-L739)

```diff
-     var kO = EO(5354),
-       LO = EO(9195),
-       zO = EO(9204),
-       nO = EO(5425),
-       dO = EO(725);
-     const BO = 100,
-       HO = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function QO(OO) {
-       var yO;
-       const EO = null !== (yO = OO.warnings) && void 0 !== yO ? yO : [],
-         kO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && HO.some((yO => OO.message.includes(yO))) && EO.some((yO => yO.file === OO.file && yO.line === OO.line))));
-       return kO ? {
-         forWarnings: kO,
-         errors: EO,
-         warnings: []
- ... (4 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(414),
+       UD = FD(1324),
+       xD = FD(1334),
+       dD = FD(1748),
+       uD = FD(5141);
+ 
+     function pD() {
+       const DD = (0, UD.h)();
+       if (function() {
+           const [DD, JD] = (0, kD.useState)((() => dD.NotificationProvider.hasPopup()));
+           return (0, kD.useEffect)((() => {
+             const DD = () => {
+               JD(dD.NotificationProvider.hasPopup())
+             };
+             return DD(), dD.NotificationProvider.subscribePopupChanges(DD)
+ ... (23 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L743-L759` → after: `L533-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L533-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L533-L547) · [Before (L743-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L743-L759)

```diff
-     function hO(OO, yO, EO) {
-       let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dO.q)();
-       return VO(OO, OO.Cx(yO, (0, nO.shaderPackTextures)()), EO, kO)
-     }
-     async function VO(OO, yO, EO, LO) {
-       if (yO.errors.length > 0) return gO(OO, yO.errors, yO);
-       const zO = await
-       function(OO) {
-         return (0, dO.d)(OO, "validate the shader pack")
-       }(LO);
-       if (!zO) return null;
-       if (void 0 !== EO && (0, kO.o)(EO)) return gO(OO, [], yO);
-       const nO = await async function(OO) {
-         try {
-           return await OO.requestDevice()
-         } catch (yO) {
- ... (1 more removed lines; see GitHub link above)
+     function sD(DD) {
+       const JD = new Map;
+       for (const sD of DD) {
+         var FD;
+         const DD = kD(sD);
+         JD.set(DD, [...null !== (FD = JD.get(DD)) && void 0 !== FD ? FD : [], sD])
+       }
+       return [...JD.entries()].map((DD => {
+         let [JD, FD] = DD;
+         return {
+           key: JD,
+           items: [...FD].sort(((DD, JD) => {
+             var FD, kD;
+             return (null !== (FD = DD.expiresAt) && void 0 !== FD ? FD : 1 / 0) - (null !== (kD = JD.expiresAt) && void 0 !== kD ? kD : 1 / 0) || DD.createdAt - JD.createdAt
+           }))
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L761-L820` → after: `L549-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L549-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L549-L553) · [Before (L761-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L761-L820)

```diff
-       }(zO);
-       if (!nO) return null;
-       let BO = !1;
-       nO.lost.then((() => {
-         BO = !0
-       }));
-       try {
-         const EO = await Promise.all(yO.validationModules.map((yO => async function(OO, yO, EO) {
-           yO.pushErrorScope("validation");
-           const kO = yO.createShaderModule({
-               code: EO.code
-             }),
-             LO = yO.popErrorScope(),
-             {
-               messages: zO
-             } = await kO.getCompilationInfo(),
- ... (44 more removed lines; see GitHub link above)
+       }))
+     }
+     FD.d(JD, {
+       c: () => sD
+     })
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L822-L910` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/171.js#L555-L557) · [Before (L822-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/171.js#L822-L910)

```diff
-   9106: (OO, yO, EO) => {
-     EO.d(yO, {
-       D: () => FO,
-       E: () => zO,
-       G: () => dO,
-       I: () => nO,
-       L: () => kO,
-       N: () => VO,
-       O: () => QO,
-       R: () => cO,
-       S: () => hO,
-       W: () => HO,
-       c: () => wO,
-       f: () => DO,
-       g: () => bO,
-       k: () => tO,
- ... (73 more removed lines; see GitHub link above)
+   9366: () => {},
+   9368: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L4)

```diff
-   37607: (OO, yO, EO) => {
+   9375: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L6)

```diff
-       startHarnessShaderPack: () => hO
+       d: () => dD,
+       e: () => uD
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L70` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L9-L38) · [Before (L8-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L8-L70)

```diff
-     var kO = EO(9106),
-       LO = EO(5400),
-       zO = EO(5377),
-       nO = EO(9164),
-       dO = EO(5394),
-       BO = EO(5341),
-       HO = EO(5425),
-       QO = EO(9186);
-     async function hO(OO, yO) {
-       const {
-         stored: EO,
-         info: hO
-       } = await async function(OO, yO) {
-         const EO = await async function(OO) {
-           const yO = await fetch(OO);
-           if (!yO.ok) throw new Error(`Couldn't fetch the shader pack at ${OO}: HTTP ${yO.status}`);
- ... (47 more removed lines; see GitHub link above)
+     var kD = FD(4801),
+       sD = FD(3940),
+       UD = FD(4975),
+       xD = FD(1349);
+ 
+     function dD(DD) {
+       let {
+         item: JD
+       } = DD;
+       if ("giftVoucher" === JD.kind) {
+         const DD = (0, kD.e)(JD.pack);
+         return null === DD ? null : (0, xD.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: DD,
+           alt: "",
+           draggable: !1
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L72-L75` → after: `L40-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L40-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L40-L89) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L72-L75)

```diff
-       }(OO, yO), [VO] = hO.errors;
-       if (VO) {
-         const OO = null === VO.file ? "" : `${VO.file}:${VO.line}: `,
-           yO = hO.errors.length > 1 ? ` (${hO.errors.length-1} more)` : "";
+       }(JD);
+       return null === FD ? null : (0, xD.jsx)(UD.d, {
+         reward: FD
+       })
+     }
+ 
+     function uD(DD, JD) {
+       switch (DD.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, sD.j)(DD.pack), detail: JD("metaInventory:voucherDetail")
+           };
+         case "xpBoost":
+           return {
+             title: JD("metaInventory:xpBoostTitle", {
+               multiplier: DD.multiplier
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L77-L78` → after: `L91-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L91-L95) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L77-L78)

```diff
-           info: hO,
-           problem: `The shader pack doesn't compile: ${OO}${VO.message}${yO}`
+           key: JD,
+           items: [...FD].sort(((DD, JD) => {
+             var FD, kD;
+             return (null !== (FD = DD.expiresAt) && void 0 !== FD ? FD : 1 / 0) - (null !== (kD = JD.expiresAt) && void 0 !== kD ? kD : 1 / 0) || DD.createdAt - JD.createdAt
+           }))
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L81-L87` → after: `L136-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L136-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L136-L195) · [Before (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L81-L87)

```diff
-       return hO.runsInMode ? ((0, BO.setHarnessUrlShaderPack)(EO, yO), {
-         info: hO,
-         problem: null
-       }) : {
-         info: hO,
-         problem: `The shader pack runs nothing in ${yO} mode`
-       }
+       return (0, kD.useEffect)((() => (cD.current = !0, () => {
+         cD.current = !1
+       })), []), (0, kD.useEffect)((() => {
+         var DD;
+         BD(null !== (DD = rD.getPlayerName()) && void 0 !== DD ? DD : "")
+       }), [rD]), (0, kD.useEffect)((() => {
+         var DD;
+         yD && (null === (DD = qD.current) || void 0 === DD || DD.focus())
+       }), []), (0, tD.jsxs)(tD.Fragment, {
+         children: [(0, tD.jsxs)("div", {
+           className: "EnterAccNameDivWrapper",
+           "data-pad-initial-area": !0,
+           children: [(0, tD.jsxs)("div", {
+             className: "EnterAccNameInputRow",
+             children: [xD.featureFlags.canChangeName && (0, tD.jsx)(zD.b, {
+               className: "EnterName",
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L90` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L198) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L90)

```diff
-   9186: (OO, yO, EO) => {
+   38335: (DD, JD, FD) => {
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L92-L94` → after: `L200-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L200-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L200-L241) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L92-L94)

```diff
-       e: () => QO,
-       f: () => tO,
-       j: () => hO
+       d: () => jD,
+       f: () => zD
+     });
+     var kD = FD(1447),
+       sD = FD(105),
+       UD = FD(6962),
+       xD = FD(1385),
+       dD = FD(1862),
+       uD = FD(1788),
+       pD = FD(1349);
+ 
+     function zD(DD) {
+       return sD.featureFlags.useLogin && (null !== DD.loggedInInfo || DD.isLoggedIn())
+     }
+ 
+     function jD(DD) {
+ ... (26 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L96-L102` → after: `L243-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L243-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L243-L328) · [Before (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L96-L102)

```diff
-     var kO = EO(5354),
-       LO = EO(9195),
-       zO = EO(9204),
-       nO = EO(5425),
-       dO = EO(725);
-     const BO = 100,
-       HO = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var kD = FD(66),
+       sD = FD(1952),
+       UD = FD(748),
+       xD = FD(424),
+       dD = FD(2071),
+       uD = FD(1517),
+       pD = FD(1972),
+       zD = FD(1927),
+       jD = FD(5329);
+     const tD = {
+       retries: 2,
+       minTimeout: 2e3
+     };
+     var eD = FD(1377),
+       yD = FD(2068),
+       hD = FD(1385),
+ ... (70 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L106-L115` → after: `L332-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L332-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L332-L344) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L106-L115)

```diff
-       const EO = null !== (yO = OO.warnings) && void 0 !== yO ? yO : [],
-         kO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && HO.some((yO => OO.message.includes(yO))) && EO.some((yO => yO.file === OO.file && yO.line === OO.line))));
-       return kO ? {
-         forWarnings: kO,
-         errors: EO,
-         warnings: []
-       } : {
-         forWarnings: kO,
-         errors: OO.errors,
-         warnings: EO
+       let {
+         profile: FD
+       } = DD;
+       const {
+         t: kD,
+         selectedLanguage: sD
+       } = (0, GD.I)();
+       let UD = kD("homePage:profileUnknown");
+       if (FD.lastOnline) {
+         const DD = (0, GD.s)(sD.code, "homePage:profileTimeAgo");
+         UD = kD("homePage:profileTimeAgo", {
+           time: (0, xD.hb)(DD, FD.lastOnline, Date.now())
+         })
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L120-L167` → after: `L419-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L419-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L419-L429) · [Before (L120-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L120-L167)

```diff
-       let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dO.q)();
-       return VO(OO, OO.Cx(yO, (0, nO.shaderPackTextures)()), EO, kO)
-     }
-     async function VO(OO, yO, EO, LO) {
-       if (yO.errors.length > 0) return gO(OO, yO.errors, yO);
-       const zO = await
-       function(OO) {
-         return (0, dO.d)(OO, "validate the shader pack")
-       }(LO);
-       if (!zO) return null;
-       if (void 0 !== EO && (0, kO.o)(EO)) return gO(OO, [], yO);
-       const nO = await async function(OO) {
-         try {
-           return await OO.requestDevice()
-         } catch (yO) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", yO), null
- ... (32 more removed lines; see GitHub link above)
+       const kD = [];
+       for (let sD = FD - (0, oD.u)(FD); sD + oD.d > JD; sD -= oD.d) {
+         const UD = [];
+         for (let kD = sD; kD < sD + oD.d; kD++) UD.push(kD < JD || kD > FD ? null : {
+           day: kD,
+           played: DD.has(kD)
+         });
+         kD.push({
+           start: sD,
+           days: UD
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L170-L181` → after: `L433-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L433-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L433-L494) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L170-L181)

```diff
-     async function tO(OO, yO) {
-       var EO, kO;
-       let BO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => yO.Cx((0, zO.storedShaderPackFiles)(OO), (0, nO.shaderPackTextures)());
-       if (!(0, zO.shaderPackNeedsCheck)(OO, yO) || (0, zO.isOtherApiVersion)(OO) || null !== (EO = OO.validation) && void 0 !== EO && EO.failedInGame) return OO;
-       const HO = await VO(yO, BO(), (0, LO.shippedPresetOf)(OO), (0, dO.q)());
-       if (!HO) return OO;
-       const QO = !1 === (null === (kO = OO.validation) || void 0 === kO ? void 0 : kO.ok) && !OO.validation.fromRecheck,
-         hO = {
-           ...OO,
-           validation: QO ? HO : {
-             ...HO,
-             fromRecheck: !0
+     const XD = {
+       anyone: "homePage:profileVisibilityAnyone",
+       friends: "homePage:profileVisibilityFriends",
+       self: "homePage:profileVisibilitySelf"
+     };
+ 
+     function wD(DD) {
+       return DD instanceof HTMLElement && void 0 !== DD.dataset.day ? {
+         element: DD,
+         day: Number(DD.dataset.day)
+       } : null
+     }
+     const WD = (0, kD.memo)((function(DD) {
+         var JD, FD, sD, UD;
+         let {
+           playDays: dD,
+ ... (46 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L183-L184` → after: `L496-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L496-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L496-L721) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L183-L184)

```diff
-         };
-       return await (0, zO.replaceShaderPack)(OO, hO, yO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hO
+         }), [HD, ND, rD]);
+         const WD = (0, kD.useCallback)(((DD, JD) => {
+             cD(null === DD ? null : {
+               refusal: DD,
+               day: JD
+             })
+           }), []),
+           [AD, DJ] = (0, kD.useState)(null),
+           JJ = null === ID || null === MD || ID.day !== MD && "dayChanged" !== ID.refusal || "inGame" === ID.refusal && null === HD ? null : ID.refusal,
+           FJ = (0, oD.w)(ZD),
+           {
+             weeks: kJ,
+             daysPlayed: sJ,
+             streak: UJ
+           } = (0, kD.useMemo)((() => {
+             const {
+ ... (210 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L187` → after: `L724-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L724-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L724-L1068) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L187)

```diff
-     function gO(OO, yO, EO) {
+     function FJ(DD) {
+       return null !== JJ(DD)
+     }
+ 
+     function kJ(DD) {
+       return AD[JJ(DD).family]
+     }
+ 
+     function sJ(DD) {
+       const [JD, FD] = DD.split("-").map(Number);
+       return Date.UTC(JD, FD - 1, 1)
+     }
+     var UJ = FD(1748),
+       xJ = FD(4780);
+     const dJ = {
+       rare: "PlayerProfileTagRare",
+ ... (329 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L189-L194` → after: `L1070-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1070-L1079) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L189-L194)

```diff
-         headerVersion: (0, zO.pageShaderPackValidationVersion)(OO),
-         ok: 0 === yO.length,
-         errors: yO.slice(0, BO),
-         moreErrors: Math.max(0, yO.length - BO),
-         offInStrict: EO.offInStrict,
-         warnings: EO.warnings
+         privacy: (0, kD.useMemo)((() => {
+           if (null === FD) return null;
+           const JD = {
+               ...FD
+             },
+             kD = (null === UD || void 0 === UD ? void 0 : UD.userContext) === DD ? UD.bySection : {};
+           for (const [DD, FD] of Object.entries(kD)) void 0 !== FD && (JD[DD] = FD);
+           return JD
+         }), [FD, UD, DD]),
+         setVisibility: rD
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L198` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1574) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L198)

```diff
-   9106: (OO, yO, EO) => {
+   38400: (DD, JD, FD) => {
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L200-L218` → after: `L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1576) · [Before (L200-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L200-L218)

```diff
-       D: () => FO,
-       E: () => zO,
-       G: () => dO,
-       I: () => nO,
-       L: () => kO,
-       N: () => VO,
-       O: () => QO,
-       R: () => cO,
-       S: () => hO,
-       W: () => HO,
-       c: () => wO,
-       f: () => DO,
-       g: () => bO,
-       k: () => tO,
-       o: () => KO,
-       s: () => gO,
- ... (3 more removed lines; see GitHub link above)
+       c: () => GD
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L220` → after: `L1578-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1578-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1578-L1588) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L220)

```diff
-     const kO = ["forest", "desert", "water", "night", "cave"];
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(6841),
+       xD = FD(1447),
+       dD = FD(1788),
+       uD = FD(1862),
+       pD = FD(1927),
+       zD = FD(1748),
+       jD = FD(4292),
+       tD = FD(1530),
+       eD = FD(1349);
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L222-L233` → after: `L1590-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1590-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1590-L1608) · [Before (L222-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L222-L233)

```diff
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
+       youtube: {
+         icon: "youtube",
+         color: "#FF0033",
+         name: "YouTube"
+       },
+       tiktok: {
+         icon: "tiktok",
+         color: "#0F0F0F",
+         name: "TikTok"
+       },
+       instagram: {
+         icon: "instagram",
+         color: "#E1306C",
+         name: "Instagram"
+       },
+       twitter: {
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L235-L238` → after: `L1610-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1610-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1610-L1615) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L235-L238)

```diff
-       zO = ["popular", "updated", "newest"],
-       nO = 3,
-       dO = 32,
-       BO = 300;
+       twitch: {
+         icon: "twitch",
+         color: "#9146FF",
+         name: "Twitch"
+       }
+     };
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L240-L241` → after: `L1617-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1617-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/172.js#L1617-L1753) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/172.js#L240-L241)

```diff
-     function HO(OO, yO) {
-       return OO.slice(0, yO).replace(/[\uD800-\uDBFF]$/, "")
+     function hD(DD) {
+       let {
+         platform: JD
+       } = DD;
+       const FD = "youtube" === JD;
+       return (0, eD.jsxs)("span", {
+         className: sD()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: FD
+         }),
+         children: [FD && (0, eD.jsx)(jD.c, {
+           variant: "white"
+         }), !FD && (0, eD.jsx)(dD.e, {
+           name: yD[JD].icon,
+           kit: "brands"
+         })]
+       })
+ ... (121 more added lines; see GitHub link above)
```
