# Changed — Bundle Modifications Report (Part 009 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `9 / 87` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 34. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L236-L259` → after: `L4631-L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4631-L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4631-L4669) · [Before (L236-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L236-L259)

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

#### 35. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L266-L276` → after: `L4672-L4673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4672-L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4672-L4673) · [Before (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L266-L276)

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

#### 36. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L280-L282` → after: `L4676-L4681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4676-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4676-L4681) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L280-L282)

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

#### 37. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L284-L291` → after: `L4683-L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4683-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4683-L4690) · [Before (L284-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L284-L291)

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

#### 38. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L293-L299` → after: `L4692-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4692-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4692-L4694) · [Before (L293-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L293-L299)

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

#### 39. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L301-L308` → after: `L4696-L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4696-L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4696-L4703) · [Before (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L301-L308)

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

#### 40. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L310` → after: `L4705-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4705-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4705-L4737) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L310)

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

#### 41. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L313` → after: `L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4740) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L313)

```diff
-       return null !== gU().halvedAt
+       cU = function() {}
```

#### 42. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L316-L322` → after: `L4796-L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4796-L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4796-L4858) · [Before (L316-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L316-L322)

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

#### 43. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L324-L325` → after: `L4860-L4873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4860-L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4860-L4873) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L324-L325)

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

#### 44. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L327-L338` → after: `L4875-L4877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4875-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4875-L4877) · [Before (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L327-L338)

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

#### 45. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L340-L342` → after: `L4879-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4879-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4879-L4880) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L340-L342)

```diff
-     function jU() {
-       return HU ??= NU(), HU
-     }
+         function kU() {
+           var UU;
```

#### 46. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L344-L347` → after: `L4882-L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4882-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4882-L4906) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L344-L347)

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

#### 47. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L349-L350` → after: `L4908-L5115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4908-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L4908-L5115) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L349-L350)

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

#### 48. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L353` → after: `L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5118) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L353)

```diff
-   38864: (UU, oU, yU) => {
+   40967: (UU, uU, FU) => {
```

#### 49. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L355-L358` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5120-L5121) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L355-L358)

```diff
-       d: () => TU,
-       f: () => VU,
-       j: () => nU,
-       k: () => ZU
+       c: () => NU,
+       g: () => nU
```

#### 50. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L360-L370` → after: `L5123-L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5123-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5123-L5165) · [Before (L360-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L360-L370)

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

#### 51. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L372-L425` → after: `L5167-L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5167-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5167-L5177) · [Before (L372-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L372-L425)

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

#### 52. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L428` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5180) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L428)

```diff
-   38870: (UU, oU, yU) => {
+   41553: (UU, uU, FU) => {
```

#### 53. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L430-L431` → after: `L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5182) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L430-L431)

```diff
-       b: () => JU,
-       e: () => lU,
+       d: () => CU,
```

#### 54. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L433` → after: `L5184-L5185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5184-L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5184-L5185) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L433)

```diff
-       k: () => sU,
+       i: () => hU,
+       l: () => EU,
```

#### 55. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L436` → after: `L5188-L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5188-L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5188-L5190) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L436)

```diff
-       w: () => OU,
+       r: () => LU,
+       t: () => yU,
+       u: () => cU,
```

#### 56. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L439-L446` → after: `L5193-L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5193-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5193-L5217) · [Before (L439-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L439-L446)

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

#### 57. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L448-L449` → after: `L5219-L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5219-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5219-L5240) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L448-L449)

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

#### 58. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L453` → after: `L5451-L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5451-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5451-L5453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L453)

```diff
-       return TU(UU) ? "wasm memory was refused" : "gcPressure" === UU ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       for (const uU of aU.d)
+         if (KU[uU].meshItemName === UU) return uU;
+       return null
```

#### 59. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L455-L459` → after: `L5455-L5584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5455-L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5455-L5584) · [Before (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L455-L459)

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

#### 60. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L462-L463` → after: `L5587-L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5587-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5587-L5588) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L462-L463)

```diff
-       const oU = CU + (0, RU.o)(UU) + UU * wU;
-       return Math.ceil((2 * mU + oU) / DU) * DU
+       var uU;
+       return null === UU || void 0 === UU ? null : null !== (uU = qU[UU]) && void 0 !== uU ? uU : null
```

#### 61. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L467-L468` → after: `L5591-L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5591-L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5591-L5595) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L467-L468)

```diff
-         targetBytes: VU,
-         leastBytes: MU
+         meshAttachment: {
+           size: 3,
+           offset: [0, .72, .3],
+           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+         }
```

#### 62. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L471-L472` → after: `L5598-L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5598-L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5598-L5625) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L471-L472)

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

#### 63. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L476-L479` → after: `L5629-L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5629-L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5629-L5630) · [Before (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L476-L479)

```diff
-       return {
-         targetBytes: UU,
-         leastBytes: 0
-       }
+       var uU;
+       return null === UU || void 0 === UU ? null : null !== (uU = iU[UU]) && void 0 !== uU ? uU : null
```

#### 64. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L483` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5636) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L483)

```diff
-       return UU >= RU.e ? FU : eU
+       return GU.has(UU)
```

#### 65. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L487-L488` → after: `L5639-L5640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5639-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5639-L5640) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L487-L488)

```diff
-     function aU(UU, oU, yU) {
-       return UU + oU + rU > yU
+     function EU(UU) {
+       return PU.has(UU)
```

#### 66. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L490-L695` → after: `L5642-L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5642-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5642-L5650) · [Before (L490-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L490-L695)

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

#### 67. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L699-L700` → after: `L5698-L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5698-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/140.js#L5698-L5705) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/140.js#L699-L700)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/141.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/141.js#L2)

```diff
- export const ids = [141, 745];
+ export const ids = [141];
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L1368` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/141.js#L4-L1368)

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

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1544-L1632` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/141.js#L9-L47) · [Before (L1544-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/141.js#L1544-L1632)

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

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1634-L1722` → after: `L49-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L49-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/141.js#L49-L173) · [Before (L1634-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/141.js#L1634-L1722)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L4-L85) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L4)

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

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L7` → after: `L88-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L88-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L88-L93) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L7)

```diff
-       f: () => DU
+       e: () => NU,
+       g: () => nU,
+       j: () => pU,
+       k: () => dU,
+       n: () => AU,
+       o: () => WU
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L9-L12` → after: `L95-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L95-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L95-L139) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L9-L12)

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

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L14` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L141) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L14)

```diff
-   39415: (UU, oU, yU) => {
+   39287: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L17` → after: `L144-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L144-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L144-L149) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L17)

```diff
-       d: () => DU
+       d: () => OU,
+       f: () => lU,
+       i: () => fU,
+       k: () => rU,
+       o: () => RU,
+       p: () => MU
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19-L26` → after: `L151-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L151-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L151-L350) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L19-L26)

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

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L29-L312` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L353) · [Before (L29-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L29-L312)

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

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L316` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L357-L358) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L316)

```diff
-       h: () => MU
+       j: () => AU,
+       k: () => dU
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L318-L338` → after: `L360-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L360-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L360-L425) · [Before (L318-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L318-L338)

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

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L341` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L428) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L341)

```diff
-   7996: (UU, oU, yU) => {
+   39301: (UU, uU, FU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L343-L345` → after: `L430-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L430-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L430-L434) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L343-L345)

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

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L347-L348` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L436-L437) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L347-L348)

```diff
-       r: () => MU,
-       u: () => kU
+       s: () => qU,
+       t: () => PU
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L350-L391` → after: `L439-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L439-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/142.js#L439-L700) · [Before (L350-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/142.js#L350-L391)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L2)

```diff
- export const ids = [143, 144];
+ export const ids = [143, 749];
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L1461` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L4-L6) · [Before (L4-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L4-L1461)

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

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1464` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L43-L48) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1464)

```diff
-     function sU() {
+     function kU(UU) {
+       var uU;
+       let {
+         eventName: FU,
+         children: tU
+       } = UU;
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1466-L1490` → after: `L50-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L50-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L50-L91) · [Before (L1466-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1466-L1490)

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

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1492-L1509` → after: `L93-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L93-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L93-L250) · [Before (L1492-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1492-L1509)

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

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1513-L1543` → after: `L254-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L254-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L254-L297) · [Before (L1513-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1513-L1543)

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

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1548-L1556` → after: `L307-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L307-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L307-L400) · [Before (L1548-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1548-L1556)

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

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1560-L1639` → after: `L428-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L428-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L428-L449) · [Before (L1560-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1560-L1639)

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

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1646` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L455-L456) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1646)

```diff
-         section: oU
+         schematicId: uU,
+         gameName: FU
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1648-L1670` → after: `L458-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L458-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L458-L556) · [Before (L1648-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1648-L1670)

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

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1689` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L569-L572) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1689)

```diff
-         section: oU
+         customLobbies: uU,
+         favouriteLobbies: FU,
+         toggleLikeLobby: tU,
+         showReport: aU
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1691-L1745` → after: `L574-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L574-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L574-L1249) · [Before (L1691-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1691-L1745)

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

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1747-L1762` → after: `L1251-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1251-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L1251-L1255) · [Before (L1747-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1747-L1762)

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

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1764-L1771` → after: `L1257-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1257-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L1257-L1328) · [Before (L1764-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1764-L1771)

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

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1779` → after: `L1432-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1432-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L1432-L1448) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1779)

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

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1782` → after: `L1451-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1451-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L1451-L1471) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1782)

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

#### 17. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1784-L1928` → after: `L1473-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1473-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L1473-L1529) · [Before (L1784-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1784-L1928)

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

#### 18. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1943-L1953` → after: `L1554-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1554-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L1554-L1573) · [Before (L1943-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1943-L1953)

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

#### 19. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1955-L1958` → after: `L1575-L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1575-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L1575-L1611) · [Before (L1955-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1955-L1958)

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

#### 20. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1962-L1977` → after: `L1626-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1626-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/143.js#L1626-L1721) · [Before (L1962-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/143.js#L1962-L1977)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L8` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/144.js#L4-L15) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/144.js#L4-L8)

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

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L12-L63` → after: `L348-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L348-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/144.js#L348-L391) · [Before (L12-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/144.js#L12-L63)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [144, 145, 743];
+ export const ids = [145, 146];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/145.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/145.js#L4)

