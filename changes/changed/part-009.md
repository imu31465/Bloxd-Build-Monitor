# Changed — Bundle Modifications Report (Part 009 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `9 / 90` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (258 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 215. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4589-L4594` → after: `L19476-L19493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19476-L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19476-L19493) · [Before (L4589-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4589-L4594)

```diff
-       const qU = oU ? UU.fluidSpeedMultiplier : yU ? UU.landSpeedMultiplier : UU.airSpeedMultiplier;
-       return UU.speedMultiplier * qU
-     }
- 
-     function bU(UU, oU, yU) {
-       return null !== UU.fixedHeading ? UU.fixedHeading : UU.steering ? oU : yU
+       return (uU = function(UU) {
+         var uU = function(UU, uU) {
+           if ("object" != tU(UU) || !UU) return UU;
+           var FU = UU[Symbol.toPrimitive];
+           if (void 0 !== FU) {
+             var aU = FU.call(UU, uU || "default");
+             if ("object" != tU(aU)) return aU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === uU ? String : Number)(UU)
+         }(UU, "string");
+         return "symbol" == tU(uU) ? uU : uU + ""
+       }(uU)) in UU ? Object.defineProperty(UU, uU, {
+         value: FU,
+         enumerable: !0,
+         configurable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4597` → after: `L19583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19583) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4597)

```diff
-   40562: (UU, oU, yU) => {
+   7076: (UU, uU, FU) => {
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4599` → after: `L19585-L19594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19585-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19585-L19594) · [Before (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4599)

```diff
-       b: () => VU
+       e: () => jU,
+       f: () => yU,
+       g: () => cU,
+       j: () => GU,
+       m: () => kU,
+       p: () => ZU,
+       q: () => QU,
+       t: () => BU,
+       u: () => IU,
+       x: () => zU
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4601` → after: `L19596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19596) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4601)

```diff
-     var qU = yU(422),
+     var tU = FU(6826),
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4603-L4621` → after: `L19598-L19612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19598-L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19598-L19612) · [Before (L4603-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4603-L4621)

```diff
-       DU = yU(2298);
-     let VU;
-     var kU, MU, ZU, nU, TU, hU, PU, pU, mU;
-     const CU = [1, 2, 0, 8, "c", 155, 7, "e", 6, 57, 255, "length", "undefined", 144, 63, "fromCodePoint", 12, "push", 80, 96, 3, "h", 185, 194, 91, 5, 105, 8191, 88, 13, 14, 4, "b", 188, 42, 221, "i", "g", 237, "d", void 0, 21, 1023, "a", 103, 65536, 10, 55296, 56320, 218, 227,  … [truncated]
- 
-     function wU(...UU) {
-       return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = function(...UU) {
-         for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = '*2%,x"wp^89@DYRt_leHCr05${#i~TFSv.byk6PBf3!Zm=1j]}>Q[|L(+hcNIV?/X&;n:7OJ<uoqEWAUaszKgMd4)`G', UU[CU[1]] = "" + (UU[CU[2]] || ""), UU[CU[4]] = UU[CU[1]].length, UU[CU[9]] = [], UU[CU[7]] = CU[2], UU[CU[8]] = CU[2], UU[CU[6]] = -CU[0 … [truncated]
-           if (UU[-CU[5]] = UU[CU[0]].indexOf(UU[CU[1]][UU[CU[3]]]), UU[-CU[5]] !== -CU[0])
-             if (UU[CU[6]] < CU[2]) UU[CU[6]] = UU[-CU[5]];
-             else {
-               YU(UU[CU[6]] += UU[-CU[5]] * CU[24], UU[CU[7]] |= UU[CU[6]] << UU[CU[8]], UU[CU[8]] += (UU[CU[6]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
-               do {
-                 YU(UU[CU[9]].push(UU[CU[7]] & CU[10]), UU[CU[7]] >>= CU[3], UU[CU[8]] -= CU[3])
-               } while (UU[CU[8]] > CU[6]);
-               UU[CU[6]] = -CU[0]
- ... (3 more removed lines; see GitHub link above)
+       gU = FU(7067),
+       pU = FU.n(gU),
+       nU = FU(6809),
+       NU = FU.n(nU),
+       dU = FU(6898),
+       AU = FU.n(dU),
+       oU = FU(6725),
+       WU = FU.n(oU),
+       KU = FU(55),
+       xU = FU(7078),
+       LU = FU(6805),
+       eU = FU(7096),
+       bU = FU(7101),
+       qU = ["children"],
+       CU = ["children"];
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4623-L4624` → after: `L19614-L19629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19614-L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19614-L19629) · [Before (L4623-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4623-L4624)

```diff
-     function KU(...UU) {
-       return UU[CU[11]] = CU[0], typeof nU !== CU[12] && nU ? (new nU).decode(new TU(UU[CU[2]])) : typeof hU !== CU[12] && hU ? hU.from(UU[CU[2]]).toString("utf-8") : mU(UU[CU[2]])
+     function vU(UU, uU) {
+       if (null == UU) return {};
+       var FU, tU, aU = function(UU, uU) {
+         if (null == UU) return {};
+         var FU = {};
+         for (var tU in UU)
+           if (Object.prototype.hasOwnProperty.call(UU, tU)) {
+             if (uU.indexOf(tU) >= 0) continue;
+             FU[tU] = UU[tU]
+           } return FU
+       }(UU, uU);
+       if (Object.getOwnPropertySymbols) {
+         var gU = Object.getOwnPropertySymbols(UU);
+         for (tU = 0; tU < gU.length; tU++) FU = gU[tU], uU.indexOf(FU) >= 0 || Object.prototype.propertyIsEnumerable.call(UU, FU) && (aU[FU] = UU[FU])
+       }
+       return aU
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4627-L4890` → after: `L19632-L19665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19632-L19665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19632-L19665) · [Before (L4627-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4627-L4890)

```diff
-     function FU() {}
-     YU(kU = {}, MU = ["t}OS&10Xs/T?5zw", 'bo">`.Jq?+^_jRblVL)LkfAevD[Nsk~yi1u^9d^FN?{70"9', "yt)Lu(~DXIzW_I*e", 'r/uQ@sX$Zlw:`}#kd,Wo~[Y/il;a+K2ShLj8a?af"', "g{0x*U<e./P,2gQ3A+>ii", "Z:O}!LdfQD2iuk`_.LJ~X]sy{cfNr_^", "RZ6o.Nl{fCScP{f6`Q8</cBy#R`ISRu{Zf}wrN}H{CNa*", "%;lF@P&5v;MvC … [truncated]
-       var UU, oU, yU, qU = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }];
-       YU(UU = void 0, oU = []);
-       try {
-         YU(UU = Object, oU[CU[17]]("".__proto__.constructor.name))
-       } catch (TU) {}
-       UU: for (yU = CU[2]; yU < qU[CU[11]]; yU++) try {
- ... (248 more removed lines; see GitHub link above)
+     function iU(UU) {
+       return iU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, iU(UU)
+     }
+     var sU = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+ ... (18 more added lines; see GitHub link above)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4893-L4929` → after: `L19668-L19676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19668-L19676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19668-L19676) · [Before (L4893-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4893-L4929)

```diff
-     function YU() {
-       YU = function() {}
-     }
-     VU = (...UU) => {
-       function oU(...UU) {
-         return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = function(...UU) {
-           for (YU(UU[CU[11]] = CU[0], UU[CU[73]] = 'B,=WTt]hlaMvOC%1#&YP2/}0c6~7!*$)3:d(FuJoSz[I;xmU4"qe._rEiypjwLk<QK5?@|VD^ZnGH`Af{R9Xb8N+s>g', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[CU[20]] = UU[CU[32]].length, UU[CU[39]] = [], UU[CU[57]] = CU[2], UU[-CU[44]] = CU[2], UU[-CU[ … [truncated]
-             if (UU[CU[74]] = UU[CU[73]].indexOf(UU[CU[32]][UU[CU[21]]]), UU[CU[74]] !== -CU[0])
-               if (UU[-CU[75]] < CU[2]) UU[-CU[75]] = UU[CU[74]];
-               else {
-                 YU(UU[-CU[75]] += UU[CU[74]] * CU[24], UU[CU[57]] |= UU[-CU[75]] << UU[-CU[44]], UU[-CU[44]] += (UU[-CU[75]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
-                 do {
-                   YU(UU[CU[39]].push(UU[CU[57]] & CU[10]), UU[CU[57]] >>= CU[3], UU[-CU[44]] -= CU[3])
-                 } while (UU[-CU[44]] > CU[6]);
-                 UU[-CU[75]] = -CU[0]
-               } return UU[-CU[75]] > -CU[0] && UU[CU[39]].push((UU[CU[57]] | UU[-CU[75]] << UU[-CU[44]]) & CU[10]), KU(UU[CU[39]])
- ... (21 more removed lines; see GitHub link above)
+     function yU(UU, uU) {
+       var FU = [],
+         tU = [];
+       return tU = Array.isArray(uU) ? uU.map((function(UU) {
+         return GU(UU)
+       })) : [GU(uU)], EU(UU).forEach((function(UU) {
+         var uU = aU()(UU, "type.displayName") || aU()(UU, "type.name"); - 1 !== tU.indexOf(uU) && FU.push(UU)
+       })), FU
+     }
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4931-L4932` → after: `L19678-L19720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19678-L19720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19678-L19720) · [Before (L4931-L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4931-L4932)

```diff
-         function yU(...UU) {
-           return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = oU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+     function cU(UU, uU) {
+       var FU = yU(UU, uU);
+       return FU && FU[0]
+     }
+     var zU = function(UU) {
+         if (!UU || !UU.props) return !1;
+         var uU = UU.props,
+           FU = uU.width,
+           tU = uU.height;
+         return !(!(0, LU.y)(FU) || FU <= 0 || !(0, LU.y)(tU) || tU <= 0)
+       },
+       JU = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       SU = function(UU) {
+         return UU && UU.type && NU()(UU.type) && JU.indexOf(UU.type) >= 0
+       },
+       ZU = function(UU) {
+ ... (27 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4934-L4937` → after: `L19722-L19733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19722-L19733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19722-L19733) · [Before (L4934-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4934-L4937)

```diff
-         const qU = new Set(process.argv.slice(CU[1]));
-         if (!qU.has(yU(119))) {
-           if (qU.size !== CU[0]) return CU[72];
-           if (!qU.has("-v")) return CU[72]
+         return !0
+       },
+       rU = function(UU, uU) {
+         if (pU()(UU) && pU()(uU)) return !0;
+         if (!pU()(UU) && !pU()(uU)) {
+           var FU = UU.props || {},
+             tU = FU.children,
+             aU = vU(FU, qU),
+             gU = uU.props || {},
+             nU = gU.children,
+             NU = vU(gU, CU);
+           return tU && nU ? (0, eU.c)(aU, NU) && QU(tU, nU) : !tU && !nU && (0, eU.c)(aU, NU)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4939-L4950` → after: `L19735-L19750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19735-L19750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19735-L19750) · [Before (L4939-L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4939-L4950)

```diff
-         return await (async (oU, yU) => {
-           function qU(...UU) {
-             for (YU(UU[CU[11]] = CU[0], UU[-CU[76]] = 'N;Oe9WBT{u+A5k(mgry^>P,bdl_7qH$j.46[]`FJ2U@RDI1|/"v!cLCfKionhG?aMV0)}zsS~pZ=E<%*#Xt&Qw3:Y8x', UU[CU[1]] = "" + (UU[CU[2]] || ""), UU[CU[4]] = UU[CU[1]].length, UU[CU[39]] = [], UU[CU[78]] = CU[2], UU[CU[61]] = CU[2], UU[CU[37 … [truncated]
-               if (UU[CU[77]] = UU[-CU[76]].indexOf(UU[CU[1]][UU[CU[21]]]), UU[CU[77]] !== -CU[0])
-                 if (UU[CU[37]] < CU[2]) UU[CU[37]] = UU[CU[77]];
-                 else {
-                   YU(UU[CU[37]] += UU[CU[77]] * CU[24], UU[CU[78]] |= UU[CU[37]] << UU[CU[61]], UU[CU[61]] += (UU[CU[37]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
-                   do {
-                     YU(UU[CU[39]].push(UU[CU[78]] & CU[10]), UU[CU[78]] >>= CU[3], UU[CU[61]] -= CU[3])
-                   } while (UU[CU[61]] > CU[6]);
-                   UU[CU[37]] = -CU[0]
-                 } return UU[CU[37]] > -CU[0] && UU[CU[39]].push((UU[CU[78]] | UU[CU[37]] << UU[CU[61]]) & CU[10]), KU(UU[CU[39]])
+         return !1
+       },
+       IU = function(UU, uU) {
+         var FU = [],
+           tU = {};
+         return EU(UU).forEach((function(UU, aU) {
+           if (SU(UU)) FU.push(UU);
+           else if (UU) {
+             var gU = GU(UU.type),
+               pU = uU[gU] || {},
+               nU = pU.handler,
+               NU = pU.once;
+             if (nU && (!NU || !tU[gU])) {
+               var dU = nU(UU, gU, aU);
+               FU.push(dU), tU[gU] = !0
+             }
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4953-L5035` → after: `L19782-L19788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19782-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19782-L19788) · [Before (L4953-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L4953-L5035)

```diff
-           function RU(...UU) {
-             return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = qU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
-           }
-           return yU === await UU() ? RU(122) + "l)" : ""
-         })(), CU[105]
-       });
-       const yU = UU[CU[2]][wU(123)][oU(124) + oU(125) + oU(126)](UU[CU[0]]);
-       UU[CU[43]] = UU[CU[2]][oU(CU[79])][oU(CU[54]) + oU(CU[91]) + oU(CU[92]) + oU(CU[93])](yU);
-       const qU = UU[CU[43]] === CU[83] ? UU[CU[2]][oU(CU[79])][oU(CU[84]) + oU(CU[85]) + oU(CU[86]) + oU(CU[87])](UU[CU[0]], oU(CU[80]) + oU(CU[81]) + oU(CU[82]) + CU[7]) : UU[CU[43]][oU(CU[80]) + oU(CU[81]) + oU(CU[82]) + CU[7]],
-         VU = UU[CU[43]] === CU[83] ? UU[CU[2]][oU(CU[79])][oU(CU[84]) + oU(CU[85]) + oU(CU[86]) + oU(CU[87])](UU[CU[0]], oU(CU[88]) + oU(CU[89]) + oU(CU[90])) : UU[CU[43]][oU(CU[88]) + oU(CU[89]) + oU(CU[90])];
-       YU(RU()[oU(142)](eU, CU[2], CU[2], UU[CU[25]]), RU().KC(eU, eU, RU()[oU(143)], UU[CU[20]].heading), RU()[oU(CU[13])](JU, UU[CU[31]].HC), JU[CU[0]] = CU[2]);
-       const ZU = UU[CU[1]][oU(145) + oU(146)]();
-       if (YU(UU[CU[43]] = UU[CU[2]][oU(CU[79])][oU(CU[54]) + oU(CU[91]) + oU(CU[92]) + oU(CU[93])](yU), UU[CU[32]] = UU[CU[43]] === CU[83] ? UU[CU[2]][oU(CU[79])][oU(CU[96]) + oU(CU[97]) + oU(CU[98])](UU[CU[0]], oU(CU[94]) + oU(CU[95])) : UU[CU[43]][oU(CU[94]) + oU(CU[95])]), !ZU … [truncated]
-         function pU(...UU) {
-           for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = '4A0RWD8QJh]Y31)7P!;|yonmEKsVNjS"FL[(gkX_}{Bb>$C~^ewzvtcx#=?6GI*&/5MU2Z`Hqi+<uf,9@a%dl:O.rTp', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[-CU[102]] = UU[CU[32]].length, UU[-CU[104]] = [], UU[CU[38]] = CU[2], UU[CU[8]] = CU[2], UU[-CU … [truncated]
-             if (UU[CU[103]] = UU[CU[0]].indexOf(UU[CU[32]][UU[CU[3]]]), UU[CU[103]] !== -CU[0])
- ... (67 more removed lines; see GitHub link above)
+     function pU(UU) {
+       return pU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, pU(UU)
+     }
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5037-L5039` → after: `L19790-L19799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19790-L19799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19790-L19799) · [Before (L5037-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5037-L5039)

```diff
-         function zU(UU) {
-           return typeof kU[UU] === CU[12] ? kU[UU] = NU(MU[UU]) : kU[UU]
-         }
+     function nU(UU, uU) {
+       var FU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var tU = Object.getOwnPropertySymbols(UU);
+         uU && (tU = tU.filter((function(uU) {
+           return Object.getOwnPropertyDescriptor(UU, uU).enumerable
+         }))), FU.push.apply(FU, tU)
+       }
+       return FU
+     }
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5041-L5113` → after: `L19801-L19811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19801-L19811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19801-L19811) · [Before (L5041-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5041-L5113)

```diff
-         function vU(...UU) {
-           YU(UU[CU[11]] = CU[2], UU[CU[32]] = function(...UU) {
-             for (YU(UU[CU[11]] = CU[0], UU[CU[43]] = UU[CU[2]].length, UU[-CU[114]] = [], UU[CU[20]] = CU[2], UU[CU[113]] = CU[2], UU[CU[2]].sort(((UU, oU) => UU - oU))), UU[CU[7]] = CU[2]; UU[CU[7]] < UU[CU[43]]; UU[CU[7]]++)
-               if (!(UU[CU[7]] > CU[2] && UU[CU[2]][UU[CU[7]]] === UU[CU[2]][UU[CU[7]] - CU[0]]))
-                 for (YU(UU[CU[20]] = UU[CU[7]] + CU[0], UU[CU[113]] = UU[CU[43]] - CU[0]); UU[CU[20]] < UU[CU[113]];)
-                   if (UU[CU[2]][UU[CU[7]]] + UU[CU[2]][UU[CU[20]]] + UU[CU[2]][UU[CU[113]]] < CU[2]) UU[CU[20]]++;
-                   else if (UU[CU[2]][UU[CU[7]]] + UU[CU[2]][UU[CU[20]]] + UU[CU[2]][UU[CU[113]]] > CU[2]) UU[CU[113]]--;
-             else {
-               for (UU[-CU[114]].push([UU[CU[2]][UU[CU[7]]], UU[CU[2]][UU[CU[20]]], UU[CU[2]][UU[CU[113]]]]); UU[CU[20]] < UU[CU[113]] && UU[CU[2]][UU[CU[20]]] === UU[CU[2]][UU[CU[20]] + CU[0]];) UU[CU[20]]++;
-               for (; UU[CU[20]] < UU[CU[113]] && UU[CU[2]][UU[CU[113]]] === UU[CU[2]][UU[CU[113]] - CU[0]];) UU[CU[113]]--;
-               YU(UU[CU[20]]++, UU[CU[113]]--)
-             }
-             return UU[-CU[114]]
-           }, console.log(UU[CU[32]]))
-         }
-         zU(CU[115]) + "r" in FU && vU(), UU[CU[46]] *= UU[CU[32]]
- ... (57 more removed lines; see GitHub link above)
+     function NU(UU) {
+       for (var uU = 1; uU < arguments.length; uU++) {
+         var FU = null != arguments[uU] ? arguments[uU] : {};
+         uU % 2 ? nU(Object(FU), !0).forEach((function(uU) {
+           dU(UU, uU, FU[uU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(FU)) : nU(Object(FU)).forEach((function(uU) {
+           Object.defineProperty(UU, uU, Object.getOwnPropertyDescriptor(FU, uU))
+         }))
+       }
+       return UU
+     }
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5115-L5116` → after: `L19813-L19821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19813-L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19813-L19821) · [Before (L5115-L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5115-L5116)

```diff
-           function SU(...UU) {
-             return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = jU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+     function dU(UU, uU, FU) {
+       return (uU = function(UU) {
+         var uU = function(UU, uU) {
+           if ("object" != pU(UU) || !UU) return UU;
+           var FU = UU[Symbol.toPrimitive];
+           if (void 0 !== FU) {
+             var tU = FU.call(UU, uU || "default");
+             if ("object" != pU(tU)) return tU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5118-L5127` → after: `L19823-L19851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19823-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19823-L19851) · [Before (L5118-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5118-L5127)

```diff
- 
-           function dU(...UU) {
-             YU(UU[CU[11]] = CU[2], UU[-CU[80]] = function(UU) {
-               var oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU = UU.length;
-               if (TU < CU[1]) return CU[2];
-               if (YU(oU = Math.max(...UU), yU = Math.min(...UU)), oU === yU) return CU[2];
-               for (YU(qU = Array(TU - CU[0]).fill(Number.MAX_SAFE_INTEGER), RU = Array(TU - CU[0]).fill(Number.MIN_SAFE_INTEGER), DU = Math.ceil((oU - yU) / (TU - CU[0])), VU = CU[2]), kU = CU[2]; kU < TU; kU++) UU[kU] !== yU && UU[kU] !== oU && YU(VU = Math.floor((UU[kU] - yU) / … [truncated]
-               for (YU(MU = Number.MIN_SAFE_INTEGER, ZU = yU), nU = CU[2]; nU < TU - CU[0]; nU++) qU[nU] === Number.MAX_SAFE_INTEGER && RU[nU] === Number.MIN_SAFE_INTEGER || YU(MU = Math.max(MU, qU[nU] - ZU), ZU = RU[nU]);
-               return MU = Math.max(MU, oU - ZU)
-             }, console.log(UU[-CU[80]]))
+           return ("string" === uU ? String : Number)(UU)
+         }(UU, "string");
+         return "symbol" == pU(uU) ? uU : uU + ""
+       }(uU)) in UU ? Object.defineProperty(UU, uU, {
+         value: FU,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : UU[uU] = FU, UU
+     }
+     var AU = function(UU) {
+       var uU = UU.children,
+         FU = UU.formattedGraphicalItems,
+         pU = UU.legendWidth,
+         nU = UU.legendContent,
+         dU = (0, gU.g)(uU, tU.d);
+ ... (13 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5129` → after: `L19853-L19867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19853-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19853-L19867) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5129)

```diff
-           gU(CU[78]) in FU && dU(), IU *= UU[CU[1]][SU(181) + SU(182)]
+         })))
+       }), []) : (FU || []).map((function(UU) {
+         var uU = UU.item,
+           FU = uU.type.defaultProps,
+           tU = void 0 !== FU ? NU(NU({}, FU), uU.props) : {},
+           gU = tU.dataKey,
+           pU = tU.name,
+           nU = tU.legendType;
+         return {
+           inactive: tU.hide,
+           dataKey: gU,
+           type: WU.iconType || nU || "square",
+           color: (0, aU.P)(uU),
+           value: pU || gU,
+           payload: tU
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5131-L5134` → after: `L19869-L19872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19869-L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19869-L19872) · [Before (L5131-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5131-L5134)

```diff
-         let BU = UU[CU[1]][gU(183) + gU(184) + "ss"] * hU;
-         hU < .3 && (BU *= hU), IU > BU && (IU = BU), YU(RU()[gU(CU[22])](nU, nU, IU), UU[CU[31]][gU(CU[69]) + gU(187)](nU))
-       }
-       UU[CU[31]][oU(CU[33]) + CU[121]] = UU[CU[1]][oU(189) + oU(CU[81]) + CU[121]] * (ZU ? qU : VU)
+       })), NU(NU(NU({}, WU), tU.d.getWithHeight(dU, pU)), {}, {
+         payload: AU,
+         item: dU
+       })
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5137` → after: `L19875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19875) · [Before (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5137)

```diff
-   40554: (UU, oU, yU) => {
+   7641: (UU, uU, FU) => {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5139-L5140` → after: `L19877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19877) · [Before (L5139-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5139-L5140)

```diff
-       c: () => MU,
-       g: () => kU
+       e: () => nU
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5142-L5184` → after: `L19879-L19882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19879-L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19879-L19882) · [Before (L5142-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5142-L5184)

```diff
-     var qU = yU(40562),
-       RU = yU(2298);
-     const DU = 2,
-       VU = 1,
-       kU = {
-         KZ: 1,
-         fluidDrag: -1,
-         fluidDragHorizontal: -1,
-         fluidDragVertical: -1,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.8,
-         canRun: !0,
-         jumpMultiplier: 1,
-         upwardImpulseOnUse: 0,
-         canAutoStep: !0,
- ... (27 more removed lines; see GitHub link above)
+     var tU = FU(7644),
+       aU = FU.n(tU),
+       gU = FU(6898),
+       pU = FU.n(gU);
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5186-L5196` → after: `L19884-L19885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19884-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19884-L19885) · [Before (L5186-L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5186-L5196)

```diff
-     function MU(UU, oU, yU, kU, MU, ZU, nU) {
-       if (MU.speed) return (0, qU.b)(oU, yU, kU, MU, ZU, nU, UU), void(MU.ticksToReachMaxIdleFriction = DU);
-       const TU = kU.isOnGround(),
-         hU = oU.bloxd.getSyncedClientOptions(oU.bloxd.getPlayerReader(yU)),
-         PU = null === hU ? oU.bloxd.getClientPredictedOption(yU, "groundFrictionScale") : hU.groundFrictionScale,
-         pU = null === hU ? oU.bloxd.getClientPredictedOption(yU, "airFrictionScale") : hU.airFrictionScale,
-         mU = TU ? PU : pU,
-         CU = Math.max(VU, mU),
-         wU = MU.ticksToReachMaxIdleFriction / DU,
-         KU = (0, RU.z)(CU, mU, wU);
-       ZU.friction = UU.standingFriction * ((null === hU ? oU.bloxd.getClientPredictedOption(yU, "airMomentumConservation") : hU.airMomentumConservation) ? KU : mU), MU.ticksToReachMaxIdleFriction > 0 && MU.ticksToReachMaxIdleFriction--
+     function nU(UU, uU, FU) {
+       return !0 === uU ? aU()(UU, FU) : pU()(uU) ? aU()(UU, uU) : UU
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5199` → after: `L19888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19888) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5199)

```diff
-   41141: (UU, oU, yU) => {
+   7101: (UU, uU, FU) => {
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5203-L5210` → after: `L19893-L19894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19893-L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19893-L19894) · [Before (L5203-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5203-L5210)

```diff
-       g: () => OU,
-       h: () => JU,
-       k: () => CU,
-       m: () => PU,
-       p: () => mU,
-       q: () => GU,
-       t: () => YU,
-       x: () => pU
+       i: () => oU,
+       k: () => WU
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5212-L5218` → after: `L19896-L19908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19896-L19908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19896-L19908) · [Before (L5212-L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5212-L5218)

```diff
-     var qU = yU(7938),
-       RU = yU(39925),
-       DU = yU(11120),
-       VU = yU(40547);
-     const kU = (0, DU.j)("Water"),
-       MU = (0, DU.j)("Lava"),
-       ZU = (0, DU.j)("Air"),
+     var tU = FU(55),
+       aU = FU(6725),
+       gU = FU.n(aU);
+ 
+     function pU(UU) {
+       return pU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, pU(UU)
+     }
+     var nU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       NU = ["points", "pathLength"],
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5220-L5226` → after: `L19910-L19912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19910-L19912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19910-L19912) · [Before (L5220-L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5220-L5226)

```diff
-         physicsState: {
-           type: qU.n.CAR,
-           tier: qU.i.KART
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null
+         svg: ["viewBox", "children"],
+         polygon: NU,
+         polyline: NU
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5228-L5236` → after: `L19914-L19953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19914-L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19914-L19953) · [Before (L5228-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5228-L5236)

```diff
-       TU = {
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .75, -.35]
-         }]
-       };
+       AU = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       oU = function(UU, uU) {
+         if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
+         var FU = UU;
+         if ((0, tU.isValidElement)(UU) && (FU = UU.props), !gU()(FU)) return null;
+         var aU = {};
+         return Object.keys(FU).forEach((function(UU) {
+           AU.includes(UU) && (aU[UU] = uU || function(uU) {
+             return FU[UU](FU, uU)
+           })
+         })), aU
+       },
+       WU = function(UU, uU, FU) {
+         if (!gU()(UU) || "object" !== pU(UU)) return null;
+         var tU = null;
+         return Object.keys(UU).forEach((function(aU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5238-L5257` → after: `L19955-L19981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19955-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19955-L19981) · [Before (L5238-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5238-L5257)

```diff
-     function hU(UU, oU, yU) {
-       return {
-         meshItemName: `INTERNAL_MESH_${UU}`,
-         physicsState: {
-           type: qU.n.CAR,
-           tier: oU
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .25, -.2]
-         }],
-         settings: {
-           effect: {
- ... (4 more removed lines; see GitHub link above)
+     function bU(UU) {
+       if ("object" === typeof UU && null !== UU) {
+         var uU = UU.$$typeof;
+         switch (uU) {
+           case tU:
+             switch (UU = UU.type) {
+               case gU:
+               case nU:
+               case pU:
+               case WU:
+               case KU:
+                 return UU;
+               default:
+                 switch (UU = UU && UU.$$typeof) {
+                   case AU:
+                   case dU:
+ ... (11 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5261-L5467` → after: `L19985-L20069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L19985-L20069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L19985-L20069) · [Before (L5261-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5261-L5467)

```diff
-     const PU = {
-         Boat: {
-           meshItemName: "INTERNAL_MESH_Boat",
-           physicsState: {
-             type: qU.n.BOAT,
-             tier: qU.h.WOOD
-           },
-           validBlockIds: [kU, MU],
-           meshSize: 1.2,
-           placeSound: "splash1"
-         },
-         "Obsidian Boat": {
-           meshItemName: "INTERNAL_MESH_Obsidian Boat",
-           physicsState: {
-             type: qU.n.BOAT,
-             tier: qU.h.OBSIDIAN
- ... (191 more removed lines; see GitHub link above)
+     FU = Symbol.for("react.module.reference"), uU.isFragment = function(UU) {
+       return bU(UU) === gU
+     }
+   },
+   7078: (UU, uU, FU) => {
+     UU.exports = FU(7087)
+   },
+   6704: (UU, uU, FU) => {
+     function tU(UU) {
+       var uU, FU, aU = "";
+       if ("string" == typeof UU || "number" == typeof UU) aU += UU;
+       else if ("object" == typeof UU)
+         if (Array.isArray(UU)) {
+           var gU = UU.length;
+           for (uU = 0; uU < gU; uU++) UU[uU] && (FU = tU(UU[uU])) && (aU && (aU += " "), aU += FU)
+         } else
+ ... (69 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5470-L5472` → after: `L20072-L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20072-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20072-L20075) · [Before (L5470-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5470-L5472)

```diff
-       for (const oU of RU.b)
-         if (PU[oU].meshItemName === UU) return oU;
-       return null
+       var uU = UU.copy;
+       return UU.padding = UU.paddingOuter, delete UU.paddingInner, delete UU.paddingOuter, UU.copy = function() {
+         return pU(uU())
+       }, UU
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5476-L5481` → after: `L20084-L20093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20084-L20093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20084-L20093) · [Before (L5476-L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5476-L5481)

```diff
-       const yU = UU.validBlockIds;
-       if (Array.isArray(yU)) return yU.includes(oU);
-       if (oU === ZU) return !1;
-       if ("solidBlocks" === yU) return !0 !== DU.i[oU].bP;
-       if ("solidBlocksOrFluid" === yU) return !0;
-       throw new Error(`Unsupported validBlockIds for ${oU}: ${JSON.stringify(yU)}`)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(UU);
+           break;
+         default:
+           this.range(uU).domain(UU)
+       }
+       return this
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5605-L5607` → after: `L20096-L20106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20096-L20106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20096-L20106) · [Before (L5605-L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5605-L5607)

```diff
-     function FU(UU) {
-       var oU;
-       return null === UU || void 0 === UU ? null : null !== (oU = KU[UU]) && void 0 !== oU ? oU : null
+     function aU(UU, uU) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof UU ? this.interpolator(UU) : this.range(UU);
+           break;
+         default:
+           this.domain(UU), "function" === typeof uU ? this.interpolator(uU) : this.range(uU)
+       }
+       return this
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5609-L5645` → after: `L20108-L20144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20108-L20144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20108-L20144) · [Before (L5609-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5609-L5645)

```diff
-     const eU = {
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
-         }
-       },
-       lU = {
-         "Wood Hang Glider": {
-           ...eU,
-           physicsState: {
-             type: qU.n.GLIDER,
-             tier: qU.l.WOOD
-           }
-         },
-         "Iron Hang Glider": {
- ... (21 more removed lines; see GitHub link above)
+     FU.d(uU, {
+       c: () => aU,
+       e: () => tU
+     })
+   },
+   7828: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => AU,
+       f: () => dU
+     });
+     class tU extends Map {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (21 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5647-L5649` → after: `L20146-L20152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20146-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20146-L20152) · [Before (L5647-L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5647-L5649)

```diff
-     function sU(UU) {
-       var oU;
-       return null === UU || void 0 === UU ? null : null !== (oU = lU[UU]) && void 0 !== oU ? oU : null
+     function aU(UU, uU) {
+       let {
+         _intern: FU,
+         _key: tU
+       } = UU;
+       const aU = tU(uU);
+       return FU.has(aU) ? FU.get(aU) : uU
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5654-L5655` → after: `L20155-L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20155-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20155-L20161) · [Before (L5654-L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5654-L5655)

```diff
-     function OU(UU) {
-       return rU.has(UU)
+     function gU(UU, uU) {
+       let {
+         _intern: FU,
+         _key: tU
+       } = UU;
+       const aU = tU(uU);
+       return FU.has(aU) ? FU.get(aU) : (FU.set(aU, uU), uU)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5658-L5659` → after: `L20164-L20170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20164-L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20164-L20170) · [Before (L5658-L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5658-L5659)

```diff
-     function JU(UU) {
-       return aU.has(UU)
+     function pU(UU, uU) {
+       let {
+         _intern: FU,
+         _key: tU
+       } = UU;
+       const aU = tU(uU);
+       return FU.has(aU) && (uU = FU.get(aU), FU.delete(aU)), uU
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5663-L5665` → after: `L20174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20174) · [Before (L5663-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5663-L5665)

```diff
-       return UU === qU.n.DEFAULT || function(UU) {
-         return rU.has(UU) || aU.has(UU)
-       }(UU)
+       return null !== UU && "object" === typeof UU ? UU.valueOf() : UU
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5668-L5669` → after: `L20179-L20204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20179-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20179-L20204) · [Before (L5668-L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5668-L5669)

```diff
-     function YU(UU) {
-       return !GU(UU) && UU !== qU.n.SLEEPING
+     function AU() {
+       var UU = new tU,
+         uU = [],
+         FU = [],
+         aU = dU;
+ 
+       function gU(tU) {
+         let gU = UU.get(tU);
+         if (void 0 === gU) {
+           if (aU !== dU) return aU;
+           UU.set(tU, gU = uU.push(tU) - 1)
+         }
+         return FU[gU % FU.length]
+       }
+       return gU.domain = function(FU) {
+         if (!arguments.length) return uU.slice();
+ ... (10 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5672` → after: `L20207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20207) · [Before (L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5672)

```diff
-   7938: (UU, oU, yU) => {
+   7898: (UU, uU, FU) => {
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5674-L5680` → after: `L20209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20209) · [Before (L5674-L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5674-L5680)

```diff
-       e: () => VU,
-       h: () => RU,
-       i: () => MU,
-       l: () => DU,
-       m: () => ZU,
-       n: () => qU,
-       o: () => kU
+       d: () => tU
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5682-L5705` → after: `L20211-L20222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20211-L20222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20211-L20222) · [Before (L5682-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5682-L5705)

```diff
-     let qU = function(UU) {
-         return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
-       }({}),
-       RU = function(UU) {
-         return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
-       }({}),
-       DU = function(UU) {
-         return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
-       }({}),
-       VU = function(UU) {
-         return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", U … [truncated]
-       }({}),
-       kU = function(UU) {
-         return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
-       }({}),
-       MU = function(UU) {
- ... (8 more removed lines; see GitHub link above)
+     Array.prototype.slice;
+ 
+     function tU(UU) {
+       return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
+     }
+   },
+   7766: (UU, uU, FU) => {
+     function tU(UU) {
+       return function() {
+         return UU
+       }
+     }
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5707-L5710` → after: `L20224-L20229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20224-L20229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20224-L20229) · [Before (L5707-L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5707-L5710)

```diff
-       b: () => DU,
-       f: () => VU,
-       g: () => RU,
-       k: () => kU
+       e: () => tU
+     })
+   },
+   7775: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => dU
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5712-L5714` → after: `L20231-L20309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20231-L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20231-L20309) · [Before (L5712-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5712-L5714)

```diff
-     var qU = yU(415);
-     const RU = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...yU(730).t.map((UU => `${UU} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       DU = ["Obby RPG"];
+     const tU = Math.PI,
+       aU = 2 * tU,
+       gU = 1e-6,
+       pU = aU - gU;
+ 
+     function nU(UU) {
+       this._ += UU[0];
+       for (let uU = 1, FU = UU.length; uU < FU; ++uU) this._ += arguments[uU] + UU[uU]
+     }
+     class NU {
+       constructor(UU) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? nU : function(UU) {
+           let uU = Math.floor(UU);
+           if (!(uU >= 0)) throw new Error(`invalid digits: ${UU}`);
+           if (uU > 15) return nU;
+           const FU = 10 ** uU;
+ ... (63 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5717-L5723` → after: `L20312-L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR20312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L20312-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/138.js#L20312-L20338) · [Before (L5717-L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/138.js#L5717-L5723)

```diff
-       const oU = UU.indexOf("|");
-       return -1 === oU ? {
-         item: UU,
-         clientPredictedThrower: null
-       } : {
-         item: UU.slice(0, oU),
-         clientPredictedThrower: UU.slice(oU + 1)
+       let uU = 3;
+       return UU.digits = function(FU) {
+         if (!arguments.length) return uU;
+         if (null == FU) uU = null;
+         else {
+           const UU = Math.floor(FU);
+           if (!(UU >= 0)) throw new RangeError(`invalid digits: ${FU}`);
+           uU = UU
+         }
+         return UU
+       }, () => new NU(uU)
+     }
+     NU.prototype
+   },
+   7606: (UU, uU, FU) => {
+     FU.d(uU, {
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/139.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/139.js#L4-L6)

```diff
-   7940: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => qU
+   8111: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       Graph: () => MU,
+       debug: () => zF,
+       default: () => SF,
+       graphlib: () => gU,
+       layout: () => KF,
+       util: () => JF,
+       version: () => gu
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/139.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/139.js#L8-L47)

```diff
-     const qU = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var tU = Object.defineProperty,
+       aU = (UU, uU, FU) => ((UU, uU, FU) => uU in UU ? tU(UU, uU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FU
+       }) : UU[uU] = FU)(UU, "symbol" != typeof uU ? uU + "" : uU, FU),
+       gU = {};
+     ((UU, uU) => {
+       for (var FU in uU) tU(UU, FU, {
+         get: uU[FU],
+         enumerable: !0
+       })
+     })(gU, {
+       Graph: () => MU,
+       alg: () => bU
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L50-L148` → after: `L460-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L460-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/139.js#L460-L2529) · [Before (L50-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/139.js#L50-L148)

```diff
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
-       middleTextTop: "",
- ... (83 more removed lines; see GitHub link above)
+       sU = () => 1;
+ 
+     function GU(UU, uU, FU, tU) {
+       return function(UU, uU, FU, tU) {
+         let aU, gU, pU = {},
+           nU = new iU,
+           NU = function(UU) {
+             let uU = UU.v !== aU ? UU.v : UU.w,
+               tU = pU[uU];
+             if (!tU) return;
+             let NU = FU(UU),
+               dU = gU.distance + NU;
+             if (NU < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + UU + " Weight: " + NU);
+             dU < tU.distance && (tU.distance = dU, tU.predecessor = aU, nU.decrease(uU, dU))
+           };
+         for (UU.nodes().forEach((function(UU) {
+ ... (2054 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L150-L173` → after: `L2531-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L2531-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/139.js#L2531-L2549) · [Before (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/139.js#L150-L173)

```diff
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
-       _health: null,
- ... (8 more removed lines; see GitHub link above)
+       hF = ["labelpos"];
+ 
+     function EF(UU) {
+       let uU = new MU({
+           multigraph: !0,
+           compound: !0
+         }),
+         FU = cF(UU.graph());
+       return uU.setGraph(Object.assign({}, CF, yF(FU, qF), uu(FU, vF))), UU.nodes().forEach((FU => {
+         let tU = yF(cF(UU.node(FU)), iF);
+         Object.keys(sF).forEach((UU => {
+           void 0 === tU[UU] && (tU[UU] = sF[UU])
+         })), uU.setNode(FU, tU);
+         let aU = UU.parent(FU);
+         void 0 !== aU && uU.setParent(FU, aU)
+       })), UU.edges().forEach((FU => {
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L15) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L4)

```diff
-   7961: (UU, oU, yU) => {
+   39997: (UU, uU, FU) => {
+     function tU(UU, uU, FU, tU) {
+       return !(FU && !UU.aimable) && (!uU || UU.gun && "head" !== tU)
+     }
+ 
+     function aU(UU) {
+       return Math.max(.1 * UU, 1)
+     }
+ 
+     function gU(UU, uU) {
+       return !UU && uU
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L8` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L17-L25) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L6-L8)

```diff
-       d: () => VU,
-       f: () => RU,
-       h: () => DU
+       e: () => gU,
+       i: () => aU,
+       m: () => tU
+     })
+   },
+   40004: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => nU,
+       d: () => pU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L10-L13` → after: `L27-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L27-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L27-L58) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L10-L13)

```diff
-     var qU = yU(921);
-     class RU extends Error {
-       constructor(UU) {
-         super("The game server didn't answer in time"), this.leg = UU, this.name = "SeatRequestTimedOut"
+     let tU = null;
+     const aU = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       gU = {
+         crosshairAccuracy: UU => {
+           const uU = aU.crosshairAccuracy.at(-1);
+           uU ? uU.hook(UU) : tU = UU
+         },
+         turnDamageIndicators: UU => {
+           var uU;
+           null === (uU = aU.turnDamageIndicators.at(-1)) || void 0 === uU || uU.hook(UU)
+         },
+         turnSoundCues: UU => {
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L16-L18` → after: `L61-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L61-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L61-L3481) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L16-L18)

```diff
-     const DU = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
+ 
+     function nU() {
+       return gU
+     }
+   },
+   36680: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => gU,
+       f: () => aU
+     });
+     var tU = FU(22);
+ 
+     function aU(UU, uU) {
+       return UU && !uU
+     }
+ 
+ ... (3405 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L20-L21` → after: `L3483-L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3483-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3483-L3642) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L20-L21)

```diff
-       get answered() {
-         return this.answers
+     };
+ 
+     function nU(UU) {
+       return {
+         [`${UU} Banner`]: {
+           positions: [{
+             block: `${UU} Banner`,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${UU} Banner Flag|meta|rot1|bot`,
+             x: 0,
+             y: 1,
+             z: 0
+           }]
+ ... (144 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L23-L24` → after: `L3644-L3740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3644-L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3644-L3740) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+     }
+ 
+     function NU(UU) {
+       const uU = (0, gU.fc)(UU);
+       return {
+         [uU]: {
+           positions: [{
+             block: uU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${uU} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (81 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L26-L28` → after: `L3742-L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3742-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3742-L3819) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const UU of this.waiting) UU()
+     }
+ 
+     function dU(UU) {
+       const uU = `_${UU} Back`,
+         FU = `_${UU} Dish`;
+       return {
+         [UU]: {
+           positions: [{
+             block: UU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: uU,
+             x: 0,
+             y: 0,
+ ... (62 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L30-L31` → after: `L3821-L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3821-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3821-L3843) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L30-L31)

```diff
-       remove() {
-         this.count--
+     }
+ 
+     function AU(UU) {
+       const uU = `Small ${UU} Pod`;
+       return {
+         [uU]: {
+           positions: [{
+             block: uU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_Small ${UU} Pod Mid`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L33-L41` → after: `L3845-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3845-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3845-L3866) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L33-L41)

```diff
-       whenSlow(UU) {
-         return this.count > 0 || UU.aborted ? Promise.resolve(!UU.aborted) : new Promise((oU => {
-           const yU = () => {
-             this.waiting.delete(yU), oU(!UU.aborted)
-           };
-           this.waiting.add(yU), UU.addEventListener("abort", yU, {
-             once: !0
-           })
-         }))
+     }
+     for (const WU in pU) {
+       for (const UU of pU[WU].positions)
+         if (UU.id = aU.j[UU.block].id, WU === UU.block && (0 !== UU.x || 0 !== UU.y || 0 !== UU.z)) throw new Error(`Multiblock "${WU}" has main block "${UU.block}" at non-origin position (${UU.x}, ${UU.y}, ${UU.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       pU[aU.j[WU].id] = pU[WU]
+     }
+     const oU = {};
+     for (const WU in pU)
+       for (const {
+           block: UU,
+           x: uU,
+           y: FU,
+           z: tU
+         }
+         of pU[WU].positions) {
+         const gU = {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L43` → after: `L3868-L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3868-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3868-L3888) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L43)

```diff
-     };
+   },
+   41559: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => NU,
+       f: () => nU
+     });
+     var tU = FU(11314),
+       aU = FU(11367),
+       gU = FU(11370);
+     const pU = aU.s.map((UU => {
+       let {
+         dx: uU,
+         dz: FU
+       } = UU;
+       return [uU, 0, FU]
+     }));
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L46-L48` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3891) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L46-L48)

```diff
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new qU.c(45e3, UU), this.slow = new qU.c(8e3, (() => {
-           this.countedSlow = !0, DU.add()
-         }))
+         this.model = UU, this.reshapeOffsets = [...pU, [0, -1, 0]]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L50-L51` → after: `L3893-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3893-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3893-L3895) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L50-L51)

```diff
-       restart() {
-         DU.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       handles(UU) {
+         const uU = tU.j[UU];
+         return (null === uU || void 0 === uU ? void 0 : uU.model) === this.model && void 0 !== uU.attachedTop
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L53-L54` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3897-L3898) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L53-L54)

```diff
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       affects(UU) {
+         return this.handles(UU) || nU(UU) || (0, gU.y)(tU.j[UU])
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L56-L63` → after: `L3900-L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3900-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3900-L3912) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L56-L63)

```diff
-       answered() {
-         this.stop(), DU.answer()
-       }
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), DU.answer()
-       }
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, DU.remove())
+       shape(UU, uU, FU, pU, NU) {
+         let dU = this.handles(UU(uU, FU + 1, pU)) ? aU.i : 0;
+         return aU.s.forEach(((NU, AU) => {
+           let {
+             dx: oU,
+             dz: WU
+           } = NU;
+           const KU = UU(uU + oU, FU, pU + WU);
+           (this.handles(KU) || nU(KU) || function(UU, uU) {
+             const FU = tU.j[UU];
+             return (0, gU.y)(FU) && (0, gU.r)(FU.meta.rot) === (0 !== aU.s[uU].dx)
+           }(KU, AU)) && (dU |= 1 << AU)
+         })), (0, tU.l)((0, aU.k)(tU.j[NU].meta.rootName, dU))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L67` → after: `L3916-L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3916-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3916-L3951) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L67)

```diff
-   38595: (UU, oU, yU) => {
+   41342: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       var FU;
+       uU || (uU = {});
+       const tU = null !== (FU = uU.customAttributes) && void 0 !== FU ? FU : {};
+       var aU, gU, pU;
+       "Gun" === (null === UU || void 0 === UU ? void 0 : UU.type) && (tU.shotsLeft = null !== (aU = null !== (gU = tU.shotsLeft) && void 0 !== gU ? gU : null === (pU = tU.gunStats) || void 0 === pU ? void 0 : pU.clipSize) && void 0 !== aU ? aU : UU.clipSize);
+       if (tU.enchantmentTier && (tU.enchantmentTier = tU.enchantmentTier.toString()), tU.enchantments)
+         for (const oU in tU.enchantments) {
+           const UU = tU.enchantments[oU];
+           if ("number" !== typeof UU) {
+             const uU = parseInt(UU);
+             isNaN(uU) || uU < 0 ? tU.enchantments[oU] = void 0 : tU.enchantments[oU] = uU > 1e9 ? 1e9 : uU
+           }
+         }
+       if (tU.enchantmentData)
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L69` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3953) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L69)

```diff
-       e: () => qU,
+       c: () => GU,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L71` → after: `L3955-L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3955-L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3955-L3956) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L71)

```diff
-       i: () => DU,
+       j: () => NU,
+       k: () => oU,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L74-L75` → after: `L3959-L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3959-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3959-L3963) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L74-L75)

```diff
-     const qU = 1024,
-       RU = 1024 * qU;
+     var tU = FU(11314),
+       aU = FU(11343),
+       gU = FU(41559);
+     const pU = (0, tU.l)("Noticeboard"),
+       nU = (0, tU.l)("Standing Noticeboard|meta|rot4|lrud");
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L78` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3966) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L78)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, UU / RU)))
+       return pU <= UU && UU <= nU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L82` → after: `L3975-L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L3975-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L3975-L4094) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L82)

```diff
-       return (UU / RU).toFixed(1)
+       var uU, FU;
+       return "string" === typeof(null === UU || void 0 === UU || null === (uU = UU.persisted) || void 0 === uU || null === (FU = uU.shared) || void 0 === FU ? void 0 : FU.text)
+     }
+ 
+     function bU(UU) {
+       return eU(UU) && "" !== UU.persisted.shared.text.trim()
+     }
+ 
+     function qU(UU, uU) {
+       let [FU, , tU] = uU;
+       const [gU, , pU] = aU.t[UU][KU];
+       return FU * gU + tU * pU
+     }
+ 
+     function CU(UU, uU, FU) {
+       return FU[1] - uU[1] || qU(UU, uU) - qU(UU, FU)
+ ... (104 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L85` → after: `L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4097) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L85)

```diff
-   38859: (UU, oU, yU) => {
+   40961: (UU, uU, FU) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L89-L93` → after: `L4101-L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4101-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4101-L4106) · [Before (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L89-L93)

```diff
-       k: () => kU,
-       n: () => VU,
-       o: () => ZU,
-       p: () => nU,
-       s: () => hU
+       q: () => zU,
+       m: () => cU,
+       u: () => JU,
+       y: () => EU,
+       z: () => ZU,
+       D: () => SU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L95-L105` → after: `L4108-L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4108-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4108-L4301) · [Before (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L95-L105)

```diff
-     var qU = yU(224);
-     const RU = 32 * yU(38595).g,
-       DU = 6144,
-       VU = 4608,
-       kU = 512,
-       MU = function() {
-         const UU = hU(qU.f.maxChunkHorizAddDistance + 1, qU.f.maxChunkVertAddDistance + 1);
-         let oU = UU;
-         for (; TU(oU) < UU;) oU++;
-         return oU
-       }();
+     var tU = FU(8141),
+       aU = FU(40967),
+       gU = FU(384);
+     const pU = {
+         YA: .25,
+         fluidDrag: 2,
+         fluidDragHorizontal: 0,
+         fluidDragVertical: 2,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.2,
+         canRun: !1,
+         jumpMultiplier: 0,
+         canAutoStep: !1,
+         canAutoStepByBlock: Object.fromEntries(gU.Ac.map((UU => [UU, !0]))),
+         pose: "sitting",
+ ... (178 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L108` → after: `L4304-L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4304-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4304-L4485) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L108)

```diff
-       return Math.floor(RU * UU / DU)
+       return {
+         model: "cameraDirection",
+         maxSpeed: UU,
+         minSpeed: .5,
+         pitchAcceleration: .0125,
+         friction: 0,
+         impulseDecayTicks: 100,
+         biasMagnitude: 1.5,
+         excessVelocityBleedPerTick: .5
+       }
+     }
+     const LU = {
+         gravityMultiplier: 0,
+         width: .5,
+         height: 1.4,
+         canRun: !0,
+ ... (166 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L112-L120` → after: `L4489-L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4489-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4489-L4492) · [Before (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L112-L120)

```diff
-       const oU = TU(UU);
-       let yU = qU.f.maxChunkHorizAddDistance,
-         RU = qU.f.maxChunkVertAddDistance;
-       if (hU(yU + 1, RU + 1) <= oU) return null;
-       for (; hU(yU + 1, RU + 1) > oU && (yU > 0 || RU > 0);) yU > RU ? yU-- : RU--;
-       return {
-         horizontal: yU,
-         vertical: RU
-       }
+       return (0, gU.Hc)(UU) ? null : (0, gU.$)(iU.o, (uU => {
+         var FU;
+         return null !== (FU = UU[(0, iU.h)(uU)]) && void 0 !== FU ? FU : 1
+       }), Float64Array)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L124` → after: `L4496-L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4496-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4496-L4499) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L124)

```diff
-       return UU - Math.floor(UU / 6)
+       return (0, gU.Hc)(UU) ? null : (0, gU.$)(iU.o, (uU => {
+         const FU = UU[(0, iU.h)(uU)];
+         return void 0 === FU ? sU.Unset : FU ? sU.On : sU.Off
+       }), Uint8Array)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L127-L132` → after: `L4502-L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4502-L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4502-L4511) · [Before (L127-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L127-L132)

```diff
-     function hU(UU, oU) {
-       const yU = Math.max(UU, oU);
-       let qU = 0;
-       for (let RU = -yU; RU <= yU; RU++)
-         for (let DU = -yU; DU <= yU; DU++)
-           for (let VU = -yU; VU <= yU; VU++) PU(UU, oU, RU, DU, VU) && qU++;
+     function EU(UU, uU, FU) {
+       if (UU) {
+         let FU = !1;
+         for (let tU = 0; tU < uU.length; tU++) {
+           const aU = UU[uU[tU]];
+           if (aU === sU.On) return !0;
+           aU === sU.Off && (FU = !0)
+         }
+         if (FU) return !1
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L136-L138` → after: `L4573-L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4573-L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4573-L4574) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L136-L138)

```diff
-     function PU(UU, oU, yU, qU, RU) {
-       const DU = yU * yU + RU * RU;
-       return UU === oU ? DU + qU * qU <= UU * UU : UU > oU ? Math.abs(qU) <= oU && DU + qU * qU <= UU * UU : DU <= UU * UU && DU + qU * qU <= oU * oU
+     function cU(UU) {
+       return yU[UU]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L174-L207` → after: `L4578-L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4578-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4578-L4584) · [Before (L174-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L174-L207)

```diff
-       const {
-         os: yU,
-         deviceMemory: qU
-       } = UU;
-       if ("ios" === yU) switch ((0, VU.c)(UU)) {
-         case "ipad_m":
-           return {
-             footprintBytes: JU(PU.e, oU), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
-             footprintBytes: rU, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
-             footprintBytes: sU, basis: "iphone-6gb", namesLimit: !0
- ... (18 more removed lines; see GitHub link above)
+       return yU[UU].getAllSettingsForTier(uU)
+     }
+ 
+     function* JU() {
+       for (const UU in yU) {
+         const uU = Number(UU);
+         yield uU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L211-L213` → after: `L4588-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4588-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4588-L4590) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L211-L213)

```diff
-     function OU(UU) {
-       var oU;
-       return KU + (0, pU.j)(null !== (oU = UU.jsFloor) && void 0 !== oU ? oU : null) - pU.f
+     function SU(UU, uU, FU) {
+       const tU = uU ? UU.fluidSpeedMultiplier : FU ? UU.landSpeedMultiplier : UU.airSpeedMultiplier;
+       return UU.speedMultiplier * tU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L216-L217` → after: `L4593-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4593-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4593-L4594) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L216-L217)

```diff
-     function JU(UU) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU) + UU * FU
+     function ZU(UU, uU, FU) {
+       return null !== UU.fixedHeading ? UU.fixedHeading : UU.steering ? uU : FU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L220-L228` → after: `L4608-L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4608-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4608-L4624) · [Before (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L220-L228)

```diff
-     function GU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xU(),
-         oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DU.siteUsed;
-       if ("android" !== UU.os || "mobileAndroid" === oU) return !0;
-       const {
-         footprintBytes: yU,
-         basis: qU
-       } = aU(UU, OU(UU));
-       return "android" === qU || yU > 2 * wU
+     function bU(...UU) {
+       return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = function(UU) {
+         var uU, FU, tU, aU, gU, pU, nU;
+         for (cU(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = eU[0], gU = eU[0], pU = -eU[1]), nU = eU[0]; nU < FU; nU++) {
+           var NU = 'xw7[%._y~j&At`eFv>DHcT8hu(r/@*{XBd!:f}Z+1gL"5Y;^OGU0q4,9E6ls3J$#KVmWN?Rn2|zMCk=aQp)]b<iSPIo'.indexOf(uU[nU]);
+           if (NU !== -eU[1])
+             if (pU < eU[0]) pU = NU;
+             else {
+               cU(pU += NU * eU[22], aU |= pU << gU, gU += (pU & eU[24]) > eU[25] ? eU[26] : eU[27]);
+               do {
+                 cU(tU.push(aU & eU[3]), aU >>= eU[2], gU -= eU[2])
+               } while (gU > eU[15]);
+               pU = -eU[1]
+             }
+         }
+         return pU > -eU[1] && tU.push((aU | pU << gU) & eU[3]), qU(tU)
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L231-L233` → after: `L4627-L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4627-L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4627-L4628) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L231-L233)

```diff
-     function YU(UU, oU) {
-       const yU = Math.min(UU, JU(PU.e, oU));
-       return oU + Math.max(0, yU - oU) / 2
+     function qU(...UU) {
+       return UU[eU[4]] = eU[1], typeof AU !== eU[10] && AU ? (new AU).decode(new oU(UU[eU[0]])) : typeof WU !== eU[10] && WU ? WU.from(UU[eU[0]]).toString("utf-8") : LU(UU[eU[0]])
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L236-L259` → after: `L4631-L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4631-L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4631-L4669) · [Before (L236-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L236-L259)

```diff
-     function QU(UU, oU, yU) {
-       var RU, DU, VU, MU, ZU;
-       let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const pU = OU(UU);
-       let {
-         footprintBytes: mU,
-         basis: CU,
-         namesLimit: wU
-       } = aU(UU, pU);
-       yU && (mU = YU(mU, pU), CU += "+killed", wU = !0), null !== oU && JU(oU, pU) < mU && (mU = JU(oU, pU), CU += "+learned", wU = !0), CU += (0, hU.A)(null !== (RU = UU.x32) && void 0 !== RU ? RU : null) + (0, TU.i)(null !== (DU = UU.lowRam) && void 0 !== DU ? DU : null) + (0,  … [truncated]
-       const eU = function(UU) {
-           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU;
-           const yU = Math.floor((UU - oU) / FU);
-           return Math.min(PU.e, Math.max(PU.k, yU))
-         }(mU, pU),
-         sU = wU && eU < PU.e ? Math.min(eU, PU.i) : eU,
- ... (8 more removed lines; see GitHub link above)
+     function CU() {}
+     cU(nU = {}, NU = ["h*@*D?)ixt8[^R/*v0?UK!/^Dj:u2]W{zetz_i,q[", "F#9@_aJ?Bt", 'sh&/S6H4"$.7:lZZ2EXjv9z{b6T?Ku9@+N_9n$0*ZH|:vn|X76?&}1Cq=D5', '"zh%!|@QF#x2`p<:PsR|l;QueFU:L`^1?LW.nfx', "PsW*/<CqiHJsWlk+91in_94gHK&2(Jy(", "6Y)kwb[M2cgCG3C+Gt2Gvn?*wFKR`3v+0t[", "6rbkS]!q.,QFus%{" … [truncated]
+       cU(UU[eU[4]] = eU[0], UU[eU[8]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], UU[-eU[5]] = eU[86], UU[eU[6]] = []);
+       try {
+         cU(UU[-eU[5]] = Object, UU[eU[6]][eU[17]]("".__proto__.constructor.name))
+       } catch (NU) {}
+       UU: for (UU[eU[7]] = eU[0]; UU[eU[7]] < UU[eU[8]][eU[4]]; UU[eU[7]]++) try {
+         for (UU[-eU[5]] = UU[eU[8]][UU[eU[7]]](), UU[eU[9]] = eU[0]; UU[eU[9]] < UU[eU[6]][eU[4]]; UU[eU[9]]++)
+ ... (23 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L266-L276` → after: `L4672-L4673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4672-L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4672-L4673) · [Before (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L266-L276)

```diff
-     function xU() {
-       var UU, oU, yU;
-       return AU ??= {
-         os: (0, RU.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, VU.e)()
-       }, {
-         ...AU,
-         x32: null !== (UU = (0, hU.z)()) && void 0 !== UU ? UU : void 0,
-         lowRam: null !== (oU = (0, TU.f)()) && void 0 !== oU ? oU : void 0,
-         jsFloor: null !== (yU = (0, kU.d)()) && void 0 !== yU ? yU : void 0
+       function uU(...uU) {
+         return uU[eU[4]] = eU[1], typeof nU[uU[eU[0]]] === eU[10] ? nU[uU[eU[0]]] = UU(NU[uU[eU[0]]]) : nU[uU[eU[0]]]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L280-L282` → after: `L4676-L4681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4676-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4676-L4681) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L280-L282)

```diff
-     function NU() {
-       return QU(xU(), (0, MU.g)(), (0, ZU.N)("wasm").length > 0, LU())
-     }
+       function FU(...UU) {
+         UU[eU[4]] = eU[1];
+         const uU = {};
+         for (let FU of UU[eU[0]].replace(/[^w]/g, "").toLowerCase()) uU[FU] = uU[FU] + eU[1] || eU[1];
+         return uU
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L284-L291` → after: `L4683-L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4683-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4683-L4690) · [Before (L284-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L284-L291)

```diff
-     function zU() {
-       return bU ??= (0, mU.n)(QU(xU(), null, !1, LU()).chunkCap), bU
-     }
-     const vU = "wasmMemoryRecord",
-       tU = {
-         halvedAt: null,
-         reloadSpent: !1
-       };
+       function tU(...UU) {
+         UU[eU[4]] = eU[11];
+         const uU = buildCharMap(UU[eU[0]]),
+           FU = buildCharMap(UU[eU[1]]);
+         for (let tU in uU)
+           if (uU[tU] !== FU[tU]) return eU[29];
+         return Object.keys(uU).length !== Object.keys(FU).length ? eU[29] : eU[39]
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L293-L299` → after: `L4692-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4692-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4692-L4694) · [Before (L293-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L293-L299)

```diff
-     function gU() {
-       let UU = null;
-       try {
-         var oU;
-         UU = JSON.parse(null !== (oU = (0, nU.m)((0, nU.t)(), vU)) && void 0 !== oU ? oU : "null")
-       } catch {
-         return tU
+       function aU(...UU) {
+         UU[eU[4]] = eU[1];
+         return gU(UU[eU[0]]) !== 1 / 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L301-L308` → after: `L4696-L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4696-L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4696-L4703) · [Before (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L301-L308)

```diff
-       if ("object" !== typeof UU || null === UU) return tU;
-       const {
-         halvedAt: yU,
-         reloadSpent: qU
-       } = UU;
-       return {
-         halvedAt: "number" === typeof yU && Number.isFinite(yU) ? yU : null,
-         reloadSpent: !0 === qU
+ 
+       function gU(...UU) {
+         if (UU[eU[4]] = eU[1], !UU[eU[0]]) return -eU[1];
+         const uU = gU(UU[eU[0]].left),
+           FU = gU(UU[eU[0]].right),
+           tU = Math.abs(uU - FU);
+         if (uU === 1 / 0 || FU === 1 / 0 || tU > eU[1]) return 1 / 0;
+         return Math.max(uU, FU) + eU[1]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L310` → after: `L4705-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4705-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4705-L4737) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L310)

```diff
-     }
+       window[bU(107) + uU(108) + uU(109) + eU[40]] = {
+         buildCharacterMap: FU,
+         isAnagrams: tU,
+         isBalanced: aU,
+         getHeightBalanced: gU
+       }
+     }();
+     const vU = aU()[bU(eU[41])](),
+       iU = aU()[bU(eU[41])](),
+       sU = aU()[bU(eU[41])](),
+       GU = aU()[bU(eU[41])](),
+       PU = aU()[bU(eU[41])](),
+       hU = aU()[bU(eU[41])](),
+       EU = aU()[bU(eU[41])](),
+       yU = (...UU) => {
+         function uU(...UU) {
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L313` → after: `L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4740) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L313)

```diff
-       return null !== gU().halvedAt
+       cU = function() {}
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L316-L322` → after: `L4796-L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4796-L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4796-L4858) · [Before (L316-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L316-L322)

```diff
-     function IU(UU) {
-       const oU = (0, nU.t)(),
-         yU = JSON.stringify(UU);
-       try {
-         null === oU || void 0 === oU || oU.setItem(vU, yU)
-       } catch {
-         return !1
+         function LU(...UU) {
+           return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = xU(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
+         }
+ 
+         function hU(...UU) {
+           cU(UU[eU[4]] = eU[0], UU[-eU[70]] = function(...uU) {
+             return cU(uU[eU[4]] = eU[1], uU[eU[1]] = []), (uU[eU[0]] === eU[1] || uU[eU[0]] >= eU[28]) && UU[-eU[61]](uU[eU[1]], [], uU[eU[0]], eU[0]), uU[eU[1]]
+           }, UU[-eU[61]] = function(...uU) {
+             for (uU[eU[4]] = eU[28], uU[eU[18]] = uU[eU[30]]; uU[eU[18]] < uU[eU[11]]; uU[eU[18]]++) {
+               if (uU[eU[1]].length !== uU[eU[18]]) return;
+               for (uU[eU[8]] = eU[0]; uU[eU[8]] < uU[eU[11]]; uU[eU[8]]++) UU[eU[20]](uU[eU[1]], [uU[eU[18]], uU[eU[8]]]) && (cU(uU[eU[1]].push([uU[eU[18]], uU[eU[8]]]), UU[-eU[61]](uU[eU[0]], uU[eU[1]], uU[eU[11]], uU[eU[18]] + eU[1])), uU[eU[1]].length === uU[eU[11]] && uU[eU[0 … [truncated]
+             }
+           }, UU[-eU[69]] = function(UU) {
+             var uU, FU, tU = [];
+             for (uU = UU.length, FU = eU[0]; FU < uU; FU++) {
+               var aU;
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L324-L325` → after: `L4860-L4873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4860-L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4860-L4873) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L324-L325)

```diff
-       return (0, nU.m)(oU, vU) === yU
-     }
+       const AU = PU;
+       if (cU(aU()[uU(eU[105])](AU, vU, EU), AU[eU[1]] = eU[0], UU[eU[79]] = aU()[uU(eU[89])](AU)), !dU) {
+         function rU(...UU) {
+           for (cU(UU[eU[4]] = eU[1], UU[eU[1]] = 'J=olZXThPLrHDAGqjOfF/m`nYtVk_s,ac(5d)"~e3.>gy+%@UNBM|{]7<!29uv*$0z?4pWiR1Kb;S&6}[w#xQC^E8I:', UU[eU[8]] = "" + (UU[eU[0]] || ""), UU[-eU[77]] = UU[eU[8]].length, UU[eU[28]] = [], UU[eU[7]] = eU[0], UU[eU[78]] = eU[0], UU[eU[15]] = … [truncated]
+             if (UU[eU[43]] = UU[eU[1]].indexOf(UU[eU[8]][UU[eU[2]]]), UU[eU[43]] !== -eU[1])
+               if (UU[eU[15]] < eU[0]) UU[eU[15]] = UU[eU[43]];
+               else {
+                 cU(UU[eU[15]] += UU[eU[43]] * eU[22], UU[eU[7]] |= UU[eU[15]] << UU[eU[78]], UU[eU[78]] += (UU[eU[15]] & eU[24]) > eU[25] ? eU[26] : eU[27]);
+                 do {
+                   cU(UU[eU[28]].push(UU[eU[7]] & eU[3]), UU[eU[7]] >>= eU[2], UU[eU[78]] -= eU[2])
+                 } while (UU[eU[78]] > eU[15]);
+                 UU[eU[15]] = -eU[1]
+               } return UU[eU[15]] > -eU[1] && UU[eU[28]].push((UU[eU[7]] | UU[eU[15]] << UU[eU[78]]) & eU[3]), qU(UU[eU[28]])
+         }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L327-L338` → after: `L4875-L4877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4875-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4875-L4877) · [Before (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L327-L338)

```diff
-     function BU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const yU = gU();
-       return null === yU.halvedAt ? IU({
-         halvedAt: UU,
-         reloadSpent: oU
-       }) ? (bU = null, HU = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : yU.reloadSpent ? "spent" : IU({
-         ...yU,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
-     }
+         function IU(...UU) {
+           return UU[eU[4]] = eU[1], typeof nU[UU[eU[0]]] === eU[10] ? nU[UU[eU[0]]] = rU(NU[UU[eU[0]]]) : nU[UU[eU[0]]]
+         }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L340-L342` → after: `L4879-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4879-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4879-L4880) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L340-L342)

```diff
-     function jU() {
-       return HU ??= NU(), HU
-     }
+         function kU() {
+           var UU;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L344-L347` → after: `L4882-L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4882-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4882-L4906) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L344-L347)

```diff
-     function SU() {
-       var UU;
-       return (null !== (UU = HU) && void 0 !== UU ? UU : NU()).basis
-     }
+           function uU() {}
+           cU(UU = function(...UU) {
+             for (cU(UU[eU[4]] = eU[11], UU[eU[11]] = eU[0], UU[eU[8]] = eU[0], UU[eU[28]] = new uU(eU[0]), UU[-eU[80]] = UU[eU[28]], UU[eU[13]] = UU[eU[0]], UU[eU[78]] = UU[eU[1]]); UU[eU[13]] !== eU[50] || UU[eU[78]] !== eU[50];) cU(UU[eU[8]] = (UU[eU[13]] ? UU[eU[13]].val : eU[ … [truncated]
+             return UU[eU[11]] && (UU[-eU[80]].next = new uU(UU[eU[11]])), UU[eU[28]].next
+           }, console.log(UU))
+         }
+         IU(eU[83]) in CU && kU(), UU[eU[79]] *= UU[eU[8]]
+       }
+       const oU = UU[eU[13]][uU(eU[42]) + uU(eU[99]) + uU(162)],
+         WU = oU ? Math[uU(eU[44])](oU, UU[eU[79]]) : UU[eU[79]];
+       aU()[uU(164) + uU(165)](AU, AU);
+       const KU = UU[eU[15]] !== eU[50] && void 0 !== UU[eU[15]] ? UU[eU[15]] : UU[eU[13]][uU(166) + uU(167) + uU(168) + uU(169)];
+       if (WU > eU[0]) {
+         function BU(...UU) {
+           for (cU(UU[eU[4]] = eU[1], UU[eU[1]] = 'Tv,=KjJLh`@|p;y/)H#SFt!G?VO3"E*4eqD1A%>^:~Z{nf_bo[7csr$+NmawWxkMuR(gQ}.8X6IzBUPC9Yld0<5&2]i', UU[eU[8]] = "" + (UU[eU[0]] || ""), UU[eU[30]] = UU[eU[8]].length, UU[eU[82]] = [], UU[-eU[49]] = eU[0], UU[eU[13]] = eU[0], UU[eU[33]]  … [truncated]
+             if (UU[eU[21]] = UU[eU[1]].indexOf(UU[eU[8]][UU[-eU[81]]]), UU[eU[21]] !== -eU[1])
+ ... (9 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L349-L350` → after: `L4908-L5115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4908-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L4908-L5115) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L349-L350)

```diff
-     function dU(UU, oU) {
-       return UU.setChunkCap(oU.chunkCap)
+         function MU(UU) {
+           return typeof nU[UU] === eU[10] ? nU[UU] = BU(NU[UU]) : nU[UU]
+         }
+ 
+         function XU() {
+           ! function(UU) {
+             var uU, FU, tU, aU;
+ 
+             function gU(...UU) {
+               for (cU(UU[eU[4]] = eU[1], UU[-eU[87]] = [], UU[eU[73]] = eU[0], UU[eU[20]] = UU[eU[0]].length, UU[eU[28]] = eU[86], UU[eU[23]] = eU[86]); UU[eU[73]] < UU[eU[20]];) cU(UU[eU[28]] = UU[eU[0]].charCodeAt(UU[eU[73]]++), UU[eU[28]] >= eU[91] && UU[eU[28]] <= 56319 && UU … [truncated]
+               return UU[-eU[87]]
+             }
+ 
+             function pU(UU) {
+               if (UU >= eU[91] && UU <= 57343) {
+                 function uU(UU) {
+ ... (192 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L353` → after: `L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5118) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L353)

```diff
-   38864: (UU, oU, yU) => {
+   40967: (UU, uU, FU) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L355-L358` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5120-L5121) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L355-L358)

```diff
-       d: () => TU,
-       f: () => VU,
-       j: () => nU,
-       k: () => ZU
+       c: () => NU,
+       g: () => nU
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L360-L370` → after: `L5123-L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5123-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5123-L5165) · [Before (L360-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L360-L370)

```diff
-     var qU = yU(38595);
-     const RU = 216 * qU.g,
-       DU = 92 * qU.e,
-       VU = 64 * qU.g,
-       kU = 136 * qU.g,
-       MU = 16 * qU.g;
- 
-     function ZU() {
-       var UU, oU;
-       return null !== (UU = null === (oU = performance.memory) || void 0 === oU ? void 0 : oU.iK) && void 0 !== UU ? UU : null
-     }
+     var tU = FU(40976),
+       aU = FU(2358);
+     const gU = 2,
+       pU = 1,
+       nU = {
+         YA: 1,
+         fluidDrag: -1,
+         fluidDragHorizontal: -1,
+         fluidDragVertical: -1,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.8,
+         canRun: !0,
+         jumpMultiplier: 1,
+         upwardImpulseOnUse: 0,
+         canAutoStep: !0,
+ ... (27 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L372-L425` → after: `L5167-L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5167-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5167-L5177) · [Before (L372-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L372-L425)

```diff
-     function nU(UU) {
-       return "floor" === UU ? kU : VU
-     }
-     class TU {
-       constructor(UU, oU) {
-         this.budgetBytes = UU, this.reads = oU, this.estimate = null, this.shedAt = null
-       }
-       read(UU) {
-         var oU;
-         const yU = this.reads.storedChunks(),
-           qU = this.reads.gpuBytes(),
-           VU = Math.max(null !== (oU = this.reads.jsHeapBytes()) && void 0 !== oU ? oU : 0, this.reads.jsHeapFloorBytes),
-           kU = RU + UU + VU + qU + yU * DU;
-         this.estimate = {
-           wasmBytes: UU,
-           jsHeapBytes: VU,
- ... (38 more removed lines; see GitHub link above)
+     function NU(UU, uU, FU, nU, NU, dU, AU) {
+       if (NU.speed) return (0, tU.d)(uU, FU, nU, NU, dU, AU, UU), void(NU.ticksToReachMaxIdleFriction = gU);
+       const oU = nU.isOnGround(),
+         WU = uU.bloxd.getSyncedClientOptions(uU.bloxd.getPlayerReader(FU)),
+         KU = null === WU ? uU.bloxd.getClientPredictedOption(FU, "groundFrictionScale") : WU.groundFrictionScale,
+         xU = null === WU ? uU.bloxd.getClientPredictedOption(FU, "airFrictionScale") : WU.airFrictionScale,
+         LU = oU ? KU : xU,
+         eU = Math.max(pU, LU),
+         bU = NU.ticksToReachMaxIdleFriction / gU,
+         qU = (0, aU.y)(eU, LU, bU);
+       dU.friction = UU.standingFriction * ((null === WU ? uU.bloxd.getClientPredictedOption(FU, "airMomentumConservation") : WU.airMomentumConservation) ? qU : LU), NU.ticksToReachMaxIdleFriction > 0 && NU.ticksToReachMaxIdleFriction--
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L428` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5180) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L428)

```diff
-   38870: (UU, oU, yU) => {
+   41553: (UU, uU, FU) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L430-L431` → after: `L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5182) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L430-L431)

```diff
-       b: () => JU,
-       e: () => lU,
+       d: () => CU,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L433` → after: `L5184-L5185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5184-L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5184-L5185) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L433)

```diff
-       k: () => sU,
+       i: () => hU,
+       l: () => EU,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L436` → after: `L5188-L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5188-L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5188-L5190) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L436)

```diff
-       w: () => OU,
+       r: () => LU,
+       t: () => yU,
+       u: () => cU,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L439-L446` → after: `L5193-L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5193-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5193-L5217) · [Before (L439-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L439-L446)

```diff
-     var qU = yU(38595),
-       RU = yU(38859);
-     const DU = 64 * qU.e,
-       VU = 40 * qU.g,
-       kU = 36 * qU.g,
-       MU = 20 * qU.g,
-       ZU = 2 * qU.g,
-       nU = 5 * qU.g;
+     var tU = FU(8141),
+       aU = FU(40347),
+       gU = FU(11314),
+       pU = FU(40961);
+     const nU = (0, gU.l)("Water"),
+       NU = (0, gU.l)("Lava"),
+       dU = (0, gU.l)("Air"),
+       AU = {
+         physicsState: {
+           type: tU.o.CAR,
+           tier: tU.h.KART
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null
+       },
+ ... (9 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L448-L449` → after: `L5219-L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5219-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5219-L5240) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L448-L449)

```diff
-     function TU(UU) {
-       return "footprint" !== UU && "gcPressure" !== UU
+     function WU(UU, uU, FU) {
+       return {
+         meshItemName: `INTERNAL_MESH_${UU}`,
+         physicsState: {
+           type: tU.o.CAR,
+           tier: uU
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null,
+         seats: [{
+           role: "driver",
+           localOffset: [0, .25, -.2]
+         }],
+         settings: {
+           effect: {
+ ... (6 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L453` → after: `L5451-L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5451-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5451-L5453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L453)

```diff
-       return TU(UU) ? "wasm memory was refused" : "gcPressure" === UU ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       for (const uU of aU.d)
+         if (KU[uU].meshItemName === UU) return uU;
+       return null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L455-L459` → after: `L5455-L5584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5455-L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5455-L5584) · [Before (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L455-L459)

```diff
-     const PU = 2 * qU.g,
-       pU = 4 * qU.g,
-       mU = 35 * qU.g + PU + pU,
-       CU = 6.5 * qU.g,
-       wU = 132.5 * qU.e;
+ 
+     function eU(UU, uU) {
+       const FU = UU.validBlockIds;
+       if (Array.isArray(FU)) return FU.includes(uU);
+       if (uU === dU) return !1;
+       if ("solidBlocks" === FU) return !0 !== gU.j[uU].ZK;
+       if ("solidBlocksOrFluid" === FU) return !0;
+       throw new Error(`Unsupported validBlockIds for ${uU}: ${JSON.stringify(FU)}`)
+     }
+     const bU = {
+         meshAttachment: {
+           size: .12,
+           offset: [0, 1.8, -.24],
+           rotation: [0, 0, 0]
+         }
+       },
+ ... (114 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L462-L463` → after: `L5587-L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5587-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5587-L5588) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L462-L463)

```diff
-       const oU = CU + (0, RU.o)(UU) + UU * wU;
-       return Math.ceil((2 * mU + oU) / DU) * DU
+       var uU;
+       return null === UU || void 0 === UU ? null : null !== (uU = qU[UU]) && void 0 !== uU ? uU : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L467-L468` → after: `L5591-L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5591-L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5591-L5595) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L467-L468)

```diff
-         targetBytes: VU,
-         leastBytes: MU
+         meshAttachment: {
+           size: 3,
+           offset: [0, .72, .3],
+           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+         }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L471-L472` → after: `L5598-L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5598-L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5598-L5625) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L471-L472)

```diff
-         targetBytes: kU,
-         leastBytes: MU
+         "Wood Hang Glider": {
+           ...vU,
+           physicsState: {
+             type: tU.o.GLIDER,
+             tier: tU.i.WOOD
+           }
+         },
+         "Iron Hang Glider": {
+           ...vU,
+           physicsState: {
+             type: tU.o.GLIDER,
+             tier: tU.i.IRON
+           }
+         },
+         "Gold Hang Glider": {
+           ...vU,
+ ... (12 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L476-L479` → after: `L5629-L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5629-L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5629-L5630) · [Before (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L476-L479)

```diff
-       return {
-         targetBytes: UU,
-         leastBytes: 0
-       }
+       var uU;
+       return null === UU || void 0 === UU ? null : null !== (uU = iU[UU]) && void 0 !== uU ? uU : null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L483` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5636) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L483)

```diff
-       return UU >= RU.e ? FU : eU
+       return GU.has(UU)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L487-L488` → after: `L5639-L5640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5639-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5639-L5640) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L487-L488)

```diff
-     function aU(UU, oU, yU) {
-       return UU + oU + rU > yU
+     function EU(UU) {
+       return PU.has(UU)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L490-L695` → after: `L5642-L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5642-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5642-L5650) · [Before (L490-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L490-L695)

```diff
-     const OU = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? UU => {
-         requestIdleCallback(UU)
-       } : null
-     };
-     class JU {
-       constructor(UU, oU, yU) {
-         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OU;
-         this.memory = UU, this.readPeakStoredChunks = oU, this.onError = yU, this.clock = qU, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(UU, oU, yU) {
-         this.shedding = {
- ... (190 more removed lines; see GitHub link above)
+ 
+     function yU(UU) {
+       return UU === tU.o.DEFAULT || function(UU) {
+         return GU.has(UU) || PU.has(UU)
+       }(UU)
+     }
+ 
+     function cU(UU) {
+       return !yU(UU) && UU !== tU.o.SLEEPING
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L699-L700` → after: `L5698-L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5698-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/140.js#L5698-L5705) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/140.js#L699-L700)

```diff
-       const oU = (UU, oU) => `${UU}/${(0,qU.m)(oU)}`;
-       return `memory ${(0,qU.m)(UU.memoryBytes)} live ${(0,qU.m)(UU.liveBytes)} peak ${(0,qU.m)(UU.peakLiveBytes)} unused ${(0,qU.m)(UU.unusedBytes)} ceiling ${(0,qU.m)(UU.ceilingBytes)} MiB; grows upFront ${oU(UU.grows.upFront,UU.grownBytes.upFront)} ahead ${oU(UU.grows.ahead,UU … [truncated]
+       const uU = UU.indexOf("|");
+       return -1 === uU ? {
+         item: UU,
+         clientPredictedThrower: null
+       } : {
+         item: UU.slice(0, uU),
+         clientPredictedThrower: UU.slice(uU + 1)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/141.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/141.js#L2)

```diff
- export const ids = [141, 745];
+ export const ids = [141];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L1368` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L1368)

```diff
-   39041: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => Lo
-     });
-     var qU = yU(390),
-       RU = yU(5414),
-       DU = yU(4347),
-       VU = yU(5439),
-       kU = yU(5430),
-       MU = yU(1440),
-       ZU = yU(38),
-       nU = yU(2105),
-       TU = yU(1695),
-       hU = yU(1799),
-       PU = yU(1350),
-       pU = yU.n(PU),
- ... (1349 more removed lines; see GitHub link above)
+   8146: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1544-L1632` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/141.js#L9-L47) · [Before (L1544-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/141.js#L1544-L1632)

```diff
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
- 
-     function VU() {
-       const {
-         t: UU,
-         selectedLanguage: oU
-       } = (0, RU.J)();
-       return {
-         statusText: oU => UU(DU[oU]),
-         rowText: yU => {
- ... (73 more removed lines; see GitHub link above)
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
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1634-L1722` → after: `L49-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L49-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/141.js#L49-L173) · [Before (L1634-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/141.js#L1634-L1722)

```diff
-       }), []), UU
-     }
-   },
-   10705: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => CU,
-       f: () => wU
-     });
-     var qU = yU(183),
-       RU = yU(224),
-       DU = yU(1320),
-       VU = yU(1331),
-       kU = yU(1477),
-       MU = yU(2335),
-       ZU = yU(3667),
-       nU = yU(1860),
- ... (73 more removed lines; see GitHub link above)
+       },
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+       survivalOnboarding: null,
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L85) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L4)

```diff
-   10498: (UU, oU, yU) => {
+   8166: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU,
+       h: () => aU,
+       l: () => gU
+     });
+     var tU = FU(888);
+     class aU extends Error {
+       constructor(UU) {
+         super("The game server didn't answer in time"), this.leg = UU, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const gU = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+ ... (66 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L7` → after: `L88-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L88-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L88-L93) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L7)

```diff
-       f: () => DU
+       e: () => NU,
+       g: () => nU,
+       j: () => pU,
+       k: () => dU,
+       n: () => AU,
+       o: () => WU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L9-L12` → after: `L95-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L95-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L95-L139) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L9-L12)

```diff
-     var qU = yU(2411);
-     const RU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       DU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && RU.test(UU.keycode),
-       VU = UU => "Space" === UU ? "_" : qU.e[UU]
+     var tU = FU(221);
+     const aU = 32 * FU(39021).h,
+       gU = 6144,
+       pU = 4608,
+       nU = 512,
+       NU = function() {
+         const UU = WU(tU.e.maxChunkHorizAddDistance + 1, tU.e.maxChunkVertAddDistance + 1);
+         let uU = UU;
+         for (; oU(uU) < UU;) uU++;
+         return uU
+       }();
+ 
+     function dU(UU) {
+       return Math.floor(aU * UU / gU)
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L14` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L141) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L14)

```diff
-   39415: (UU, oU, yU) => {
+   39287: (UU, uU, FU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L17` → after: `L144-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L144-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L144-L149) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L17)

```diff
-       d: () => DU
+       d: () => OU,
+       f: () => lU,
+       i: () => fU,
+       k: () => rU,
+       o: () => RU,
+       p: () => MU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L19-L26` → after: `L151-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L151-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L151-L350) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L19-L26)

```diff
-     let qU = !1;
- 
-     function RU() {
-       return qU
-     }
- 
-     function DU(UU) {
-       return qU !== UU && (qU = UU, !0)
+     var tU = FU(221),
+       aU = FU(101),
+       gU = FU(147),
+       pU = FU(318),
+       nU = FU(4804),
+       NU = FU(5873),
+       dU = FU(757),
+       AU = FU(778),
+       oU = FU(5882),
+       WU = FU(5891),
+       KU = FU(39293),
+       xU = FU(39297),
+       LU = FU(39301);
+     const eU = 1048576,
+       bU = 1024 * eU,
+       qU = 400 * eU,
+ ... (184 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L29-L312` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L353) · [Before (L29-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L29-L312)

```diff
-   42918: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU
-     });
-     class qU {
-       constructor(UU) {
-         this.events = UU, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(UU, oU) {
-         if (null === UU) return this.recent.length = 0, void this.endEpisode(oU);
-         if (this.sampleSum += UU, this.sampleCount++, this.recent.push(UU), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, UU), this.episode.sum += UU, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const yU = function(UU) {
-           let oU = 0;
-           for (const yU of UU) oU += yU;
-           return oU / UU.length
-         }(this.recent);
- ... (268 more removed lines; see GitHub link above)
+   39297: (UU, uU, FU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L316` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L357-L358) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L316)

```diff
-       h: () => MU
+       j: () => AU,
+       k: () => dU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L318-L338` → after: `L360-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L360-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L360-L425) · [Before (L318-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L318-L338)

```diff
-     const qU = new Map,
-       RU = [];
- 
-     function DU() {
-       for (const UU of RU) UU()
-     }
- 
-     function VU(UU) {
-       var oU;
-       return qU.set(UU, (null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : 0) + 1), DU(), () => {
-         const oU = qU.get(UU) - 1;
-         0 === oU ? qU.delete(UU) : qU.set(UU, oU), DU()
-       }
-     }
- 
-     function kU() {
- ... (5 more removed lines; see GitHub link above)
+     var tU = FU(39021);
+     const aU = 216 * tU.h,
+       gU = 92 * tU.e,
+       pU = 64 * tU.h,
+       nU = 136 * tU.h,
+       NU = 16 * tU.h;
+ 
+     function dU() {
+       var UU, uU;
+       return null !== (UU = null === (uU = performance.memory) || void 0 === uU ? void 0 : uU.pC) && void 0 !== UU ? UU : null
+     }
+ 
+     function AU(UU) {
+       return "floor" === UU ? nU : pU
+     }
+     class oU {
+ ... (50 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L341` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L428) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L341)

```diff
-   7996: (UU, oU, yU) => {
+   39301: (UU, uU, FU) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L343-L345` → after: `L430-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L430-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L430-L434) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L343-L345)

```diff
-       e: () => qU,
-       i: () => DU,
-       m: () => RU,
+       B: () => hU,
+       C: () => WU,
+       c: () => EU,
+       h: () => iU,
+       k: () => oU,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L347-L348` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L436-L437) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L347-L348)

```diff
-       r: () => MU,
-       u: () => kU
+       s: () => qU,
+       t: () => PU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L350-L391` → after: `L439-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L439-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/142.js#L439-L700) · [Before (L350-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/142.js#L350-L391)

```diff
-     const qU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       RU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       DU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       VU = 3;
- 
-     function kU(UU) {
-       return void 0 === UU ? -1 : RU.indexOf(UU)
-     }
- 
-     function MU(UU, oU) {
-       return kU(oU) > kU(UU) ? oU : UU
-     }
-   },
-   8011: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => qU,
- ... (26 more removed lines; see GitHub link above)
+     var tU = FU(39021),
+       aU = FU(39293);
+     const gU = 64 * tU.e,
+       pU = 40 * tU.h,
+       nU = 36 * tU.h,
+       NU = 20 * tU.h,
+       dU = 2 * tU.h,
+       AU = 5 * tU.h;
+ 
+     function oU(UU) {
+       return "footprint" !== UU && "gcPressure" !== UU
+     }
+ 
+     function WU(UU) {
+       return oU(UU) ? "wasm memory was refused" : "gcPressure" === UU ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     }
+ ... (246 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L2)

```diff
- export const ids = [143, 144];
+ export const ids = [143, 749];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L1461` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L6) · [Before (L4-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L1461)

```diff
-   8036: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => RU
-     });
-     var qU = yU(1548);
- 
-     function RU(UU) {
-       let {
-         href: oU,
-         children: yU
-       } = UU;
-       return (0, qU.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: oU,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (1442 more removed lines; see GitHub link above)
+   39458: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => Bu
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1464` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L43-L48) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1464)

```diff
-     function sU() {
+     function kU(UU) {
+       var uU;
+       let {
+         eventName: FU,
+         children: tU
+       } = UU;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1466-L1490` → after: `L50-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L50-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L50-L91) · [Before (L1466-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1466-L1490)

```diff
-         countries: UU,
-         subdivisions: oU
-       } = function(UU) {
-         const oU = [],
-           yU = [];
-         for (const [qU, RU] of Object.entries(KU))
-           if ("bySubdivision" === RU.status) {
-             const oU = Object.entries(FU).filter((oU => {
-               let [yU, RU] = oU;
-               return yU.startsWith(`${qU}-`) && UU(RU)
-             })).map((UU => {
-               let [, oU] = UU;
-               return oU.name
-             }));
-             oU.length > 0 && yU.push({
-               country: RU.name,
- ... (9 more removed lines; see GitHub link above)
+         t: aU
+       } = (0, NU.C)(), gU = yU.h[FU], [pU, nU] = (0, eU.useState)((() => Date.now() >= gU.endsAt.getTime())), [dU, AU] = (0, eU.useState)("overall"), oU = function(UU, uU) {
+         const {
+           userContext: FU,
+           isUserContextUpdating: tU
+         } = (0, iU.b)(), aU = `${UU}:${uU}`, [gU, pU] = (0, eU.useState)({
+           requestKey: aU,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, eU.useEffect)((() => {
+           if (tU) return;
+           let gU, nU = !1;
+           const NU = async () => {
+             if ("visible" === document.visibilityState) try {
+ ... (26 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1492-L1509` → after: `L93-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L93-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L93-L250) · [Before (L1492-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1492-L1509)

```diff
-       }((UU => {
-         let {
-           status: oU
-         } = UU;
-         return "off" === oU
-       }));
-       return (0, pU.jsxs)("ul", {
-         children: [(0, pU.jsxs)("li", {
-           children: ["Countries and territories: ", lU.format(UU), "."]
-         }), oU.map((UU => {
-           let {
-             country: oU,
-             names: yU
-           } = UU;
-           return (0, pU.jsxs)("li", {
-             children: ["In ", oU, ": ", lU.format(yU), "."]
- ... (2 more removed lines; see GitHub link above)
+       }(FU, dU), WU = function(UU) {
+         const uU = (0, eU.useRef)(null),
+           FU = (0, eU.useRef)(0),
+           tU = (0, eU.useRef)(),
+           [aU, gU] = (0, eU.useState)({});
+         return (0, eU.useEffect)((() => {
+           const aU = null === UU || void 0 === UU ? void 0 : UU.entries;
+           if (!aU) return;
+           const pU = new Map(aU.map((UU => [UU.player.name, UU.value]))),
+             nU = uU.current;
+           if (uU.current = pU, null === nU) return;
+           const NU = {};
+           for (const [UU, uU] of pU) {
+             const tU = nU.get(UU);
+             void 0 !== tU && uU > tU && (NU[UU] = {
+               amount: uU - tU,
+ ... (142 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1513-L1543` → after: `L254-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L254-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L254-L297) · [Before (L1513-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1513-L1543)

```diff
-     function rU() {
-       return (0, pU.jsxs)(pU.Fragment, {
-         children: [(0, pU.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, pU.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, pU.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, pU.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, pU.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, and we never use o … [truncated]
-         }), (0, pU.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
-         }), (0, pU.jsx)(sU, {}), (0, pU.jsx)("p", {
- ... (15 more removed lines; see GitHub link above)
+     function BU(UU) {
+       let {
+         event: uU,
+         progress: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, NU.C)(), aU = null !== FU && uU.prizeGoals.some(((UU, uU) => FU[uU] >= UU.target));
+       let gU = 1 === uU.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return aU && (gU = "gameEvents:prizeEarned"), (0, QU.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, QU.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: tU(gU)
+         }), (0, QU.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1548-L1556` → after: `L307-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L307-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L307-L400) · [Before (L1548-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1548-L1556)

```diff
-     function aU() {
-       return (0, pU.jsxs)(pU.Fragment, {
-         children: [(0, pU.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, pU.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, pU.jsx)("p", {
-           children: "Only Bloxd staff can use it. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides parts of session recordings, the tool keeps staff accounts, save … [truncated]
-         })]
+     function OU(UU) {
+       let {
+         gameNameWithVariation: uU
+       } = UU;
+       const FU = (0, MU.G)(uU),
+         [tU, aU] = (0, eU.useState)(null);
+       if ((0, eU.useEffect)((() => {
+           if (!FU) return;
+           let UU = !0;
+           return (0, XU.g)(FU).then((uU => {
+             UU && aU(uU)
+           })).catch((UU => {
+             console.error(`Failed to load the page copy for ${FU.name}`, UU)
+           })), () => {
+             UU = !1
+           }
+ ... (78 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1560-L1639` → after: `L428-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L428-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L428-L449) · [Before (L1560-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1560-L1639)

```diff
-     function OU() {
-       return (0, pU.jsxs)(pU.Fragment, {
-         children: [(0, pU.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, pU.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, pU.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, pU.jsxs)("ul", {
-           children: [(0, pU.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, pU.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, pU.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, pU.jsx)("li", {
- ... (64 more removed lines; see GitHub link above)
+     function bu(UU) {
+       let {
+         preview: uU,
+         isBroken: FU
+       } = UU;
+       const tU = null === uU ? null : (0, gU.f)(uU, "small"),
+         pU = (0, aU.g)(null !== tU && void 0 !== tU ? tU : gU.q);
+       return null === uU ? (0, QU.jsx)("div", {
+         className: xU()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: FU
+         }),
+         children: (0, QU.jsx)(TU.c, {
+           name: FU ? "triangle-exclamation" : "star"
+         })
+       }) : (0, QU.jsx)("div", {
+         className: xU()("FeaturedGamesPopupSlotThumbnail", nU.f),
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1646` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L455-L456) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1646)

```diff
-         section: oU
+         schematicId: uU,
+         gameName: FU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1648-L1670` → after: `L458-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L458-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L458-L556) · [Before (L1648-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1648-L1670)

```diff
-       return (0, pU.jsxs)(pU.Fragment, {
-         children: [(0, pU.jsxs)("h3", {
-           children: [oU, " The AI Helper in the Code Editor"]
-         }), (0, pU.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, pU.jsxs)("ul", {
-           children: [(0, pU.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: JU.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, pU.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, pU.jsxs)("li", {
-             children: ["ChatGPT: when Bot.xd isn\u2019t working on our website, or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab that sends OpenAI, a company in the United States, your question, the code of the file you have open, the names … [truncated]
-               href: JU.n,
- ... (7 more removed lines; see GitHub link above)
+       const {
+         userContext: aU
+       } = (0, iU.b)(), gU = (0, eu.c)(), [pU, nU] = (0, eU.useState)(null), [NU, dU] = (0, eU.useState)(null), [AU, oU] = (0, eU.useState)(!1), KU = (0, eU.useCallback)((() => {
+         dU(null), cU.e.getFeaturedGames(aU).then((UU => {
+           gU.current && nU(UU.slots)
+         })).catch((UU => {
+           console.error("Failed to get featured games", UU), gU.current && dU("Failed to load featured games")
+         }))
+       }), [aU, gU]);
+       (0, eU.useEffect)((() => {
+         KU()
+       }), [KU]);
+       const xU = (UU, uU) => {
+         AU || (oU(!0), cU.e.setFeaturedGame(aU, UU, uU).then((() => {
+           gU.current && KU()
+         })).catch((UU => {
+ ... (83 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1689` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L569-L572) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1689)

```diff
-         section: oU
+         customLobbies: uU,
+         favouriteLobbies: FU,
+         toggleLikeLobby: tU,
+         showReport: aU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1691-L1745` → after: `L574-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L574-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L574-L1249) · [Before (L1691-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1691-L1745)

```diff
-       return (0, pU.jsxs)(pU.Fragment, {
-         children: [(0, pU.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, pU.jsxs)("table", {
-           children: [(0, pU.jsxs)("tr", {
-             children: [(0, pU.jsx)("td", {
-               children: (0, pU.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, pU.jsx)("td", {
-               children: (0, pU.jsx)("p", {
-                 children: "What They Collect"
-               })
-             }), (0, pU.jsx)("td", {
-               children: (0, pU.jsx)("p", {
-                 children: "What They Do"
- ... (39 more removed lines; see GitHub link above)
+       const [gU, pU] = (0, eU.useState)(su);
+       return (0, eU.useEffect)((() => {
+         if (gU >= uU.length) return;
+         let UU = !0;
+         return (0, iu.d)().then((() => {
+           UU && pU(gU + Gu)
+         })), () => {
+           UU = !1
+         }
+       }), [gU, uU.length]), (0, QU.jsx)(QU.Fragment, {
+         children: uU.slice(0, gU).map((UU => (0, QU.jsx)(vu.d, {
+           customLobby: UU,
+           favouriteLobbies: FU,
+           toggleLikeLobby: tU,
+           showReport: aU
+         }, UU.name)))
+ ... (660 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1747-L1762` → after: `L1251-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1251-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L1251-L1255) · [Before (L1747-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1747-L1762)

```diff
-               })
-             }), (0, pU.jsx)("td", {
-               children: (0, pU.jsxs)("p", {
-                 children: ["AI Helper questions, game code and answers, as section ", oU, " describes"]
-               })
-             }), (0, pU.jsx)("td", {
-               children: (0, pU.jsx)("p", {
-                 children: "Runs the safety check, with your consent."
-               })
-             })]
-           }), (0, pU.jsxs)("tr", {
-             children: [(0, pU.jsx)("td", {
-               children: (0, pU.jsx)("p", {
-                 children: (0, pU.jsx)("a", {
-                   href: JU.b,
-                   children: "DeepSeek"
+               }), ku && null === oF && !su && (0, QU.jsx)(eU.Suspense, {
+                 fallback: null,
+                 children: (0, QU.jsx)(ku, {
+                   gameNameWithVariation: uu.gameNameWithVariation,
+                   inEventPanel: !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1764-L1771` → after: `L1257-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1257-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L1257-L1328) · [Before (L1764-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1764-L1771)

```diff
-               })
-             }), (0, pU.jsx)("td", {
-               children: (0, pU.jsxs)("p", {
-                 children: ["AI Helper questions, game code and chats, as section ", oU, " describes"]
-               })
-             }), (0, pU.jsx)("td", {
-               children: (0, pU.jsx)("p", {
-                 children: "Runs the AI model that answers Super Bot.xd questions."
+               })]
+             }), vF && (0, QU.jsx)("div", {
+               className: "GameInformationBottom",
+               children: (0, QU.jsxs)("section", {
+                 className: "LobbyCollection",
+                 children: [(0, QU.jsxs)("div", {
+                   className: xU()("LobbyCollectionHeader", {
+                     SandboxWorldsLobbyCollectionHeader: !0 === Ru.showWorldsInsteadOfCustomLobbies
+                   }),
+                   children: [!0 === Ru.showWorldsInsteadOfCustomLobbies && (0, QU.jsxs)("h2", {
+                     className: "LobbyCollectionTitle",
+                     children: [(0, QU.jsx)(TU.c, {
+                       name: "planet-ringed",
+                       kit: "duotone"
+                     }), (0, QU.jsxs)("div", {
+                       className: "LobbyCollectionTitleText",
+ ... (56 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1779` → after: `L1432-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1432-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L1432-L1448) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1779)

```diff
-     function QU() {
+     function qU(UU) {
+       bU.NotificationProvider.showCustomPopup({
+         body: () => (0, xU.jsx)(CU, {
+           ...UU
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
+     }
+ 
+     function CU(UU) {
+       let {
+         schematicId: uU,
+         canOverride: FU,
+         onApprovalChanged: oU
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1782` → after: `L1451-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1451-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L1451-L1471) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1782)

```diff
-       } = (0, RU.J)(), oU = !(0, VU.shouldUseUkPrivacyPolicy)(), yU = hU.d ? "2.7" : "2.5";
+       } = (0, eU.C)(), {
+         userContext: KU
+       } = (0, nU.b)(), bU = (0, pU.c)(), [qU, CU] = (0, tU.useState)(null), [vU, iU] = (0, tU.useState)(null), [sU, GU] = (0, tU.useState)(!1), PU = (0, tU.useCallback)((() => {
+         iU(null), gU.e.getGameApprovalInfo(KU, uU).then((UU => {
+           bU.current && CU(UU)
+         })).catch((UU => {
+           console.error("Failed to get game approval info", UU), bU.current && iU(WU("studio:approvalLoadFailed"))
+         }))
+       }), [KU, uU, bU, WU]);
+       (0, tU.useEffect)((() => {
+         PU()
+       }), [PU]);
+       const hU = UU => {
+         sU || (GU(!0), gU.e.setGameApproval(KU, uU, UU).then((() => {
+           null === oU || void 0 === oU || oU(), bU.current && PU()
+         })).catch((UU => {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1784-L1928` → after: `L1473-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1473-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L1473-L1529) · [Before (L1784-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1784-L1928)

```diff
-         className: "LegalText",
-         children: [(0, pU.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: UU("homePage:privacyPolicy")
-         }), (0, pU.jsx)("p", {
-           children: (0, pU.jsxs)("em", {
-             children: ["Last updated: ", TU.h.toLocaleDateString()]
-           })
-         }), (0, pU.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, pU.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, pU.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
-         }), (0, pU.jsx)("p", {
-           children: "Whether you\u2019re a parent, guardian, or player, this document is designed to provide you with clear and straightforward information about our privacy practices. We\u2019re committed to providing a safe and enjoyable environment for our younger players whil … [truncated]
- ... (129 more removed lines; see GitHub link above)
+         className: "ApprovalInfoPopupBody",
+         children: [(0, xU.jsx)("h1", {
+           className: "ApprovalInfoPopupTitle",
+           children: WU("studio:approvalTitle")
+         }), !qU && !vU && (0, xU.jsx)("div", {
+           className: "ApprovalInfoPopupLoader",
+           children: (0, xU.jsx)(NU.d, {})
+         }), vU && (0, xU.jsx)("div", {
+           className: "ApprovalInfoPopupError",
+           children: vU
+         }), qU && (0, xU.jsxs)(xU.Fragment, {
+           children: [(0, xU.jsx)(LU, {
+             info: qU
+           }), FU && (0, xU.jsxs)("div", {
+             className: "ApprovalInfoPopupActions",
+             children: [!0 !== qU.manualOverride && (0, xU.jsx)(dU.e, {
+ ... (41 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1943-L1953` → after: `L1554-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1554-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L1554-L1573) · [Before (L1943-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1943-L1953)

```diff
-         adMobPrivacyOptionsRequired: UU
-       } = (0, ZU.q)(["adMobPrivacyOptionsRequired"]);
-       if (!UU) return null;
-       return (0, pU.jsx)(kU.e, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await nU.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (UU) {
-               console.error("Failed to open AdMob privacy options:", UU)
+         t: UU,
+         selectedLanguage: uU
+       } = (0, aU.C)();
+       return {
+         statusText: uU => UU(gU[uU]),
+         rowText: FU => {
+           const gU = (UU, FU) => (0, tU.cb)((0, aU.o)(uU.code, UU), 0, FU),
+             pU = (uU, FU) => null === FU ? uU : UU("studio:approvalWithMinDays", {
+               value: uU,
+               days: FU
+             });
+           switch (FU.kind) {
+             case "ownerAccountAge": {
+               const uU = FU.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+                 label: UU("studio:approvalAccountAgeLabel"),
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1955-L1958` → after: `L1575-L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1575-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L1575-L1611) · [Before (L1955-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1955-L1958)

```diff
-           })()
-         },
-         children: "Manage Privacy Choices"
-       })
+             case "sinceUnbannedOrUnmuted":
+               return {
+                 label: UU("studio:approvalSinceUnbannedLabel"), value: pU(gU("studio:approvalSinceUnbannedLabel", FU.sinceMs), FU.minDays)
+               };
+             case "reportHold": {
+               const {
+                 detail: uU
+               } = FU;
+               if (null === uU) return {
+                 label: UU("studio:approvalUnderInvestigation"),
+                 value: null
+               };
+               const tU = uU.weightedReporters.toFixed(1),
+                 aU = uU.threshold.toFixed(1),
+                 pU = UU("studio:approvalReportHoldLabel", {
+                   hours: uU.windowHours
+ ... (21 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1962-L1977` → after: `L1626-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1626-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/143.js#L1626-L1721) · [Before (L1962-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/143.js#L1962-L1977)

```diff
-       return (0, qU.useEffect)((() => {
-         const UU = window.location.hash.slice(1);
-         var oU;
-         "" !== UU && (null === (oU = document.getElementById(UU)) || void 0 === oU || oU.scrollIntoView())
-       }), []), (0, pU.jsxs)(pU.Fragment, {
-         children: [(0, DU.isDiscordClient)() && (0, pU.jsx)(pU.Fragment, {
-           children: (0, pU.jsx)(kU.e, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, MU.q)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, pU.jsx)(AU, {}), (0, pU.jsx)(PU.e, {
-           className: "PrivacyPolicyLinks"
-         }), (0, pU.jsx)(QU, {})]
+       const [UU, uU] = (0, tU.useState)(!1);
+       return (0, tU.useLayoutEffect)((() => {
+         let UU = !0;
+         return (0, aU.d)().then((() => {
+           UU && uU(!0)
+         })), () => {
+           UU = !1
+         }
+       }), []), UU
+     }
+   },
+   10947: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => eU,
+       g: () => bU
+     });
+ ... (80 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L8` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L15) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L8)

```diff
-   8034: (UU, oU, yU) => {
-     yU.d(oU, {
-       WorldCodeAiChatGptNotice: () => PU,
-       WorldCodeAiDeepSeekNotice: () => hU,
-       WorldCodeAiMistralNotice: () => TU,
+   10745: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pU,
+       f: () => gU
+     });
+     var tU = FU(2383);
+     const aU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       gU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && aU.test(UU.keycode),
+       pU = UU => "Space" === UU ? "_" : tU.j[UU]
+   },
+   39814: (UU, uU, FU) => {
+     FU.d(uU, {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L12-L63` → after: `L348-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L348-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/144.js#L348-L391) · [Before (L12-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/144.js#L12-L63)

```diff
-       l: () => MU,
-       n: () => kU
-     });
-     var qU = yU(1440),
-       RU = yU(8036),
-       DU = yU(1548);
-     const VU = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       kU = "https://openai.com/policies/terms-of-use/",
-       MU = "https://openai.com/policies/privacy-policy/",
-       ZU = "https://openai.com/enterprise-privacy/",
-       nU = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function TU() {
-       const {
-         t: UU
-       } = (0, qU.J)();
- ... (36 more removed lines; see GitHub link above)
+       l: () => nU
+     });
+     const tU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       aU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       gU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       pU = 3;
+ 
+     function nU(UU) {
+       return void 0 === UU ? -1 : aU.indexOf(UU)
+     }
+ 
+     function NU(UU, uU) {
+       return nU(uU) > nU(UU) ? uU : UU
+     }
+   },
+   8195: (UU, uU, FU) => {
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [144, 145, 743];
+ export const ids = [145, 146];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/145.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/145.js#L4)

```diff
-   8036: (UU, oU, yU) => {
+   8224: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/145.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/145.js#L27)

```diff
-   8034: (UU, oU, yU) => {
+   8215: (UU, uU, FU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/145.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/145.js#L32)

```diff
-       b: () => VU,
+       d: () => pU,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/145.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/145.js#L34-L36)

```diff
-       j: () => ZU,
-       l: () => MU,
-       n: () => kU
+       h: () => dU,
+       k: () => NU,
+       m: () => nU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L38-L39` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/145.js#L38-L39) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/145.js#L38-L39)

```diff
-     var qU = yU(1440),
-       RU = yU(8036),
+     var tU = FU(1424),
+       aU = FU(8224),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/145.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/145.js#L50)

```diff
-       } = (0, qU.J)();
+       } = (0, tU.C)();
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/145.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/145.js#L65)

```diff
-       } = (0, qU.J)();
+       } = (0, tU.C)();
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/145.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/145.js#L77)

```diff
-       } = (0, qU.J)();
+       } = (0, tU.C)();
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L6)

```diff
-   8038: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => DU
+   8215: (UU, uU, FU) => {
+     FU.d(uU, {
+       WorldCodeAiChatGptNotice: () => KU,
+       WorldCodeAiDeepSeekNotice: () => WU,
+       WorldCodeAiMistralNotice: () => oU,
+       d: () => pU,
+       f: () => AU,
+       h: () => dU,
+       k: () => NU,
+       m: () => nU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L8` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/146.js#L15-L16) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/146.js#L8)

```diff
-     var qU = yU(1440),
+     var tU = FU(1424),
+       aU = FU(8224),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L14-L238` → after: `L27-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L27-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/146.js#L27-L61) · [Before (L14-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/146.js#L14-L238)

```diff
-       } = (0, qU.J)();
-       return (0, RU.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, RU.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: UU("homePage:termsOfService")
-         }), (0, RU.jsx)("p", {
-           children: (0, RU.jsx)("em", {
-             children: "Last updated: December 1, 2026"
-           })
-         }), (0, RU.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, RU.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, RU.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (209 more removed lines; see GitHub link above)
+       } = (0, tU.C)();
+       return (0, gU.jsxs)(gU.Fragment, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, gU.jsx)(aU.b, {
+           href: dU,
+           children: UU("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, gU.jsx)(aU.b, {
+           href: AU,
+           children: UU("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function WU() {
+       const {
+         t: UU
+       } = (0, tU.C)();
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/147.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/147.js#L2)

```diff
- export const ids = [147];
+ export const ids = [146, 147, 747];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L6)

```diff
-   8046: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => hU
+   8224: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L19-L40` → after: `L48-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L48-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/147.js#L48-L85) · [Before (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/147.js#L19-L40)

```diff
-       const UU = (0, VU.x)();
-       return (0, RU.useEffect)((() => {
-         const oU = DU.currentUrl.getSearchParam("code");
-         DU.currentUrl.removeSearchParam("code"), null === oU && (console.error("No authorization code found in the URL"), window.close());
-         const yU = {
-           type: `oauth_authentication_${UU.providerName}`,
-           code: oU
-         };
-         for (const UU of (RU = window.location.origin) === nU ? [RU, `https://${ZU.c}`] : [RU]) {
-           var qU;
-           null === (qU = window.opener) || void 0 === qU || qU.postMessage(yU, UU)
-         }
-         var RU;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: UU
+       } = (0, tU.C)();
+       return (0, gU.jsxs)(gU.Fragment, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, gU.jsx)(aU.b, {
+           href: dU,
+           children: UU("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, gU.jsx)(aU.b, {
+           href: AU,
+           children: UU("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function WU() {
+       const {
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   8048: (UU, oU, yU) => {
+   8228: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L31` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/148.js#L8) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/148.js#L8-L31)

```diff
-     var qU = yU(68),
-       RU = yU(1877),
-       DU = yU(1350),
-       VU = yU.n(DU),
-       kU = yU(390),
-       MU = yU(8060),
-       ZU = yU(1721),
-       nU = yU(1870),
-       TU = yU(5931),
-       hU = yU(1799),
-       PU = yU(4961),
-       pU = yU(5937),
-       mU = yU(2028),
-       CU = yU(5922),
-       wU = yU(1369),
-       KU = yU(21),
- ... (8 more removed lines; see GitHub link above)
+     var tU = FU(1424),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L34-L107` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/148.js#L11) · [Before (L34-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/148.js#L34-L107)

```diff
-     function YU(UU) {
-       let {
-         pack: oU,
-         view: yU,
-         favourite: qU,
-         notice: RU
-       } = UU;
-       const {
-         width: DU,
-         height: kU
-       } = MU.u.thumb, {
-         live: TU
-       } = oU;
-       return (0, GU.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, GU.jsxs)("div", {
- ... (58 more removed lines; see GitHub link above)
+     function gU() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L110` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/148.js#L14) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/148.js#L110)

```diff
-       } = (0, sU.J)(), ZU = (0, QU.l)(), nU = Date.now(), TU = null === oU ? 0 : "owned" === oU.kind ? oU.packs.length : oU.page.results.length;
+       } = (0, tU.C)();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L112-L152` → after: `L16-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L16-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/148.js#L16-L238) · [Before (L112-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/148.js#L112-L152)

```diff
-         className: VU()("ShaderPackBrowseResults", {
-           Loading: yU && null !== oU
-         }),
-         children: [yU && null === oU && (0, GU.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, GU.jsx)(rU.b, {})
-         }), qU && (0, GU.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [MU("shaderPackListing:loadFailed"), (0, GU.jsx)(hU.e, {
-             onClick: RU,
-             children: MU("general:tryAgain")
-           })]
-         }), "listing" === (null === oU || void 0 === oU ? void 0 : oU.kind) && TU > 0 && (0, GU.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: oU.page.results.map((UU => (0, GU.jsx)(YU, {
-             pack: {
- ... (25 more removed lines; see GitHub link above)
+         className: "LegalText",
+         children: [(0, aU.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: UU("homePage:termsOfService")
+         }), (0, aU.jsx)("p", {
+           children: (0, aU.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, aU.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, aU.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, aU.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+         }), (0, aU.jsx)("h3", {
+           children: "2. Definitions"
+ ... (207 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L9)

```diff
-   8066: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => hU,
-       g: () => PU,
-       h: () => TU,
-       l: () => pU
+   8231: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => WU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L11-L18` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/149.js#L8-L16) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/149.js#L11-L18)

```diff
-     var qU = yU(68),
-       RU = yU(8060),
-       DU = yU(1860),
-       VU = yU(8055),
-       kU = yU(8068),
-       MU = yU(1369);
-     const ZU = "shaderPackListingView",
-       nU = "shaderPackListingFilterOpen";
+     var tU = FU(1811),
+       aU = FU(55),
+       gU = FU(112),
+       pU = FU(1872),
+       nU = FU(1474),
+       NU = FU(371),
+       dU = FU(755);
+     const AU = new URL(nU.p[NU.e.PRODUCTION]).origin;
+     var oU = FU(1548);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L21-L47` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/149.js#L19) · [Before (L21-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/149.js#L21-L47)

```diff
-       var UU;
-       const [oU, yU] = (0, kU.d)(ZU, RU.F[0]);
-       return [null !== (UU = RU.F.find((UU => UU === oU))) && void 0 !== UU ? UU : RU.F[0], yU]
-     }
- 
-     function hU() {
-       (0, qU.useEffect)((() => () => {
-         window.location.pathname.startsWith(VU.Q) || (0, VU.k)()
-       }), [])
-     }
- 
-     function PU() {
-       return (0, kU.d)(nU, !1)
-     }
- 
-     function pU() {
- ... (11 more removed lines; see GitHub link above)
+       const UU = (0, pU.D)();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L49-L56` → after: `L21-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/149.js#L21-L29) · [Before (L49-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/149.js#L49-L56)

```diff
-         if (oU) return;
-         let yU = !1;
-         return DU.b.getFavouriteShaderPacks(UU).then((UU => {
-           yU || RU(new Set(UU))
-         })).catch((UU => {
-           console.error("Failed to get favourite shader packs", UU), yU || RU(new Set)
-         })), () => {
-           yU = !0
+         const uU = gU.currentUrl.getSearchParam("code");
+         gU.currentUrl.removeSearchParam("code"), null === uU && (console.error("No authorization code found in the URL"), window.close());
+         const FU = {
+           type: `oauth_authentication_${UU.providerName}`,
+           code: uU
+         };
+         for (const UU of (aU = window.location.origin) === AU ? [aU, `https://${dU.b}`] : [aU]) {
+           var tU;
+           null === (tU = window.opener) || void 0 === tU || tU.postMessage(FU, UU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L58-L259` → after: `L31-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/149.js#L31-L39) · [Before (L58-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/149.js#L58-L259)

```diff
-       }), [UU, oU]), {
-         isFavourite: UU => null === yU ? null : yU.has(UU),
-         toggle: function(oU) {
-           if (null === yU || VU.current.has(oU)) return;
-           VU.current.add(oU);
-           const qU = !yU.has(oU);
-           kU(oU, qU), (qU ? DU.b.favouriteShaderPack(UU, oU) : DU.b.unfavouriteShaderPack(UU, oU)).catch((UU => {
-             console.error("Failed to change a favourite shader pack", UU), kU(oU, !qU)
-           })).finally((() => {
-             VU.current.delete(oU)
-           }))
-         }
-       }
-     }
-   },
-   8055: (UU, oU, yU) => {
- ... (186 more removed lines; see GitHub link above)
+         var aU;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, oU.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, oU.jsx)(tU.d, {
+           showFace: !0,
+           loading: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L261-L379` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/149.js#L41) · [Before (L261-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/149.js#L261-L379)

```diff
-       }
-       return UU.listed || DU.push({
-         tone: "info",
-         text: RU("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), DU
-     }
- 
-     function tU(UU) {
-       return Math.max(1, Math.round(UU / 1024))
-     }
- 
-     function gU(UU, oU, yU) {
-       return UU instanceof RU.b && UU.errorMessageForUser ? UU.errorMessageForUser : oU(yU)
-     }
-   },
- ... (103 more removed lines; see GitHub link above)
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L4)

```diff
-   44423: (UU, oU, yU) => {
+   8235: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L6)

```diff
-       ShaderPackCategory: () => cU
+       default: () => rU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L60` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L8-L32) · [Before (L8-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L8-L60)

```diff
-     var qU = yU(68),
-       RU = yU(1799),
-       DU = yU(1440),
-       VU = yU(99),
-       kU = yU(8114),
-       MU = yU(376),
-       ZU = yU(8150),
-       nU = yU(8146),
-       TU = yU(4477),
-       hU = yU(36215),
-       PU = yU(4479),
-       pU = yU(8055),
-       mU = yU(6486),
-       CU = yU(4802),
-       wU = yU(6519),
-       KU = yU(4454);
- ... (37 more removed lines; see GitHub link above)
+     var tU = FU(55),
+       aU = FU(1872),
+       gU = FU(1331),
+       pU = FU.n(gU),
+       nU = FU(371),
+       NU = FU(8242),
+       dU = FU(1712),
+       AU = FU(1862),
+       oU = FU(6072),
+       WU = FU(1796),
+       KU = FU(5100),
+       xU = FU(6080),
+       LU = FU(2075),
+       eU = FU(6064),
+       bU = FU(1342),
+       qU = FU(22),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L64-L70` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L36-L39) · [Before (L64-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L64-L70)

```diff
-         value: oU,
-         onChange: yU,
-         busy: qU,
-         presetsDisabled: RU,
-         onlyNone: DU,
-         ownPackName: VU,
-         t: kU
+         pack: uU,
+         view: FU,
+         favourite: tU,
+         notice: aU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L72-L84` → after: `L41-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L41-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L41-L79) · [Before (L72-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L72-L84)

```diff
-       const MU = FU.map((UU => {
-         const oU = aU[UU];
-         return {
-           value: UU,
-           label: (0, rU.jsxs)(rU.Fragment, {
-             children: [(0, rU.jsx)("span", {
-               className: "ShaderPackChoiceTitle",
-               children: kU(oU.title)
-             }), (0, rU.jsx)("span", {
-               className: "ShaderPackChoiceSubtitle",
-               children: "custom" === UU && null !== VU ? (0, wU.j)(kU, "shaderPack:customSubtitlePack", {
-                 name: VU
-               }) : kU(oU.subtitle)
+       const {
+         width: gU,
+         height: nU
+       } = NU.y.thumb, {
+         live: oU
+       } = uU;
+       return (0, yU.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, yU.jsxs)("div", {
+           className: "ShaderPackCardTile",
+           children: [(0, yU.jsxs)(AU.LinkPreserveSearch, {
+             to: (0, hU.jb)(uU.packId),
+             className: "ShaderPackCardLink",
+             children: [oU && (0, yU.jsx)("img", {
+               className: "ShaderPackCardImage",
+               src: (0, NU.z)(vU.clientSideServerUrls.s3Url, oU, FU, "thumb"),
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L86-L95` → after: `L81-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L81-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L81-L94) · [Before (L86-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L86-L95)

```diff
-           }),
-           disabled: qU || DU && "none" !== UU || (0, hU.isShaderPackPreset)(UU) && RU
-         }
-       }));
-       return (0, rU.jsx)(CU.d, {
-         className: "ShaderPackChoices",
-         options: MU,
-         value: oU,
-         onChange: yU,
-         ariaLabel: kU("settingsMenu:shaderPack")
+           }), oU && (0, yU.jsxs)("div", {
+             className: "ShaderPackCardStats",
+             children: [(0, yU.jsxs)("div", {
+               className: "ShaderPackCardUses SmallTextBold",
+               children: [(0, yU.jsx)(dU.c, {
+                 name: "download"
+               }), (0, PU.P)(oU.downloads)]
+             }), tU && (0, yU.jsx)(WU.F, {
+               onClick: tU.onToggle,
+               isLiked: !0 === tU.isFavourite,
+               isLoading: null === tU.isFavourite
+             })]
+           })]
+         })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L98-L120` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L97) · [Before (L98-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L98-L120)

```diff
-     var JU = yU(8102),
-       GU = yU(1877),
-       YU = yU(1870),
-       QU = yU(21),
-       AU = yU(1980),
-       HU = yU(116);
- 
-     function bU() {
-       const {
-         gameState: UU
-       } = (0, QU.q)(["gameState"]);
-       return "landingPage" !== UU && "studio" !== UU
-     }
- 
-     function xU() {
-       const {
- ... (7 more removed lines; see GitHub link above)
+     var zU = FU(8253);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L124-L126` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L101-L106) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L124-L126)

```diff
-         to: oU,
-         className: yU,
-         children: qU
+         results: uU,
+         loading: FU,
+         failed: tU,
+         onRetry: aU,
+         view: gU,
+         previewView: nU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L128-L175` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L108) · [Before (L128-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L128-L175)

```diff
-       const RU = bU(),
-         DU = xU();
-       return (0, rU.jsx)(YU.LinkPreserveSearch, {
-         to: oU,
-         className: yU,
-         target: RU ? "_blank" : void 0,
-         onClick: () => {
-           RU || DU()
-         },
-         children: qU
-       })
-     }
-     var zU = yU(1350),
-       vU = yU.n(zU),
-       tU = yU(4459),
-       gU = yU(1721),
- ... (32 more removed lines; see GitHub link above)
+       const {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L177-L197` → after: `L110-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L110-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L110-L122) · [Before (L177-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L177-L197)

```diff
-       } = UU;
-       const kU = function(UU, oU, yU, qU, RU) {
-           const DU = (0, ZU.storedPackOutcome)(UU, RU);
-           return "none" === DU.kind ? "noCompiler" === DU.reason ? oU ? "checking" : "noCompiler" : "presetOff" === DU.reason ? (0, ZU.shaderPackNeedsCheck)(UU, RU) ? lU(oU, yU) : "failedRecheck" : "otherApiVersion" === DU.reason ? "wrongApiVersion" : "failed" : (0, KU.f)() ? "ha … [truncated]
-         }(oU, yU, qU, RU, DU),
-         MU = "failed" === kU || "failedRecheck" === kU,
-         nU = MU || "wrongApiVersion" === kU || "noCompiler" === kU,
-         TU = "ready" === kU || "readyAfterReload" === kU ? oU.validation.offInStrict : [];
-       return (0, rU.jsxs)(rU.Fragment, {
-         children: [(0, rU.jsxs)("div", {
-           className: vU()("ShaderPackStatus", {
-             Ready: "ready" === kU,
-             Failed: nU
-           }),
-           children: ["ready" === kU && (0, rU.jsx)(gU.c, {
-             name: "circle-check"
- ... (5 more removed lines; see GitHub link above)
+       } = (0, sU.C)(), dU = (0, zU.l)(), AU = Date.now(), oU = null === uU ? 0 : "owned" === uU.kind ? uU.packs.length : uU.page.results.length;
+       return (0, yU.jsxs)("div", {
+         className: pU()("ShaderPackBrowseResults", {
+           Loading: FU && null !== uU
+         }),
+         children: [FU && null === uU && (0, yU.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, yU.jsx)(GU.d, {})
+         }), tU && (0, yU.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [NU("shaderPackListing:loadFailed"), (0, yU.jsx)(WU.f, {
+             onClick: aU,
+             children: NU("general:tryAgain")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L199-L212` → after: `L124-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L124-L152) · [Before (L199-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L199-L212)

```diff
-         }), MU && (0, rU.jsx)(LU.c, {
-           diagnostics: oU.validation.errors,
-           more: oU.validation.moreErrors,
-           t: VU
-         }), TU.length > 0 && (0, rU.jsxs)(rU.Fragment, {
-           children: [(0, rU.jsxs)("div", {
-             className: "ShaderPackStatus OffInStrict",
-             children: [(0, rU.jsx)(gU.c, {
-               name: "triangle-exclamation"
-             }), VU("shaderPack:offInStrict")]
-           }), (0, rU.jsx)(LU.c, {
-             diagnostics: TU,
-             t: VU
-           })]
+         }), "listing" === (null === uU || void 0 === uU ? void 0 : uU.kind) && oU > 0 && (0, yU.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: uU.page.results.map((UU => (0, yU.jsx)(cU, {
+             pack: {
+               packId: UU.packId,
+               name: UU.name,
+               live: UU
+             },
+             view: nU,
+             favourite: {
+               isFavourite: dU.isFavourite(UU.packId),
+               onToggle: () => {
+                 dU.toggle(UU.packId)
+               }
+             }
+           }, UU.packId)))
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L220-L227` → after: `L158-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L158-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L158-L175) · [Before (L220-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L220-L227)

```diff
-       let {
-         pack: oU,
-         keptAside: yU,
-         removeDisabled: qU,
-         pB: DU,
-         paused: VU,
-         t: kU,
-         ...MU
+       return "mine" === UU.section ? "shaderPackListing:noOwnPacks" : (0, hU.z)(UU) ? "general:noResults" : "favourites" === UU.section ? "shaderPackListing:noFavourites" : "general:noResults"
+     }
+     var ZU = FU(8265);
+     const jU = 24,
+       QU = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
+ 
+     function rU() {
+       var UU, uU, FU, gU;
+       const {
+         t: GU
+       } = (0, sU.C)(), PU = (0, AU.useNavigatePreserveSearch)(), EU = (0, aU.u)(), {
+         userContext: cU,
+         isUserContextUpdating: SU
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L229-L233` → after: `L177-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L177-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L177-L251) · [Before (L229-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L229-L233)

```diff
-       const {
-         name: ZU,
-         author: nU,
-         description: TU
-       } = oU.manifest;
+       (0, tU.useEffect)((() => {
+         OU(null !== HU && void 0 !== HU ? HU : ""), TU.current && (TU.current.value = null !== HU && void 0 !== HU ? HU : "")
+       }), [HU]);
+       const [mU, wU] = (0, tU.useState)(null), [YU, VU] = (0, tU.useState)(!1), [DU, Uu] = (0, tU.useState)(!1), [uu, Fu] = (0, tU.useState)(0), tu = (0, tU.useRef)(0), au = JSON.stringify(fU), gu = (0, hU.q)();
+ 
+       function pu() {
+         null !== gu ? (PU(gu), qU.d.set({
+           openEverythingMenuName: nU.q.SETTINGS,
+           openSettingsCategory: "Zx"
+         })) : PU("/")
+       }
+ 
+       function nu(UU) {
+         RU((uU => {
+           (0, hU.vb)(uU, {
+             ...fU,
+ ... (59 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L235-L239` → after: `L253-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L253-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L253-L258) · [Before (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L235-L239)

```diff
-         className: vU()("SettingBox ShaderPackSummary", {
-           KeptAside: yU
-         }),
-         children: [(0, rU.jsxs)("div", {
-           className: "ShaderPackSummaryHeader",
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, yU.jsx)(WU.c, {
+           onClick: pu,
+           children: GU(null === gu ? "homePage:backToGames" : "shaderPackListing:backToSettings")
+         }), (0, yU.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L241-L257` → after: `L260-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L260-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L260-L391) · [Before (L241-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L241-L257)

```diff
-             children: [(0, rU.jsx)("div", {
-               className: "ShaderPackName",
-               children: ZU
-             }), nU && (0, rU.jsx)("div", {
-               className: "ShaderPackAuthor",
-               children: (0, wU.j)(kU, "shaderPack:byAuthor", {
-                 author: nU
-               })
-             }), TU && (0, rU.jsx)("div", {
-               className: "ShaderPackDescription",
-               children: TU
-             }), oU.listing && (0, rU.jsx)("div", {
-               className: "ShaderPackAuthor",
-               children: (0, rU.jsx)(NU, {
-                 to: (0, pU.W)(oU.listing.packId),
-                 className: "ShaderPackListingLink",
- ... (1 more removed lines; see GitHub link above)
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, yU.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: GU("shaderPackListing:title")
+             }), (0, yU.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, yU.jsx)("div", {
+                 className: pU()("ShaderPackBrowseSort", {
+                   Active: "explore" === fU.section
+                 }),
+                 onMouseDownCapture: xu,
+                 onTouchEndCapture: xu,
+                 children: (0, yU.jsx)(KU.c, {
+                   options: NU.C.map((UU => ({
+                     value: UU,
+                     label: GU(hU.pb[UU])
+ ... (116 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L265-L424` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L395-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L395-L400) · [Before (L265-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L265-L424)

```diff
-         }), !yU && !VU && (0, rU.jsx)(SU, {
-           stored: oU,
-           t: kU,
-           ...MU
-         })]
-       })
-     }
-     const EU = {
-       none: "settings.shader_pack_preset.none",
-       low: "settings.shader_pack_preset.low",
-       high: "settings.shader_pack_preset.high",
-       ultra: "settings.shader_pack_preset.ultra",
-       custom: "settings.shader_pack_preset.custom"
-     };
- 
-     function WU(UU) {
- ... (144 more removed lines; see GitHub link above)
+         }), (!Wu || null !== du) && (0, yU.jsx)("div", {
+           className: "ShaderPackBrowseScenes",
+           children: (0, yU.jsx)(ZU.c, {
+             selected: rU,
+             onSelect: IU,
+             imageUrl: UU => null === du ? null : (0, NU.s)(vU.clientSideServerUrls.s3Url, du, UU, "thumb")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L427-L440` → after: `L403-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L403-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L403-L417) · [Before (L427-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L427-L440)

```diff
-           to: pU.Q,
-           className: "ShaderPackBrowseLink",
-           children: (0, rU.jsx)(RU.l, {
-             className: "ShaderPackBrowseButton",
-             children: CU("shaderPackListing:browse")
-           })
-         }), Vo && (0, rU.jsx)(XU, {
-           pack: Vo,
-           keptAside: null === Do,
-           removeDisabled: tU || iU,
-           pB: function() {
-             return qo(null, (async () => {
-               if (null === WU(KU)) return await (0, ZU.forgetOwnShaderPack)(), void aU(null);
-               await (0, ZU.removeShaderPack)(), FU(null), yo(BU ? null : KU, null, GU)
+           results: mU,
+           loading: YU,
+           failed: DU,
+           onRetry: () => {
+             Fu((UU => UU + 1))
+           },
+           view: fU,
+           previewView: rU
+         }), "listing" === (null === mU || void 0 === mU ? void 0 : mU.kind) && (0, yU.jsx)(xU.e, {
+           className: "ShaderPackBrowsePagination",
+           page: mU.page.pageNumber,
+           totalPages: mU.page.totalPages,
+           onSetPage: UU => {
+             RU((uU => {
+               (0, oU.m)(uU, UU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L443-L448` → after: `L420-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L420-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L420-L425) · [Before (L443-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L443-L448)

```diff
-           paused: BU,
-           ...ko
-         }), (0, rU.jsx)(JU.b, {
-           busy: tU || iU || LU,
-           disabled: tU || iU || LU || !0 !== AU || BU,
-           onFiles: oo
+           getPageHref: function(UU) {
+             const uU = new URLSearchParams(XU);
+             (0, oU.m)(uU, UU);
+             const FU = uU.toString();
+             return FU ? `${EU.pathname}?${FU}` : EU.pathname
+           }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L453` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L430) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L453)

```diff
-   8055: (UU, oU, yU) => {
+   8245: (UU, uU, FU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L455-L479` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L432) · [Before (L455-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L455-L479)

```diff
-       $: () => xU,
-       B: () => pU,
-       D: () => wU,
-       F: () => GU,
-       G: () => nU,
-       H: () => QU,
-       L: () => mU,
-       M: () => tU,
-       P: () => zU,
-       Q: () => VU,
-       S: () => vU,
-       W: () => MU,
-       Z: () => kU,
-       d: () => KU,
-       db: () => NU,
-       f: () => OU,
- ... (9 more removed lines; see GitHub link above)
+       d: () => nU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L481-L485` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L434-L437) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L481-L485)

```diff
-     var qU = yU(8060),
-       RU = yU(183),
-       DU = yU(5931);
-     const VU = "/shader-packs",
-       kU = `${VU}/publish`;
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(1424),
+       pU = FU(1548);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L488-L617` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L440-L443) · [Before (L488-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L488-L617)

```diff
-       return `${VU}/${encodeURIComponent(UU)}`
-     }
-     let ZU = null;
- 
-     function nU(UU) {
-       ZU = UU
-     }
- 
-     function TU() {
-       return ZU
-     }
- 
-     function hU() {
-       ZU = null
-     }
- 
- ... (114 more removed lines; see GitHub link above)
+       let {
+         item: uU,
+         className: FU
+       } = UU;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L619-L639` → after: `L445-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L445-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L445-L450) · [Before (L619-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L619-L639)

```diff
-         pending: VU
-       } = UU;
-       if (null === UU.brokenError || VU && !VU.error || DU.push({
-           tone: "warning",
-           text: RU("shaderPackListing:ownerBroken"),
-           detail: UU.brokenError
-         }), null !== VU && void 0 !== VU && VU.error) DU.push({
-         tone: "warning",
-         text: RU(oU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
-         detail: (0, qU.k)(VU.error) ? null : VU.error
-       });
-       else if (VU) {
-         const UU = null === VU.renderNotBefore ? 0 : VU.renderNotBefore - yU,
-           qU = String(Math.ceil(UU / 6e4)),
-           kU = RU(oU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
-             minutes: qU
- ... (5 more removed lines; see GitHub link above)
+         t: tU
+       } = (0, gU.C)();
+       return null === uU.renderId || uU.previewsOutdated ? (0, pU.jsx)("div", {
+         className: aU()("ShaderPackPreviewsNotice", FU),
+         children: (0, pU.jsx)("span", {
+           children: tU(null === uU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L641-L654` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L452) · [Before (L641-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L641-L654)

```diff
-       }
-       return UU.listed || DU.push({
-         tone: "info",
-         text: RU("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), DU
-     }
- 
-     function tU(UU) {
-       return Math.max(1, Math.round(UU / 1024))
-     }
- 
-     function gU(UU, oU, yU) {
-       return UU instanceof RU.b && UU.errorMessageForUser ? UU.errorMessageForUser : oU(yU)
+       }) : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L657-L663` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L455-L457) · [Before (L657-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L657-L663)

```diff
-   36215: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       SHADER_PACK_PRESETS: () => DU,
-       isShaderPackPreset: () => VU,
-       loadShaderPackPreset: () => kU,
-       toStoredPreset: () => MU,
-       withCurrentPreset: () => ZU
+   8265: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => dU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L665-L667` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L459-L464) · [Before (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L665-L667)

```diff
-     var qU = yU(8111),
-       RU = yU(8150);
-     const DU = ["low", "high", "ultra"];
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(8242),
+       pU = FU(1424),
+       nU = FU(8237),
+       NU = FU(1548);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L670-L672` → after: `L467-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L467-L471) · [Before (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L670-L672)

```diff
-       return DU.includes(UU)
-     }
-     async function kU(UU) {
+       let {
+         selected: uU,
+         onSelect: FU,
+         imageUrl: tU
+       } = UU;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L674-L786` → after: `L473-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L473-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/150.js#L473-L499) · [Before (L674-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/150.js#L674-L786)

```diff
-         PRESET_SOURCES: oU
-       } = await yU.e(230).then((() => yU(36219)));
-       return (0, qU.h)(oU[UU])
-     }
- 
-     function MU(UU, oU, yU) {
-       return {
-         ...(0, RU.toStoredShaderPack)(UU, oU),
-         preset: yU
-       }
-     }
-     async function ZU(UU, oU) {
-       if (!VU(UU.preset)) return UU;
-       let yU;
-       try {
-         yU = MU(await kU(UU.preset), null, UU.preset)
- ... (97 more removed lines; see GitHub link above)
+         t: dU
+       } = (0, pU.C)();
+       return (0, NU.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: gU.F.map((UU => {
+           const gU = tU(UU);
+           return (0, NU.jsxs)("button", {
+             type: "button",
+             "aria-pressed": UU === uU,
+             className: aU()("ShaderPackViewOption", {
+               Selected: UU === uU
+             }),
+             onClick: () => {
+               FU(UU)
+             },
+             children: [null !== gU && (0, NU.jsx)("img", {
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [151, 162];
+ export const ids = [151];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L267` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L4) · [Before (L4-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L267)

```diff
-   36224: (UU, oU, yU) => {
-     yU.d(oU, {
-       startHarnessShaderPack: () => TU
-     });
-     var qU = yU(8060),
-       RU = yU(4466),
-       DU = yU(8139),
-       VU = yU(8114),
-       kU = yU(4459),
-       MU = yU(4447),
-       ZU = yU(4486),
-       nU = yU(8146);
-     async function TU(UU, oU) {
-       const {
-         stored: yU,
-         info: TU
- ... (248 more removed lines; see GitHub link above)
+   8253: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L270` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L7-L9) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L270)

```diff
-       e: () => kU
+       g: () => KU,
+       h: () => oU,
+       l: () => xU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L272-L276` → after: `L11-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L11-L20) · [Before (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L272-L276)

```diff
-     var qU = yU(8150),
-       RU = yU(4486),
-       DU = yU(128);
-     const VU = 100;
-     async function kU(UU, oU) {
+     var tU = FU(55),
+       aU = FU(8242),
+       gU = FU(1849),
+       pU = FU(8237),
+       nU = FU(8262),
+       NU = FU(1342);
+     const dU = "shaderPackListingView",
+       AU = "shaderPackListingFilterOpen";
+ 
+     function oU() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L278-L287` → after: `L22-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L22-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L22-L56) · [Before (L278-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L278-L287)

```diff
-       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (yU = navigator.gpu) && void 0 !== yU ? yU : null;
-       const VU = UU.TE(oU, (0, RU.shaderPackTextures)());
-       if (VU.errors.length > 0) return ZU(UU, VU.errors, VU.offInStrict);
-       const kU = await async function(UU) {
-         if (!UU) return null;
-         try {
-           const oU = await (0, DU.K)(UU);
-           return oU ? await oU.requestDevice() : null
-         } catch (oU) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", oU), null
+       const [uU, FU] = (0, nU.b)(dU, aU.F[0]);
+       return [null !== (UU = aU.F.find((UU => UU === uU))) && void 0 !== UU ? UU : aU.F[0], FU]
+     }
+ 
+     function WU() {
+       (0, tU.useEffect)((() => () => {
+         window.location.pathname.startsWith(pU.eb) || (0, pU.n)()
+       }), [])
+     }
+ 
+     function KU() {
+       return (0, nU.b)(AU, !1)
+     }
+ 
+     function xU() {
+       const {
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L289-L311` → after: `L58-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L58-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L58-L254) · [Before (L289-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L289-L311)

```diff
-       }(qU);
-       if (!kU) return null;
-       let MU = !1;
-       kU.lost.then((() => {
-         MU = !0
-       }));
-       try {
-         const oU = await Promise.all(VU.validationModules.map((oU => async function(UU, oU, yU) {
-           oU.pushErrorScope("validation");
-           const qU = oU.createShaderModule({
-               code: yU.code
-             }),
-             RU = oU.popErrorScope(),
-             {
-               messages: DU
-             } = await qU.getCompilationInfo(),
- ... (7 more removed lines; see GitHub link above)
+       }), [UU, uU]), {
+         isFavourite: UU => null === FU ? null : FU.has(UU),
+         toggle: function(uU) {
+           if (null === FU || pU.current.has(uU)) return;
+           pU.current.add(uU);
+           const tU = !FU.has(uU);
+           nU(uU, tU), (tU ? gU.e.favouriteShaderPack(UU, uU) : gU.e.unfavouriteShaderPack(UU, uU)).catch((UU => {
+             console.error("Failed to change a favourite shader pack", UU), nU(uU, !tU)
+           })).finally((() => {
+             pU.current.delete(uU)
+           }))
+         }
+       }
+     }
+   },
+   8237: (UU, uU, FU) => {
+ ... (181 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L313-L322` → after: `L256-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L256-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L256-L284) · [Before (L313-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L313-L322)

```diff
-           return VU
-         }(UU, kU, oU))));
-         return MU ? null : ZU(UU, UU.sE(oU.flat()), VU.offInStrict)
-       } catch (nU) {
-         return console.error("Couldn't validate the shader pack on WebGPU.", nU), null
-       } finally {
-         kU.destroy()
-       }
-     }
-     async function MU(UU, oU) {
+         gU.push({
+           tone: "info",
+           text: nU,
+           detail: null
+         })
+       }
+       return UU.listed || gU.push({
+         tone: "info",
+         text: aU("shaderPackListing:ownerUnlisted"),
+         detail: null
+       }), gU
+     }
+ 
+     function kU(UU) {
+       return Math.max(1, Math.round(UU / 1024))
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L324-L345` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L286-L289) · [Before (L324-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L324-L345)

```diff
-       if (!(0, qU.shaderPackNeedsCheck)(UU, oU) || (0, qU.isOtherApiVersion)(UU)) return UU;
-       const RU = await kU(oU, (0, qU.storedShaderPackFiles)(UU));
-       if (!RU) return UU;
-       const DU = !1 === (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.ok) && !UU.validation.fromRecheck,
-         VU = {
-           ...UU,
-           validation: DU ? RU : {
-             ...RU,
-             fromRecheck: !0
-           }
-         };
-       return await (0, qU.replaceShaderPack)(UU, VU, oU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), VU
-     }
- 
-     function ZU(UU, oU, yU) {
-       return {
- ... (6 more removed lines; see GitHub link above)
+       const [gU, pU] = (0, tU.useState)(null !== (FU = aU.g.getItem(UU)) && void 0 !== FU ? FU : uU);
+       return [gU, uU => {
+         aU.g.setItem(UU, uU), pU(uU)
+       }]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L348` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L292) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L348)

```diff
-   8060: (UU, oU, yU) => {
+   8242: (UU, uU, FU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L350` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L294-L295) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L350)

```diff
-       B: () => kU,
+       C: () => gU,
+       D: () => nU,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L353-L360` → after: `L298-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L298-L303) · [Before (L353-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L353-L360)

```diff
-       I: () => hU,
-       M: () => nU,
-       P: () => lU,
-       T: () => TU,
-       X: () => ZU,
-       c: () => mU,
-       d: () => wU,
-       g: () => CU,
+       J: () => WU,
+       L: () => AU,
+       O: () => iU,
+       R: () => oU,
+       S: () => dU,
+       e: () => LU,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L366` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L309-L310) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L366)

```diff
-       u: () => RU,
+       s: () => GU,
+       v: () => NU,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L427` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L371) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L427)

```diff
-       return `shaderPacks/${UU}/${oU}.json`
+       return `shaderPacks/${UU}/${uU}.json`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L431` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L375) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L431)

```diff
-       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
+       return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L435` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/151.js#L379) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/151.js#L435)

```diff
-       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
+       return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152, 161, 162];
+ export const ids = [152];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L4-L454) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L4)

```diff
-   43874: (UU, oU, yU) => {
+   44838: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       ShaderPackCategory: () => VU
+     });
+     var tU = FU(55),
+       aU = FU(1796),
+       gU = FU(1424),
+       pU = FU(101),
+       nU = FU(8287),
+       NU = FU(359),
+       dU = FU(4596),
+       AU = FU(8323),
+       oU = FU(8314),
+       WU = FU(4616),
+       KU = FU(8318),
+       xU = FU(4621),
+ ... (435 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L6-L7` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L456) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L6-L7)

```diff
-       b: () => TU,
-       installListedShaderPack: () => nU
+       b: () => pU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L9-L20` → after: `L458-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L458-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L458-L654) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L9-L20)

```diff
-     var qU = yU(8060),
-       RU = yU(4466),
-       DU = yU(1449),
-       VU = yU(8114),
-       kU = yU(4459),
-       MU = yU(8150),
-       ZU = yU(8146);
-     async function nU(UU) {
-       const oU = await (0, VU.loadPageShaderPackCompiler)();
-       if (null === oU) return {
-         kind: "failed",
-         reason: "compiler"
+     var tU = FU(6653),
+       aU = FU(1548);
+     const gU = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function pU(UU) {
+       let {
+         diagnostics: uU,
+         more: FU = 0,
+         t: pU
+ ... (181 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L22-L25` → after: `L656-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L656-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L656-L674) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L22-L25)

```diff
-       const yU = await TU(UU, oU);
-       return "failed" === yU.kind ? yU : await (0, MU.saveShaderPack)(yU.stored, oU) ? ((0, MU.markShaderPackChangePending)(), yU) : {
-         kind: "failed",
-         reason: "save"
+ 
+     function eU(UU, uU) {
+       return UU.withFeatures.includes(uU) ? "with" : UU.withoutFeatures.includes(uU) ? "without" : null
+     }
+ 
+     function bU(UU) {
+       return null === UU ? "with" : "with" === UU ? "without" : null
+     }
+ 
+     function qU(UU) {
+       return "with" === UU ? "only" : null === UU ? "include" : void 0
+     }
+ 
+     function CU(UU, uU) {
+       const FU = eU(UU, uU),
+         tU = UU => UU.filter((UU => UU !== uU));
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L28-L38` → after: `L677-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L677-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L677-L774) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L28-L38)

```diff
-     async function TU(UU, oU) {
-       const yU = await async function(UU) {
-         let {
-           packId: oU,
-           sourceHash: yU
-         } = UU;
-         try {
-           const UU = await fetch(`${DU.clientSideServerUrls.s3Url}/${(0,qU.P)(oU,yU)}`, {
-             headers: {
-               Accept: "application/json"
-             }
+     const vU = "section",
+       iU = "sort",
+       sU = "filters",
+       GU = "q",
+       PU = "banned",
+       hU = "popular",
+       EU = "strict";
+ 
+     function yU(UU) {
+       var uU, FU, aU;
+       const pU = UU.get(vU),
+         nU = (null !== (uU = UU.get(sU)) && void 0 !== uU ? uU : EU).split(","),
+         NU = UU.get(PU);
+       return {
+         section: "favourites" === pU || "mine" === pU ? pU : "explore",
+         sort: null !== (FU = tU.C.find((uU => uU === UU.get(iU)))) && void 0 !== FU ? FU : hU,
+ ... (82 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L40-L80` → after: `L776-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L776-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L776-L779) · [Before (L40-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L40-L80)

```diff
-           if (!UU.ok) return console.error(`Failed to download shader pack ${oU} (${UU.status})`), null;
-           const RU = await UU.json();
-           return "object" !== typeof RU || null === RU ? (console.error(`Shader pack ${oU}'s source isn't an object`), null) : RU
-         } catch (RU) {
-           return console.error(`Failed to download shader pack ${oU}`, RU), null
-         }
-       }(UU);
-       if (null === yU) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: VU,
-         keepCircleShadows: nU
-       } = yU;
-       if (!(0, kU.k)(VU)) return {
- ... (25 more removed lines; see GitHub link above)
+         gU.push({
+           tone: "info",
+           text: nU,
+           detail: null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L85` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L797) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L85)

```diff
-   55743: (UU, oU, yU) => {
+   8242: (UU, uU, FU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L87-L442` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L799-L800) · [Before (L87-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L87-L442)

```diff
-       followListingUpdates: () => hU
-     });
-     var qU = yU(236),
-       RU = yU(21),
-       DU = yU(1860),
-       VU = yU(1377),
-       kU = yU(8114),
-       MU = yU(4459),
-       ZU = yU(43874),
-       nU = yU(8150);
-     const TU = ["apiVersion", "invalid", "errors"];
-     async function hU(UU, oU) {
-       const yU = await VU.userContextManager.getCurrentUserContext(),
-         hU = await DU.b.getShaderPackVersions(yU, [oU.packId]),
-         PU = function(UU, oU, yU) {
-           var qU;
- ... (340 more removed lines; see GitHub link above)
+       C: () => gU,
+       D: () => nU,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L445-L452` → after: `L803-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L803-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L803-L808) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L445-L452)

```diff
-       I: () => hU,
-       M: () => nU,
-       P: () => lU,
-       T: () => TU,
-       X: () => ZU,
-       c: () => mU,
-       d: () => wU,
-       g: () => CU,
+       J: () => WU,
+       L: () => AU,
+       O: () => iU,
+       R: () => oU,
+       S: () => dU,
+       e: () => LU,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L458` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L814-L815) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L458)

```diff
-       u: () => RU,
+       s: () => GU,
+       v: () => NU,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L519` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L876) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L519)

```diff
-       return `shaderPacks/${UU}/${oU}.json`
+       return `shaderPacks/${UU}/${uU}.json`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L523` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L880) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L523)

```diff
-       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
+       return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L527` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/152.js#L884) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/152.js#L527)

```diff
-       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
+       return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153, 235, 236];
+ export const ids = [153];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L4)

```diff
-   36426: (UU, oU, yU) => {
+   36523: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L6)

```diff
-       b: () => DU
+       startHarnessShaderPack: () => oU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L25` → after: `L8-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L78) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L25)

```diff
-     var qU = yU(411),
-       RU = yU(36434);
- 
-     function DU(UU, oU, yU) {
-       const DU = Object.entries(oU).sort(((UU, oU) => oU[1] - UU[1])),
-         VU = (0, qU.Pb)(UU);
-       VU.push(UU ? "\n\n" : "\n");
-       for (const [RU, pU] of DU) {
-         var kU, MU, ZU;
-         const UU = null !== (kU = null === yU || void 0 === yU || null === (MU = yU[RU]) || void 0 === MU ? void 0 : MU.icon) && void 0 !== kU ? kU : `${RU} Enchantment`;
-         VU.push({
-           icon: UU,
-           style: {
-             fontSize: "1.5rem"
-           }
-         }), VU.push({
- ... (2 more removed lines; see GitHub link above)
+     var tU = FU(8242),
+       aU = FU(4605),
+       gU = FU(8310),
+       pU = FU(8287),
+       nU = FU(4600),
+       NU = FU(4578),
+       dU = FU(4628),
+       AU = FU(8314);
+     async function oU(UU, uU) {
+       const {
+         stored: FU,
+         info: oU
+       } = await async function(UU, uU) {
+         const FU = await async function(UU) {
+           const uU = await fetch(UU);
+           if (!uU.ok) throw new Error(`Couldn't fetch the shader pack at ${UU}: HTTP ${uU.status}`);
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L27-L49` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L80-L85) · [Before (L27-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L27-L49)

```diff
-       VU.push({
-         str: "\n"
-       });
-       for (const [qU, pU] of DU) {
-         var nU, TU, hU, PU;
-         const UU = null !== (nU = null === yU || void 0 === yU || null === (TU = yU[qU]) || void 0 === TU ? void 0 : TU.icon) && void 0 !== nU ? nU : `${qU} Enchantment`,
-           oU = null !== (hU = null === yU || void 0 === yU || null === (PU = yU[qU]) || void 0 === PU ? void 0 : PU.description) && void 0 !== hU ? hU : (0, RU.m)(qU);
-         VU.push({
-           icon: UU,
-           style: {
-             fontSize: "1.25rem",
-             opacity: .75
-           }
-         }), VU.push({
-           str: oU,
-           style: {
- ... (7 more removed lines; see GitHub link above)
+       return oU.runsInMode ? ((0, NU.setHarnessUrlShaderPack)(FU, uU), {
+         info: oU,
+         problem: null
+       }) : {
+         info: oU,
+         problem: `The shader pack runs nothing in ${uU} mode`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L54` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L89) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L54)

```diff
-   36442: (UU, oU, yU) => {
+   8242: (UU, uU, FU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L56-L57` → after: `L91-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L91-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L91-L99) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L56-L57)

```diff
-       b: () => ZU,
-       c: () => KU,
+       C: () => gU,
+       D: () => nU,
+       E: () => pU,
+       F: () => tU,
+       J: () => WU,
+       L: () => AU,
+       O: () => iU,
+       R: () => oU,
+       S: () => dU,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L59-L61` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L101-L104) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L59-L61)

```diff
-       g: () => MU,
-       j: () => wU,
-       m: () => nU,
+       h: () => bU,
+       k: () => eU,
+       l: () => KU,
+       o: () => vU,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L63-L64` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L106-L109) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L63-L64)

```diff
-       u: () => mU,
-       x: () => TU
+       s: () => GU,
+       v: () => NU,
+       y: () => aU,
+       z: () => sU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L66-L70` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L111-L129) · [Before (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L66-L70)

```diff
-     var qU = yU(390),
-       RU = yU(734),
-       DU = yU(411),
-       VU = yU(3350),
-       kU = yU(36426);
+     const tU = ["forest", "desert", "water", "night", "cave"];
+     const aU = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       gU = ["popular", "updated", "newest"],
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L73-L79` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L132) · [Before (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L73-L79)

```diff
-       var yU;
-       let {
-         player: qU,
-         chestOrCreative: RU
-       } = UU;
-       var DU;
-       return oU < qU.length ? null !== (DU = qU[oU]) && void 0 !== DU ? DU : null : null !== (yU = RU[oU - qU.length]) && void 0 !== yU ? yU : null
+       return UU.slice(0, uU).replace(/[\uD800-\uDBFF]$/, "")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L84` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L164) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L84)

```diff
-       return null !== (oU = UU.amount) && void 0 !== oU ? oU : 0
+       return UU === qU || null !== (uU = null === UU || void 0 === UU ? void 0 : UU.startsWith(CU)) && void 0 !== uU && uU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L102-L324` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L168) · [Before (L102-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L102-L324)

```diff
-       var yU;
-       const qU = null === (yU = UU[oU]) || void 0 === yU ? void 0 : yU.displayName;
-       return (0, RU.P)(qU) ? "string" !== typeof oU ? "" : (!PU.has(oU) && PU.size < pU && (PU.add(oU), console.warn(`No item called "${oU}", so its hover shows the name as given`)), oU) : qU
-     }
- 
-     function CU(UU, oU, yU) {
-       var MU, ZU, nU, TU, hU, PU, pU, CU, wU, KU, FU, eU, lU, sU;
-       const rU = UU.attributes,
-         aU = null !== (MU = null === (ZU = oU[UU.name]) || void 0 === ZU ? void 0 : ZU.rootName) && void 0 !== MU ? MU : UU.name,
-         OU = null !== (nU = null !== (TU = rU.customDisplayName) && void 0 !== TU ? TU : null === (hU = oU[UU.name]) || void 0 === hU ? void 0 : hU.displayName) && void 0 !== nU ? nU : mU(oU, aU);
-       let JU = OU;
-       const GU = null === (PU = rU.customAttributes) || void 0 === PU ? void 0 : PU.enchantmentTier;
-       GU && (JU = (0, DU.Pb)(OU, {
-         colour: DU.Gb[GU]
-       }));
-       const YU = null !== (pU = null !== (CU = null !== (wU = function(UU, oU) {
- ... (207 more removed lines; see GitHub link above)
+       return `shaderPacks/${UU}/${uU}.json`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L328-L339` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L172) · [Before (L328-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L328-L339)

```diff
-       const RU = MU(UU, yU),
-         DU = MU(UU, qU);
-       if (!RU) return !1;
-       const VU = oU[RU.name].armourReduction,
-         kU = oU[DU.name].armourReduction;
-       if (kU === VU) {
-         var ZU, nU, TU, hU;
-         const UU = null !== (ZU = null === (nU = RU.attributes.customAttributes) || void 0 === nU ? void 0 : nU.enchantmentTier) && void 0 !== ZU ? ZU : "Tier 0",
-           oU = null !== (TU = null === (hU = DU.attributes.customAttributes) || void 0 === hU ? void 0 : hU.enchantmentTier) && void 0 !== TU ? TU : "Tier 0";
-         return parseInt(UU.replace("Tier ", "")) >= parseInt(oU.replace("Tier ", ""))
-       }
-       return VU > kU
+       return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L342-L1248` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/153.js#L175-L176) · [Before (L342-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/153.js#L342-L1248)

```diff
-     function KU(UU) {
-       let oU;
-       if ("number" === typeof UU) {
-         const yU = document.querySelector(`[data-inven-idx="${UU}"]`);
-         if (!yU) return null;
-         oU = yU.getBoundingClientRect()
-       } else oU = UU.getBoundingClientRect();
-       return {
-         x: oU.left + oU.width / 2,
-         y: oU.top + oU.height / 2
-       }
-     }
-   },
-   36325: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => CU,
- ... (891 more removed lines; see GitHub link above)
+     function GU(UU, uU, FU, tU) {
+       return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154, 162];
+ export const ids = [154, 329];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L53` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/154.js#L4) · [Before (L4-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L53)

```diff
-   8095: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => VU
-     });
-     var qU = yU(6519),
-       RU = yU(1548);
-     const DU = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
- 
-     function VU(UU) {
- ... (34 more removed lines; see GitHub link above)
+   44282: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L56` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/154.js#L7) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/154.js#L56)

```diff
-       d: () => CU
+       installListedShaderPack: () => oU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L58-L75` → after: `L9-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L9-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/154.js#L9-L54) · [Before (L58-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/154.js#L58-L75)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(6440),
-       kU = yU(1812),
-       MU = yU(1721),
-       ZU = yU(1440),
-       nU = yU(8111),
-       TU = yU(5013),
-       hU = yU(6519),
-       PU = yU(6527),
-       pU = yU(1548);
- 
-     function mU(UU) {
-       let {
-         busy: oU,
- ... (2 more removed lines; see GitHub link above)
+     var tU = FU(8242),
+       aU = FU(4605),
+       gU = FU(1437),
+       pU = FU(8287),
+       nU = FU(4600),
+       NU = FU(4596),
+       dU = FU(8323),
+       AU = FU(8314);
+     async function oU(UU) {
+       const uU = await (0, pU.loadPageShaderPackCompiler)();
+       if (null === uU) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const FU = await WU(UU, uU);
+       return "failed" === FU.kind ? FU : await (0, dU.saveShaderPack)(FU.stored, uU) ? ((0, NU.e)(), FU) : {
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L77-L96` → after: `L56-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L56-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/154.js#L56-L73) · [Before (L77-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/154.js#L77-L96)

```diff
-       const {
-         t: RU
-       } = (0, ZU.J)(), {
-         getRootProps: nU,
-         getInputProps: TU,
-         isDragActive: hU,
-         open: mU
-       } = (0, VU.e)({
-         onDrop: qU,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: yU
-       });
-       return (0, pU.jsxs)("div", {
-         ...nU({
- ... (4 more removed lines; see GitHub link above)
+       if (!(0, nU.i)(pU)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const oU = (0, aU.p)(FU.files);
+       if ("string" === typeof oU) return console.error(`A listed shader pack breaks the pack rules: ${oU}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const WU = await (0, AU.g)(uU, oU, !1);
+       if (!1 === (null === WU || void 0 === WU ? void 0 : WU.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const KU = {
+         manifest: (0, tU.q)(UU, {
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L98-L123` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/154.js#L75-L76) · [Before (L98-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/154.js#L98-L123)

```diff
-         children: [(0, pU.jsx)("input", {
-           ...TU({
-             webkitdirectory: "true"
-           })
-         }), oU && (0, pU.jsx)(kU.b, {}), !oU && (0, pU.jsxs)(pU.Fragment, {
-           children: [(0, pU.jsx)("div", {
-             className: "ShaderPackDropZoneIcon",
-             children: (0, pU.jsx)(MU.c, {
-               name: "up-from-bracket"
-             })
-           }), (0, pU.jsx)("div", {
-             className: "ShaderPackDropZoneInstructions",
-             children: RU((0, PU.e)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-           }), (0, pU.jsx)(PU.c, {
-             disabled: yU,
-             openFolderPicker: mU,
- ... (10 more removed lines; see GitHub link above)
+         files: oU
+       };
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L125-L137` → after: `L78-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L78-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/154.js#L78-L177) · [Before (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/154.js#L125-L137)

```diff
-         loading: yU,
-         error: DU,
-         setError: VU,
-         onFiles: async function(yU) {
-           if (!kU.current) {
-             kU.current = !0, RU(!0), VU(null);
-             try {
-               await UU(await (0, nU.e)(yU))
-             } catch (qU) {
-               qU instanceof TU.d ? VU((0, hU.j)(oU, qU.translationKey, qU.params)) : (console.error("Failed to load the shader pack", qU), VU(oU("shaderPack:unexpectedError")))
-             } finally {
-               kU.current = !1, RU(!1)
-             }
+         kind: "loaded",
+         stored: (0, dU.toStoredShaderPack)(KU, WU, {
+           packId: UU.packId,
+           sourceHash: UU.sourceHash
+         })
+       }
+     }
+   },
+   56193: (UU, uU, FU) => {
+     FU.d(uU, {
+       followListingUpdates: () => xU
+     });
+     var tU = FU(229),
+       aU = FU(22),
+       gU = FU(1849),
+       pU = FU(1345),
+ ... (84 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L142-L264` → after: `L248-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L248-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/154.js#L248-L259) · [Before (L142-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/154.js#L142-L264)

```diff
-   },
-   8111: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => ZU,
-       h: () => nU
-     });
-     var qU = yU(4466),
-       RU = yU(4459),
-       DU = yU(5013);
-     const VU = 33554432,
-       kU = 1024,
-       MU = 65536;
-     async function ZU(UU) {
-       const oU = (0, DU.o)(UU);
-       if (oU) {
-         if (oU.size > VU) throw new DU.d("shaderPack:loadZipTooBig", {
- ... (107 more removed lines; see GitHub link above)
+     const LU = "Bloxdhub",
+       eU = "https://bloxdhub.com/shaders";
+ 
+     function bU(UU) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
+     }
+     const qU = "Screenshot generation failed.",
+       CU = "Its screenshots couldn't be generated:";
+ 
+     function vU(UU) {
+       var uU;
+       return UU === qU || null !== (uU = null === UU || void 0 === UU ? void 0 : UU.startsWith(CU)) && void 0 !== uU && uU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L268-L537` → after: `L263-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L263-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/154.js#L263-L271) · [Before (L268-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/154.js#L268-L537)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(UU)
-       } catch (yU) {
-         throw new DU.d("shaderPack:loadNotUtf8", {
-           path: oU
-         }, {
-           cause: yU
-         })
-       }
-     }
-   },
-   8150: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       forgetOwnShaderPack: () => eU,
- ... (254 more removed lines; see GitHub link above)
+       return `shaderPacks/${UU}/${uU}.json`
+     }
+ 
+     function sU(UU, uU, FU, tU) {
+       return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
+     }
+ 
+     function GU(UU, uU, FU, tU) {
+       return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 156, 162];
+ export const ids = [155, 238, 239];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L8)

```diff
-   36212: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       compilePagePack: () => nU,
-       prefetchCompiler: () => MU,
-       reconcileHint: () => ZU
+   36739: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => gU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L10-L14` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L8-L9) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L10-L14)

```diff
-     var qU = yU(8114),
-       RU = yU(8150),
-       DU = yU(4486),
-       VU = yU(8146),
-       kU = yU(36215);
+     var tU = FU(384),
+       aU = FU(36743);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L16-L53` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L11-L21) · [Before (L16-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L16-L53)

```diff
-     function MU() {
-       (0, qU.loadPageShaderPackCompiler)()
-     }
-     async function ZU() {
-       const UU = await (0, qU.loadPageShaderPackCompiler)();
-       await (UU ? (0, RU.reconcileStoredShaderPackHint)(UU) : (0, RU.forgetShaderPackActiveHint)())
-     }
-     async function nU(UU) {
-       const oU = await (0, qU.loadPageShaderPackCompiler)();
-       if (!oU) return {
-         status: "none"
-       };
-       const yU = await (0, VU.d)(await (0, kU.withCurrentPreset)(UU, oU), oU),
-         MU = (0, RU.storedPackOutcome)(yU, oU);
-       if ("none" === MU.kind) return {
-         status: "none"
- ... (22 more removed lines; see GitHub link above)
+     function gU(UU, uU, FU) {
+       const gU = Object.entries(uU).sort(((UU, uU) => uU[1] - UU[1])),
+         pU = (0, tU.sb)(UU);
+       pU.push(UU ? "\n\n" : "\n");
+       for (const [aU, xU] of gU) {
+         var nU, NU, dU;
+         const UU = null !== (nU = null === FU || void 0 === FU || null === (NU = FU[aU]) || void 0 === NU ? void 0 : NU.icon) && void 0 !== nU ? nU : `${aU} Enchantment`;
+         pU.push({
+           icon: UU,
+           style: {
+             fontSize: "1.5rem"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L55` → after: `L23-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L23-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L23-L49) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L55)

```diff
-         }
+         }), pU.push({
+           str: `${aU} ${null!==(dU=(0,tU.P)(xU))&&void 0!==dU?dU:xU}\n`
+         })
+       }
+       pU.push({
+         str: "\n"
+       });
+       for (const [tU, xU] of gU) {
+         var AU, oU, WU, KU;
+         const UU = null !== (AU = null === FU || void 0 === FU || null === (oU = FU[tU]) || void 0 === oU ? void 0 : oU.icon) && void 0 !== AU ? AU : `${tU} Enchantment`,
+           uU = null !== (WU = null === FU || void 0 === FU || null === (KU = FU[tU]) || void 0 === KU ? void 0 : KU.description) && void 0 !== WU ? WU : (0, aU.j)(tU);
+         pU.push({
+           icon: UU,
+           style: {
+             fontSize: "1.25rem",
+             opacity: .75
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L59-L65` → after: `L54-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L54-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L54-L64) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L59-L65)

```diff
-   36215: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       SHADER_PACK_PRESETS: () => DU,
-       isShaderPackPreset: () => VU,
-       loadShaderPackPreset: () => kU,
-       toStoredPreset: () => MU,
-       withCurrentPreset: () => ZU
+   36745: (UU, uU, FU) => {
+     FU.d(uU, {
+       A: () => oU,
+       e: () => dU,
+       h: () => qU,
+       j: () => eU,
+       k: () => NU,
+       o: () => bU,
+       s: () => AU,
+       t: () => WU,
+       x: () => LU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L67-L69` → after: `L66-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L66-L80) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L67-L69)

```diff
-     var qU = yU(8111),
-       RU = yU(8150);
-     const DU = ["low", "high", "ultra"];
+     var tU = FU(371),
+       aU = FU(721),
+       gU = FU(384),
+       pU = FU(3421),
+       nU = FU(36739);
+ 
+     function NU(UU, uU) {
+       var FU;
+       let {
+         player: tU,
+         chestOrCreative: aU
+       } = UU;
+       var gU;
+       return uU < tU.length ? null !== (gU = tU[uU]) && void 0 !== gU ? gU : null : null !== (FU = aU[uU - tU.length]) && void 0 !== FU ? FU : null
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L72` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L83-L84) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L72)

```diff
-       return DU.includes(UU)
+       var uU;
+       return null !== (uU = UU.amount) && void 0 !== uU ? uU : 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L74-L78` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L86-L88) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L74-L78)

```diff
-     async function kU(UU) {
-       const {
-         PRESET_SOURCES: oU
-       } = await yU.e(230).then((() => yU(36219)));
-       return (0, qU.h)(oU[UU])
+ 
+     function AU(UU) {
+       return 0 === UU.button || void 0 === UU.button
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L81-L85` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L91-L92) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L81-L85)

```diff
-     function MU(UU, oU, yU) {
-       return {
-         ...(0, RU.toStoredShaderPack)(UU, oU),
-         preset: yU
-       }
+     function oU(UU) {
+       return !!UU.shiftKey
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L87-L98` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L94-L96) · [Before (L87-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L87-L98)

```diff
-     async function ZU(UU, oU) {
-       if (!VU(UU.preset)) return UU;
-       let yU;
-       try {
-         yU = MU(await kU(UU.preset), null, UU.preset)
-       } catch (qU) {
-         return console.error(`Failed to load shader pack preset ${UU.preset}`, qU), UU
-       }
-       return function(UU, oU) {
-         const yU = Object.keys(UU.files);
-         return JSON.stringify(UU.manifest) === JSON.stringify(oU.manifest) && yU.length === Object.keys(oU.files).length && yU.every((yU => Object.hasOwn(oU.files, yU) && UU.files[yU] === oU.files[yU]))
-       }(UU, yU) ? UU : await (0, RU.replaceShaderPack)(UU, yU, oU) ? yU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
+ 
+     function WU(UU) {
+       return "touches" in UU || "touch" === UU.pointerType || "pen" === UU.pointerType
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L100-L130` → after: `L98-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L98-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L98-L104) · [Before (L100-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L100-L130)

```diff
-   },
-   8111: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => ZU,
-       h: () => nU
-     });
-     var qU = yU(4466),
-       RU = yU(4459),
-       DU = yU(5013);
-     const VU = 33554432,
-       kU = 1024,
-       MU = 65536;
-     async function ZU(UU) {
-       const oU = (0, DU.o)(UU);
-       if (oU) {
-         if (oU.size > VU) throw new DU.d("shaderPack:loadZipTooBig", {
- ... (15 more removed lines; see GitHub link above)
+     const KU = new Set,
+       xU = 50;
+ 
+     function LU(UU, uU) {
+       var FU;
+       const tU = null === (FU = UU[uU]) || void 0 === FU ? void 0 : FU.displayName;
+       return (0, aU.Q)(tU) ? "string" !== typeof uU ? "" : (!KU.has(uU) && KU.size < xU && (KU.add(uU), console.warn(`No item called "${uU}", so its hover shows the name as given`)), uU) : tU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L132-L137` → after: `L106-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L106-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L106-L137) · [Before (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L132-L137)

```diff
-     async function nU(UU) {
-       return TU(Object.keys(UU).map((oU => {
-         const yU = (new TextEncoder).encode(UU[oU]);
-         return {
-           path: oU,
-           read: async UU => yU.byteLength > UU ? null : yU
+ 
+     function eU(UU, uU, FU) {
+       var NU, dU, AU, oU, WU, KU, xU, eU, bU, qU, CU, vU, iU, sU;
+       const GU = UU.attributes,
+         PU = null !== (NU = null === (dU = uU[UU.name]) || void 0 === dU ? void 0 : dU.rootName) && void 0 !== NU ? NU : UU.name,
+         hU = null !== (AU = null !== (oU = GU.customDisplayName) && void 0 !== oU ? oU : null === (WU = uU[UU.name]) || void 0 === WU ? void 0 : WU.displayName) && void 0 !== AU ? AU : LU(uU, PU);
+       let EU = hU;
+       const yU = null === (KU = GU.customAttributes) || void 0 === KU ? void 0 : KU.enchantmentTier;
+       yU && (EU = (0, gU.sb)(hU, {
+         colour: gU.nb[yU]
+       }));
+       const cU = null !== (xU = null !== (eU = null !== (bU = function(UU, uU) {
+         var FU;
+         if (void 0 === UU || null !== (FU = uU.customAttributes) && void 0 !== FU && FU.author) return UU;
+         const aU = (0, tU.qc)(UU);
+         return aU.every((UU => "string" === typeof UU)) ? UU : aU.map((UU => "string" === typeof UU ? UU : {
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L160-L169` → after: `L140-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L140-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L140-L196) · [Before (L160-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L160-L169)

```diff
-       const ZU = function(UU) {
-           let oU;
-           try {
-             oU = JSON.parse(UU)
-           } catch (ZU) {
-             throw new DU.d("shaderPack:loadManifestNotJson", {
-               error: ZU.message
-             }, {
-               cause: ZU
-             })
+       else if (null !== (iU = GU.customAttributes) && void 0 !== iU && iU.mobSettings) {
+         var JU, SU;
+         const UU = GU.customAttributes.mobSettings;
+         var ZU, jU;
+         if (zU = [], (0, aU.Q)(GU.customAttributes.health) || (zU.push({
+             str: "\n"
+           }), zU.push({
+             icon: "Health",
+             style: {
+               fontSize: "1.5em"
+             }
+           }), zU.push({
+             str: " "
+           }), zU.push({
+             str: GU.customAttributes.health.toString()
+           }), (0, aU.Q)(UU.maxHealth) || (zU.push({
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L171-L180` → after: `L198-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L198-L216) · [Before (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L171-L180)

```diff
-           if ("object" !== typeof oU || null === oU || Array.isArray(oU)) throw new DU.d("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: yU,
-             name: qU,
-             author: VU,
-             description: kU,
-             keepCircleShadows: MU
-           } = oU;
-           if (void 0 === yU) throw new DU.d("shaderPack:loadNoApiVersion", {
-             version: String(RU.c)
+         }), zU.push({
+           str: " "
+         }), zU.push({
+           icon: null !== (ZU = null === (jU = UU.tameInfo) || void 0 === jU ? void 0 : jU.saddleItemName) && void 0 !== ZU ? ZU : "Saddle",
+           style: {
+             fontSize: "1.5em"
+           }
+         });
+         if (zU.push({
+             str: "\n"
+           }), zU.push({
+             str: "\n"
+           }), UU.petInfo && null !== (JU = UU.tameInfo) && void 0 !== JU && JU.supportsFriendship) {
+           const uU = pU.d.getIconsFromFriendshipPoints(UU.petInfo.friendshipPoints);
+           for (const UU of uU) zU.push({
+             icon: UU,
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L182-L184` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L218-L219) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L182-L184)

```diff
-           if (!(0, RU.k)(yU)) throw new DU.d("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(yU),
-             version: String(RU.c)
+           zU.push({
+             str: "\n"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L186-L195` → after: `L221-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L221-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L221-L295) · [Before (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L186-L195)

```diff
-           if ("string" !== typeof qU || "" === qU.trim()) throw new DU.d("shaderPack:loadNoName");
-           if (void 0 !== VU && null !== VU && "string" !== typeof VU) throw new DU.d("shaderPack:loadAuthorNotString");
-           if (void 0 !== kU && null !== kU && "string" !== typeof kU) throw new DU.d("shaderPack:loadDescriptionNotString");
-           if (void 0 !== MU && "boolean" !== typeof MU) throw new DU.d("shaderPack:loadKeepCircleShadowsNotBoolean");
-           return {
-             apiVersion: yU,
-             name: qU,
-             author: "string" === typeof VU ? VU : null,
-             description: "string" === typeof kU && "" !== kU.trim() ? kU : null,
-             keepCircleShadows: !0 === MU
+           const FU = pU.d.getMobHungerLevel(UU.petInfo.lastFedAt);
+           for (const UU of pU.d.hungerLevelIcons[FU]) zU.push({
+             icon: UU,
+             style: {
+               fontSize: "1.5em"
+             }
+           });
+           zU.push({
+             str: " "
+           }), zU.push({
+             str: pU.d.hungerLevelTranslations[FU],
+             style: {
+               fontWeight: "bolder"
+             }
+           })
+         }
+ ... (59 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L197-L217` → after: `L297-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L297-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L297-L318) · [Before (L197-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L197-L217)

```diff
-         }(hU(kU, VU.path)),
-         nU = oU.filter((UU => UU.path.toLowerCase().endsWith(".wgsl"))).sort(((UU, oU) => (0, qU.p)(UU.path, oU.path)));
-       if (0 === nU.length) throw new DU.d("shaderPack:loadNoWgsl");
-       if (nU.length > qU.c) throw new DU.d("shaderPack:loadTooManyWgsl", {
-         count: String(qU.c)
-       });
-       const TU = nU.find(((UU, oU) => oU > 0 && UU.path === nU[oU - 1].path));
-       if (TU) throw new DU.d("shaderPack:loadDuplicatePath", {
-         path: TU.path
-       });
-       const PU = [];
-       let pU = qU.f;
-       for (const RU of nU) {
-         const UU = await RU.read(pU);
-         if (null === UU) throw new DU.d("shaderPack:loadSourceTooBig", {
-           kilobytes: String(qU.f / 1024)
- ... (5 more removed lines; see GitHub link above)
+           zU.push({
+             str: "\n"
+           }), zU.push({
+             icon: "Pixelated Heart",
+             style: {
+               fontSize: "1.5em",
+               color: pU.d.feedTextColours[pU.d.MobFoodType.Disliked]
+             }
+           }), zU.push({
+             str: " "
+           });
+           for (const FU of null !== (kU = UU.tameInfo.dislikedFoods) && void 0 !== kU ? kU : []) {
+             var kU;
+             zU.push({
+               icon: FU,
+               style: {
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L220-L221` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L321-L323) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L220-L221)

```diff
-         manifest: ZU,
-         files: PU
+         name: EU,
+         desc: zU,
+         fontStyle: null !== (sU = GU.customAttributes) && void 0 !== sU && sU.author ? "italic" : "normal"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L225-L235` → after: `L327-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L327-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L327-L351) · [Before (L225-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L225-L235)

```diff
-     function hU(UU, oU) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(UU)
-       } catch (yU) {
-         throw new DU.d("shaderPack:loadNotUtf8", {
-           path: oU
-         }, {
-           cause: yU
-         })
+     function bU(UU, uU, FU, tU) {
+       const aU = NU(UU, FU),
+         gU = NU(UU, tU);
+       if (!aU) return !1;
+       const pU = uU[aU.name].armourReduction,
+         nU = uU[gU.name].armourReduction;
+       if (nU === pU) {
+         var dU, AU, oU, WU;
+         const UU = null !== (dU = null === (AU = aU.attributes.customAttributes) || void 0 === AU ? void 0 : AU.enchantmentTier) && void 0 !== dU ? dU : "Tier 0",
+           uU = null !== (oU = null === (WU = gU.attributes.customAttributes) || void 0 === WU ? void 0 : WU.enchantmentTier) && void 0 !== oU ? oU : "Tier 0";
+         return parseInt(UU.replace("Tier ", "")) >= parseInt(uU.replace("Tier ", ""))
+       }
+       return pU > nU
+     }
+ 
+     function qU(UU) {
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L239-L259` → after: `L355-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L355-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L355-L359) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L239-L259)

```diff
-   8150: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       forgetOwnShaderPack: () => eU,
-       forgetShaderPackActiveHint: () => NU,
-       isOtherApiVersion: () => AU,
-       isShaderPackActive: () => JU,
-       isShaderPackChangePending: () => QU,
-       loadOwnShaderPack: () => FU,
-       markShaderPackChangePending: () => YU,
-       pageShaderPackValidationVersion: () => HU,
-       reconcileStoredShaderPackHint: () => xU,
-       removeShaderPack: () => OU,
-       replaceShaderPack: () => sU,
-       restoreOwnShaderPack: () => KU,
-       saveShaderPack: () => CU,
-       saveShaderPackIfNone: () => lU,
- ... (5 more removed lines; see GitHub link above)
+   36621: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => eU,
+       g: () => bU,
+       k: () => qU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L261-L269` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L361-L366) · [Before (L261-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L261-L269)

```diff
-     var qU = yU(4466),
-       RU = yU(4459),
-       DU = yU(38),
-       VU = yU(880),
-       kU = yU(4477),
-       MU = yU(4486);
-     const ZU = "shaderPackChangePending",
-       nU = "shaderPackOwn";
-     let TU = null;
+     var tU = FU(55),
+       aU = FU(5830),
+       gU = FU(1424),
+       pU = FU(4308),
+       nU = FU(1796),
+       NU = FU(1548);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L271-L277` → after: `L368-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L368-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L368-L454) · [Before (L271-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L271-L277)

```diff
-     function hU(UU, oU, yU) {
-       return {
-         manifest: UU.manifest,
-         files: (0, qU.A)(UU.files),
-         validation: oU,
-         ...yU && {
-           listing: yU
+     function dU(UU) {
+       let {
+         text: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, gU.C)(), [tU, dU] = (0, pU.h)();
+       return (0, NU.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, NU.jsx)("div", {
+           className: "CopyTextRowText",
+           children: uU
+         }), (0, NU.jsx)(nU.f, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             (0, aU.e)(uU).catch((UU => {
+ ... (71 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L279` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L456) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L279)

```diff
-       }
+       }), [UU]), uU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L283-L286` → after: `L470-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L470-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L470-L474) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L283-L286)

```diff
-       return Object.keys(UU.files).map((oU => ({
-         path: oU,
-         source: UU.files[oU]
-       })))
+       const uU = Math.floor(UU / 3600),
+         FU = Math.floor(UU % 3600 / 60),
+         tU = Math.floor(UU % 60),
+         aU = `${FU.toString().padStart(2,"0")}:${tU.toString().padStart(2,"0")}`;
+       return uU > 0 ? `${uU}:${aU}` : aU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L288` → after: `L476-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L476-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L476-L510) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L288)

```diff
-     let pU = Promise.resolve();
+     const dU = (0, tU.memo)((function(UU) {
+       let {
+         className: uU
+       } = UU;
+       const {
+         recording: FU,
+         clipping: tU,
+         seconds: aU
+       } = (0, pU.h)("replayRecorder");
+       return FU || tU ? (0, nU.jsxs)("div", {
+         className: gU()("RecordingIndicator", {
+           RecordingIndicatorClipping: !FU
+         }, uU),
+         "data-camera-keeper": "",
+         children: [(0, nU.jsx)("span", {
+           className: "RecordingIndicatorDot"
+ ... (19 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L291-L292` → after: `L513-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L513-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L513-L570) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L291-L292)

```diff
-       const oU = pU.then(UU);
-       return pU = oU.catch((() => {})), oU
+       let {
+         tier: uU,
+         state: FU,
+         progress: tU,
+         size: NU = "large"
+       } = UU;
+       const dU = aU()("SeasonPassTierNode", {
+         SeasonPassTierNodeSmall: "small" === NU,
+         SeasonPassTierNodeLarge: "large" === NU,
+         SeasonPassTierNodeReached: "reached" === FU,
+         SeasonPassTierNodeEarning: "earning" === FU
+       });
+       if ("earning" !== FU || "large" === NU) return (0, gU.jsx)("span", {
+         className: dU,
+         children: (0, gU.jsx)("span", {
+           className: "SeasonPassTierNodeNumber",
+ ... (42 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L296-L299` → after: `L581-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L581-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L581-L585) · [Before (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L296-L299)

```diff
-       return mU((async () => {
-         const yU = await rU(UU, oU);
-         return yU && void 0 === UU.preset && await DU.h.removeItem(nU), yU
-       }))
+       var FU;
+       const [gU, pU] = (0, tU.useState)(null !== (FU = aU.g.getItem(UU)) && void 0 !== FU ? FU : uU);
+       return [gU, uU => {
+         aU.g.setItem(UU, uU), pU(uU)
+       }]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L303-L306` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L602-L603) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L303-L306)

```diff
-       return mU((async () => {
-         const yU = await (0, kU.c)(!0);
-         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
-       }))
+       const FU = (0, nU.x)(UU, (UU => (0, pU.f)(uU, UU, (0, tU.b)(UU, null))));
+       JSON.stringify(FU) !== JSON.stringify(dU) && (dU = FU, aU.h.ao(NU, FU, !0))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L310-L314` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L637) · [Before (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L310-L314)

```diff
-       return mU((async () => {
-         var oU;
-         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
-         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
-       }))
+       return Object.keys(UU).some((uU => !!UU[uU].bedwars))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L316-L318` → after: `L639-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L639-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L639-L653) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L316-L318)

```diff
-     async function FU() {
-       var UU;
-       return null !== (UU = await DU.h.getItem(nU)) && void 0 !== UU ? UU : null
+ 
+     function NU(UU) {
+       const uU = [],
+         FU = [];
+       for (const tU of (0, aU.n)(UU)) {
+         const aU = UU[tU].bedwars;
+         aU ? uU.push({
+           categoryKey: tU,
+           tab: aU.tab
+         }) : FU.push({
+           categoryKey: tU,
+           tab: null
+         })
+       }
+       return [...uU, ...FU]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L321-L323` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L656-L661) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L321-L323)

```diff
-     function eU() {
-       return mU((async () => {
-         await DU.h.removeItem(nU)
+     function dU(UU) {
+       return NU(UU).map((UU => {
+         let {
+           categoryKey: uU
+         } = UU;
+         return uU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L328` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L666-L667) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L328)

```diff
-       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
+       var FU, tU;
+       return null !== (FU = null === (tU = NU(UU).find((UU => UU.tab === uU))) || void 0 === tU ? void 0 : tU.categoryKey) && void 0 !== FU ? FU : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L331-L332` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L670-L672) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L331-L332)

```diff
-     function sU(UU, oU, yU) {
-       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
+     function oU(UU, uU) {
+       const FU = UU.bedwars;
+       return null !== FU && void 0 !== FU && FU.lost ? "lost" : !1 === UU.canBuy || null !== FU && void 0 !== FU && FU.tiers && FU.tiers.owned >= FU.tiers.total ? "done" : uU ? "buy" : "short"
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L334-L336` → after: `L674-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L674-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L674-L679) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L334-L336)

```diff
-     async function rU(UU, oU) {
-       const yU = await DU.h.setItem(kU.b, UU);
-       return yU && zU(UU, oU), yU
+ 
+     function WU(UU) {
+       return (0, aU.n)(UU).filter((uU => {
+         var FU;
+         return !(null !== (FU = UU[uU].bedwars) && void 0 !== FU && FU.board)
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L338-L339` → after: `L681-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L681-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L681-L695) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L338-L339)

```diff
-     async function aU() {
-       await DU.h.removeItem(kU.b), DU.k.removeItem(VU.e)
+ 
+     function KU(UU) {
+       const uU = [];
+       for (const aU of tU)
+         for (const tU in UU) {
+           var FU;
+           const gU = UU[tU].bedwars;
+           (null === gU || void 0 === gU || null === (FU = gU.board) || void 0 === FU ? void 0 : FU.stat) === aU && gU.tiers && uU.push({
+             stat: aU,
+             itemKey: tU,
+             prices: gU.board.prices,
+             owned: gU.tiers.owned
+           })
+         }
+       return uU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L342-L343` → after: `L698-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L698-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L698-L713) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L342-L343)

```diff
-     function OU() {
-       return mU(aU)
+     function xU(UU, uU) {
+       let {
+         columns: FU,
+         boardRows: tU
+       } = uU, aU = 1;
+       for (const {
+           categoryKey: gU,
+           tab: pU
+         }
+         of NU(UU)) {
+         if (null === pU) continue;
+         const uU = UU[gU].items,
+           nU = Math.ceil(WU(uU).length / FU);
+         aU = Math.max(aU, KU(uU).length > 0 ? nU + tU : nU)
+       }
+       return aU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L347` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L717-L718) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L347)

```diff
-       return "active" === GU(UU, oU).kind
+       const FU = AU(UU, "quickBuy");
+       return null !== FU && Object.values(UU[FU].items).some(uU)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L351-L376` → after: `L722-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L722-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/155.js#L722-L728) · [Before (L351-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/155.js#L351-L376)

```diff
-       var yU;
-       if (null === UU) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if (AU(UU)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.ok) && !UU.validation.fromRecheck) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === oU) return {
-         kind: "none",
-         reason: "noCompiler"
- ... (10 more removed lines; see GitHub link above)
+       if (!nU(UU)) return null;
+       const FU = function(UU) {
+         return null !== AU(UU, "quickBuy") ? "quickBuy" : null !== AU(UU, "upgrades") ? "upgrades" : null
+       }(UU);
+       return {
+         opens: FU && AU(UU, FU),
+         goldDot: LU(UU, uU)
```