```diff
-   8036: (UU, oU, yU) => {
+   8224: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/145.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/145.js#L27)

```diff
-   8034: (UU, oU, yU) => {
+   8215: (UU, uU, FU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/145.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/145.js#L32)

```diff
-       b: () => VU,
+       d: () => pU,
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/145.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/145.js#L34-L36)

```diff
-       j: () => ZU,
-       l: () => MU,
-       n: () => kU
+       h: () => dU,
+       k: () => NU,
+       m: () => nU
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L38-L39` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/145.js#L38-L39) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/145.js#L38-L39)

```diff
-     var qU = yU(1440),
-       RU = yU(8036),
+     var tU = FU(1424),
+       aU = FU(8224),
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/145.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/145.js#L50)

```diff
-       } = (0, qU.J)();
+       } = (0, tU.C)();
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/145.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/145.js#L65)

```diff
-       } = (0, qU.J)();
+       } = (0, tU.C)();
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/145.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/145.js#L77)

```diff
-       } = (0, qU.J)();
+       } = (0, tU.C)();
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/146.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/146.js#L4-L6)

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

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L8` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/146.js#L15-L16) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/146.js#L8)

```diff
-     var qU = yU(1440),
+     var tU = FU(1424),
+       aU = FU(8224),
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L14-L238` → after: `L27-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L27-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/146.js#L27-L61) · [Before (L14-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/146.js#L14-L238)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/147.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/147.js#L2)

```diff
- export const ids = [147];
+ export const ids = [146, 147, 747];
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/147.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/147.js#L4-L6)

```diff
-   8046: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       default: () => hU
+   8224: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L19-L40` → after: `L48-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L48-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/147.js#L48-L85) · [Before (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/147.js#L19-L40)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   8048: (UU, oU, yU) => {
+   8228: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L31` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/148.js#L8) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/148.js#L8-L31)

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

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L34-L107` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/148.js#L11) · [Before (L34-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/148.js#L34-L107)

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

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L110` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/148.js#L14) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/148.js#L110)

```diff
-       } = (0, sU.J)(), ZU = (0, QU.l)(), nU = Date.now(), TU = null === oU ? 0 : "owned" === oU.kind ? oU.packs.length : oU.page.results.length;
+       } = (0, tU.C)();
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L112-L152` → after: `L16-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L16-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/148.js#L16-L238) · [Before (L112-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/148.js#L112-L152)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/149.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/149.js#L4-L9)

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

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L11-L18` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/149.js#L8-L16) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/149.js#L11-L18)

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

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L21-L47` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/149.js#L19) · [Before (L21-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/149.js#L21-L47)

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

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L49-L56` → after: `L21-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/149.js#L21-L29) · [Before (L49-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/149.js#L49-L56)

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

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L58-L259` → after: `L31-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/149.js#L31-L39) · [Before (L58-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/149.js#L58-L259)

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

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L261-L379` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/149.js#L41) · [Before (L261-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/149.js#L261-L379)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L4)

```diff
-   44423: (UU, oU, yU) => {
+   8235: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L6)

```diff
-       ShaderPackCategory: () => cU
+       default: () => rU
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L60` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L8-L32) · [Before (L8-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L8-L60)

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

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L64-L70` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L36-L39) · [Before (L64-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L64-L70)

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

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L72-L84` → after: `L41-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L41-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L41-L79) · [Before (L72-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L72-L84)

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

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L86-L95` → after: `L81-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L81-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L81-L94) · [Before (L86-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L86-L95)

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

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L98-L120` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L97) · [Before (L98-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L98-L120)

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

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L124-L126` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L101-L106) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L124-L126)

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

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L128-L175` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L108) · [Before (L128-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L128-L175)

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

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L177-L197` → after: `L110-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L110-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L110-L122) · [Before (L177-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L177-L197)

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

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L199-L212` → after: `L124-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L124-L152) · [Before (L199-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L199-L212)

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

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L220-L227` → after: `L158-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L158-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L158-L175) · [Before (L220-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L220-L227)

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

#### 13. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L229-L233` → after: `L177-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L177-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L177-L251) · [Before (L229-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L229-L233)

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

#### 14. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L235-L239` → after: `L253-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L253-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L253-L258) · [Before (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L235-L239)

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

#### 15. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L241-L257` → after: `L260-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L260-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L260-L391) · [Before (L241-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L241-L257)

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

#### 16. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L265-L424` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L395-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L395-L400) · [Before (L265-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L265-L424)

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

#### 17. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L427-L440` → after: `L403-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L403-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L403-L417) · [Before (L427-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L427-L440)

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

#### 18. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L443-L448` → after: `L420-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L420-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L420-L425) · [Before (L443-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L443-L448)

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

#### 19. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L453` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L430) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L453)

```diff
-   8055: (UU, oU, yU) => {
+   8245: (UU, uU, FU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L455-L479` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L432) · [Before (L455-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L455-L479)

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

#### 21. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L481-L485` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L434-L437) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L481-L485)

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

#### 22. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L488-L617` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L440-L443) · [Before (L488-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L488-L617)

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

#### 23. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L619-L639` → after: `L445-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L445-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L445-L450) · [Before (L619-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L619-L639)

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

#### 24. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L641-L654` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L452) · [Before (L641-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L641-L654)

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

#### 25. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L657-L663` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L455-L457) · [Before (L657-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L657-L663)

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

#### 26. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L665-L667` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L459-L464) · [Before (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L665-L667)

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

#### 27. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L670-L672` → after: `L467-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L467-L471) · [Before (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L670-L672)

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

#### 28. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L674-L786` → after: `L473-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L473-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/150.js#L473-L499) · [Before (L674-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/150.js#L674-L786)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [151, 162];
+ export const ids = [151];
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L267` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L4) · [Before (L4-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L4-L267)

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

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L270` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L7-L9) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L270)

```diff
-       e: () => kU
+       g: () => KU,
+       h: () => oU,
+       l: () => xU
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L272-L276` → after: `L11-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L11-L20) · [Before (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L272-L276)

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

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L278-L287` → after: `L22-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L22-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L22-L56) · [Before (L278-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L278-L287)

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

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L289-L311` → after: `L58-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L58-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L58-L254) · [Before (L289-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L289-L311)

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

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L313-L322` → after: `L256-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L256-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L256-L284) · [Before (L313-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L313-L322)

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

#### 8. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L324-L345` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L286-L289) · [Before (L324-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L324-L345)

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

#### 9. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L348` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L292) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L348)

```diff
-   8060: (UU, oU, yU) => {
+   8242: (UU, uU, FU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L350` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L294-L295) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L350)

```diff
-       B: () => kU,
+       C: () => gU,
+       D: () => nU,
```

#### 11. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L353-L360` → after: `L298-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L298-L303) · [Before (L353-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L353-L360)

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

#### 12. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L366` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L309-L310) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L366)

```diff
-       u: () => RU,
+       s: () => GU,
+       v: () => NU,
```

#### 13. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L427` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L371) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L427)

```diff
-       return `shaderPacks/${UU}/${oU}.json`
+       return `shaderPacks/${UU}/${uU}.json`
```

#### 14. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L431` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L375) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L431)

```diff
-       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
+       return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
```

#### 15. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L435` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/151.js#L379) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/151.js#L435)

```diff
-       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
+       return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152, 161, 162];
+ export const ids = [152];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L4-L454) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L4)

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

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L6-L7` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L456) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L6-L7)

```diff
-       b: () => TU,
-       installListedShaderPack: () => nU
+       b: () => pU
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L9-L20` → after: `L458-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L458-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L458-L654) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L9-L20)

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

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L22-L25` → after: `L656-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L656-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L656-L674) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L22-L25)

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

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L28-L38` → after: `L677-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L677-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L677-L774) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L28-L38)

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

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L40-L80` → after: `L776-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L776-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L776-L779) · [Before (L40-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L40-L80)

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

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L85` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L797) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L85)

```diff
-   55743: (UU, oU, yU) => {
+   8242: (UU, uU, FU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L87-L442` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L799-L800) · [Before (L87-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L87-L442)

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

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L445-L452` → after: `L803-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L803-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L803-L808) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L445-L452)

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

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L458` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L814-L815) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L458)

```diff
-       u: () => RU,
+       s: () => GU,
+       v: () => NU,
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L519` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L876) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L519)

```diff
-       return `shaderPacks/${UU}/${oU}.json`
+       return `shaderPacks/${UU}/${uU}.json`
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L523` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L880) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L523)

```diff
-       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
+       return null === uU.renderId ? GU(UU, uU.baselineVersion, FU, tU) : `${UU}/${function(UU,uU,FU,tU){return`shaderPacks/${UU}/${uU}/${FU}-${tU}.webp`}(uU.packId,uU.renderId,FU,tU)}`
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L527` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/152.js#L884) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/152.js#L527)

```diff
-       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
+       return `${UU}/${function(UU,uU,FU){return`shaderPacks/baseline/${UU}/${uU}-${FU}.webp`}(uU,FU,tU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153, 235, 236];
+ export const ids = [153];
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L4)

```diff
-   36426: (UU, oU, yU) => {
+   36523: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L6)

```diff
-       b: () => DU
+       startHarnessShaderPack: () => oU
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L25` → after: `L8-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L8-L78) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L8-L25)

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

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L27-L49` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L80-L85) · [Before (L27-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L27-L49)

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

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L54` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L89) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L54)

```diff
-   36442: (UU, oU, yU) => {
+   8242: (UU, uU, FU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L56-L57` → after: `L91-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L91-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L91-L99) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L56-L57)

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

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L59-L61` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L101-L104) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L59-L61)

```diff
-       g: () => MU,
-       j: () => wU,
-       m: () => nU,
+       h: () => bU,
+       k: () => eU,
+       l: () => KU,
+       o: () => vU,
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L63-L64` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L106-L109) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L63-L64)

```diff
-       u: () => mU,
-       x: () => TU
+       s: () => GU,
+       v: () => NU,
+       y: () => aU,
+       z: () => sU
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L66-L70` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L111-L129) · [Before (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L66-L70)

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

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L73-L79` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L132) · [Before (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L73-L79)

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

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L84` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L164) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L84)

```diff
-       return null !== (oU = UU.amount) && void 0 !== oU ? oU : 0
+       return UU === qU || null !== (uU = null === UU || void 0 === UU ? void 0 : UU.startsWith(CU)) && void 0 !== uU && uU
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L102-L324` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L168) · [Before (L102-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L102-L324)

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

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L328-L339` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L172) · [Before (L328-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L328-L339)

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

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L342-L1248` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/153.js#L175-L176) · [Before (L342-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/153.js#L342-L1248)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154, 162];
+ export const ids = [154, 329];
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L53` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/154.js#L4) · [Before (L4-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/154.js#L4-L53)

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

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L56` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/154.js#L7) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/154.js#L56)

```diff
-       d: () => CU
+       installListedShaderPack: () => oU
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L58-L75` → after: `L9-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L9-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/154.js#L9-L54) · [Before (L58-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/154.js#L58-L75)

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

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L77-L96` → after: `L56-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L56-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/154.js#L56-L73) · [Before (L77-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/154.js#L77-L96)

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

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L98-L123` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/154.js#L75-L76) · [Before (L98-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/154.js#L98-L123)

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

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L125-L137` → after: `L78-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L78-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/154.js#L78-L177) · [Before (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/154.js#L125-L137)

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

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L142-L264` → after: `L248-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L248-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/154.js#L248-L259) · [Before (L142-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/154.js#L142-L264)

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

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L268-L537` → after: `L263-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L263-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/154.js#L263-L271) · [Before (L268-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/154.js#L268-L537)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 156, 162];
+ export const ids = [155, 238, 239];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L4-L8)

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

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L10-L14` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L8-L9) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L10-L14)

```diff
-     var qU = yU(8114),
-       RU = yU(8150),
-       DU = yU(4486),
-       VU = yU(8146),
-       kU = yU(36215);
+     var tU = FU(384),
+       aU = FU(36743);
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L16-L53` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L11-L21) · [Before (L16-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L16-L53)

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

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L55` → after: `L23-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L23-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L23-L49) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L55)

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

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L59-L65` → after: `L54-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L54-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L54-L64) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L59-L65)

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

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L67-L69` → after: `L66-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L66-L80) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L67-L69)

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

#### 8. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L72` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L83-L84) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L72)

```diff
-       return DU.includes(UU)
+       var uU;
+       return null !== (uU = UU.amount) && void 0 !== uU ? uU : 0
```

#### 9. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L74-L78` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L86-L88) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L74-L78)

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

#### 10. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L81-L85` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L91-L92) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L81-L85)

```diff
-     function MU(UU, oU, yU) {
-       return {
-         ...(0, RU.toStoredShaderPack)(UU, oU),
-         preset: yU
-       }
+     function oU(UU) {
+       return !!UU.shiftKey
```

#### 11. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L87-L98` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L94-L96) · [Before (L87-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L87-L98)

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

#### 12. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L100-L130` → after: `L98-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L98-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L98-L104) · [Before (L100-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L100-L130)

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

#### 13. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L132-L137` → after: `L106-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L106-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L106-L137) · [Before (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L132-L137)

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

#### 14. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L160-L169` → after: `L140-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L140-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L140-L196) · [Before (L160-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L160-L169)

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

#### 15. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L171-L180` → after: `L198-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L198-L216) · [Before (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L171-L180)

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

#### 16. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L182-L184` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L218-L219) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L182-L184)

```diff
-           if (!(0, RU.k)(yU)) throw new DU.d("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(yU),
-             version: String(RU.c)
+           zU.push({
+             str: "\n"
```

#### 17. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L186-L195` → after: `L221-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L221-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L221-L295) · [Before (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L186-L195)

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

#### 18. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L197-L217` → after: `L297-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L297-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L297-L318) · [Before (L197-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L197-L217)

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

#### 19. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L220-L221` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L321-L323) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L220-L221)

```diff
-         manifest: ZU,
-         files: PU
+         name: EU,
+         desc: zU,
+         fontStyle: null !== (sU = GU.customAttributes) && void 0 !== sU && sU.author ? "italic" : "normal"
```

#### 20. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L225-L235` → after: `L327-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L327-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L327-L351) · [Before (L225-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L225-L235)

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

#### 21. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L239-L259` → after: `L355-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L355-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L355-L359) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L239-L259)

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

#### 22. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L261-L269` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L361-L366) · [Before (L261-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L261-L269)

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

#### 23. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L271-L277` → after: `L368-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L368-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L368-L454) · [Before (L271-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L271-L277)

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

#### 24. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L279` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L456) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L279)

```diff
-       }
+       }), [UU]), uU
```

#### 25. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L283-L286` → after: `L470-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L470-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L470-L474) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L283-L286)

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

#### 26. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L288` → after: `L476-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L476-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L476-L510) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L288)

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

#### 27. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L291-L292` → after: `L513-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L513-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L513-L570) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L291-L292)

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

#### 28. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L296-L299` → after: `L581-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L581-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L581-L585) · [Before (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L296-L299)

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

#### 29. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L303-L306` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L602-L603) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L303-L306)

```diff
-       return mU((async () => {
-         const yU = await (0, kU.c)(!0);
-         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
-       }))
+       const FU = (0, nU.x)(UU, (UU => (0, pU.f)(uU, UU, (0, tU.b)(UU, null))));
+       JSON.stringify(FU) !== JSON.stringify(dU) && (dU = FU, aU.h.ao(NU, FU, !0))
```

#### 30. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L310-L314` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L637) · [Before (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L310-L314)

```diff
-       return mU((async () => {
-         var oU;
-         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
-         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
-       }))
+       return Object.keys(UU).some((uU => !!UU[uU].bedwars))
```

#### 31. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L316-L318` → after: `L639-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L639-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L639-L653) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L316-L318)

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

#### 32. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L321-L323` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L656-L661) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L321-L323)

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

#### 33. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L328` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L666-L667) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L328)

```diff
-       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
+       var FU, tU;
+       return null !== (FU = null === (tU = NU(UU).find((UU => UU.tab === uU))) || void 0 === tU ? void 0 : tU.categoryKey) && void 0 !== FU ? FU : null
```

#### 34. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L331-L332` → after: `L670-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L670-L672) · [Before (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L331-L332)

```diff
-     function sU(UU, oU, yU) {
-       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
+     function oU(UU, uU) {
+       const FU = UU.bedwars;
+       return null !== FU && void 0 !== FU && FU.lost ? "lost" : !1 === UU.canBuy || null !== FU && void 0 !== FU && FU.tiers && FU.tiers.owned >= FU.tiers.total ? "done" : uU ? "buy" : "short"
```

#### 35. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L334-L336` → after: `L674-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L674-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L674-L679) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L334-L336)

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

#### 36. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L338-L339` → after: `L681-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L681-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L681-L695) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L338-L339)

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

#### 37. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L342-L343` → after: `L698-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L698-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L698-L713) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L342-L343)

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

#### 38. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L347` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L717-L718) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L347)

```diff
-       return "active" === GU(UU, oU).kind
+       const FU = AU(UU, "quickBuy");
+       return null !== FU && Object.values(UU[FU].items).some(uU)
```

#### 39. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L351-L376` → after: `L722-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L722-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L722-L728) · [Before (L351-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L351-L376)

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

#### 40. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L381` → after: `L753-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L753-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L753-L828) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L381)

```diff
-       DU.n.setItem(ZU, performance.timeOrigin)
+       return !(0, gU.isMobileApp)() || tU.appBridge.supports("photos")
+     }
+     async function dU(UU) {
+       var uU, FU;
+       if ((0, gU.isMobileApp)()) {
+         const {
+           saved: uU
+         } = await tU.appBridge.request("photos.save", {
+           data: await (0, aU.f)(UU),
+           mimeType: nU.e
+         });
+         return uU ? "saved" : "denied"
+       }
+       return (0, gU.isIOS)() && null !== (uU = (FU = navigator).canShare) && void 0 !== uU && uU.call(FU, {
+         files: [UU]
+       }) ? AU(UU) : ((0, pU.e)(UU, UU.name), "saved")
+ ... (60 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L385` → after: `L832-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L832-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L832-L834) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L385)

```diff
-       return DU.n.getItem(ZU) === performance.timeOrigin
+       (0, gU.d)(), tU.d.set({
+         screenshotMode: !0
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L388-L389` → after: `L837-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L837-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L837-L840) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L388-L389)

```diff
-     function AU(UU) {
-       return !(0, RU.k)(UU.manifest.apiVersion)
+     function eU() {
+       tU.d.set({
+         screenshotMode: !1
+       })
```

#### 43. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L391-L393` → after: `L842-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L842-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L842-L915) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L391-L393)

```diff
- 
-     function HU(UU) {
-       return TU ??= UU.pE((0, MU.shaderPackTextures)()), TU
+     async function bU() {
+       const UU = performance.now(),
+         uU = await async function(UU, uU) {
+           let FU = 0;
+           for (; FU < KU;) {
+             let aU;
+             try {
+               aU = await UU()
+             } catch (tU) {
+               if (0 === FU) throw tU;
+               return {
+                 outcome: "failed",
+                 error: tU,
+                 blanks: FU
+               }
+             }
+ ... (58 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L397-L398` → after: `L929-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L929-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L929-L934) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L397-L398)

```diff
-       var yU;
-       return (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.headerVersion) !== HU(oU)
+       return !(0, tU.Q)(uU) && !(0, tU.Q)(UU) && uU in UU
+     }
+ 
+     function gU(UU, uU, FU) {
+       var aU, gU;
+       return (isNaN(FU) || (0, tU.Q)(uU.currency) || !(0, tU.Q)(UU) && uU.currency in UU && FU <= UU[uU.currency].amount) && (null === (aU = uU.canBuy) || void 0 === aU || aU) && !(null !== (gU = uU.hidden) && void 0 !== gU && gU)
```

#### 45. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L402-L404` → after: `L938-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L938-L942) · [Before (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L402-L404)

```diff
-       return mU((async () => {
-         zU(await (0, kU.c)(!0), UU)
-       }))
+       return UU ? Object.keys(UU).sort(((uU, FU) => {
+         var tU, aU, gU, pU;
+         const nU = (null !== (tU = null === (aU = UU[FU]) || void 0 === aU ? void 0 : aU.sortPriority) && void 0 !== tU ? tU : 0) - (null !== (gU = null === (pU = UU[uU]) || void 0 === pU ? void 0 : pU.sortPriority) && void 0 !== gU ? gU : 0);
+         return 0 !== nU ? nU : uU.localeCompare(FU)
+       })) : []
```

#### 46. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L407-L410` → after: `L1021-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L1021-L1026) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L407-L410)

```diff
-     function NU() {
-       return mU((async () => {
-         DU.k.removeItem(VU.e)
-       }))
+     function aU(UU) {
+       var uU;
+       return {
+         ...nU.store,
+         yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
+       }
```

#### 47. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L414` → after: `L1049-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1049-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L1049-L1152) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L414)

```diff
-       JU(UU, oU) ? DU.k.setItem(VU.e, !0) : DU.k.removeItem(VU.e)
+       UU instanceof Promise ? UU.then(uU).catch((UU => {
+         console.error("Couldn't open the preview", UU)
+       })) : uU(UU)
+     }
+     class dU {
+       constructor(UU) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, NU(UU, (UU => {
+           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
+         }))
+       }
+       show(UU) {
+         var uU;
+         this.view = UU, null === (uU = this.opened) || void 0 === uU || uU.show(UU)
+       }
+       resize(UU, uU) {
+         var FU;
+ ... (88 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L417` → after: `L1155-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1155-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L1155-L1191) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L417)

```diff
-   8146: (UU, oU, yU) => {
+   36805: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU.e,
+       g: () => tU.h,
+       i: () => tU.i
+     });
+     var tU = FU(36814);
+     class aU {
+       constructor(UU) {
+         this.load = UU, this.loaded = null, this.loading = null
+       }
+       run(UU) {
+         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
+           throw this.loading = null, UU
+         })), this.loading.then(UU))
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L420` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L1194) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L420)

```diff
-       e: () => kU
+       h: () => aU
```

#### 50. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L422-L469` → after: `L1196-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1196-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L1196-L1227) · [Before (L422-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L422-L469)

```diff
-     var qU = yU(8150),
-       RU = yU(4486),
-       DU = yU(128);
-     const VU = 100;
-     async function kU(UU, oU) {
-       var yU;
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
- ... (32 more removed lines; see GitHub link above)
+     let tU = null;
+ 
+     function aU() {
+       tU = performance.now()
+     }
+ 
+     function gU() {
+       return tU
+     }
+   },
+   36857: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => WU,
+       f: () => AU,
+       g: () => oU,
+       h: () => dU,
+ ... (16 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L472-L485` → after: `L1231-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1231-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L1231-L1244) · [Before (L472-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L472-L485)

```diff
-     async function MU(UU, oU) {
-       var yU;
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
+ 
+     function dU(UU) {
+       return 0 === Object.keys(UU).length
+     }
+ 
+     function AU(UU, uU) {
+       return Object.entries(UU).every((UU => {
+         let [FU, tU] = UU;
+         return uU[FU] === tU
+       }))
+     }
+ 
+     function oU(UU, uU) {
+       return AU(UU, uU) && AU(uU, UU)
```

#### 52. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L489-L495` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/155.js#L1248) · [Before (L489-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/155.js#L489-L495)

```diff
-       return {
-         headerVersion: (0, qU.pageShaderPackValidationVersion)(UU),
-         ok: 0 === oU.length,
-         errors: oU.slice(0, VU),
-         moreErrors: Math.max(0, oU.length - VU),
-         offInStrict: yU
-       }
+       return UU.some(((UU, tU) => tU !== FU && !dU(UU) && oU(UU, uU)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 162];
+ export const ids = [156, 157, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L4)

```diff
-   36215: (UU, oU, yU) => {
+   8318: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L12-L13` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L13-L16) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L12-L13)

```diff
-     var qU = yU(8111),
-       RU = yU(8150);
+     var tU = FU(8281),
+       aU = FU(8323),
+       gU = FU(4616),
+       pU = FU(776);
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L22-L23` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L25-L26) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L22-L23)

```diff
-       } = await yU.e(230).then((() => yU(36219)));
-       return (0, qU.h)(oU[UU])
+       } = await FU.e(233).then((() => FU(36509)));
+       return (0, tU.g)(uU[UU])
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L40-L43` → after: `L44-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L44-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L44-L65) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L40-L43)

```diff
-       return function(UU, oU) {
-         const yU = Object.keys(UU.files);
-         return JSON.stringify(UU.manifest) === JSON.stringify(oU.manifest) && yU.length === Object.keys(oU.files).length && yU.every((yU => Object.hasOwn(oU.files, yU) && UU.files[yU] === oU.files[yU]))
-       }(UU, yU) ? UU : await (0, RU.replaceShaderPack)(UU, yU, oU) ? yU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
+       const gU = null === (FU = UU.validation) || void 0 === FU ? void 0 : FU.failedInGame,
+         nU = void 0 !== gU && (!0 === gU || gU.clientBuild !== (0, pU.g)());
+       return KU(UU, tU) && !nU ? UU : await (0, aU.replaceShaderPack)(UU, tU, uU) ? tU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
+     }
+     async function WU(UU) {
+       var uU;
+       const FU = await (0, gU.g)(!0);
+       NU(UU.preset) && (null === FU || void 0 === FU ? void 0 : FU.preset) === UU.preset && !0 === (null === (uU = FU.validation) || void 0 === uU ? void 0 : uU.ok) && KU(FU, UU) && await (0, aU.replaceShaderPack)(FU, {
+         ...FU,
+         validation: {
+           ...FU.validation,
+           ok: !1,
+           failedInGame: {
+             clientBuild: (0, pU.g)()
+           }
+         }
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L46` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L68) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L46)

```diff
-   8111: (UU, oU, yU) => {
+   8281: (UU, uU, FU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L49` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L71) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L49)

```diff
-       h: () => nU
+       g: () => AU
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L51-L53` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L73-L75) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L51-L53)

```diff
-     var qU = yU(4466),
-       RU = yU(4459),
-       DU = yU(5013);
+     var tU = FU(4605),
+       aU = FU(4600),
+       gU = FU(5154);
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L58` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L80) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L58)

```diff
-       const oU = (0, DU.o)(UU);
+       const uU = (0, gU.k)(UU);
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L64` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L86) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L64)

```diff
-           return TU((0, DU.i)(UU, kU).map((oU => ({
+           return oU((0, gU.f)(UU, nU).map((uU => ({
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L66` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L88) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L66)

```diff
-             read: yU => (0, DU.n)(UU, oU, yU)
+             read: FU => (0, gU.h)(UU, uU, FU)
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L71` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L93) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L71)

```diff
-         path: (0, DU.j)(UU),
+         path: (0, gU.g)(UU),
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L96` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L118) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L96)

```diff
-         }(UU.filter((UU => !(0, DU.f)(UU.path)))),
+         }(UU.filter((UU => !(0, gU.e)(UU.path)))),
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L125` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L147) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L125)

```diff
-             version: String(RU.c)
+             version: String(aU.d)
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L127` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L149) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L127)

```diff
-           if (!(0, RU.k)(yU)) throw new DU.d("shaderPack:loadWrongApiVersion", {
+           if (!(0, aU.i)(FU)) throw new gU.d("shaderPack:loadWrongApiVersion", {
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L129` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L151) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L129)

```diff
-             version: String(RU.c)
+             version: String(aU.d)
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L138-L139` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L160-L161) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L138-L139)

```diff
-             author: "string" === typeof VU ? VU : null,
-             description: "string" === typeof kU && "" !== kU.trim() ? kU : null,
+             author: "string" === typeof pU ? pU : null,
+             description: "string" === typeof nU && "" !== nU.trim() ? nU : null,
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L143` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L165) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L143)

```diff
-         nU = oU.filter((UU => UU.path.toLowerCase().endsWith(".wgsl"))).sort(((UU, oU) => (0, qU.p)(UU.path, oU.path)));
+         AU = uU.filter((UU => UU.path.toLowerCase().endsWith(".wgsl"))).sort(((UU, uU) => (0, tU.j)(UU.path, uU.path)));
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L145-L146` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L167-L168) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L145-L146)

```diff
-       if (nU.length > qU.c) throw new DU.d("shaderPack:loadTooManyWgsl", {
-         count: String(qU.c)
+       if (AU.length > tU.d) throw new gU.d("shaderPack:loadTooManyWgsl", {
+         count: String(tU.d)
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L153` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L175) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L153)

```diff
-       let pU = qU.f;
+       let xU = tU.e;
```

#### 21. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L157` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L179) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L157)

```diff
-           kilobytes: String(qU.f / 1024)
+           kilobytes: String(tU.e / 1024)
```

#### 22. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L184` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L206) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L184)

```diff
-   8150: (UU, oU, yU) => {
+   8323: (UU, uU, FU) => {
```

#### 23. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L206-L213` → after: `L226-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L226-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L226-L233) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L206-L213)

```diff
-     var qU = yU(4466),
-       RU = yU(4459),
-       DU = yU(38),
-       VU = yU(880),
-       kU = yU(4477),
-       MU = yU(4486);
-     const ZU = "shaderPackChangePending",
-       nU = "shaderPackOwn";
+     var tU = FU(4605),
+       aU = FU(4600),
+       gU = FU(34),
+       pU = FU(858),
+       nU = FU(4621),
+       NU = FU(4616),
+       dU = FU(4628);
+     const AU = "shaderPackOwn";
```

#### 24. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L219` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L239) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L219)

```diff
-         files: (0, qU.A)(UU.files),
+         files: (0, tU.r)(UU.files),
```

#### 25. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L243-L250` → after: `L263-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L263-L270) · [Before (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L243-L250)

```diff
-         return yU && void 0 === UU.preset && await DU.h.removeItem(nU), yU
-       }))
-     }
- 
-     function wU(UU, oU) {
-       return mU((async () => {
-         const yU = await (0, kU.c)(!0);
-         return !(null !== yU && void 0 === yU.preset && !await DU.h.setItem(nU, yU)) && (null === UU ? (await aU(), !0) : rU(UU, oU))
+         return FU && void 0 === UU.preset && await gU.e.removeItem(AU), FU
+       }))
+     }
+ 
+     function bU(UU, uU) {
+       return LU((async () => {
+         const FU = await (0, NU.g)(!0);
+         return !(null !== FU && void 0 === FU.preset && !await gU.e.setItem(AU, FU)) && (null === UU ? (await PU(), !0) : GU(UU, uU))
```

#### 26. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L257-L258` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L277-L278) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L257-L258)

```diff
-         const yU = null !== (oU = await DU.h.getItem(nU)) && void 0 !== oU ? oU : null;
-         return null !== yU && await rU(yU, UU) ? (await DU.h.removeItem(nU), yU) : null
+         const FU = null !== (uU = await gU.e.getItem(AU)) && void 0 !== uU ? uU : null;
+         return null !== FU && await GU(FU, UU) ? (await gU.e.removeItem(AU), FU) : null
```

#### 27. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L263` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L283) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L263)

```diff
-       return null !== (UU = await DU.h.getItem(nU)) && void 0 !== UU ? UU : null
+       return null !== (UU = await gU.e.getItem(AU)) && void 0 !== UU ? UU : null
```

#### 28. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L268-L273` → after: `L288-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L288-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L288-L293) · [Before (L268-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L268-L273)

```diff
-         await DU.h.removeItem(nU)
-       }))
-     }
- 
-     function lU(UU, oU) {
-       return mU((async () => null === await (0, kU.c)(!0) && rU(UU, oU)))
+         await gU.e.removeItem(AU)
+       }))
+     }
+ 
+     function iU(UU, uU) {
+       return LU((async () => null === await (0, NU.g)(!0) && GU(UU, uU)))
```

#### 29. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L277` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L297) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L277)

```diff
-       return mU((async () => JSON.stringify(await (0, kU.c)()) === JSON.stringify(UU) && (null === oU ? (await aU(), !0) : rU(oU, yU))))
+       return LU((async () => JSON.stringify(await (0, NU.g)()) === JSON.stringify(UU) && (null === uU ? (await PU(), !0) : GU(uU, FU))))
```

#### 30. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L280` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L300) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L280)

```diff
-       const yU = await DU.h.setItem(kU.b, UU);
+       const FU = await gU.e.setItem(NU.d, UU);
```

#### 31. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L284` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L304) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L284)

```diff
-       await DU.h.removeItem(kU.b), DU.k.removeItem(VU.e)
+       await gU.e.removeItem(NU.d), gU.g.removeItem(pU.b)
```

#### 32. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L305` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L325) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L305)

```diff
-       if (!1 === (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.ok) && !UU.validation.fromRecheck) return {
+       if (!1 === (null === (FU = UU.validation) || void 0 === FU ? void 0 : FU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
```

#### 33. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L326` → after: `L365-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L365-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L365-L454) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L326)

```diff
-       DU.n.setItem(ZU, performance.timeOrigin)
+       return LU((async () => {
+         gU.g.removeItem(pU.b)
+       }))
+     }
+ 
+     function jU(UU, uU) {
+       null !== UU && EU(UU, uU) && !(0, nU.shaderPackPresetTestStopsForcing)(UU) ? gU.g.setItem(pU.b, !0) : gU.g.removeItem(pU.b)
+     }
+   },
+   8314: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => oU,
+       g: () => dU
+     });
+     var tU = FU(8318),
+       aU = FU(8323),
+ ... (74 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L330-L359` → after: `L458-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L458-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/156.js#L458-L469) · [Before (L330-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/156.js#L330-L359)

```diff
-       return DU.n.getItem(ZU) === performance.timeOrigin
-     }
- 
-     function AU(UU) {
-       return !(0, RU.k)(UU.manifest.apiVersion)
-     }
- 
-     function HU(UU) {
-       return TU ??= UU.pE((0, MU.shaderPackTextures)()), TU
-     }
- 
-     function bU(UU, oU) {
-       var yU;
-       return (null === (yU = UU.validation) || void 0 === yU ? void 0 : yU.headerVersion) !== HU(oU)
-     }
- 
- ... (14 more removed lines; see GitHub link above)
+       var UU;
+       return null !== (UU = navigator.gpu) && void 0 !== UU ? UU : null
+     }
+ 
+     function KU(UU, uU, FU) {
+       return {
+         headerVersion: (0, aU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === uU.length,
+         errors: uU.slice(0, NU),
+         moreErrors: Math.max(0, uU.length - NU),
+         offInStrict: FU
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157];
+ export const ids = [157, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L4)

```diff
-   8114: (UU, oU, yU) => {
+   8318: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L6-L11) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L6)

```diff
-       loadPageShaderPackCompiler: () => po
+       SHADER_PACK_PRESETS: () => nU,
+       isShaderPackPreset: () => NU,
+       loadShaderPackPreset: () => dU,
+       toStoredPreset: () => AU,
+       turnOffFailedPreset: () => WU,
+       withCurrentPreset: () => oU
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8-L142` → after: `L13-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L13-L38) · [Before (L8-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L8-L142)

```diff
-     var qU = {};
-     yU.r(qU), yU.d(qU, {
-       GVU: () => RU,
-       TE: () => DU,
-       default: () => dU,
-       YVU: () => VU,
-       QVU: () => kU,
-       initSync: () => SU,
-       BT: () => MU,
-       sE: () => ZU,
-       AVU: () => nU,
-       HVU: () => TU,
-       pY: () => hU,
-       bVU: () => PU,
-       pE: () => pU,
-       xVU: () => mU
- ... (119 more removed lines; see GitHub link above)
+     var tU = FU(8281),
+       aU = FU(8323),
+       gU = FU(4616),
+       pU = FU(776);
+     const nU = ["low", "high", "ultra"];
+ 
+     function NU(UU) {
+       return nU.includes(UU)
+     }
+     async function dU(UU) {
+       const {
+         PRESET_SOURCES: uU
+       } = await FU.e(233).then((() => FU(36509)));
+       return (0, tU.g)(uU[UU])
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L144-L292` → after: `L40-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L40-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L40-L57) · [Before (L144-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L144-L292)

```diff
-         const ZU = bU(UU, IU.XiXh),
-           nU = BU,
-           TU = HU(oU, IU.XiXh),
-           hU = BU,
-           PU = bU(yU, IU.XiXh),
-           pU = BU,
-           mU = HU(qU, IU.XiXh),
-           CU = BU,
-           wU = function(UU, oU) {
-             const yU = oU(1 * UU.length, 1) >>> 0;
-             return GU().set(UU, yU / 1), BU = UU.length, yU
-           }(RU, IU.XiXh),
-           KU = BU,
-           FU = IU.MENZ(ZU, nU, TU, hU, PU, pU, mU, CU, wU, KU);
-         var kU = FU[0],
-           MU = FU[1];
- ... (133 more removed lines; see GitHub link above)
+         tU = AU(await dU(UU.preset), null, UU.preset)
+       } catch (oU) {
+         return console.error(`Failed to load shader pack preset ${UU.preset}`, oU), UU
+       }
+       const gU = null === (FU = UU.validation) || void 0 === FU ? void 0 : FU.failedInGame,
+         nU = void 0 !== gU && (!0 === gU || gU.clientBuild !== (0, pU.g)());
+       return KU(UU, tU) && !nU ? UU : await (0, aU.replaceShaderPack)(UU, tU, uU) ? tU : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), UU)
+     }
+     async function WU(UU) {
+       var uU;
+       const FU = await (0, gU.g)(!0);
+       NU(UU.preset) && (null === FU || void 0 === FU ? void 0 : FU.preset) === UU.preset && !0 === (null === (uU = FU.validation) || void 0 === uU ? void 0 : uU.ok) && KU(FU, UU) && await (0, aU.replaceShaderPack)(FU, {
+         ...FU,
+         validation: {
+           ...FU.validation,
+           ok: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L295-L596` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L60-L65) · [Before (L295-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L295-L596)

```diff
-       }
-     }
-     Symbol.dispose && (RU.prototype[Symbol.dispose] = RU.prototype.free);
-     const wU = "undefined" === typeof FinalizationRegistry ? {
-       register: () => {},
-       unregister: () => {}
-     } : new FinalizationRegistry((UU => IU.PHbp(UU, 1)));
- 
-     function KU(UU) {
-       AU === QU.length && QU.push(QU.length + 1);
-       const oU = AU;
-       return AU = QU[oU], QU[oU] = UU, oU
-     }
- 
-     function FU(UU, oU) {
-       UU >>>= 0;
- ... (286 more removed lines; see GitHub link above)
+       }, null)
+     }
+ 
+     function KU(UU, uU) {
+       const FU = Object.keys(UU.files);
+       return JSON.stringify(UU.manifest) === JSON.stringify(uU.manifest) && FU.length === Object.keys(uU.files).length && FU.every((FU => Object.hasOwn(uU.files, FU) && UU.files[FU] === uU.files[FU]))
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L599-L632` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L68) · [Before (L599-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L599-L632)

```diff
-   8127: (UU, oU, yU) => {
-     UU.exports = yU.p + "static/media/bloxd_wasm_shader_pack_bg.7aeae3c50cc416e2871d.wasm"
-   },
-   8121: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU
-     });
-     var qU = yU(2817);
-     const RU = {
-       bloxd_wasm: () => "82ebb9bd2bac0b55b10c3e048620639b3bd4469d95f7969eabd3e44ff91de2b3",
-       bloxd_wasm_client: () => "056967e16b10f070abd0079efa0350edf324c5336f7dcf0b26c0882a9b65d460",
-       bloxd_wasm_workers: () => "01e10eb318ab64e9a2b41ff4abd314d87b4ec47bae5418812a3a8a5c72575567",
-       bloxd_wasm_models: () => "6407ed0412f1cbf50b2abd667d2e13c825a004366e8bd4f22b6158aac02815b9",
-       bloxd_wasm_webgpu: () => "0bdc9ac733e80fc97bb5f0047a796a55164f7321fb5f8337424c8a3ab2edc602",
-       bloxd_wasm_webgl: () => "7409625b4f379e5cc17f5136bd39b25190635bd4a798bc8126888ce151b46748",
-       bloxd_wasm_webgl1: () => "103500be8cac0e57c96c18fea2b97822538b70ae0b8c88e543912004e53f915d",
- ... (18 more removed lines; see GitHub link above)
+   8281: (UU, uU, FU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L635-L637` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L71) · [Before (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L635-L637)

```diff
-       h: () => YU,
-       j: () => aU,
-       m: () => rU
+       g: () => AU
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L639-L651` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L73-L76) · [Before (L639-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L639-L651)

```diff
-     var qU = yU(8139);
-     const RU = 8,
-       DU = 3,
-       VU = 1,
-       kU = 2,
-       MU = 4,
-       ZU = 8,
-       nU = 16,
-       TU = 32,
-       hU = 64,
-       PU = 128,
-       pU = 256,
-       mU = 512,
+     var tU = FU(4605),
+       aU = FU(4600),
+       gU = FU(5154);
+     const pU = 33554432,
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L653-L673` → after: `L78-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L78-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L78-L185) · [Before (L653-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L653-L673)

```diff
-       wU = 2048,
-       KU = 16384,
-       FU = 32768,
-       eU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", qU.j, qU.g];
- 
-     function lU(UU) {
-       if (!UU) return 0;
-       const oU = eU.indexOf(UU);
-       if (oU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
-       return oU
-     }
- 
-     function sU(UU) {
-       if (0 === UU) return null;
-       const oU = eU[UU];
-       if (void 0 === oU) throw new Error(`${UU} is not a shader pack hook function id`);
- ... (5 more removed lines; see GitHub link above)
+       NU = 65536;
+     async function dU(UU) {
+       const uU = (0, gU.k)(UU);
+       if (uU) {
+         if (uU.size > pU) throw new gU.d("shaderPack:loadZipTooBig", {
+           megabytes: String(pU / 1048576)
+         });
+         return async function(UU) {
+           return oU((0, gU.f)(UU, nU).map((uU => ({
+             path: uU.path,
+             read: FU => (0, gU.h)(UU, uU, FU)
+           }))))
+         }(new Uint8Array(await uU.arrayBuffer()))
+       }
+       return oU(UU.map((UU => ({
+         path: (0, gU.g)(UU),
+ ... (92 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L675-L700` → after: `L187-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L187-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L187-L319) · [Before (L675-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L675-L700)

```diff
-         strict: UU >= oU,
-         program: qU.c[UU % oU]
-       }
-     }
- 
-     function aU(UU) {
-       return Number(UU.strict) * qU.c.length + qU.c.indexOf(UU.program)
-     }
- 
-     function OU(UU) {
-       return "" === UU ? [] : UU.split(" ")
-     }
- 
-     function JU(UU) {
-       if (null === UU) return 0;
-       if (UU === qU.j) return pU;
- ... (10 more removed lines; see GitHub link above)
+         manifest: dU,
+         files: KU
+       }
+     }
+ 
+     function WU(UU, uU) {
+       try {
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(UU)
+       } catch (FU) {
+         throw new gU.d("shaderPack:loadNotUtf8", {
+           path: uU
+         }, {
+           cause: FU
+         })
+ ... (117 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L702-L759` → after: `L321-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L321-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L321-L362) · [Before (L702-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L702-L759)

```diff
-       for (const yU of UU) {
-         const UU = aU(yU.key),
-           qU = (UU, oU) => null === yU.hooks.surface || yU.reads.fragment.includes(UU) ? 0 : oU;
-         oU.variantFlags[UU] = (yU.sceneDepth ? VU : 0) | (yU.movesVertices ? kU : 0) | (yU.sunShadow ? MU : 0) | (yU.airShadow ? ZU : 0) | (yU.discards ? nU : 0) | qU("localPosition", TU) | qU("enchantSpeed", hU) | qU("enchantTier", PU) | JU(yU.sky) | (yU.noise ? CU : 0) | (yU.st … [truncated]
-       }
-       return oU
-     }
- 
-     function YU(UU) {
-       const {
-         hooks: oU,
-         moduleCodes: yU,
-         reads: RU
-       } = UU;
-       return Array.from(UU.variantFlags, ((UU, TU) => {
-         const hU = TU * DU;
- ... (42 more removed lines; see GitHub link above)
+       if (cU(UU)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (FU = UU.validation) || void 0 === FU ? void 0 : FU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === uU) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const tU = JU(UU, uU);
+       return !tU && UU.validation.ok ? {
+         kind: "active"
+       } : void 0 !== UU.preset ? {
+ ... (26 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L762-L780` → after: `L365-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L365-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/157.js#L365-L371) · [Before (L762-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/157.js#L762-L780)

```diff
-       const UU = [];
-       for (const oU of [!1, !0])
-         for (const yU of qU) UU.push({
-           strict: oU,
-           program: yU
-         });
-       return UU
-     }
- 
-     function MU(UU) {
-       return `${UU.strict?"strict":"allow"}.${UU.program}`
-     }
- 
-     function ZU(UU) {
-       return !UU.hooks.vertex && !UU.hooks.surface && !UU.hooks.light
-     }
- ... (3 more removed lines; see GitHub link above)
+       return LU((async () => {
+         gU.g.removeItem(pU.b)
+       }))
+     }
+ 
+     function jU(UU, uU) {
+       null !== UU && EU(UU, uU) && !(0, nU.shaderPackPresetTestStopsForcing)(UU) ? gU.g.setItem(pU.b, !0) : gU.g.removeItem(pU.b)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/158.js#L4-L745) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/158.js#L4)

```diff
-   38636: (UU, oU, yU) => {
+   8287: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       loadPageShaderPackCompiler: () => xu
+     });
+     var tU = {};
+     FU.r(tU), FU.d(tU, {
+       YgU: () => aU,
+       Jm: () => gU,
+       default: () => OU,
+       VgU: () => pU,
+       DgU: () => nU,
+       initSync: () => lU,
+       Lo: () => NU,
+       UpU: () => dU,
+       upU: () => AU,
+       FpU: () => oU,
+ ... (726 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L8` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/158.js#L749) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/158.js#L8)

```diff
-       h: () => WU,
+       i: () => pU,
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L10-L11` → after: `L751-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L751-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/158.js#L751-L754) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/158.js#L10-L11)

```diff
-       k: () => cU,
-       n: () => iU
+       n: () => dU,
+       q: () => AU,
+       t: () => nU,
+       w: () => NU
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L13-L158` → after: `L756-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L756-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/158.js#L756-L766) · [Before (L13-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/158.js#L13-L158)

```diff
-     var qU = yU(2814),
-       RU = yU(2829),
-       DU = yU(8121),
-       VU = yU(6163),
-       kU = yU(2820),
-       MU = yU(2817);
-     const ZU = "bloxd-wasmDownloaded",
-       nU = 12;
- 
-     function TU(UU) {
-       return UU.pathname.slice(UU.pathname.lastIndexOf("/") + 1)
-     }
- 
-     function hU() {
-       try {
-         if ("undefined" === typeof localStorage) return null;
- ... (130 more removed lines; see GitHub link above)
+     const tU = ["terrain", "liquid", "model", "sky"],
+       aU = "bloxdSkyLight",
+       gU = "bloxdSky",
+       pU = "bloxdDefaultSkyLight";
+ 
+     function nU() {
+       const UU = [];
+       for (const uU of [!1, !0])
+         for (const FU of tU) UU.push({
+           strict: uU,
+           program: FU
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L526-L558` → after: `L770-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L770-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/158.js#L770-L780) · [Before (L526-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/158.js#L526-L558)

```diff
-     async function Ro(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       return await gU(UU, (0, DU.d)(UU.name), oU)
-     }
-   },
-   8121: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU
-     });
-     var qU = yU(2817);
-     const RU = {
-       bloxd_wasm: () => "82ebb9bd2bac0b55b10c3e048620639b3bd4469d95f7969eabd3e44ff91de2b3",
-       bloxd_wasm_client: () => "056967e16b10f070abd0079efa0350edf324c5336f7dcf0b26c0882a9b65d460",
-       bloxd_wasm_workers: () => "01e10eb318ab64e9a2b41ff4abd314d87b4ec47bae5418812a3a8a5c72575567",
-       bloxd_wasm_models: () => "6407ed0412f1cbf50b2abd667d2e13c825a004366e8bd4f22b6158aac02815b9",
-       bloxd_wasm_webgpu: () => "0bdc9ac733e80fc97bb5f0047a796a55164f7321fb5f8337424c8a3ab2edc602",
- ... (17 more removed lines; see GitHub link above)
+ 
+     function NU(UU) {
+       return `${UU.strict?"strict":"allow"}.${UU.program}`
+     }
+ 
+     function dU(UU) {
+       return !UU.hooks.vertex && !UU.hooks.surface && !UU.hooks.light
+     }
+ 
+     function AU(UU, uU) {
+       return "off" !== uU && (null === UU || UU.some((UU => UU.key.strict === ("strict" === uU) && !dU(UU))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4-L57` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L4) · [Before (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L4-L57)

```diff
-   36256: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => kU,
-       g: () => VU
-     });
-     var qU = yU(295),
-       RU = yU(138),
-       DU = yU(36258);
- 
-     function VU() {
-       var UU, oU, yU;
-       return null !== (UU = (0, qU.m)(null !== (oU = null === (yU = (0, RU.k)()) || void 0 === yU ? void 0 : yU.renderer) && void 0 !== oU ? oU : null, (0, RU.h)())) && void 0 !== UU ? UU : "unknown"
-     }
- 
-     function kU(UU, oU, yU, qU, RU) {
-       const VU = null === oU ? "untimed" : `${Math.round(oU)} ms`;
- ... (38 more removed lines; see GitHub link above)
+   39061: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L156-L218` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L10-L11) · [Before (L156-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L156-L218)

```diff
-       m: () => ZU
-     });
-     class qU extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
-     }
- 
-     function RU(UU) {
-       return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
-     }
-     const DU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function VU(UU) {
-       var oU;
-       return UU instanceof WebAssembly.RuntimeError || UU instanceof qU || RU(UU) && DU.test(null !== (oU = UU.stack) && void 0 !== oU ? oU : "")
- ... (47 more removed lines; see GitHub link above)
+       n: () => mU,
+       r: () => wU
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L220-L310` → after: `L13-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L13-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L13-L28) · [Before (L220-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L220-L310)

```diff
-     var qU = yU(390),
-       RU = yU(286),
-       DU = yU(295),
-       VU = yU(21),
-       kU = yU(4308),
-       MU = yU(811),
-       ZU = yU(5883),
-       nU = yU(4441),
-       TU = yU(4470),
-       hU = yU(99),
-       PU = yU(142),
-       pU = yU(384),
-       mU = yU(38),
-       CU = yU(376),
-       wU = yU(128),
-       KU = yU(757),
- ... (75 more removed lines; see GitHub link above)
+     var tU = FU(2863),
+       aU = FU(2873),
+       gU = FU(8294),
+       pU = FU(6279),
+       nU = FU(2871),
+       NU = FU(2869),
+       dU = FU(39068),
+       AU = FU(39077);
+     const oU = Reflect.apply,
+       WU = "undefined" === typeof Worker ? void 0 : Worker,
+       KU = WU?.prototype.postMessage,
+       xU = WU?.prototype.terminate,
+       LU = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
+       eU = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
+       bU = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
+       qU = function() {
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L312` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L30) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L312)

```diff
-           return UU()
+           return (0, pU.k)(WU, "Worker", !0) && (0, pU.k)(KU, "postMessage") && (0, pU.k)(xU, "terminate") && (0, pU.k)(bU, "buffer") && void 0 !== LU && void 0 !== eU
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L314` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L32) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L314)

```diff
-           return null
+           return !1
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L316-L401` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L34-L35) · [Before (L316-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L316-L401)

```diff
-       }((() => {
-         var oU, yU, qU, VU;
-         const kU = null !== (oU = null === (yU = UU.info) || void 0 === yU ? void 0 : yU.vendor) && void 0 !== oU ? oU : "";
-         return "windows" === (0, hU.getOperatingSystem)() && "" !== kU && "intel" !== (0, hU.normaliseGpuVendor)(kU) ? null : ((0, hU.seedGpuVendor)(kU), (0, FU.c)() ? "webgl_default" : dU((0, RU.g)(), (0, DU.h)(kU, null !== (qU = null === (VU = UU.info) || void 0 === VU ? void 0 … [truncated]
-       }))
-     }
- 
-     function XU() {
-       var UU;
-       return {
-         gpu: null !== (UU = navigator.gpu) && void 0 !== UU ? UU : null,
-         webgl2: QU.e,
-         webgl1: () => function(UU) {
-           let oU, yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU.d;
-           try {
-             oU = UU.getContext("webgl")
- ... (70 more removed lines; see GitHub link above)
+       }();
+     let CU = !1;
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L404-L433` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L38) · [Before (L404-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L404-L433)

```diff
-       let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, kU.n)("render") && "webgl1" === (0, kU.k)("renderer")) return "webgl1";
-       const oU = [() => new URLSearchParams(window.location.search).get(nU.d), () => mU.k.getItem(nU.e), () => {
-         const oU = localStorage.getItem(HU);
-         return null !== oU && UU && localStorage.removeItem(HU), "1" === oU ? "webgl2" : null
-       }];
-       for (const yU of oU) {
-         let UU = null;
-         try {
-           UU = cU(yU())
-         } catch {}
-         if (null !== UU) return UU
-       }
-       return null
-     }
- 
- ... (14 more removed lines; see GitHub link above)
+       return qU && !CU
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L435-L461` → after: `L40-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L40-L47) · [Before (L435-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L435-L461)

```diff
-     async function fU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XU();
-       const oU = await async function(UU) {
-         const oU = oo(UU),
-           {
-             source: yU
-           } = oU,
-           qU = !oU.asked,
-           RU = "gpu" in oU && oU.heldBack,
-           VU = function(UU) {
-             let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             return RU && !iU(UU) ? {
-               reason: "webgl_holdback",
-               adapter: null,
-               source: yU
-             } : {
- ... (11 more removed lines; see GitHub link above)
+     class iU {
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (vU()) try {
+           this.worker = GU(), oU(LU, this.worker, ["error", () => {
+             this.failed = !0
+           }])
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L463` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L49) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L463)

```diff
-           return VU("adapter_error")
+           this.stop()
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L553-L579` → after: `L52-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L52-L55) · [Before (L553-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L553-L579)

```diff
-     }
- 
-     function yo() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           ...XU(),
-           override: () => EU(!1)
-         },
-         oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hU.isWebKit,
-         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gU;
-       try {
-         if (!oU()) return !1;
-         const qU = oo(UU);
-         if (!("gpu" in qU) || qU.heldBack) return !1;
-         const RU = "default" === qU.source ? dU(yU(), "apple", PU.siteUsed) : null;
-         return null === RU || !UU.gpuClassOnWebGl(RU)
-       } catch (qU) {
- ... (11 more removed lines; see GitHub link above)
+       take() {
+         const UU = this.worker;
+         if (this.worker = null, null !== UU && this.failed) throw oU(xU, UU, []), new Error("it did not run");
+         return UU
```

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L581-L597` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L57-L59) · [Before (L581-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L581-L597)

```diff
-     }
-     async function Do(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XU().gpu,
-         qU = arguments.length > 3 ? arguments[3] : void 0;
-       if ("webgpu" !== UU.backend) return !1;
-       const RU = po(UU, oU, "indirectDraws", "off", "on");
-       if (null !== RU) return RU;
-       if (null !== UU.adapter && (0, wU.F)(UU.adapter, qU)) return !0;
-       if (null === yU) return !1;
-       try {
-         var DU;
-         const UU = await (0, OU.i)(yU.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async UU => (null !== UU && await (0, sU.d)(UU), UU))), Jo, `the low-power requestAdapter didn't settle in ${Jo/1e3} s`);
-         return (0, wU.F)(null !== (DU = null === UU || void 0 === UU ? void 0 : UU.info) && void 0 !== DU ? DU : {}, qU)
-       } catch (VU) {
- ... (1 more removed lines; see GitHub link above)
+       stop() {
+         const UU = this.worker;
+         this.worker = null, null !== UU && oU(xU, UU, [])
```

#### 12. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L600-L658` → after: `L62-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L62-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L62-L66) · [Before (L600-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L600-L658)

```diff
- 
-     function Vo(UU, oU, yU) {
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, hU.pageOperatingSystem)();
-       if ("webgpu" !== UU.backend) return !1;
-       const RU = po(UU, oU, "terrainFetch", "texture", "storage");
-       return null !== RU ? RU : null !== UU.adapter && ((0, wU.v)(UU.adapter, yU) || (0, wU.s)(UU.adapter, qU))
-     }
- 
-     function ko(UU, oU) {
-       if ("webgpu" !== UU.backend) return !1;
-       const yU = po(UU, oU, "skyOrder", "early", "last");
-       return null !== yU ? yU : null !== UU.adapter && (0, DU.h)(UU.adapter.vendor, UU.adapter.architecture) === LU
-     }
- 
-     function Mo(UU, oU) {
-       if ("webgpu" !== UU.backend) return !1;
- ... (43 more removed lines; see GitHub link above)
+     class sU {
+       decoded;
+       worker;
+       reject;
+       constructor(UU, uU, FU, tU, gU) {
```

#### 13. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L660-L668` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L68-L70) · [Before (L660-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L660-L668)

```diff
-           const qU = "start_failed" === UU || "pipeline_failed" === UU,
-             RU = (0, AU.k)(UU, yU),
-             DU = oU.turnOffWebGpuAfterDeviceLoss(qU ? "visible" : (0, CU.o)((0, pU.k)()), qU, RU);
-           return qo && (0, MU.s)("webgpuLoss"), oU.isWebGpuOffAfterLoss() && "webgpu" === cU(mU.k.getItem(nU.e)) && mU.k.removeItem(nU.e), (0, kU.n)("webgpuloss") && (0, ZU.d)((oU => {
-             var yU;
-             oU.noteWebGpuLoss("wasm", DU ? UU : `${UU}, which storage didn't keep`, null !== (yU = RU.message) && void 0 !== yU ? yU : null)
-           })), DU
-         } catch {
-           return !1
+           this.worker = gU?.take() ?? GU()
+         } catch (dU) {
+           throw CU = !0, new Error(`The zstd decoder's worker did not start: ${(0,nU.h)(dU)}`)
```

#### 14. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L670-L684` → after: `L72-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L72-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L72-L97) · [Before (L670-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L670-L684)

```diff
-       }(UU, VU.e, yU) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
-     }
-     const wo = "framePacing";
- 
-     function Ko(UU, oU) {
-       const yU = Po("webgpu" === (null === oU || void 0 === oU ? void 0 : oU.backend) ? oU : null, UU, wo, (UU => /^\d{1,9}$/.test(UU)));
-       return null === yU ? void 0 : Number(yU)
-     }
- 
-     function Fo() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === cU(new URLSearchParams(UU).get(nU.d))
-       } catch {
-         return !1
+         const pU = this.worker;
+         this.decoded = (0, aU.h)(((uU, aU) => {
+           this.reject = aU;
+           const gU = (UU, uU) => {
+             oU(LU, pU, [UU, uU])
+           };
+           gU("message", (UU => {
+             tU();
+             try {
+               const tU = oU(eU, UU, []);
+               if (!0 === tU) uU();
+               else {
+                 if ("string" === typeof tU) throw tU.startsWith(nU.e) && (CU = !0), new Error(tU);
+                 FU(tU, oU(NU.x, tU, []))
+               }
+             } catch (dU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L686-L727` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L99-L100) · [Before (L686-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L686-L727)

```diff
-     }
- 
-     function eo(UU) {
-       return !!so(UU) || UU instanceof Error && !(UU instanceof WebAssembly.RuntimeError) && UU.message.startsWith(`${rU.o.RenderSurfaceUnusable}:`)
-     }
- 
-     function so(UU) {
-       const {
-         name: oU,
-         message: yU
-       } = null !== UU && void 0 !== UU ? UU : {};
-       return "InvalidStateError" === oU && "string" === typeof yU && yU.startsWith("GPUDevice.")
-     }
- 
-     function ro(UU) {
-       const oU = UU;
- ... (26 more removed lines; see GitHub link above)
+       push(UU) {
+         oU(KU, this.worker, [UU, [oU(bU, UU, [])]])
```

#### 16. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L729-L3629` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L102-L103) · [Before (L729-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L729-L3629)

```diff
-     }
- 
-     function Ao(UU) {
-       try {
-         UU.free()
-       } catch {}
-     }
-   },
-   39021: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => qU
-     });
-     const qU = {
-       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
-       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
-       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
- ... (2885 more removed lines; see GitHub link above)
+       end() {
+         oU(KU, this.worker, [null])
```

#### 17. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3631-L3671` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L105-L106) · [Before (L3631-L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3631-L3671)

```diff
-       couldntRunInJoinedGame() {
-         return this.couldntRun
-       }
-       playable() {
-         if (this.joined && !this.playing)
-           if (this.playing = !0, this.failedWhileJoining) this.fail(pU);
-           else {
-             null !== this.couldntRun ? this.notify(DU.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
-             for (const [UU, oU] of this.fallbackPolicies) oU.has(this.policy) && this.notifyFallback(UU)
-           }
-       }
-       leave() {
-         this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
-       }
-       coreErrors(UU) {
-         for (const {
- ... (25 more removed lines; see GitHub link above)
+       markWorkerFailed() {
+         CU = !0
```

#### 18. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3674-L3822` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L109) · [Before (L3674-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3674-L3822)

```diff
-         this.leave(), this.deps.failInGame(UU)
-       }
-       notifyFallback(UU) {
-         this.notified.has(UU) || (this.notified.add(UU), this.notify(DU.h[UU].notice))
-       }
-       notify(UU, oU) {
-         const yU = this.game;
-         this.deps.notify(UU, (() => yU === this.game && this.joined), oU)
-       }
-       handOver() {
-         var UU;
-         const {
-           core: oU
-         } = this.deps;
-         null !== oU && "active" === (null === (UU = this.loaded) || void 0 === UU ? void 0 : UU.status) && (ZU(oU, {
-           ...this.loaded.pack,
- ... (133 more removed lines; see GitHub link above)
+         this.reject(UU), this.terminate()
```

#### 19. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3824-L3831` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L111-L112) · [Before (L3824-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3824-L3831)

```diff
-       const RU = await createImageBitmap(qU, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none"
-       });
-       try {
-         return hU(RU)
-       } finally {
-         RU.close()
+       terminate() {
+         oU(xU, this.worker, [])
```

#### 20. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3836-L3854` → after: `L116-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L116-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L116-L121) · [Before (L3836-L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3836-L3854)

```diff
-     function hU(UU) {
-       const {
-         width: oU,
-         height: yU
-       } = UU, RU = Math.max(1, Math.min(yU, TU)), DU = (0, qU.f)(oU, RU, {
-         willReadFrequently: !0
-       });
-       if (!DU) throw new Error("no 2D context to read the texture back");
-       DU.globalCompositeOperation = "copy";
-       const VU = new Uint8Array(oU * yU * 4);
-       for (let qU = 0; qU < yU; qU += RU) {
-         const kU = Math.min(RU, yU - qU);
-         DU.drawImage(UU, 0, qU, oU, kU, 0, 0, oU, kU), VU.set(DU.getImageData(0, 0, oU, kU).data, qU * oU * 4)
-       }
-       return {
-         width: oU,
- ... (3 more removed lines; see GitHub link above)
+     function GU() {
+       if (globalThis.Worker !== WU) throw new Error("Worker is not the one the page loaded with");
+       return new Worker(new URL(FU.p + FU.u(87), FU.b), {
+         name: "wasmZstdDecoder",
+         type: "module"
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3856-L3875` → after: `L123-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L123-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L123-L160) · [Before (L3856-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3856-L3875)

```diff
-     async function PU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU;
-       const qU = [],
-         RU = await Promise.all(UU.map((async UU => {
-           var RU, VU;
-           const kU = null !== (RU = null === (VU = oU.decoded) || void 0 === VU ? void 0 : VU.call(oU, UU)) && void 0 !== RU ? RU : null,
-             ZU = null === kU ? function(UU, oU) {
-               if (UU.startsWith(DU)) {
-                 var yU;
-                 const qU = MU(UU);
-                 return null === qU ? null : null !== (yU = oU.atlasSheets[qU]) && void 0 !== yU ? yU : null
-               }
-               return oU.texture(UU)
-             }(UU, oU) : null,
-             nU = null !== kU && void 0 !== kU ? kU : null === ZU ? null : yU(ZU);
-           if (null === nU) return qU.push({
- ... (4 more removed lines; see GitHub link above)
+     const PU = Reflect.apply,
+       hU = ArrayBuffer,
+       EU = "undefined" === typeof Response ? void 0 : Response,
+       yU = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
+       cU = function() {
+         let UU;
+         void 0 !== yU && new yU({
+           __proto__: null,
+           start(uU) {
+             const {
+               enqueue: FU,
+               close: tU,
+               error: aU
+             } = Object.getPrototypeOf(uU);
+             UU = {
+               enqueue: FU,
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3877-L3878` → after: `L162-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L162-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L162-L177) · [Before (L3877-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3877-L3878)

```diff
-             const oU = await nU;
-             if (oU.pixels.byteLength !== oU.width * oU.height * 4) throw new Error(`decoded ${oU.pixels.byteLength} bytes for ${oU.width}x${oU.height} texels`);
+             let UU;
+             const uU = new yU({
+                 __proto__: null,
+                 start(uU) {
+                   UU = uU
+                 }
+               }, {
+                 __proto__: null
+               }),
+               FU = new EU(uU, {
+                 __proto__: null,
+                 headers: {
+                   __proto__: null,
+                   "Content-Type": "application/wasm"
+                 }
+               });
```

#### 23. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3880-L3881` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L179-L180) · [Before (L3880-L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3880-L3881)

```diff
-               name: UU,
-               texture: oU
+               controller: UU,
+               compiled: (0, NU.V)((0, NU.D)((0, NU.kb)(FU)))
```

#### 24. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3884-L3946` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L183) · [Before (L3884-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3884-L3946)

```diff
-             return qU.push({
-               name: UU,
-               url: ZU,
-               error: TU
-             }), null
-           }
-         }))),
-         VU = RU.filter((UU => null !== UU)),
-         kU = new Uint32Array(2 * VU.length);
-       VU.forEach(((UU, oU) => {
-         let {
-           texture: yU
-         } = UU;
-         kU[2 * oU] = yU.width, kU[2 * oU + 1] = yU.height
-       }));
-       return {
- ... (47 more removed lines; see GitHub link above)
+             throw new Error(`${UU} could not be streamed into a compile: ${(0,nU.h)(uU)}`)
```

#### 25. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3948-L3959` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L185-L194) · [Before (L3948-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3948-L3959)

```diff
-         })
-       }
-       restore(UU) {
-         var oU;
-         const yU = this.current;
-         if (null === yU) return Promise.resolve(null);
-         if ((null === (oU = this.restoring) || void 0 === oU ? void 0 : oU.mine) === yU.mine) return this.restoring.done;
-         const qU = {
-           mine: yU.mine,
-           done: this.restoreLanded(yU, UU).finally((() => {
-             this.restoring === qU && (this.restoring = null)
-           }))
+         }(UU),
+         {
+           enqueue: KU,
+           close: xU,
+           error: LU
+         } = cU,
+         eU = UU => {
+           try {
+             PU(LU, oU, [UU])
+           } catch {}
```

#### 26. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3961-L3983` → after: `L196-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L196-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L196-L209) · [Before (L3961-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3961-L3983)

```diff
-         return this.restoring = qU, qU.done
-       }
-       async restoreLanded(UU, oU) {
-         const yU = () => this.landed !== UU.mine,
-           {
-             TT: qU
-           } = UU;
-         if (null !== qU) return this.stopped() ? null : this.core.setTerrainTextures(qU.names, qU.textures, qU.sizes);
-         let RU = oU;
-         for (let DU = 0;; DU++) {
-           const oU = this.retryMs.at(DU),
-             qU = {
-               allOrNothingExcept: void 0 === oU ? void 0 : UU.failed
-             },
-             VU = await this.loadAndHandOver(UU.sources, UU.load, RU, yU, qU);
-           if (!1 !== VU || void 0 === oU || this.stopped()) return VU;
- ... (7 more removed lines; see GitHub link above)
+       let bU = 0;
+       const qU = (FU, tU) => {
+         if (bU + tU > uU) throw new Error(`${UU} decoded past its module's ${uU} bytes`);
+         PU(NU.cb, new NU.n(AU), [new NU.n(FU), bU]);
+         try {
+           PU(KU, oU, [new NU.n(AU, bU, tU)])
+         } catch {}
+         bU += tU
+       };
+       let CU, vU;
+       try {
+         CU = new sU(UU, uU, qU, tU, dU)
+       } catch (JU) {
+         throw eU(JU), JU
```

#### 27. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3985-L3991` → after: `L211-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L211-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L211-L221) · [Before (L3985-L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3985-L3991)

```diff
-       async loadAndHandOver(UU, oU, yU, qU) {
-         let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const DU = this.core.terrainTextureNames();
-         var VU;
-         if (0 === DU.length) return null === (VU = RU.onTaken) || void 0 === VU || VU.call(RU, null, new Set), !0;
-         let kU, ZU;
+       const iU = UU => {
+         CU.fail(UU), void 0 !== vU && SU(vU)
+       };
+       let GU = !1;
+       FU.addEventListener("abort", (() => {
+         GU && CU.markWorkerFailed(), iU(new Error(`${UU} stalled`))
+       }), {
+         once: !0
+       }), (0, aU.r)(WU, (() => {}), iU);
+       try {
+         let pU;
```

#### 28. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3993` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L223-L225) · [Before (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3993)

```diff
-           kU = await UU(), ZU = await PU(DU, kU, oU.decode)
+           pU = await fetch(UU, {
+             signal: FU
+           })
```

#### 29. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3995-L3999` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L227) · [Before (L3995-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L3995-L3999)

```diff
-           return qU() ? null : (yU({
-             name: null,
-             url: null,
-             error: CU
-           }), !1)
+           throw new Error(`Fetching ${UU} failed: ${(0,nU.h)(JU)}`)
```

#### 30. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4016-L4036` → after: `L230-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L230-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L230-L237) · [Before (L4016-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L4016-L4036)

```diff
-           handOver: TU
-         } = ZU, hU = function(UU) {
-           return UU.textures.reduce(((UU, oU) => UU + oU.byteLength), 0)
-         }(TU) < this.keepBelow, pU = this.core.setTerrainTextures(TU.names, TU.textures, TU.sizes, hU ? void 0 : () => {
-           !async function(UU, oU) {
-             await oU;
-             for (const {
-                 buffer: qU
-               }
-               of UU) {
-               const UU = qU;
-               var yU;
-               if (!UU.detached) null === (yU = UU.transfer) || void 0 === yU || yU.call(UU, 0)
-             }
-           }(TU.textures, kU.heldUntil)
-         });
- ... (5 more removed lines; see GitHub link above)
+           ok: dU,
+           status: AU,
+           body: oU
+         } = function(UU, uU) {
+           try {
+             const {
+               ok: UU,
+               status: FU
```

#### 31. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4038-L4040` → after: `L239-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L239-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L239-L263) · [Before (L4038-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L4038-L4040)

```diff
-             return null === oU ? [] : [oU]
-           })));
-           null === (mU = RU.onTaken) || void 0 === mU || mU.call(RU, hU ? TU : null, UU)
+             return {
+               ok: UU,
+               status: FU,
+               body: PU(NU._, uU, [])
+             }
+           } catch {
+             throw new Error(`${UU} came in a response a page script made`)
+           }
+         }(UU, pU);
+         if (!dU) throw new Error(`Fetching ${UU} failed: HTTP ${AU}`);
+         tU();
+         const WU = PU(NU.P, oU, []);
+         vU = WU;
+         const KU = () => {
+           SU(WU)
+         };
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4042-L4081` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L265) · [Before (L4042-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L4042-L4081)

```diff
-         return pU
-       }
-     }
-   },
-   36369: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => ZU,
-       e: () => TU,
-       i: () => nU
-     });
-     var qU = yU(295),
-       RU = yU(99),
-       DU = yU(138),
-       VU = yU(134),
-       kU = yU(757);
-     const MU = new Set(["mali_bifrost"]);
- ... (24 more removed lines; see GitHub link above)
+         if (GU = !0, CU.end(), await CU.decoded, gU(), bU !== uU) throw new Error(`${UU} ended before its module did`)
```

#### 33. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4083` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L267) · [Before (L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L4083)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", oU), !1
+         throw eU(JU), iU(JU), JU
```

#### 34. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4097` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/159.js#L281-L283) · [Before (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/159.js#L4097)

```diff
-       return UU.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+       try {
+         (0, NU.V)(UU.cancel())
+       } catch {}
```
