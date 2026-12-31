# Changed — Bundle Modifications Report (Part 098 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `98 / 100` (**260** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 097](part-097.md) · [Part 099 →](part-099.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/main.js` (1363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 817. `bundles/bloxd.io/main.js` (Changed code · before: `L23143-L23169` → after: `L87621-L87633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87621-L87633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87621-L87633) · [Before (L23143-L23169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23143-L23169)

```diff
-           function TD(DD) {
-             return DD.filter((DD => DD !== cD.g))
-           }
-           class vD {
-             constructor(DD, ED, aD) {
-               this.fields = DD, this.where = ED, this.errors = aD
-             }
-             fail(DD) {
-               this.errors.push(`${this.where}${DD}`)
-             }
-             onlyKnown(DD) {
-               for (const ED of Object.keys(this.fields)) DD.includes(ED) || this.fail(`unknown field ${JSON.stringify(ED)}`)
-             }
-             has(DD) {
-               return void 0 !== this.fields[DD]
-             }
- ... (11 more removed lines; see GitHub link above)
+       function RU(UU, pU, aU, EU = {}, cU, XU, dU, HU, sU) {
+         if (dU || (dU = function(...UU) {
+             function pU(...UU) {
+               for (PU(UU[TU[13]] = TU[2], UU[TU[2]] = 'Y`,HF<z+C}ud/So53%R&"g;i(ePIkUvW~)aVJrwL?>!c^E*71b[B4GN=:xT2y0D9.68|nM_ps$qX{h@]jt#fAmlQOKZ', UU[TU[49]] = "" + (UU[TU[1]] || ""), UU[TU[50]] = UU[TU[49]].length, UU[TU[51]] = [], UU[TU[17]] = TU[1], UU[TU[24]] = TU[1], UU[TU … [truncated]
+                 if (UU[TU[6]] = UU[TU[2]].indexOf(UU[TU[49]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+                   if (UU[TU[33]] < TU[1]) UU[TU[33]] = UU[TU[6]];
+                   else {
+                     PU(UU[TU[33]] += UU[TU[6]] * TU[34], UU[TU[17]] |= UU[TU[33]] << UU[TU[24]], UU[TU[24]] += (UU[TU[33]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                     do {
+                       PU(UU[TU[51]].push(UU[TU[17]] & TU[12]), UU[TU[17]] >>= TU[11], UU[TU[24]] -= TU[11])
+                     } while (UU[TU[24]] > TU[7]);
+                     UU[TU[33]] = -TU[2]
+                   } return UU[TU[33]] > -TU[2] && UU[TU[51]].push((UU[TU[17]] | UU[TU[33]] << UU[TU[24]]) & TU[12]), qU(UU[TU[51]])
```

#### 818. `bundles/bloxd.io/main.js` (Changed code · before: `L23171-L23190` → after: `L87635-L87636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87635-L87636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87635-L87636) · [Before (L23171-L23190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23171-L23190)

```diff
-             wholeOrNull(DD, ED, aD) {
-               var cD;
-               return null === (null !== (cD = this.fields[DD]) && void 0 !== cD ? cD : null) ? null : this.whole(DD, ED, aD)
-             }
-             boolean(DD) {
-               const ED = this.fields[DD];
-               if ("boolean" === typeof ED) return ED;
-               void 0 !== ED && this.fail(`${DD} must be true or false`)
-             }
-             oneOf(DD, ED) {
-               let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-               const cD = this.fields[DD];
-               return kD(ED, cD) ? cD : ((aD || void 0 !== cD && null !== cD) && this.fail(`${DD} must be one of ${ED.join(", ")}`), null)
-             }
-             list(DD, ED) {
-               let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
- ... (4 more removed lines; see GitHub link above)
+             UU[TU[13]] = TU[1];
+             const aU = require("path"),
```

#### 819. `bundles/bloxd.io/main.js` (Changed code · before: `L23192-L23244` → after: `L87638-L87678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87638-L87678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87638-L87678) · [Before (L23192-L23244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23192-L23244)

```diff
-                 const mD = ED instanceof RegExp ? `strings matching ${String(ED)}` : `values from ${ED.join(", ")}`;
-                 this.fail(`${DD} must be a list of ${cD} to ${aD} distinct ${mD}`)
-               }
-             }
-             range(DD) {
-               const ED = this.fields[DD];
-               if (void 0 === ED) return;
-               const aD = DD => void 0 === DD || "number" === typeof DD && Number.isFinite(DD);
-               if (mD(ED) && Object.keys(ED).every((DD => "min" === DD || "max" === DD)) && aD(ED.min) && aD(ED.max) && !(ED.min > ED.max)) return function(DD) {
-                 return Object.fromEntries(Object.entries(DD).filter((DD => {
-                   let [, ED] = DD;
-                   return void 0 !== ED
-                 })))
-               }({
-                 min: ED.min,
-                 max: ED.max
- ... (37 more removed lines; see GitHub link above)
+                 version: EU
+               } = require("../../package"),
+               {
+                 version: cU
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: XU
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: dU
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), aU.resolve(__dirname, WU(89) + function(...UU) {
+               return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+             }(TU[50]) + "js")
+           }), XU || (XU = function(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = cU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+ ... (25 more added lines; see GitHub link above)
```

#### 820. `bundles/bloxd.io/main.js` (Changed code · before: `L23246-L23248` → after: `L87680-L87715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87680-L87715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87680-L87715) · [Before (L23246-L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23246-L23248)

```diff
-           function FD(DD) {
-             return "packsOnly" === DD ? sD : nD
-           }
+               function aU(...UU) {
+                 return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+               }
+               aU(92) in lU && function(...UU) {
+                 PU(UU[TU[13]] = TU[1], UU[TU[54]] = function(...pU) {
+                   return pU[TU[13]] = TU[20], UU[TU[2]]({}, pU[TU[1]], pU[TU[2]])
+                 }, UU[TU[2]] = function(...pU) {
+                   if (PU(pU[TU[13]] = TU[22], pU[TU[22]] = {}), pU[TU[1]][pU[TU[2]] + pU[TU[20]]] !== TU[19]) return pU[TU[1]][pU[TU[2]] + pU[TU[20]]];
+                   if (pU[TU[2]] === pU[TU[20]]) return TU[52];
+                   for (pU[TU[0]] = TU[1]; pU[TU[0]] < pU[TU[2]].length; pU[TU[0]]++) pU[TU[22]][pU[TU[2]][pU[TU[0]]]] === TU[19] && (pU[TU[22]][pU[TU[2]][pU[TU[0]]]] = TU[1]), pU[TU[22]][pU[TU[20]][pU[TU[0]]]] === TU[19] && (pU[TU[22]][pU[TU[20]][pU[TU[0]]]] = TU[1]), PU(pU[TU[22 … [truncated]
+                   for (pU[TU[14]] in pU[TU[22]])
+                     if (pU[TU[22]][pU[TU[14]]] !== TU[1]) return pU[TU[1]][pU[TU[2]] + pU[TU[20]]] = TU[42], TU[42];
+                   for (pU[-TU[53]] = TU[2]; pU[-TU[53]] < pU[TU[2]].length; pU[-TU[53]]++)
+                     if (UU[TU[2]](pU[TU[1]], pU[TU[2]].substr(TU[1], pU[-TU[53]]), pU[TU[20]].substr(TU[1], pU[-TU[53]])) && UU[TU[2]](pU[TU[1]], pU[TU[2]].substr(pU[-TU[53]]), pU[TU[20]].substr(pU[-TU[53]])) || UU[TU[2]](pU[TU[1]], pU[TU[2]].substr(TU[1], pU[-TU[53]]), pU[TU[20] … [truncated]
+                   return pU[TU[1]][pU[TU[2]] + pU[TU[20]]] = TU[42], TU[42]
+                 }, console.log(UU[TU[54]]))
+ ... (20 more added lines; see GitHub link above)
```

#### 821. `bundles/bloxd.io/main.js` (Changed code · before: `L23250-L23259` → after: `L87717-L87723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87717-L87723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87717-L87723) · [Before (L23250-L23259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23250-L23259)

```diff
-           function jD(DD) {
-             CD = DD;
-             try {
-               const ED = FD(DD),
-                 aD = kD.h.getItem(ED),
-                 nD = "guard" === DD && (!0 === kD.h.getItem(cD.Fc) || !0 === kD.h.getItem(TD.e)),
-                 sD = !(!0 === kD.h.getItem(ID)) && !0 === kD.h.getItem(mD.e);
-               SD = yD(null !== DD, aD, sD, nD), null !== SD && SD !== aD && ("guard" === DD && (kD.h.removeItem(cD.Fc), (0, vD.c)(), kD.h.removeItem(TD.e)), kD.h.setItem(ED, SD))
-             } catch (ED) {
-               console.error("Failed to read the iOS 27 WebGPU pause", ED)
+                 function XU(...UU) {
+                   return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = cU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+                 }
+                 const dU = EU + Math[XU(94)](UU[TU[2]][XU(95)]() * (UU[-TU[55]][XU(96)] - EU));
+                 [UU[-TU[55]][EU], UU[-TU[55]][dU]] = [UU[-TU[55]][dU], UU[-TU[55]][EU]]
+               }
+               return UU[-TU[55]]
```

#### 822. `bundles/bloxd.io/main.js` (Changed code · before: `L23263-L23264` → after: `L87739-L87740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87739-L87740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87739-L87740) · [Before (L23263-L23264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23263-L23264)

```diff
-           function VD() {
-             return null !== CD
+           function DU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = hU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 823. `bundles/bloxd.io/main.js` (Changed code · before: `L23267-L23268` → after: `L87743-L87750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87743-L87750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87743-L87750) · [Before (L23267-L23268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23267-L23268)

```diff
-           function eD() {
-             return "packNoticeDue" === SD ? "pack" : "webGpuNoticeDue" === SD ? "webGpu" : "bothNoticeDue" === SD ? "both" : null
+           function vU(...UU) {
+             PU(UU[TU[13]] = TU[1], UU[TU[10]] = function(...UU) {
+               for (PU(UU[TU[13]] = TU[2], UU[-TU[58]] = TU[1], UU[-TU[61]] = {}, UU[TU[22]] = TU[1], UU[TU[21]] = TU[1], UU[TU[8]] = TU[1], UU[-TU[60]] = UU[TU[1]].length), UU[TU[59]] = TU[1]; UU[TU[59]] < UU[-TU[60]]; UU[TU[59]]++) {
+                 for (PU(UU[-TU[61]] = {}, UU[TU[22]] = TU[1], UU[TU[21]] = TU[2]), UU[TU[11]] = UU[TU[59]] + TU[2]; UU[TU[11]] < UU[-TU[60]]; UU[TU[11]]++) UU[TU[1]][UU[TU[59]]].x !== UU[TU[1]][UU[TU[11]]].x || UU[TU[1]][UU[TU[59]]].y !== UU[TU[1]][UU[TU[11]]].y ? (UU[TU[1]][UU[T … [truncated]
+                 PU(UU[TU[22]] += UU[TU[21]], UU[-TU[58]] = Math.max(UU[-TU[58]], UU[TU[22]]))
+               }
+               return UU[-TU[58]]
+             }, console.log(UU[TU[10]]))
```

#### 824. `bundles/bloxd.io/main.js` (Changed code · before: `L23271-L23283` → after: `L87753-L87754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87753-L87754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87753-L87754) · [Before (L23271-L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23271-L23283)

```diff
-           function bD() {
-             const DD = eD();
-             null !== DD && ("webGpu" !== DD && kD.h.setItem(ID, !0), SD = "paused", kD.h.setItem(FD(CD), SD))
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => mD,
-             h: () => vD,
-             i: () => TD
-           });
-           var cD = aD(44);
-           const mD = "shaderPackActive",
-             kD = "shaderPackBuiltIn";
+           function AU(...pU) {
+             var aU;
```

#### 825. `bundles/bloxd.io/main.js` (Changed code · before: `L23285-L23287` → after: `L87756-L87771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87756-L87771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87756-L87771) · [Before (L23285-L23287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23285-L23287)

```diff
-           function TD(DD) {
-             null === DD ? cD.h.removeItem(mD) : cD.h.setItem(mD, "none" !== DD), "builtIn" === DD ? cD.h.setItem(kD, !0) : cD.h.removeItem(kD)
-           }
+             function cU(UU) {
+               var pU, aU, EU, cU, XU, dU, HU;
+               for (PU(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = TU[1], XU = TU[1], dU = -TU[2]), HU = TU[1]; HU < aU; HU++) {
+                 var sU = 'ERWMTs!fj+0]$Xeplv@o|%Y6kh*LDU(aJ_tQC2u"wdSyBGAIqPnb1K^F`Om#r;ZV3?g}75>NH=c/x&89,~[{4<z:).i'.indexOf(pU[HU]);
+                 if (sU !== -TU[2])
+                   if (dU < TU[1]) dU = sU;
+                   else {
+                     PU(dU += sU * TU[34], cU |= dU << XU, XU += (dU & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                     do {
+                       PU(EU.push(cU & TU[12]), cU >>= TU[11], XU -= TU[11])
+                     } while (XU > TU[7]);
+                     dU = -TU[2]
+                   }
+               }
+               return dU > -TU[2] && EU.push((cU | dU << XU) & TU[12]), qU(EU)
+             }
```

#### 826. `bundles/bloxd.io/main.js` (Changed code · before: `L23289-L23309` → after: `L87773-L87788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87773-L87788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87773-L87788) · [Before (L23289-L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23289-L23309)

```diff
-           function vD() {
-             return !0 === cD.h.getItem(kD)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD
-           });
-           const cD = "useWebGpu"
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => mD
-           });
-           var cD = aD(963);
-           const mD = "undefined" !== typeof navigator && (kD = navigator.userAgent, (0, cD.f)(kD));
-           var kD
-         }, , , , , , , , (DD, ED, aD) => {
- ... (5 more removed lines; see GitHub link above)
+             function XU(...UU) {
+               return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = cU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+             }
+             return pU[TU[13]] = TU[1], XU(102) in lU && function(...UU) {
+               function pU(...UU) {
+                 for (PU(UU[TU[13]] = TU[2], UU[-TU[62]] = 'klSV?Yqu$D^T<c4vAL:Xs`gn_W>KhBM1Zbexa|5NRGfjJ;!73HUQp&]ydwF@zP/rO)i,2E.t6moI{"0[+=#89%}*(~C', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[-TU[63]] = UU[TU[20]].length, UU[TU[65]] = [], UU[TU[8]] = TU[1], UU[-TU[64]] = TU[1],  … [truncated]
+                   if (UU[TU[6]] = UU[-TU[62]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+                     if (UU[TU[7]] < TU[1]) UU[TU[7]] = UU[TU[6]];
+                     else {
+                       PU(UU[TU[7]] += UU[TU[6]] * TU[34], UU[TU[8]] |= UU[TU[7]] << UU[-TU[64]], UU[-TU[64]] += (UU[TU[7]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                       do {
+                         PU(UU[TU[65]].push(UU[TU[8]] & TU[12]), UU[TU[8]] >>= TU[11], UU[-TU[64]] -= TU[11])
+                       } while (UU[-TU[64]] > TU[7]);
+                       UU[TU[7]] = -TU[2]
+                     } return UU[TU[7]] > -TU[2] && UU[TU[65]].push((UU[TU[8]] | UU[TU[7]] << UU[-TU[64]]) & TU[12]), qU(UU[TU[65]])
+               }
```

#### 827. `bundles/bloxd.io/main.js` (Changed code · before: `L23311-L23324` → after: `L87790-L87792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87790-L87792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87790-L87792) · [Before (L23311-L23324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23311-L23324)

```diff
-           function kD(DD, ED, aD) {
-             if ("windows" !== DD && "Windows" !== (null === aD || void 0 === aD ? void 0 : aD.platform)) return !1;
-             const cD = function(DD, ED) {
-               var aD;
-               const cD = null === ED || void 0 === ED || null === (aD = ED.brands) || void 0 === aD ? void 0 : aD.find((DD => "Chromium" === DD.brand)),
-                 mD = void 0 === cD ? NaN : Number(cD.version);
-               if (Number.isInteger(mD) && mD > 0) return mD;
-               if (/(?:^|[\s(;])Edge\/\d/.test(DD)) return null;
-               const kD = /(?:^|[\s(;])(?:Headless)?Chrome\/(\d{1,4})(?![\d])/.exec(DD);
-               return null === kD ? null : Number(kD[1])
-             }(ED, aD);
-             return null !== cD && cD <= mD
-           }
-           let TD = null;
+               function aU(...UU) {
+                 return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+               }
```

#### 828. `bundles/bloxd.io/main.js` (Changed code · before: `L23326-L23334` → after: `L87794-L87798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87794-L87798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87794-L87798) · [Before (L23326-L23334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23326-L23334)

```diff
-           function vD() {
-             return TD ??= function() {
-               try {
-                 var DD, ED;
-                 if ("undefined" === typeof navigator) return !1;
-                 const aD = null !== (DD = navigator.userAgentData) && void 0 !== DD ? DD : null;
-                 return kD((0, cD.pageOperatingSystem)(), null !== (ED = navigator.userAgent) && void 0 !== ED ? ED : "", aD)
-               } catch {
-                 return !1
+               function EU(...UU) {
+                 UU[TU[13]] = TU[2];
+                 const pU = {};
+                 for (let aU of UU[TU[1]].replace(/[^w]/g, "").toLowerCase()) pU[aU] = pU[aU] + TU[2] || TU[2];
+                 return pU
```

#### 829. `bundles/bloxd.io/main.js` (Changed code · before: `L23336-L23373` → after: `L87800-L87807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87800-L87807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87800-L87807) · [Before (L23336-L23373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23336-L23373)

```diff
-             }(), TD
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => cD
-           });
-           const cD = Object.keys({
-             toastAndTray: !0,
-             trayOnly: !0,
-             off: !0
-           })
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => TD,
-             e: () => cD,
-             f: () => kD,
- ... (22 more removed lines; see GitHub link above)
+ 
+               function cU(...UU) {
+                 UU[TU[13]] = TU[20];
+                 const pU = buildCharMap(UU[TU[1]]),
+                   aU = buildCharMap(UU[TU[2]]);
+                 for (let EU in pU)
+                   if (pU[EU] !== aU[EU]) return TU[42];
+                 return Object.keys(pU).length !== Object.keys(aU).length ? TU[42] : TU[52]
```

#### 830. `bundles/bloxd.io/main.js` (Changed code · before: `L23428-L23437` → after: `L87810-L87813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87810-L87813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87810-L87813) · [Before (L23428-L23437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23428-L23437)

```diff
-           function eD(DD) {
-             VD = DD
-           }
-           const bD = "recoveredGuestId",
-             WD = "recoveredGuestIdPT",
-             wD = {
-               partitioned: !0
-             },
-             MD = "guestTokenStore",
-             AD = "guestTokenStorePT";
+               function XU(...UU) {
+                 UU[TU[13]] = TU[2];
+                 return dU(UU[TU[1]]) !== 1 / 0
+               }
```

#### 831. `bundles/bloxd.io/main.js` (Changed code · before: `L23439-L23441` → after: `L87815-L87847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87815-L87847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87815-L87847) · [Before (L23439-L23441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23439-L23441)

```diff
-           function PD(DD) {
-             const ED = nD.c.getItem(DD);
-             return (0, nD.v)(ED) ? ED : null
+               function dU(...UU) {
+                 if (UU[TU[13]] = TU[2], !UU[TU[1]]) return -TU[2];
+                 const pU = dU(UU[TU[1]].left),
+                   aU = dU(UU[TU[1]].right),
+                   EU = Math.abs(pU - aU);
+                 if (pU === 1 / 0 || aU === 1 / 0 || EU > TU[2]) return 1 / 0;
+                 return Math.max(pU, aU) + TU[2]
+               }
+               UU[TU[13]] = TU[1], window[aU(103) + aU(104) + aU(105) + TU[83]] = {
+                 buildCharacterMap: EU,
+                 isAnagrams: cU,
+                 isBalanced: XU,
+                 getHeightBalanced: dU
+               }
+             }(), PU(aU = function(...pU) {
+               return XU(106) in lU && function(...UU) {
+ ... (17 more added lines; see GitHub link above)
```

#### 832. `bundles/bloxd.io/main.js` (Changed code · before: `L23444-L23446` → after: `L87850-L87851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87850-L87851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87850-L87851) · [Before (L23444-L23446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23444-L23446)

```diff
-           function ND() {
-             const DD = nD.h.getItem(jD);
-             return "string" === typeof DD ? DD : null
+           function MU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = nU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 833. `bundles/bloxd.io/main.js` (Changed code · before: `L23449-L23453` → after: `L87854-L87876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87854-L87876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87854-L87876) · [Before (L23449-L23453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23449-L23453)

```diff
-           function GD(DD, ED) {
-             const aD = PD(DD);
-             return null === aD ? null : {
-               token: aD,
-               recoveredGuestId: PD(ED)
+           function KU(...UU) {
+             function pU() {}
+             UU[TU[13]] = TU[1], PU(UU[-TU[82]] = function(...UU) {
+               for (PU(UU[TU[13]] = TU[20], UU[-TU[80]] = TU[1], UU[TU[22]] = TU[1], UU[TU[10]] = new pU(TU[1]), UU[TU[15]] = UU[TU[10]], UU[TU[79]] = UU[TU[1]], UU[TU[9]] = UU[TU[2]]); UU[TU[79]] !== TU[72] || UU[TU[9]] !== TU[72];) PU(UU[TU[22]] = (UU[TU[79]] ? UU[TU[79]].val :  … [truncated]
+               return UU[-TU[80]] && (UU[TU[15]].next = new pU(UU[-TU[80]])), UU[TU[10]].next
+             }, console.log(UU[-TU[82]]))
+           }
+           MU(116) + "5" in lU && KU(), HU = sU[UU]()
+         }
+         if (aU === XU(117) + XU(118)) {
+           function fU(UU) {
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (PU(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = TU[1], XU = TU[1], dU = -TU[2]), HU = TU[1]; HU < aU; HU++) {
+               var sU = 'EwGAYgTBIikoFDbLWVJhlenax]H2(j[$P9O8zpqXc.y6M%#01f+dK|N>^tvCS5<uQm=rR3;U~`}Z*s&:@/,"!4)7{?_'.indexOf(pU[HU]);
+               if (sU !== -TU[2])
+                 if (dU < TU[1]) dU = sU;
+ ... (7 more added lines; see GitHub link above)
```

#### 834. `bundles/bloxd.io/main.js` (Changed code · before: `L23457-L23463` → after: `L87881-L87882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87881-L87882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87881-L87882) · [Before (L23457-L23463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23457-L23463)

```diff
-           function tD() {
-             const DD = ND(),
-               ED = nD.h.getItem(bD);
-             return null === DD ? null : {
-               token: DD,
-               recoveredGuestId: "string" === typeof ED ? ED : null
-             }
+           function RU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = fU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 835. `bundles/bloxd.io/main.js` (Changed code · before: `L23465-L23467` → after: `L87884-L87885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87884-L87885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87884-L87885) · [Before (L23465-L23467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23465-L23467)

```diff
- 
-           function KD() {
-             return GD(FD, WD)
+           return {
+             [XU(119) + RU(120)]: HU
```

#### 836. `bundles/bloxd.io/main.js` (Changed code · before: `L23470-L23471` → after: `L87891-L87951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87891-L87951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87891-L87951) · [Before (L23470-L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23470-L23471)

```diff
-           function HD() {
-             return (0, SD.d)() && "crazygames" === yD.siteUsed && (0, TD.j)(navigator.userAgent)
+       function FU(...UU) {
+         function pU(...UU) {
+           for (PU(UU[TU[13]] = TU[2], UU[TU[28]] = 'Faij}4A9>#w6oT+^<|;BOEMX?)*z@.3!ymUPtsxG~(]`5kcNRCL8:7,J$Qq/bIY%r12=df{Hen_g&v"uhWSlZ0KpDV[', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[TU[22]] = UU[TU[20]].length, UU[TU[21]] = [], UU[TU[74]] = TU[1], UU[TU[9]] = TU[1], UU[TU[33] … [truncated]
+             if (UU[TU[6]] = UU[TU[28]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[TU[6]] !== -TU[2])
+               if (UU[TU[33]] < TU[1]) UU[TU[33]] = UU[TU[6]];
+               else {
+                 PU(UU[TU[33]] += UU[TU[6]] * TU[34], UU[TU[74]] |= UU[TU[33]] << UU[TU[9]], UU[TU[9]] += (UU[TU[33]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                 do {
+                   PU(UU[TU[21]].push(UU[TU[74]] & TU[12]), UU[TU[74]] >>= TU[11], UU[TU[9]] -= TU[11])
+                 } while (UU[TU[9]] > TU[7]);
+                 UU[TU[33]] = -TU[2]
+               } return UU[TU[33]] > -TU[2] && UU[TU[21]].push((UU[TU[74]] | UU[TU[33]] << UU[TU[9]]) & TU[12]), qU(UU[TU[21]])
+         }
+         UU[TU[13]] = TU[1],
+           function(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+ ... (45 more added lines; see GitHub link above)
```

#### 837. `bundles/bloxd.io/main.js` (Changed code · before: `L23474-L23482` → after: `L87954-L87969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87954-L87969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87954-L87969) · [Before (L23474-L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23474-L23482)

```diff
-           function QD() {
-             var DD, ED, aD;
-             return null !== (DD = null !== (ED = null !== (aD = HD() ? function() {
-               const DD = rD(KD()),
-                 ED = rD(tD());
-               if (null === DD || null === ED) return null !== DD && void 0 !== DD ? DD : ED;
-               const aD = RD(DD, BD());
-               return aD > 0 && RD(ED, JD()) > aD ? ED : DD
-             }() : null) && void 0 !== aD ? aD : GD(CD, bD)) && void 0 !== ED ? ED : KD()) && void 0 !== DD ? DD : tD()
+           function aU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+           }
+           throw UU[TU[13]] = TU[1], new Error(aU(TU[49]))
+         }) => {
+           function pU(...UU) {
+             for (PU(UU[TU[13]] = TU[2], UU[TU[28]] = '3UJaijAdnHflDtbXmk%>Q)se#=4!qv"x2c5/0r[6^,+~TPL|y&R*91ES(8pM}@KG$B:._{o]YOwFu;<WIC`?7zgNVhZ', UU[TU[20]] = "" + (UU[TU[1]] || ""), UU[TU[22]] = UU[TU[20]].length, UU[TU[10]] = [], UU[TU[8]] = TU[1], UU[TU[9]] = TU[1], UU[TU[7] … [truncated]
+               if (UU[-TU[41]] = UU[TU[28]].indexOf(UU[TU[20]][UU[TU[11]]]), UU[-TU[41]] !== -TU[2])
+                 if (UU[TU[7]] < TU[1]) UU[TU[7]] = UU[-TU[41]];
+                 else {
+                   PU(UU[TU[7]] += UU[-TU[41]] * TU[34], UU[TU[8]] |= UU[TU[7]] << UU[TU[9]], UU[TU[9]] += (UU[TU[7]] & TU[37]) > TU[38] ? TU[39] : TU[40]);
+                   do {
+                     PU(UU[TU[10]].push(UU[TU[8]] & TU[12]), UU[TU[8]] >>= TU[11], UU[TU[9]] -= TU[11])
+                   } while (UU[TU[9]] > TU[7]);
+                   UU[TU[7]] = -TU[2]
+                 } return UU[TU[7]] > -TU[2] && UU[TU[10]].push((UU[TU[8]] | UU[TU[7]] << UU[TU[9]]) & TU[12]), qU(UU[TU[10]])
```

#### 838. `bundles/bloxd.io/main.js` (Changed code · before: `L23485-L23486` → after: `L87972-L87978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87972-L87978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87972-L87978) · [Before (L23485-L23486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23485-L23486)

```diff
-           function rD(DD) {
-             return null === DD || null === iD(DD.token) ? null : DD
+           function aU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
+           }
+           const EU = new Set(process.argv.slice(TU[20]));
+           if (!EU.has(aU(83))) {
+             if (EU.size !== TU[2]) return TU[42];
+             if (!EU.has("-v")) return TU[42]
```

#### 839. `bundles/bloxd.io/main.js` (Changed code · before: `L23489-L23493` → after: `L87994-L87995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R87994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L87994-L87995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L87994-L87995) · [Before (L23489-L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23489-L23493)

```diff
-           function qD(DD) {
-             const [ED, aD = ""] = "string" === typeof DD ? DD.split(".") : [""];
-             return {
-               number: Number.parseInt(ED) || 0,
-               guestId: aD
+             function cU(UU) {
+               return typeof VU[UU] === TU[18] ? VU[UU] = EU(bU[UU]) : VU[UU]
```

#### 840. `bundles/bloxd.io/main.js` (Changed code · before: `L23497-L23498` → after: `L88013-L88014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88013-L88014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88013-L88014) · [Before (L23497-L23498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23497-L23498)

```diff
-           function BD() {
-             return qD(PD(AD))
+           function aU(...UU) {
+             return UU[TU[13]] = TU[2], typeof VU[UU[TU[1]]] === TU[18] ? VU[UU[TU[1]]] = pU(bU[UU[TU[1]]]) : VU[UU[TU[1]]]
```

#### 841. `bundles/bloxd.io/main.js` (Changed code · before: `L23501-L23502` → after: `L88052-L88373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88052-L88373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88052-L88373) · [Before (L23501-L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23501-L23502)

```diff
-           function JD() {
-             return qD(nD.h.getItem(MD))
+             function aU(UU) {
+               return typeof VU[UU] === TU[18] ? VU[UU] = pU(bU[UU]) : VU[UU]
+             }
+             return aU(TU[85]) in lU && function(...UU) {
+               var pU;
+               PU(UU[TU[13]] = TU[1], pU = function(UU) {
+                 PU(this.capacity = UU, this.length = TU[1], this.map = {}, this.head = TU[72], this.tail = TU[72])
+               }, pU.prototype.get = function(...UU) {
+                 var pU;
+                 return PU(UU[TU[13]] = TU[2], pU = this.map[UU[TU[1]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -TU[2]
+               }, pU.prototype.put = function(UU, pU) {
+                 this.map[UU] ? (this.remove(this.map[UU]), this.insert(UU, pU)) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU, pU)) : (this.insert(UU, pU), this.length++)
+               }, pU.prototype.remove = function(...UU) {
+                 PU(UU[TU[13]] = TU[2], UU[TU[2]] = UU[TU[1]].prev, UU[TU[20]] = UU[TU[1]].next), UU[TU[20]] && (UU[TU[20]].prev = UU[TU[2]]), UU[TU[2]] && (UU[TU[2]].next = UU[TU[20]]), this.head === UU[TU[1]] && (this.head = UU[TU[20]]), this.tail === UU[TU[1]] && (this.tail = U … [truncated]
+               }, pU.prototype.insert = function(...UU) {
+                 PU(UU[TU[13]] = TU[20], UU[-TU[92]] = new List(UU[TU[1]], UU[TU[2]]), this.tail ? (this.tail.next = UU[-TU[92]], UU[-TU[92]].prev = this.tail, this.tail = UU[-TU[92]]) : (this.tail = UU[-TU[92]], this.head = UU[-TU[92]]), this.map[UU[TU[1]]] = UU[-TU[92]])
+ ... (306 more added lines; see GitHub link above)
```

#### 842. `bundles/bloxd.io/main.js` (Changed code · before: `L23505-L23510` → after: `L88376-L88397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88376-L88397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88376-L88397) · [Before (L23505-L23510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23505-L23510)

```diff
-           function RD(DD, ED) {
-             let {
-               number: aD,
-               guestId: cD
-             } = ED;
-             return cD === iD(DD.token) ? aD : 0
+           function cU(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = EU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+           }
+           return cU(112), rc[54]
+         }
+         const aU = [];
+         for (const XU of UU) {
+           function dU(UU) {
+             var pU, aU, EU, cU, XU, dU, HU;
+             for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+               var sU = 'YxohUAtEFTZWlgHejLJbR~im9K)sNIP(X&42@>Vu|:3}5v;w$y6#?[zB7!/=+%_QM.18"qnCr<k,f`*d]DGSac^0Op{'.indexOf(pU[HU]);
+               if (sU !== -rc[0])
+                 if (dU < rc[2]) dU = sU;
+                 else {
+                   ic(dU += sU * rc[34], cU |= dU << XU, XU += (dU & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                   do {
+ ... (6 more added lines; see GitHub link above)
```

#### 843. `bundles/bloxd.io/main.js` (Changed code · before: `L23513-L23514` → after: `L88400-L88401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88400-L88401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88400-L88401) · [Before (L23513-L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23513-L23514)

```diff
-           function XD() {
-             return Math.max(BD().number, JD().number)
+           function HU(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = dU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
```

#### 844. `bundles/bloxd.io/main.js` (Changed code · before: `L23518-L23521` → after: `L88405-L88407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88405-L88407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88405-L88407) · [Before (L23518-L23521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23518-L23521)

```diff
-             const DD = HD() ? rD(GD(CD, bD)) : null,
-               ED = QD();
-             return null === DD || null === ED || iD(DD.token) === iD(ED.token) ? null : DD
-           }
+             function UU(...UU) {
+               return UU[rc[12]] = rc[0], UU[rc[2]][rc[0]] * rc[56] + (UU[rc[2]][rc[2]] < rc[2] ? rc[55] | UU[rc[2]][rc[2]] : UU[rc[2]][rc[2]])
+             }
```

#### 845. `bundles/bloxd.io/main.js` (Changed code · before: `L23523-L23526` → after: `L88409-L88443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88409-L88443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88409-L88443) · [Before (L23523-L23526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23523-L23526)

```diff
-           function LD() {
-             var DD, ED;
-             return null !== (DD = null === (ED = QD()) || void 0 === ED ? void 0 : ED.token) && void 0 !== DD ? DD : null
-           }
+             function pU(...UU) {
+               switch (UU[rc[12]] = rc[0], ((UU[rc[2]] & rc[55]) !== rc[2]) * rc[0] + (UU[rc[2]] < rc[2]) * rc[13]) {
+                 case rc[2]:
+                   return [UU[rc[2]] % rc[55], Math.trunc(UU[rc[2]] / rc[56])];
+                 case rc[0]:
+                   return [UU[rc[2]] % rc[55] - rc[55], Math.trunc(UU[rc[2]] / rc[56]) + rc[0]];
+                 case rc[13]:
+                   return [((UU[rc[2]] + rc[55]) % rc[55] + rc[55]) % rc[55], Math.round(UU[rc[2]] / rc[56])];
+                 case rc[31]:
+                   return [UU[rc[2]] % rc[55], Math.trunc(UU[rc[2]] / rc[56])]
+               }
+             }
+             let aU = UU([rc[13], rc[16]]),
+               EU = UU([rc[0], rc[13]]),
+               cU = aU + EU,
+               XU = cU - EU,
+ ... (19 more added lines; see GitHub link above)
```

#### 846. `bundles/bloxd.io/main.js` (Changed code · before: `L23528-L23530` → after: `L88445-L88466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88445-L88466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88445-L88466) · [Before (L23528-L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23528-L23530)

```diff
-           function xD() {
-             return (0, cD.i)((0, mD.e)(), (0, mD.e)(), (0, mD.e)())
-           }
+             function vU(...UU) {
+               return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = DU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+             }
+             const AU = XU[rc[60]][vU(rc[66])],
+               nU = Object[rc[61]](AU)[rc[2]];
+             if (nU === vU(rc[59])) {
+               function MU(...UU) {
+                 for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = 'vYCrmHDWhoBdncANj}L|y5_9</(X%tR.eV2>OsG&I[*gT30])6uz?:M+1KF7ika~fb^"=wQPq,x#;l!4UJ`{@SEpZ$8', UU[rc[1]] = "" + (UU[rc[2]] || ""), UU[rc[19]] = UU[rc[1]].length, UU[rc[14]] = [], UU[rc[45]] = rc[2], UU[rc[8]] = rc[2], UU[rc[ … [truncated]
+                   if (UU[rc[33]] = UU[rc[0]].indexOf(UU[rc[1]][UU[rc[62]]]), UU[rc[33]] !== -rc[0])
+                     if (UU[rc[26]] < rc[2]) UU[rc[26]] = UU[rc[33]];
+                     else {
+                       ic(UU[rc[26]] += UU[rc[33]] * rc[34], UU[rc[45]] |= UU[rc[26]] << UU[rc[8]], UU[rc[8]] += (UU[rc[26]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                       do {
+                         ic(UU[rc[14]].push(UU[rc[45]] & rc[11]), UU[rc[45]] >>= rc[10], UU[rc[8]] -= rc[10])
+                       } while (UU[rc[8]] > rc[26]);
+                       UU[rc[26]] = -rc[0]
+ ... (6 more added lines; see GitHub link above)
```

#### 847. `bundles/bloxd.io/main.js` (Changed code · before: `L23532-L23535` → after: `L88468-L88516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88468-L88516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88468-L88516) · [Before (L23532-L23535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23532-L23535)

```diff
-           function iD(DD) {
-             var ED, aD;
-             return null !== (ED = null === (aD = (0, cD.b)(DD)) || void 0 === aD ? void 0 : aD.x) && void 0 !== ED ? ED : null
-           }
+               function VU(...UU) {
+                 function pU(...UU) {
+                   for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = '@JBySAVK1rw&^}dLD{Ih%`(*2cE+/4#C$]O6P;oMWpvqtFUf"u8X~G3e>lZsiYR|H[.7N9a_?5gnk=:xb!z0mQ),<jT', UU[rc[63]] = "" + (UU[rc[2]] || ""), UU[rc[64]] = UU[rc[63]].length, UU[rc[14]] = [], UU[rc[35]] = rc[2], UU[rc[24]] = rc[2], U … [truncated]
+                     if (UU[rc[5]] = UU[rc[0]].indexOf(UU[rc[63]][UU[rc[10]]]), UU[rc[5]] !== -rc[0])
+                       if (UU[rc[65]] < rc[2]) UU[rc[65]] = UU[rc[5]];
+                       else {
+                         ic(UU[rc[65]] += UU[rc[5]] * rc[34], UU[rc[35]] |= UU[rc[65]] << UU[rc[24]], UU[rc[24]] += (UU[rc[65]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                         do {
+                           ic(UU[rc[14]].push(UU[rc[35]] & rc[11]), UU[rc[35]] >>= rc[10], UU[rc[24]] -= rc[10])
+                         } while (UU[rc[24]] > rc[26]);
+                         UU[rc[65]] = -rc[0]
+                       } return UU[rc[65]] > -rc[0] && UU[rc[14]].push((UU[rc[35]] | UU[rc[65]] << UU[rc[24]]) & rc[11]), Wc(UU[rc[14]])
+                 }
+                 UU[rc[12]] = rc[2];
+                 const aU = require("path"),
+                   {
+ ... (33 more added lines; see GitHub link above)
```

#### 848. `bundles/bloxd.io/main.js` (Changed code · before: `L23537-L23543` → after: `L88518-L88520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88518-L88520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88518-L88520) · [Before (L23537-L23543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23537-L23543)

```diff
-           function zD() {
-             var DD;
-             const ED = LD();
-             if (null !== ED) return ED;
-             const aD = null !== (DD = VD) && void 0 !== DD ? DD : xD();
-             return eD(aD), aD
-           }
+               function CU(...UU) {
+                 return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = bU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+               }
```

#### 849. `bundles/bloxd.io/main.js` (Changed code · before: `L23545-L23548` → after: `L88522-L88548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88522-L88548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88522-L88548) · [Before (L23545-L23548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23545-L23548)

```diff
-           function fD(DD, ED, aD) {
-             let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-             nD.c.setItem(DD, aD.token, cD), null !== aD.recoveredGuestId ? nD.c.setItem(ED, aD.recoveredGuestId, cD) : null !== PD(ED) && nD.c.removeItem(ED, cD)
-           }
+               function rU(...UU) {
+                 ic(UU[rc[12]] = rc[2], UU[rc[70]] = function(UU) {
+                   var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU = UU.length;
+                   if (vU < rc[13]) return rc[2];
+                   if (ic(pU = Math.max(...UU), aU = Math.min(...UU)), pU === aU) return rc[2];
+                   for (ic(EU = Array(vU - rc[0]).fill(Number.MAX_SAFE_INTEGER), cU = Array(vU - rc[0]).fill(Number.MIN_SAFE_INTEGER), XU = Math.ceil((pU - aU) / (vU - rc[0])), dU = rc[2]), HU = rc[2]; HU < vU; HU++) UU[HU] !== aU && UU[HU] !== pU && ic(dU = Math.floor((UU[HU] - a … [truncated]
+                   for (ic(sU = Number.MIN_SAFE_INTEGER, hU = aU), DU = rc[2]; DU < vU - rc[0]; DU++) EU[DU] === Number.MAX_SAFE_INTEGER && cU[DU] === Number.MIN_SAFE_INTEGER || ic(sU = Math.max(sU, EU[DU] - hU), hU = cU[DU]);
+                   return sU = Math.max(sU, pU - hU)
+                 }, console.log(UU[rc[70]]))
+               }
+               if (CU(rc[181]) in lc && rU(), nU === CU(rc[71]) + CU(rc[72]) + CU(129)) {
+                 function TU(UU) {
+                   var pU, aU, EU, cU, XU, dU, HU;
+                   for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+                     var sU = '(eZdfhtOILcDQPp>a/@s[)wv%nb1g}|xRYu_XTMqFS5,3Wi?~H$B2k`^=lArU089j!"4o]67y*.J+mV;CK{#:&EGN<z'.indexOf(pU[HU]);
+                     if (sU !== -rc[0])
+ ... (11 more added lines; see GitHub link above)
```

#### 850. `bundles/bloxd.io/main.js` (Changed code · before: `L23550-L23552` → after: `L88550-L88574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88550-L88574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88550-L88574) · [Before (L23550-L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23550-L23552)

```diff
-           function lD(DD) {
-             nD.h.setItem(jD, DD.token), null !== DD.recoveredGuestId ? nD.h.setItem(bD, DD.recoveredGuestId) : nD.h.removeItem(bD)
-           }
+                 function fU(...UU) {
+                   return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = TU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+                 }
+                 aU[fU(rc[188])]({
+                   [fU(rc[210])]: AU[fU(rc[52]) + fU(133) + fU(134)],
+                   [fU(rc[46])]: XU[rc[60]][fU(rc[46])],
+                   [fU(rc[73]) + fU(rc[74])]: XU[rc[60]][fU(rc[73]) + fU(rc[74])]
+                 })
+               } else {
+                 function WU(UU) {
+                   var pU, aU, EU, cU, XU, dU, HU;
+                   for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+                     var sU = 'AGdin=/`$]:H|3;RT?Bgxwl~0oaq.6jc+^#Q9&1OU"(*F5>v@ZW<yVmr!2uYSIefLhb}[C_87E{M,4D)%kzJNKpXtsP'.indexOf(pU[HU]);
+                     if (sU !== -rc[0])
+                       if (dU < rc[2]) dU = sU;
+                       else {
+ ... (9 more added lines; see GitHub link above)
```

#### 851. `bundles/bloxd.io/main.js` (Changed code · before: `L23554-L23556` → after: `L88576-L88578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88576-L88578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88576-L88578) · [Before (L23554-L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23554-L23556)

```diff
-           function hD() {
-             nD.c.removeItem(FD), nD.c.removeItem(WD), nD.c.removeItem(AD)
-           }
+                 function qU(UU) {
+                   return typeof Dc[UU] === rc[17] ? Dc[UU] = WU(vc[UU]) : Dc[UU]
+                 }
```

#### 852. `bundles/bloxd.io/main.js` (Changed code · before: `L23558-L23571` → after: `L88580-L88587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88580-L88587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88580-L88587) · [Before (L23558-L23571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23558-L23571)

```diff
-           function YD(DD, ED) {
-             const aD = QD(),
-               cD = {
-                 token: DD,
-                 recoveredGuestId: ED ? iD(DD) : DD === (null === aD || void 0 === aD ? void 0 : aD.token) ? aD.recoveredGuestId : null
-               },
-               mD = oD(),
-               kD = null === mD || iD(mD.token) === iD(DD);
-             if (fD(CD, bD, kD ? cD : mD), (0, SD.d)()) {
-               const ED = HD();
-               if (PD(CD) !== DD || ED) {
-                 if (ED) {
-                   const ED = `${XD()+1}.${iD(DD)}`;
-                   hD(), nD.c.setItem(AD, ED, wD), nD.h.setItem(MD, ED)
+                 function lU(...UU) {
+                   ic(UU[rc[12]] = rc[2], UU[rc[77]] = function(...UU) {
+                     for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = rc[2], UU[rc[1]] = {}, UU[rc[19]] = rc[2], UU[-rc[75]] = rc[2], UU[-rc[76]] = rc[2], UU[rc[24]] = UU[rc[2]].length), UU[-rc[26]] = rc[2]; UU[-rc[26]] < UU[rc[24]]; UU[-rc[26]]++) {
+                       for (ic(UU[rc[1]] = {}, UU[rc[19]] = rc[2], UU[-rc[75]] = rc[0]), UU[rc[10]] = UU[-rc[26]] + rc[0]; UU[rc[10]] < UU[rc[24]]; UU[rc[10]]++) UU[rc[2]][UU[-rc[26]]].x !== UU[rc[2]][UU[rc[10]]].x || UU[rc[2]][UU[-rc[26]]].y !== UU[rc[2]][UU[rc[10]]].y ? (UU[rc[2 … [truncated]
+                       ic(UU[rc[19]] += UU[-rc[75]], UU[rc[0]] = Math.max(UU[rc[0]], UU[rc[19]]))
+                     }
+                     return UU[rc[0]]
+                   }, console.log(UU[rc[77]]))
```

#### 853. `bundles/bloxd.io/main.js` (Changed code · before: `L23573-L23580` → after: `L88589-L88605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88589-L88605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88589-L88605) · [Before (L23573-L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23573-L23580)

```diff
-                 fD(FD, WD, cD, wD), lD(cD)
-               } else ! function() {
-                 null !== PD(FD) && nD.c.removeItem(FD, wD);
-                 null !== PD(WD) && nD.c.removeItem(WD, wD);
-                 null !== ND() && (nD.h.removeItem(jD), nD.h.removeItem(bD))
-               }()
-             } else(0, uD.isMobileApp)() && lD(cD)
-           }
+                 if (qU(138) in lc && lU(), nU === qU(139) + qU(140) + qU(141) + rc[78]) {
+                   function RU(UU) {
+                     var pU, aU, EU, cU, XU, dU, HU;
+                     for (ic(pU = "" + (UU || ""), aU = pU.length, EU = [], cU = rc[2], XU = rc[2], dU = -rc[0]), HU = rc[2]; HU < aU; HU++) {
+                       var sU = 'PIqFBOgu=vA}3_H,%8?#kZN"$Xw[sGC(V!xDyU)j~Q;t`@>62cez0.b1|W/+h9E4p*lJi:&mK^5r7do{T]nYLSMfRa<'.indexOf(pU[HU]);
+                       if (sU !== -rc[0])
+                         if (dU < rc[2]) dU = sU;
+                         else {
+                           ic(dU += sU * rc[34], cU |= dU << XU, XU += (dU & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                           do {
+                             ic(EU.push(cU & rc[11]), cU >>= rc[10], XU -= rc[10])
+                           } while (XU > rc[26]);
+                           dU = -rc[0]
+                         }
+                     }
+                     return dU > -rc[0] && EU.push((cU | dU << XU) & rc[11]), Wc(EU)
+ ... (1 more added lines; see GitHub link above)
```

#### 854. `bundles/bloxd.io/main.js` (Changed code · before: `L23582-L23584` → after: `L88607-L88609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88607-L88609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88607-L88609) · [Before (L23582-L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23582-L23584)

```diff
-           function UD(DD, ED) {
-             eD(null), YD(DD, ED.fromRecovery), aE.keep(pD(DD))
-           }
+                   function FU(...UU) {
+                     return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = RU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+                   }
```

#### 855. `bundles/bloxd.io/main.js` (Changed code · before: `L23586-L23591` → after: `L88611-L89958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R88611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L88611-L89958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L88611-L89958) · [Before (L23586-L23591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23586-L23591)

```diff
-           function pD(DD) {
-             var ED;
-             return {
-               token: DD,
-               fromRecovery: null !== gD(DD),
-               accountId: null !== (ED = iD(DD)) && void 0 !== ED ? ED : void 0
+                   function PU(...UU) {
+                     ic(UU[rc[12]] = rc[2], UU[rc[29]] = function(UU) {
+                       var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU = UU.length;
+                       if (vU < rc[13]) return rc[2];
+                       if (ic(pU = Math.max(...UU), aU = Math.min(...UU)), pU === aU) return rc[2];
+                       for (ic(EU = Array(vU - rc[0]).fill(Number.MAX_SAFE_INTEGER), cU = Array(vU - rc[0]).fill(Number.MIN_SAFE_INTEGER), XU = Math.ceil((pU - aU) / (vU - rc[0])), dU = rc[2]), HU = rc[2]; HU < vU; HU++) UU[HU] !== aU && UU[HU] !== pU && ic(dU = Math.floor((UU[HU] … [truncated]
+                       for (ic(sU = Number.MIN_SAFE_INTEGER, hU = aU), DU = rc[2]; DU < vU - rc[0]; DU++) EU[DU] === Number.MAX_SAFE_INTEGER && cU[DU] === Number.MIN_SAFE_INTEGER || ic(sU = Math.max(sU, EU[DU] - hU), hU = cU[DU]);
+                       return sU = Math.max(sU, pU - hU)
+                     }, console.log(UU[rc[29]]))
+                   }
+                   qU(rc[36]) + rc[109] in lc && PU(), aU[qU(143)]({
+                     [FU(144)]: AU[FU(145) + FU(rc[64]) + FU(147) + rc[78]],
+                     [FU(rc[79])]: XU[rc[60]][FU(rc[79])],
+                     [FU(rc[80]) + FU(rc[81])]: XU[rc[60]][FU(rc[80]) + FU(rc[81])]
+                   })
+                 }
+ ... (1332 more added lines; see GitHub link above)
```

#### 856. `bundles/bloxd.io/main.js` (Changed code · before: `L23593-L23695` → after: `L89960-L90052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R89960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L89960-L90052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L89960-L90052) · [Before (L23593-L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23593-L23695)

```diff
-           }
- 
-           function gD(DD) {
-             var ED, aD;
-             const cD = null !== (ED = null === (aD = QD()) || void 0 === aD ? void 0 : aD.recoveredGuestId) && void 0 !== ED ? ED : null;
-             return null !== cD && iD(DD) === cD ? cD : null
-           }
- 
-           function ZD() {
-             return eD(null), null === oD() && OD(), HD() && (nD.h.setItem(MD, `${XD()}.`), nD.c.removeItem(AD, wD), hD()), nD.c.removeItem(FD, wD), nD.c.removeItem(WD, wD), nD.h.removeItem(jD), nD.h.removeItem(bD), aE.keep(null)
-           }
- 
-           function OD() {
-             nD.c.removeItem(CD), nD.c.removeItem(bD)
-           }
- 
- ... (87 more removed lines; see GitHub link above)
+           }, {
+             [fc(rc[87])]: fc(rc[20]),
+             [fc(rc[82])]: Rc
+           }, {
+             [fc(rc[87])]: fc(209),
+             [fc(rc[82])]: Rc
+           }]
+         },
+         [XE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: rc[124],
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: rc[125],
+             [fc(rc[82])]: fc(rc[84])
+ ... (77 more added lines; see GitHub link above)
```

#### 857. `bundles/bloxd.io/main.js` (Changed code · before: `L23697-L23708` → after: `L90054-L90200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90054-L90200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90054-L90200) · [Before (L23697-L23708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23697-L23708)

```diff
-               async store() {
-                 const DD = this.wanted;
-                 if (!(void 0 === DD || "known" !== this.state() || this.switchedOff && null !== DD)) {
-                   try {
-                     const ED = await this.loadBridge();
-                     if (await ED.ready, !this.listsGuestBackup() || this.holds(DD)) return;
-                     await ED.request("guestBackup.store", null !== DD && void 0 !== DD ? DD : {
-                       token: null,
-                       fromRecovery: !1
-                     }), this.held = DD, null !== DD && DD.accountId === nD.h.getItem(ID) && nD.h.removeItem(ID)
-                   } catch (ED) {
-                     this.held = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", ED)
+             }
+           }, {
+             [fc(rc[87])]: "Pc",
+             [fc(rc[82])]: [fc(rc[90]), {
+               [fc(rc[82])]: fc(rc[85]),
+               [fc(rc[87])]: "Ic",
+               [fc(rc[86])]: [{
+                 [fc(rc[87])]: fc(210),
+                 [fc(rc[82])]: {
+                   [fc(rc[82])]: fc(rc[50]),
+                   [fc(rc[83])]: {
+                     [fc(rc[82])]: fc(rc[85]),
+                     [fc(rc[87])]: "Zc",
+                     [fc(rc[86])]: [{
+                       [fc(rc[87])]: rc[134],
+                       [fc(rc[82])]: fc(rc[88])
+ ... (131 more added lines; see GitHub link above)
```

#### 858. `bundles/bloxd.io/main.js` (Changed code · before: `L23712-L23782` → after: `L90203-L90339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90203-L90339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90203-L90339) · [Before (L23712-L23782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23712-L23782)

```diff
-               }
-               holds(DD) {
-                 const ED = this.held;
-                 return void 0 === ED || null === DD || null === ED ? ED === DD : ED.token === DD.token && ED.fromRecovery === DD.fromRecovery && ED.accountId === DD.accountId
-               }
-               take(DD) {
-                 this.read = !0, this.held = DD;
-                 const ED = null === DD ? null : this.page.idOf(DD.token);
-                 null !== DD && null === ED && console.warn("The app's guest token backup holds a token that doesn't decode, so the page starts a new guest");
-                 const aD = null === DD || null === ED ? null : {
-                     ...DD,
-                     accountId: ED
-                   },
-                   cD = this.page.stored();
-                 return null !== aD && (null !== cD && cD.accountId !== aD.accountId ? (this.conflicting = aD, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (nD.h.removeItem(ID), null === cD && (this.page.re … [truncated]
-               }
- ... (55 more removed lines; see GitHub link above)
+               }, {
+                 [fc(rc[87])]: "DX",
+                 [fc(rc[82])]: [fc(rc[90]), {
+                   [fc(rc[82])]: fc(rc[85]),
+                   [fc(rc[87])]: "vX",
+                   [fc(rc[86])]: [{
+                     [fc(rc[87])]: fc(214) + rc[104],
+                     [fc(rc[82])]: [fc(rc[90]), {
+                       [fc(rc[82])]: fc(rc[85]),
+                       [fc(rc[87])]: "AX",
+                       [fc(rc[86])]: [{
+                         [fc(rc[87])]: fc(rc[87]),
+                         [fc(rc[82])]: fc(rc[84])
+                       }, {
+                         [fc(rc[87])]: "nX",
+                         [fc(rc[82])]: [fc(rc[90]), fc(rc[84])]
+ ... (121 more added lines; see GitHub link above)
```

#### 859. `bundles/bloxd.io/main.js` (Changed code · before: `L23784-L23786` → after: `L90341-L90448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90341-L90448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90341-L90448) · [Before (L23784-L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23784-L23786)

```diff
- 
-           function mD(DD, ED) {
-             return /Android/.test(DD) || "Linux armv81" === ED
+         },
+         [ZE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "tp",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "Jp",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "yp",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "kp",
+             [fc(rc[82])]: fc(rc[108])
+           }]
+ ... (92 more added lines; see GitHub link above)
```

#### 860. `bundles/bloxd.io/main.js` (Changed code · before: `L23788-L23790` → after: `L90450-L90830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90450-L90830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90450-L90830) · [Before (L23788-L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23788-L23790)

```diff
- 
-           function kD(DD, ED) {
-             return DD && ED.includes("Chrome/") || cD(ED)
+         },
+         [iE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: rc[148],
+             [fc(rc[82])]: fc(rc[84])
+           }, {
+             [fc(rc[87])]: "Ec",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "Xc",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+             [fc(rc[87])]: "dc",
+             [fc(rc[82])]: fc(rc[108])
+           }, {
+ ... (365 more added lines; see GitHub link above)
```

#### 861. `bundles/bloxd.io/main.js` (Changed code · before: `L23792-L23811` → after: `L90832-L90895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90832-L90895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90832-L90895) · [Before (L23792-L23811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23792-L23811)

```diff
- 
-           function TD(DD, ED, aD) {
-             return kD(DD, ED) && mD(ED, aD)
-           }
-           aD.d(ED, {
-             e: () => mD,
-             f: () => TD,
-             j: () => cD,
-             n: () => kD
-           })
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => kD,
-             f: () => mD,
-             h: () => cD,
-             l: () => TD
- ... (4 more removed lines; see GitHub link above)
+         },
+         [gE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "ra",
+             [fc(rc[82])]: Pc
+           }, {
+             [fc(rc[87])]: "Ta",
+             [fc(rc[82])]: fc(rc[88])
+           }]
+         },
+         [xa]: {
+           [fc(rc[82])]: fc(rc[84])
+         },
+         [ME]: {
+           [fc(rc[82])]: fc(rc[84])
+ ... (48 more added lines; see GitHub link above)
```

#### 862. `bundles/bloxd.io/main.js` (Changed code · before: `L23813-L23817` → after: `L90897-L90929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90897-L90929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90897-L90929) · [Before (L23813-L23817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23813-L23817)

```diff
-           class mD extends Error {}
-           class kD {
-             constructor(DD, ED) {
-               let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cD;
-               this.ms = DD, this.onExpired = ED, this.hidden = aD, this.left = 0, this.last = 0, this.visible = !0, this.timer = null, this.restart()
+         },
+         [AE]: {
+           ...Rc
+         },
+         [Sa]: {
+           ...Rc
+         },
+         [oE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "ja",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "ea",
+             [fc(rc[82])]: fc(rc[103]) + rc[104]
+           }, {
+ ... (17 more added lines; see GitHub link above)
```

#### 863. `bundles/bloxd.io/main.js` (Changed code · before: `L23819-L23822` → after: `L90931-L91158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R90931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L90931-L91158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L90931-L91158) · [Before (L23819-L23822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23819-L23822)

```diff
-             restart() {
-               this.stop(), this.left = this.ms, this.last = performance.now(), this.visible = !this.hidden(), this.timer = setInterval((() => {
-                 this.My()
-               }), 250)
+           }, {
+             [fc(rc[87])]: "wp",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "Op",
+             [fc(rc[82])]: fc(rc[103]) + rc[104]
+           }, {
+             [fc(rc[87])]: "Ua",
+             [fc(rc[82])]: fc(rc[103]) + rc[104]
+           }, {
+             [fc(rc[87])]: "pa",
+             [fc(rc[82])]: [fc(rc[90]), {
+               [fc(rc[82])]: fc(rc[85]),
+               [fc(rc[87])]: "aa",
+               [fc(rc[86])]: [{
+                 [fc(rc[87])]: "Ea",
+ ... (212 more added lines; see GitHub link above)
```

#### 864. `bundles/bloxd.io/main.js` (Changed code · before: `L23824-L23826` → after: `L91160-L91380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91160-L91380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91160-L91380) · [Before (L23824-L23826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23824-L23826)

```diff
-             elapsedMs() {
-               const DD = null !== this.timer && this.visible && !this.hidden() ? Math.min(performance.now() - this.last, 1e3) : 0;
-               return this.ms - this.left + DD
+           }, {
+             [fc(rc[87])]: "Dd",
+             [fc(rc[82])]: Ic
+           }]
+         },
+         [sE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "fa",
+             [fc(rc[82])]: fc(rc[84])
+           }, {
+             [fc(rc[87])]: "Wa",
+             [fc(rc[82])]: fc(rc[88])
+           }, {
+             [fc(rc[87])]: "qa",
+             [fc(rc[82])]: fc(rc[88])
+ ... (205 more added lines; see GitHub link above)
```

#### 865. `bundles/bloxd.io/main.js` (Changed code · before: `L23828-L23829` → after: `L91382-L91405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91382-L91405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91382-L91405) · [Before (L23828-L23829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23828-L23829)

```diff
-             stop() {
-               null !== this.timer && (clearInterval(this.timer), this.timer = null)
+           }]
+         },
+         [tE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "ga",
+             [fc(rc[82])]: {
+               [fc(rc[82])]: fc(rc[85]),
+               [fc(rc[86])]: [{
+                 [fc(rc[87])]: rc[172],
+                 [fc(rc[82])]: fc(rc[84])
+               }, {
+                 [fc(rc[87])]: "wa",
+                 [fc(rc[82])]: [fc(rc[90]), fc(rc[84])]
+               }, {
+                 [fc(rc[87])]: "Oa",
+ ... (8 more added lines; see GitHub link above)
```

#### 866. `bundles/bloxd.io/main.js` (Changed code · before: `L23831-L23834` → after: `L91407-L91549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91407-L91549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91407-L91549) · [Before (L23831-L23834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23831-L23834)

```diff
-             My() {
-               const DD = performance.now(),
-                 ED = this.visible;
-               this.visible = !this.hidden(), ED && this.visible && (this.left -= Math.min(DD - this.last, 1e3)), this.last = DD, this.left <= 0 && (this.stop(), this.onExpired())
+           }, {
+             [fc(rc[87])]: "aE",
+             [fc(rc[82])]: fc(rc[103]) + rc[104]
+           }, {
+             [fc(rc[87])]: rc[173],
+             [fc(rc[82])]: fc(rc[88])
+           }]
+         },
+         [oa]: {
+           [fc(rc[82])]: fc(rc[84])
+         },
+         [jE]: {
+           [fc(rc[82])]: fc(rc[85]),
+           [fc(rc[86])]: [{
+             [fc(rc[87])]: "sU",
+             [fc(rc[82])]: fc(rc[84])
+ ... (127 more added lines; see GitHub link above)
```

#### 867. `bundles/bloxd.io/main.js` (Changed code · before: `L23838-L23948` → after: `L91622-L91650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91622-L91650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91622-L91650) · [Before (L23838-L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23838-L23948)

```diff
-           function TD(DD, ED, aD) {
-             let TD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
-               vD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : cD;
-             return new Promise(((cD, nD) => {
-               let sD = !1;
-               const ID = new kD(ED, (() => {
-                 sD = !0, nD(new mD(aD))
-               }), vD);
-               DD.then((DD => {
-                 ID.stop(), sD ? TD(DD) : (sD = !0, cD(DD))
-               }), (DD => {
-                 ID.stop(), sD || (sD = !0, nD(DD))
-               }))
-             }))
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
- ... (95 more removed lines; see GitHub link above)
+           function aU(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = pU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+           }
+           ic(UU[rc[29]] = cU()[aU(rc[49])][aU(238) + aU(rc[179])](UU[rc[0]][UU[rc[13]]]), UU[rc[2]][UU[rc[13]]] = UU[rc[29]], delete UU[rc[0]][UU[rc[13]]])
+         }
+         return UU[rc[29]]
+       };
+ 
+       function ic() {
+         ic = function() {}
+       }
+       ic(ac = (...UU) => {
+         UU[rc[12]] = rc[0];
+         for (const [pU, aU] of [
+             [Uc, wE],
+             [pc, OE]
+ ... (13 more added lines; see GitHub link above)
```

#### 868. `bundles/bloxd.io/main.js` (Changed code · before: `L23953-L23956` → after: `L91653-L91655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91653-L91655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91653-L91655) · [Before (L23953-L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23953-L23956)

```diff
-           function AD(DD) {
-             var ED;
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MD()) && null !== (ED = DD.cameraFOVPortrait) && void 0 !== ED ? ED : DD.cameraFOV
-           }
+             function XU(...UU) {
+               return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = cU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+             }
```

#### 869. `bundles/bloxd.io/main.js` (Changed code · before: `L23958-L23960` → after: `L91657-L91663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91657-L91663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91657-L91663) · [Before (L23958-L23960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23958-L23960)

```diff
-           function PD(DD) {
-             return MD(), eD.add(DD), () => {
-               eD.delete(DD)
+             function dU() {
+               var UU;
+               ic(UU = function(...pU) {
+                 return ic(pU[rc[12]] = rc[26], pU[rc[29]] = rc[139]), pU[rc[45]] >= pU[rc[13]].length ? rc[209] : pU[rc[24]]["" + pU[rc[31]] + pU[rc[16]] + pU[rc[45]]] !== rc[18] ? pU[rc[24]]["" + pU[rc[31]] + pU[rc[16]] + pU[rc[45]]] : (pU[rc[13]][pU[rc[45]]] === pU[rc[2]][pU[rc … [truncated]
+               }, console.log((function(...pU) {
+                 return ic(pU[rc[12]] = rc[31], pU[rc[31]] = {}), pU[rc[13]].length !== pU[rc[2]].length + pU[rc[0]].length ? rc[139] : UU(pU[rc[2]], pU[rc[0]], pU[rc[13]], rc[2], rc[2], rc[2], pU[rc[31]])
+               })))
```

#### 870. `bundles/bloxd.io/main.js` (Changed code · before: `L23962` → after: `L91665-L91677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91665-L91677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91665-L91677) · [Before (L23962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23962)

```diff
-           }
+             if (XU(rc[202]) in lc && dU(), UU[rc[2]]()) {
+               function HU(...UU) {
+                 for (ic(UU[rc[12]] = rc[0], UU[-rc[59]] = '3jYN:G>EwtRg0IvF&2i*5M9]SKZu[zc/+eb%f14Jk~{8x)"Do,$HAp!r?LqhX_PO=alU<m}6#7n@.B^QCTWs;(V|y`d', UU[rc[23]] = "" + (UU[rc[2]] || ""), UU[-rc[21]] = UU[rc[23]].length, UU[rc[102]] = [], UU[rc[34]] = rc[2], UU[rc[181]] = rc[2] … [truncated]
+                   if (UU[rc[33]] = UU[-rc[59]].indexOf(UU[rc[23]][UU[-rc[182]]]), UU[rc[33]] !== -rc[0])
+                     if (UU[rc[65]] < rc[2]) UU[rc[65]] = UU[rc[33]];
+                     else {
+                       ic(UU[rc[65]] += UU[rc[33]] * rc[34], UU[rc[34]] |= UU[rc[65]] << UU[rc[181]], UU[rc[181]] += (UU[rc[65]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                       do {
+                         ic(UU[rc[102]].push(UU[rc[34]] & rc[11]), UU[rc[34]] >>= rc[10], UU[rc[181]] -= rc[10])
+                       } while (UU[rc[181]] > rc[26]);
+                       UU[rc[65]] = -rc[0]
+                     } return UU[rc[65]] > -rc[0] && UU[rc[102]].push((UU[rc[34]] | UU[rc[65]] << UU[rc[181]]) & rc[11]), Wc(UU[rc[102]])
+               }
```

#### 871. `bundles/bloxd.io/main.js` (Changed code · before: `L23964-L23966` → after: `L91679-L91681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91679-L91681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91679-L91681) · [Before (L23964-L23966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23964-L23966)

```diff
-           function ND(DD) {
-             return Math.min(mD * DD / 100, kD)
-           }
+               function sU(...UU) {
+                 return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = HU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+               }
```

#### 872. `bundles/bloxd.io/main.js` (Changed code · before: `L23968-L23994` → after: `L91683-L91687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91683-L91687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91683-L91687) · [Before (L23968-L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23968-L23994)

```diff
-           function GD(DD) {
-             const ED = ND(AD(DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MD()));
-             return DD.touchscreenSensitivity * Math.tan(ED / 2) / Math.tan(ND(TD) / 2)
-           }
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => wD,
-             h: () => MD,
-             i: () => VD,
-             j: () => eD,
-             k: () => PD,
-             l: () => AD
-           });
-           var cD = aD(70),
-             mD = aD(85),
-             kD = aD(1178),
- ... (11 more removed lines; see GitHub link above)
+               function hU(...UU) {
+                 ic(UU[rc[12]] = rc[2], UU[rc[183]] = function(...UU) {
+                   function pU(...UU) {
+                     return UU[rc[12]] = rc[13], dU(cU(sU(UU[rc[2]]), sU(UU[rc[0]])))
+                   }
```

#### 873. `bundles/bloxd.io/main.js` (Changed code · before: `L23996-L23998` → after: `L91689-L91691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91689-L91691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91689-L91691) · [Before (L23996-L23998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L23996-L23998)

```diff
-           function VD(DD, ED) {
-             return ED > DD
-           }
+                   function aU(...UU) {
+                     return UU[rc[12]] = rc[31], HU(cU(sU(UU[rc[2]]), sU(UU[rc[0]])), UU[rc[13]])
+                   }
```

#### 874. `bundles/bloxd.io/main.js` (Changed code · before: `L24000-L24002` → after: `L91693-L91695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91693-L91695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91693-L91695) · [Before (L24000-L24002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24000-L24002)

```diff
-           function eD() {
-             return 0 === nD.size ? MD(VD) : ID
-           }
+                   function EU(...UU) {
+                     return UU[rc[12]] = rc[0], DU(rU(hU(UU[rc[2]]), UU[rc[2]].length * rc[10]))
+                   }
```

#### 875. `bundles/bloxd.io/main.js` (Changed code · before: `L24004-L24008` → after: `L91697-L91717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91697-L91717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91697-L91717) · [Before (L24004-L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24004-L24008)

```diff
-           function bD() {
-             sD = null, ID = MD(VD), (0, mD.unstable_batchedUpdates)((() => {
-               for (const DD of nD) DD()
-             }))
-           }
+                   function cU(...UU) {
+                     function pU(...UU) {
+                       for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = 'pEDMQzrusvZL+fni6?>$YF"NR^V:W`)w7%<H3I]qt@[PCh_9BS24J5X.x#,ly;!/j}b{&(~eKo1O0=U|Akg8TGm*adc', UU[rc[13]] = "" + (UU[rc[2]] || ""), UU[rc[31]] = UU[rc[13]].length, UU[rc[16]] = [], UU[rc[45]] = rc[2], UU[rc[8]] = rc[2] … [truncated]
+                         if (UU[-rc[187]] = UU[rc[0]].indexOf(UU[rc[13]][UU[rc[10]]]), UU[-rc[187]] !== -rc[0])
+                           if (UU[rc[26]] < rc[2]) UU[rc[26]] = UU[-rc[187]];
+                           else {
+                             ic(UU[rc[26]] += UU[-rc[187]] * rc[34], UU[rc[45]] |= UU[rc[26]] << UU[rc[8]], UU[rc[8]] += (UU[rc[26]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                             do {
+                               ic(UU[rc[16]].push(UU[rc[45]] & rc[11]), UU[rc[45]] >>= rc[10], UU[rc[8]] -= rc[10])
+                             } while (UU[rc[8]] > rc[26]);
+                             UU[rc[26]] = -rc[0]
+                           } return UU[rc[26]] > -rc[0] && UU[rc[16]].push((UU[rc[45]] | UU[rc[26]] << UU[rc[8]]) & rc[11]), Wc(UU[rc[16]])
+                     }
+                     UU[rc[12]] = rc[13], UU[-rc[188]] = hU(UU[rc[2]]), UU[-rc[188]].length > rc[189] && (UU[-rc[188]] = rU(UU[-rc[188]], UU[rc[2]].length * rc[10]));
+                     var aU = Array(rc[189]),
+                       EU = Array(rc[189]);
+ ... (5 more added lines; see GitHub link above)
```

#### 876. `bundles/bloxd.io/main.js` (Changed code · before: `L24010-L24014` → after: `L91719-L91731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91719-L91731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91719-L91731) · [Before (L24010-L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24010-L24014)

```diff
-           function WD() {
-             if (FD++, null !== sD && (clearTimeout(sD), sD = null), yD) return void(SD = !0);
-             const DD = performance.now();
-             MD(VD) !== ID && (uD = DD + vD), DD < uD ? bD() : sD = setTimeout(bD, vD)
-           }
+                   function XU(...pU) {
+                     function EU(...UU) {
+                       for (ic(UU[rc[12]] = rc[0], UU[rc[0]] = '}eGFZcjiqySthLxRd[OkK,$N%YH49a/`gQ]lUEDJ^*<37w&T{~=:v#1>)s.8_Cu+B2"6o5brAPz?n|VW!pm@X(f0MI;', UU[rc[1]] = "" + (UU[rc[2]] || ""), UU[-rc[178]] = UU[rc[1]].length, UU[rc[16]] = [], UU[rc[35]] = rc[2], UU[rc[8]] = rc[2] … [truncated]
+                         if (UU[rc[5]] = UU[rc[0]].indexOf(UU[rc[1]][UU[rc[10]]]), UU[rc[5]] !== -rc[0])
+                           if (UU[rc[131]] < rc[2]) UU[rc[131]] = UU[rc[5]];
+                           else {
+                             ic(UU[rc[131]] += UU[rc[5]] * rc[34], UU[rc[35]] |= UU[rc[131]] << UU[rc[8]], UU[rc[8]] += (UU[rc[131]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                             do {
+                               ic(UU[rc[16]].push(UU[rc[35]] & rc[11]), UU[rc[35]] >>= rc[10], UU[rc[8]] -= rc[10])
+                             } while (UU[rc[8]] > rc[26]);
+                             UU[rc[131]] = -rc[0]
+                           } return UU[rc[131]] > -rc[0] && UU[rc[16]].push((UU[rc[35]] | UU[rc[131]] << UU[rc[8]]) & rc[11]), Wc(UU[rc[16]])
+                     }
```

#### 877. `bundles/bloxd.io/main.js` (Changed code · before: `L24016-L24018` → after: `L91733-L91744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91733-L91744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91733-L91744) · [Before (L24016-L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24016-L24018)

```diff
-           function wD(DD) {
-             yD = DD, DD && null !== sD && (clearTimeout(sD), sD = null, SD = !0), !DD && SD && (SD = !1, bD())
-           }
+                     function cU(...UU) {
+                       return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = EU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+                     }
+                     pU[rc[12]] = rc[0];
+                     try {
+                       UU[-rc[51]]
+                     } catch (aU) {
+                       UU[-rc[51]] = rc[2]
+                     }
+                     for (ic(pU[rc[0]] = UU[-rc[51]] ? cU(rc[192]) + cU(251) + cU(252) : cU(rc[192]) + cU(253) + cU(254), pU[rc[1]] = "", pU[-rc[27]] = rc[18]), pU[-rc[193]] = rc[2]; pU[-rc[193]] < pU[rc[2]].length; pU[-rc[193]]++) ic(pU[-rc[27]] = pU[rc[2]].charCodeAt(pU[-rc[193] … [truncated]
+                     return pU[rc[1]]
+                   }
```

#### 878. `bundles/bloxd.io/main.js` (Changed code · before: `L24020-L24022` → after: `L91746-L91747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91746-L91747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91746-L91747) · [Before (L24020-L24022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24020-L24022)

```diff
-           function MD(DD) {
-             return DD(document.documentElement.clientWidth, document.documentElement.clientHeight)
-           }
+                   function dU(pU) {
+                     var aU, EU, cU, XU;
```

#### 879. `bundles/bloxd.io/main.js` (Changed code · before: `L24024-L24030` → after: `L91749-L91760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91749-L91760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91749-L91760) · [Before (L24024-L24030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24024-L24030)

```diff
-           function AD(DD) {
-             window.addEventListener("resize", DD), window.addEventListener("orientationchange", DD);
-             const ED = "function" === typeof window.matchMedia ? (0, TD.g)("(orientation: portrait)", DD) : null;
-             return () => {
-               window.removeEventListener("resize", DD), window.removeEventListener("orientationchange", DD), null === ED || void 0 === ED || ED()
-             }
-           }
+                     function HU(...UU) {
+                       for (ic(UU[rc[12]] = rc[0], UU[rc[29]] = '(Uetu>]0CMHo~P%7_G*ZO=8K5?31$vR)&}bfD6I[kjs,wQ"FpiXVWl|hx2mcEYLay!9`z.<#dT{4A^/+BJ;q@gSNn:r', UU[-rc[195]] = "" + (UU[rc[2]] || ""), UU[rc[31]] = UU[-rc[195]].length, UU[rc[14]] = [], UU[rc[45]] = rc[2], UU[rc[8]] =  … [truncated]
+                         if (UU[rc[5]] = UU[rc[29]].indexOf(UU[-rc[195]][UU[rc[3]]]), UU[rc[5]] !== -rc[0])
+                           if (UU[-rc[196]] < rc[2]) UU[-rc[196]] = UU[rc[5]];
+                           else {
+                             ic(UU[-rc[196]] += UU[rc[5]] * rc[34], UU[rc[45]] |= UU[-rc[196]] << UU[rc[8]], UU[rc[8]] += (UU[-rc[196]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+                             do {
+                               ic(UU[rc[14]].push(UU[rc[45]] & rc[11]), UU[rc[45]] >>= rc[10], UU[rc[8]] -= rc[10])
+                             } while (UU[rc[8]] > rc[26]);
+                             UU[-rc[196]] = -rc[0]
+                           } return UU[-rc[196]] > -rc[0] && UU[rc[14]].push((UU[rc[45]] | UU[-rc[196]] << UU[rc[8]]) & rc[11]), Wc(UU[rc[14]])
+                     }
```

#### 880. `bundles/bloxd.io/main.js` (Changed code · before: `L24032-L24067` → after: `L91762-L91775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91762-L91775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91762-L91775) · [Before (L24032-L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24032-L24067)

```diff
-           function PD(DD) {
-             const [ED, aD] = (0, cD.useState)((() => MD(DD))), TD = (0, cD.useRef)(null === CD ? null : FD), vD = (0, cD.useRef)(DD);
-             vD.current = DD;
-             const sD = (0, cD.useRef)(ED);
-             return sD.current = ED, (0, cD.useEffect)((() => {
-               const DD = () => {
-                   const DD = MD(vD.current);
-                   DD !== sD.current && (sD.current = DD, aD(DD))
-                 },
-                 ED = null === CD;
-               return ED && (ID = MD(VD), uD = 0, CD = AD(WD)), nD.add(DD), ED || TD.current !== FD ? DD() : function(DD) {
-                 if (null !== jD) return void jD.add(DD);
-                 const ED = new Set([DD]);
-                 jD = ED, (0, kD.d)().then((() => {
-                   jD = null, (0, mD.unstable_batchedUpdates)((() => {
-                     for (const DD of ED) DD()
- ... (20 more removed lines; see GitHub link above)
+                     function sU(...UU) {
+                       return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = HU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+                     }
+                     try {
+                       UU[rc[1]]
+                     } catch (dU) {
+                       UU[rc[1]] = ""
+                     }
+                     for (ic(aU = sU(rc[11]) + sU(rc[197]) + sU(257) + sU(258) + sU(259), EU = "", cU = pU.length), XU = rc[2]; XU < cU; XU += rc[31]) {
+                       var hU, DU = pU.charCodeAt(XU) << rc[189] | (XU + rc[0] < cU ? pU.charCodeAt(XU + rc[0]) << rc[10] : rc[2]) | (XU + rc[13] < cU ? pU.charCodeAt(XU + rc[13]) : rc[2]);
+                       for (hU = rc[2]; hU < rc[16]; hU++) XU * rc[10] + hU * rc[24] > pU.length * rc[10] ? EU += UU[rc[1]] : EU += aU.charAt(DU >>> rc[24] * (rc[31] - hU) & rc[23])
+                     }
+                     return EU
+                   }
```

#### 881. `bundles/bloxd.io/main.js` (Changed code · before: `L24069-L24078` → after: `L91777-L91787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91777-L91787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91777-L91787) · [Before (L24069-L24078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24069-L24078)

```diff
-           function mD(DD, ED) {
-             let aD = !1;
-             requestAnimationFrame((() => {
-               aD = !0
-             }));
-             const cD = () => {
-               aD || performance.now() - DD >= 100 ? ED() : setTimeout(cD, 0)
-             };
-             setTimeout(cD, 0)
-           }
+                   function HU(...UU) {
+                     var pU, aU, EU, cU;
+                     for (ic(UU[rc[12]] = rc[13], UU[rc[29]] = UU[rc[0]].length, UU[rc[198]] = Array()), UU[rc[16]] = Array(Math.ceil(UU[rc[2]].length / rc[13])), pU = rc[2]; pU < UU[rc[16]].length; pU++) UU[rc[16]][pU] = UU[rc[2]].charCodeAt(pU * rc[13]) << rc[10] | UU[rc[2]].cha … [truncated]
+                     for (; UU[rc[16]].length > rc[2];) {
+                       for (ic(cU = Array(), EU = rc[2]), pU = rc[2]; pU < UU[rc[16]].length; pU++) ic(EU = (EU << rc[189]) + UU[rc[16]][pU], aU = Math.floor(EU / UU[rc[29]]), EU -= aU * UU[rc[29]]), (cU.length > rc[2] || aU > rc[2]) && (cU[cU.length] = aU);
+                       ic(UU[rc[198]][UU[rc[198]].length] = EU, UU[rc[16]] = cU)
+                     }
+                     for (UU[rc[14]] = "", pU = UU[rc[198]].length - rc[0]; pU >= rc[2]; pU--) UU[rc[14]] += UU[rc[0]].charAt(UU[rc[198]][pU]);
+                     for (UU[rc[24]] = Math.ceil(UU[rc[2]].length * rc[10] / (Math.log(UU[rc[0]].length) / Math.log(rc[13]))), pU = UU[rc[14]].length; pU < UU[rc[24]]; pU++) UU[rc[14]] = UU[rc[0]][rc[2]] + UU[rc[14]];
+                     return UU[rc[14]]
+                   }
```

#### 882. `bundles/bloxd.io/main.js` (Changed code · before: `L24080-L24109` → after: `L91789-L91793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91789-L91793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91789-L91793) · [Before (L24080-L24109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24080-L24109)

```diff
-           function kD(DD) {
-             let ED, aD, cD = !1;
-             const mD = () => {
-                 cD = !0, cancelAnimationFrame(TD), clearTimeout(ED), clearTimeout(aD), clearTimeout(vD)
-               },
-               kD = () => {
-                 cD || (mD(), DD())
-               },
-               TD = requestAnimationFrame((() => {
-                 ED = setTimeout(kD, 0)
-               })),
-               vD = setTimeout((() => {
-                 aD = setTimeout(kD, 250)
-               }), 0);
-             return () => {
-               cD || mD()
- ... (14 more removed lines; see GitHub link above)
+                   function sU(UU) {
+                     var pU, aU, EU, cU = "";
+                     for (pU = -rc[0]; ++pU < UU.length;) ic(aU = UU.charCodeAt(pU), EU = pU + rc[0] < UU.length ? UU.charCodeAt(pU + rc[0]) : rc[2]), 55296 <= aU && aU <= 56319 && 56320 <= EU && EU <= 57343 && ic(aU = 65536 + ((aU & rc[199]) << rc[185]) + (EU & rc[199]), pU++), a … [truncated]
+                     return cU
+                   }
```

#### 883. `bundles/bloxd.io/main.js` (Changed code · before: `L24111-L24113` → after: `L91795-L91799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91795-L91799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91795-L91799) · [Before (L24111-L24113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24111-L24113)

```diff
-           function mD(DD) {
-             return "undefined" !== typeof window && window.matchMedia(DD).matches
-           }
+                   function hU(...UU) {
+                     for (ic(UU[rc[12]] = rc[0], UU[rc[29]] = Array(UU[rc[2]].length >> rc[13])), UU[rc[1]] = rc[2]; UU[rc[1]] < UU[rc[29]].length; UU[rc[1]]++) UU[rc[29]][UU[rc[1]]] = rc[2];
+                     for (UU[rc[1]] = rc[2]; UU[rc[1]] < UU[rc[2]].length * rc[10]; UU[rc[1]] += rc[10]) UU[rc[29]][UU[rc[1]] >> rc[45]] |= (UU[rc[2]].charCodeAt(UU[rc[1]] / rc[10]) & rc[11]) << rc[204] - UU[rc[1]] % rc[205];
+                     return UU[rc[29]]
+                   }
```

#### 884. `bundles/bloxd.io/main.js` (Changed code · before: `L24115-L24123` → after: `L91801-L91805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91801-L91805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91801-L91805) · [Before (L24115-L24123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24115-L24123)

```diff
-           function kD(DD, ED) {
-             const aD = window.matchMedia(DD),
-               cD = () => {
-                 ED(aD.matches)
-               };
-             return aD.addEventListener("change", cD), () => {
-               aD.removeEventListener("change", cD)
-             }
-           }
+                   function DU(UU) {
+                     var pU, aU = "";
+                     for (pU = rc[2]; pU < UU.length * rc[205]; pU += rc[10]) aU += String.fromCharCode(UU[pU >> rc[45]] >>> rc[204] - pU % rc[205] & rc[11]);
+                     return aU
+                   }
```

#### 885. `bundles/bloxd.io/main.js` (Changed code · before: `L24125-L24139` → after: `L91807-L91809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91807-L91809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91807-L91809) · [Before (L24125-L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24125-L24139)

```diff
-           function TD(DD) {
-             const [ED, aD] = (0, cD.useState)((() => mD(DD)));
-             return (0, cD.useEffect)((() => (aD(mD(DD)), kD(DD, aD))), [DD]), ED
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => vD,
-             f: () => nD,
-             h: () => ID,
-             j: () => uD
-           });
-           var cD = aD(1162),
-             mD = aD(44);
-           const kD = "cameraFOVPortraitFollowsDefault",
-             TD = "cameraFOVMigrated";
+                   function vU(UU, pU) {
+                     return UU >>> pU | UU << rc[205] - pU
+                   }
```

#### 886. `bundles/bloxd.io/main.js` (Changed code · before: `L24141-L24144` → after: `L91811-L91813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91811-L91813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91811-L91813) · [Before (L24141-L24144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24141-L24144)

```diff
-           function vD() {
-             const DD = mD.h.getItem("cameraFOV");
-             return null !== DD && (DD !== cD.e || null !== mD.h.getItem(TD))
-           }
+                   function AU(...UU) {
+                     return UU[rc[12]] = rc[13], UU[rc[2]] >>> UU[rc[0]]
+                   }
```

#### 887. `bundles/bloxd.io/main.js` (Changed code · before: `L24146-L24148` → after: `L91815-L91817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91815-L91817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91815-L91817) · [Before (L24146-L24148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24146-L24148)

```diff
-           function nD() {
-             return null !== mD.h.getItem("cameraFOVPortrait")
-           }
+                   function nU(...UU) {
+                     return UU[rc[12]] = rc[31], UU[rc[2]] & UU[rc[0]] ^ ~UU[rc[2]] & UU[rc[13]]
+                   }
```

#### 888. `bundles/bloxd.io/main.js` (Changed code · before: `L24150-L24152` → after: `L91819-L91821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91819-L91821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91819-L91821) · [Before (L24150-L24152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24150-L24152)

```diff
-           function sD() {
-             return vD() && !0 !== mD.h.getItem(kD) ? mD.h.getItem("cameraFOV") : cD.f
-           }
+                   function MU(...UU) {
+                     return UU[rc[12]] = rc[31], UU[rc[2]] & UU[rc[0]] ^ UU[rc[2]] & UU[rc[13]] ^ UU[rc[0]] & UU[rc[13]]
+                   }
```

#### 889. `bundles/bloxd.io/main.js` (Changed code · before: `L24154-L24157` → after: `L91823-L91825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91823-L91825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91823-L91825) · [Before (L24154-L24157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24154-L24157)

```diff
-           function ID() {
-             var DD;
-             return null !== (DD = mD.h.getItem("cameraFOVPortrait")) && void 0 !== DD ? DD : sD()
-           }
+                   function KU(UU) {
+                     return vU(UU, rc[13]) ^ vU(UU, rc[39]) ^ vU(UU, rc[75])
+                   }
```

#### 890. `bundles/bloxd.io/main.js` (Changed code · before: `L24159-L24170` → after: `L91827-L91829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91827-L91829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91827-L91829) · [Before (L24159-L24170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24159-L24170)

```diff
-           function uD(DD, ED, aD) {
-             const cD = DD.cameraFOV !== ED.cameraFOV,
-               TD = !nD() && cD;
-             TD && !aD && mD.h.setItem(kD, !0), (DD.cameraFOVPortrait !== ED.cameraFOVPortrait || TD) && (DD.cameraFOVPortrait === sD() ? mD.h.removeItem("cameraFOVPortrait") : mD.h.setItem("cameraFOVPortrait", DD.cameraFOVPortrait))
-           }
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => kD,
-             e: () => TD
-           });
-           var cD = aD(44);
-           const mD = "purchaseProtectionPending";
+                   function VU(...UU) {
+                     return UU[rc[12]] = rc[0], vU(UU[rc[2]], rc[24]) ^ vU(UU[rc[2]], 11) ^ vU(UU[rc[2]], 25)
+                   }
```

#### 891. `bundles/bloxd.io/main.js` (Changed code · before: `L24172-L24174` → after: `L91831-L91833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91831-L91833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91831-L91833) · [Before (L24172-L24174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24172-L24174)

```diff
-           function kD() {
-             return cD.h.getItem(mD)
-           }
+                   function bU(...UU) {
+                     return UU[rc[12]] = rc[0], vU(UU[rc[2]], rc[26]) ^ vU(UU[rc[2]], rc[203]) ^ AU(UU[rc[2]], rc[31])
+                   }
```

#### 892. `bundles/bloxd.io/main.js` (Changed code · before: `L24176-L24187` → after: `L91835-L91837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91835-L91837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91835-L91837) · [Before (L24176-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24176-L24187)

```diff
-           function TD(DD) {
-             null === DD ? cD.h.removeItem(mD) : cD.h.setItem(mD, DD)
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => uD
-           });
-           const cD = ".vc-cmd:not(.vc-filter)",
-             mD = ".vc-cmd-input",
-             kD = ".vc-filter",
-             TD = `${cD}, ${mD}`,
-             vD = "__vconsole";
+                   function CU(UU) {
+                     return vU(UU, 17) ^ vU(UU, rc[193]) ^ AU(UU, rc[185])
+                   }
```

#### 893. `bundles/bloxd.io/main.js` (Changed code · before: `L24189-L24192` → after: `L91839-L91846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91839-L91846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91839-L91846) · [Before (L24189-L24192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24189-L24192)

```diff
-           function nD(DD) {
-             for (const ED of Array.from(DD.querySelectorAll(cD))) ED.remove();
-             for (const ED of Array.from(DD.querySelectorAll(mD))) ED.closest(kD) || ED.remove()
-           }
+                   function rU(...pU) {
+                     var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, rU;
+                     for (ic(pU[rc[12]] = rc[13], pU[-rc[179]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[rc[31]] = new Array(rc[206])), ic(pU[rc[2]][pU[rc[0]] >> rc[45]] |= rc[72] << rc[204] - pU[rc[0]] % rc[2 … [truncated]
+                       for (ic(aU = pU[-rc[179]][rc[2]], EU = pU[-rc[179]][rc[0]], cU = pU[-rc[179]][rc[13]], XU = pU[-rc[179]][rc[31]], dU = pU[-rc[179]][rc[16]], HU = pU[-rc[179]][rc[45]], sU = pU[-rc[179]][rc[24]], hU = pU[-rc[179]][rc[26]]), vU = rc[2]; vU < rc[206]; vU++) ic( … [truncated]
+                       ic(pU[-rc[179]][rc[2]] = TU(aU, pU[-rc[179]][rc[2]]), pU[-rc[179]][rc[0]] = TU(EU, pU[-rc[179]][rc[0]]), pU[-rc[179]][rc[13]] = TU(cU, pU[-rc[179]][rc[13]]), pU[-rc[179]][rc[31]] = TU(XU, pU[-rc[179]][rc[31]]), pU[-rc[179]][rc[16]] = TU(dU, pU[-rc[179]][rc[1 … [truncated]
+                     }
+                     return pU[-rc[179]]
+                   }
```

#### 894. `bundles/bloxd.io/main.js` (Changed code · before: `L24194-L24195` → after: `L91848-L91883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91848-L91883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91848-L91883) · [Before (L24194-L24195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24194-L24195)

```diff
-           function sD(DD) {
-             return Array.from(DD.addedNodes).some((DD => DD instanceof Element && (DD.matches(TD) || null !== DD.querySelector(TD))))
+                   function TU(...UU) {
+                     return ic(UU[rc[12]] = rc[13], UU[rc[100]] = (UU[rc[2]] & rc[207]) + (UU[rc[0]] & rc[207]), UU[rc[208]] = (UU[rc[2]] >> rc[189]) + (UU[rc[0]] >> rc[189]) + (UU[rc[100]] >> rc[189])), UU[rc[208]] << rc[189] | UU[rc[100]] & rc[207]
+                   }
+                   return ic(UU[rc[12]] = rc[2], UU[-rc[51]] = rc[2], UU[rc[1]] = ""), UU[rc[13]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1 … [truncated]
+                     hex: function(...UU) {
+                       return UU[rc[12]] = rc[0], XU(EU(sU(UU[rc[2]])))
+                     },
+                     b64: pU,
+                     any: aU,
+                     hex_hmac: function(...UU) {
+                       return UU[rc[12]] = rc[13], XU(cU(sU(UU[rc[2]]), sU(UU[rc[0]])))
+                     },
+                     b64_hmac: pU,
+                     any_hmac: aU
+                   }
+                 }(), console.log(UU[rc[183]]))
+ ... (20 more added lines; see GitHub link above)
```

#### 895. `bundles/bloxd.io/main.js` (Changed code · before: `L24197-L24206` → after: `L91885-L91923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91885-L91923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91885-L91923) · [Before (L24197-L24206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24197-L24206)

```diff
- 
-           function ID(DD) {
-             nD(DD);
-             const ED = new MutationObserver((ED => {
-               ED.some(sD) && nD(DD)
-             }));
-             return ED.observe(DD, {
-               childList: !0,
-               subtree: !0
-             }), () => ED.disconnect()
+           return dU > -rc[0] && EU.push((cU | dU << XU) & rc[11]), Wc(EU)
+         }
+ 
+         function aU(...UU) {
+           return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = pU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+         }
+         return UU[rc[12]] = rc[13], aU(260) + "0" in lc && function(...UU) {
+           UU[rc[12]] = rc[2]
+         }(), Sc(Uc, wE, UU[rc[2]])[aU(263)](UU[rc[0]])
+       }, hc = (UU, pU) => {
+         function aU(...UU) {
+           for (ic(UU[rc[12]] = rc[0], UU[rc[29]] = '_.O~AjW)h0,a]4+%6:NTmus!QE7LPg`^|v{n(piHF;2=@BC&zMb<851y3JZc>#YI$R"}D?rkGxKfUq9e[/Vt*ldXSwo', UU[rc[1]] = "" + (UU[rc[2]] || ""), UU[rc[19]] = UU[rc[1]].length, UU[rc[14]] = [], UU[rc[45]] = rc[2], UU[-rc[57]] = rc[2], UU[rc[65] … [truncated]
+             if (UU[rc[5]] = UU[rc[29]].indexOf(UU[rc[1]][UU[-rc[161]]]), UU[rc[5]] !== -rc[0])
+               if (UU[rc[65]] < rc[2]) UU[rc[65]] = UU[rc[5]];
+               else {
+                 ic(UU[rc[65]] += UU[rc[5]] * rc[34], UU[rc[45]] |= UU[rc[65]] << UU[-rc[57]], UU[-rc[57]] += (UU[rc[65]] & rc[37]) > rc[38] ? rc[39] : rc[40]);
+ ... (23 more added lines; see GitHub link above)
```

#### 896. `bundles/bloxd.io/main.js` (Changed code · before: `L24208-L24215` → after: `L91925-L92569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R91925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L91925-L92569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L91925-L92569) · [Before (L24208-L24215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24208-L24215)

```diff
- 
-           function uD() {
-             const DD = document.getElementById(vD);
-             if (DD) return ID(DD);
-             let ED = null;
-             const aD = new MutationObserver((() => {
-               const DD = document.getElementById(vD);
-               DD && (aD.disconnect(), ED = ID(DD))
+           return dU > -rc[0] && EU.push((cU | dU << XU) & rc[11]), Wc(EU)
+         }
+         return UU[rc[12]] = rc[0],
+           function(...UU) {
+             return UU[rc[12]] = rc[0], typeof Dc[UU[rc[2]]] === rc[17] ? Dc[UU[rc[2]]] = pU(vc[UU[rc[2]]]) : Dc[UU[rc[2]]]
+           }(266) + rc[216] in lc && function(...UU) {
+             UU[rc[12]] = rc[2]
+           }(), Uc[UU[rc[2]]] !== rc[18] || wE[UU[rc[2]]] !== rc[18]
+       }, dc = (...UU) => (UU[rc[12]] = rc[0], pc[UU[rc[2]]] !== rc[18] || OE[UU[rc[2]]] !== rc[18])), cc = (...UU) => (UU[rc[12]] = rc[13], Sc(pc, OE, UU[rc[2]])[fc(rc[217])](UU[rc[0]]));
+       const jc = cU().Type.forSchema({
+           type: "record",
+           fields: [{
+             name: "metricsCookies",
+             type: {
+               type: "map",
+               values: "string"
+ ... (629 more added lines; see GitHub link above)
```

#### 897. `bundles/bloxd.io/main.js` (Changed code · before: `L24217-L24223` → after: `L92571-L92575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92571-L92575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92571-L92575) · [Before (L24217-L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24217-L24223)

```diff
-             return aD.observe(document.documentElement, {
-               childList: !0
-             }), document.body && aD.observe(document.body, {
-               childList: !0
-             }), () => {
-               var DD;
-               aD.disconnect(), null === (DD = ED) || void 0 === DD || DD()
+             try {
+               return sU("instantiating logical type for %s", UU.logicalType), new cU(UU, pU)
+             } catch (AU) {
+               if (sU("failed to instantiate logical type for %s", UU.logicalType), pU.assertLogicalTypes) throw AU;
+               nU = null, pU.namespace = XU, pU.dA = dU
```

#### 898. `bundles/bloxd.io/main.js` (Changed code · before: `L24226-L24264` → after: `L92578-L92600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92578-L92600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92578-L92600) · [Before (L24226-L24264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24226-L24264)

```diff
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => tD,
-             e: () => PD
-           });
-           var cD = aD(1222),
-             mD = aD(1220),
-             kD = aD(104),
-             TD = aD(28),
-             vD = aD(44);
-           const nD = ["log", "info", "warn", "error", "debug"],
-             sD = 1e3,
-             ID = "devConsoleCapture",
-             uD = 6e4;
-           let yD = !1,
-             SD = !1;
- ... (23 more removed lines; see GitHub link above)
+         }
+         if (Array.isArray(UU)) {
+           var HU = nU;
+           nU = null;
+           var vU = UU.map((function(UU) {
+             return KU.forSchema(UU, pU)
+           }));
+           EU || (EU = wU(vU) ? PU : FU), nU = HU, aU = new EU(vU, pU)
+         } else aU = function(aU) {
+           var EU = DU[aU];
+           if (void 0 === EU) throw new Error(hU("unknown type: %j", aU));
+           return new EU(UU, pU)
+         }(UU.type);
+         return aU
+       }, KU.forValue = function(UU, pU) {
+         if ((pU = pU || {}).emptyArrayType = pU.emptyArrayType || KU.forSchema({
+ ... (7 more added lines; see GitHub link above)
```

#### 899. `bundles/bloxd.io/main.js` (Changed code · before: `L24266-L24280` → after: `L92602-L92658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92602-L92658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92602-L92658) · [Before (L24266-L24280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24266-L24280)

```diff
- 
-           function MD() {
-             if (!yD && !FD) {
-               yD = !0, window.addEventListener("error", WD), window.addEventListener("unhandledrejection", wD);
-               for (const DD of nD) {
-                 const ED = console[DD],
-                   aD = function() {
-                     for (var cD, mD = arguments.length, kD = new Array(mD), TD = 0; TD < mD; TD++) kD[TD] = arguments[TD];
-                     (null === (cD = CD.get(DD)) || void 0 === cD ? void 0 : cD.wrapper) === aD && bD(DD, kD), ED.apply(console, kD)
-                   };
-                 CD.set(DD, {
-                   original: ED,
-                   wrapper: aD
-                 }), console[DD] = aD
-               }
+         }
+         switch (typeof UU) {
+           case "string":
+             return KU.forSchema("string", pU);
+           case "boolean":
+             return KU.forSchema("boolean", pU);
+           case "number":
+             return (0 | UU) === UU ? KU.forSchema("int", pU) : Math.abs(UU) < 9007199254740991 ? KU.forSchema("float", pU) : KU.forSchema("double", pU);
+           case "object":
+             if (null === UU) return KU.forSchema("null", pU);
+             if (Array.isArray(UU)) return UU.length ? KU.forSchema({
+               type: "array",
+               items: KU.forTypes(UU.map((function(UU) {
+                 return KU.forValue(UU, pU)
+               })), pU)
+             }, pU) : pU.emptyArrayType;
+ ... (41 more added lines; see GitHub link above)
```

#### 900. `bundles/bloxd.io/main.js` (Changed code · before: `L24283-L24295` → after: `L92679-L92710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92679-L92710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92679-L92710) · [Before (L24283-L24295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24283-L24295)

```diff
- 
-           function AD() {
-             yD = !1, VD = [], eD = 0, window.removeEventListener("error", WD), window.removeEventListener("unhandledrejection", wD);
-             for (const [DD, {
-                 original: ED,
-                 wrapper: aD
-               }] of CD) console[DD] === aD && (console[DD] = ED);
-             CD.clear()
-           }
- 
-           function PD() {
-             const DD = [...VD.slice(eD), ...VD.slice(0, eD)];
-             return FD = !0, AD(), DD
+           return pU.wrapUnions = HU, dU
+         }
+         var sU = {};
+         aU.forEach((function(UU) {
+           var pU = gU(UU),
+             aU = sU[pU];
+           aU || (sU[pU] = aU = []), aU.push(UU)
+         }));
+         var hU = Object.keys(sU).map((function(UU) {
+           var aU = sU[UU];
+           if (1 === aU.length) return aU[0];
+           switch (UU) {
+             case "null":
+             case "boolean":
+               return aU[0];
+             case "number":
+ ... (16 more added lines; see GitHub link above)
```

#### 901. `bundles/bloxd.io/main.js` (Changed code · before: `L24297-L24299` → after: `L92712-L93079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R92712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L92712-L93079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L92712-L93079) · [Before (L24297-L24299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24297-L24299)

```diff
- 
-           function ND() {
-             return ((0, kD.isMobile)() || (0, kD.isMobileApp)()) && !("VConsole" in window)
+         }));
+         return 1 === hU.length ? hU[0] : KU.forSchema(hU, pU)
+       }, KU.isType = function() {
+         var UU = arguments.length;
+         if (!UU) return !1;
+         var pU = arguments[0];
+         if (!pU || "function" != typeof pU._update || "function" != typeof pU.fingerprint) return !1;
+         if (1 === UU) return !0;
+         var aU, EU = pU.typeName;
+         for (aU = 1; aU < UU; aU++)
+           if (0 === EU.indexOf(arguments[aU])) return !0;
+         return !1
+       }, KU.__reset = function(UU) {
+         sU("resetting type buffer to %d", UU), AU.buf = dU.allocUnsafeSlow(UU)
+       }, Object.defineProperty(KU.prototype, "branchName", {
+         enumerable: !0,
+ ... (352 more added lines; see GitHub link above)
```

#### 902. `bundles/bloxd.io/main.js` (Changed code · before: `L24301-L24303` → after: `L93081-L93150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93081-L93150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93081-L93150) · [Before (L24301-L24303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24301-L24303)

```diff
- 
-           function GD(DD) {
-             if (null !== DD.type) return (0, mD.f)(DD) ? (SD = !0, !0 !== vD.h.getItem(ID) && vD.h.setItem(ID, !0), jD = !0, void(ND() && MD())) : void((DD.type !== cD.e.ANONYMOUS || SD) && (SD = !1, jD && (jD = !1, vD.h.removeItem(ID)), yD && AD()))
+           return void(UU._read = function(UU) {
+             return XU._read(UU)
+           })
+         }
+       }, FU.prototype._copy = function(UU, pU) {
+         var aU, EU = pU && 0 | pU.coerce,
+           cU = pU && 0 | pU.wrap;
+         if (2 === cU) aU = 0;
+         else {
+           switch (EU) {
+             case 1:
+               aU = yU(UU) && void 0 !== this._bucketIndices.buffer ? this._bucketIndices.buffer : this._getIndex(UU);
+               break;
+             case 2:
+               if (null === UU) aU = this._bucketIndices.null;
+               else if ("object" === typeof UU) {
+ ... (54 more added lines; see GitHub link above)
```

#### 903. `bundles/bloxd.io/main.js` (Changed code · before: `L24305-L24309` → after: `L93152-L93174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93152-L93174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93152-L93174) · [Before (L24305-L24309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24305-L24309)

```diff
- 
-           function tD() {
-             jD = !0 === vD.h.getItem(ID), jD && ND() && (MD(), setTimeout((() => {
-               SD || AD()
-             }), uD)), TD.l.subscribe("userContextUpdated", GD)
+           return dU = this.types[EU]._branchConstructor, void(UU._read = dU ? function(UU) {
+             return new dU(XU._read(UU))
+           } : function() {
+             return null
+           })
+         }
+       }, PU.prototype._copy = function(UU, pU) {
+         var aU, cU, XU, dU = pU && 0 | pU.wrap;
+         if (2 === dU) {
+           var HU = this.types[0];
+           return null === UU && "null" === HU.typeName ? null : new HU._branchConstructor(HU._copy(UU, pU))
+         }
+         if (null === UU && void 0 !== this._branchIndices.null) return null;
+         if ("object" == typeof UU) {
+           var sU = Object.keys(UU);
+           if (1 === sU.length) {
+ ... (7 more added lines; see GitHub link above)
```

#### 904. `bundles/bloxd.io/main.js` (Changed code · before: `L24311-L24334` → after: `L93176-L93466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93176-L93466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93176-L93466) · [Before (L24311-L24334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24311-L24334)

```diff
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => cD,
-             f: () => mD
-           });
-           const cD = !1;
- 
-           function mD(DD) {
-             return cD || DD.playerHasRank("developer")
-           }
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => cD,
-             i: () => nD,
-             l: () => vD,
-             n: () => TD,
- ... (8 more removed lines; see GitHub link above)
+         }
+         if (1 === dU && void 0 === XU)
+           for (aU = 0, cU = this.types.length; aU < cU && void 0 === XU;) try {
+             XU = this.types[aU]._copy(UU, pU)
+           } catch (AU) {
+             aU++
+           }
+         if (void 0 !== XU) return 3 === dU ? XU : new this.types[aU]._branchConstructor(XU);
+         kU(UU, this)
+       }, PU.prototype.compare = function(UU, pU) {
+         var aU = null === UU ? "null" : Object.keys(UU)[0],
+           cU = null === pU ? "null" : Object.keys(pU)[0],
+           XU = this._branchIndices[aU];
+         return aU === cU ? "null" === aU ? 0 : this.types[XU].compare(UU[aU], pU[aU]) : EU.compare(XU, this._branchIndices[cU])
+       }, PU.prototype.typeName = "union:wrapped", PU.prototype.random = function() {
+         var UU = vU.nextInt(this.types.length),
+ ... (275 more added lines; see GitHub link above)
```

#### 905. `bundles/bloxd.io/main.js` (Changed code · before: `L24336-L24339` → after: `L93468-L93623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93468-L93623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93468-L93623) · [Before (L24336-L24339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24336-L24339)

```diff
-               [cD.GOOGLE]: "google.com",
-               [cD.APPLE]: "apple.com",
-               [cD.MICROSOFT]: "microsoft.com",
-               [cD.PLAY_GAMES]: "playgames.google.com"
+               name: UU.name,
+               type: aU._attrs(pU)
+             };
+           if (pU.exportAttrs) {
+             var cU = UU.defaultValue();
+             void 0 !== cU && (EU.default = aU._copy(cU, {
+               coerce: 3,
+               wrap: 3
+             }));
+             var XU = UU.order;
+             "ascending" !== XU && (EU.order = XU);
+             var dU = UU.aliases;
+             dU.length && (EU.aliases = dU);
+             var HU = UU.doc;
+             void 0 !== HU && (EU.doc = HU)
+           }
+ ... (140 more added lines; see GitHub link above)
```

#### 906. `bundles/bloxd.io/main.js` (Changed code · before: `L24341-L24360` → after: `L93625-L93886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93625-L93886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93625-L93886) · [Before (L24341-L24360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24341-L24360)

```diff
-             vD = {
-               [cD.GOOGLE]: "Google",
-               [cD.DISCORD]: "Discord",
-               [cD.CRAZY_GAMES]: "CrazyGames",
-               [cD.APPLE]: "Apple",
-               [cD.MICROSOFT]: "Microsoft",
-               [cD.MSN]: "MSN Play",
-               [cD.PLAY_GAMES]: "Google Play Games",
-               [cD.GAME_CENTER]: "Game Center"
-             },
-             nD = "auth:loginRateLimited"
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => SD,
-             f: () => nD,
-             g: () => yD
- ... (4 more removed lines; see GitHub link above)
+             cU = Object.keys(DU);
+           for (UU = 0, pU = cU.length; UU < pU; UU++) EU[QU(aU = cU[UU])] = DU[aU];
+           return EU
+         }()
+       }
+     }, , , , (UU, pU, aU) => {
+       var EU = aU(4260),
+         cU = aU(4317),
+         XU = aU(4321),
+         dU = EU.UA,
+         HU = new MU(4096),
+         sU = /^[A-Za-z_][A-Za-z0-9_]*$/,
+         hU = XU.format;
+ 
+       function DU(UU) {
+         return "function" == typeof dU.alloc ? dU.alloc(UU) : new dU(UU)
+ ... (246 more added lines; see GitHub link above)
```

#### 907. `bundles/bloxd.io/main.js` (Changed code · before: `L24363` → after: `L93889-L93928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93889-L93928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93889-L93928) · [Before (L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24363)

```diff
-             return DD.visible || void 0 !== DD.pageAgeS && DD.pageAgeS <= 60
+             return function() {
+               var pU = this[UU];
+               return "function" == typeof pU ? pU.apply(this, arguments) : pU
+             }
+           }
+         },
+         bufferFrom: vU,
+         capitalize: AU,
+         copyOwnProperties: function(UU, pU, aU) {
+           var EU, cU, XU, dU = Object.getOwnPropertyNames(UU);
+           for (EU = 0, cU = dU.length; EU < cU; EU++)
+             if (XU = dU[EU], !pU.hasOwnProperty(XU) || aU) {
+               var HU = Object.getOwnPropertyDescriptor(UU, XU);
+               Object.defineProperty(pU, XU, HU)
+             } return pU
+         },
+ ... (24 more added lines; see GitHub link above)
```

#### 908. `bundles/bloxd.io/main.js` (Changed code · before: `L24365-L24383` → after: `L93930-L93948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93930-L93948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93930-L93948) · [Before (L24365-L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24365-L24383)

```diff
-           const nD = "undefined" === typeof window ? null : function() {
-             const DD = (0, TD.r)(),
-               ED = (0, TD.V)(3e5).filter(vD),
-               {
-                 pathname: aD,
-                 search: cD,
-                 hash: kD
-               } = window.location,
-               nD = function(DD) {
-                 var ED, aD;
-                 return DD.toLowerCase().startsWith(mD.e) ? null : null !== (ED = null === (aD = /^\/play\/([^/]+)/i.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : null
-               }(aD);
-             if (null === DD || !vD(DD) || ED.length < 2 || null === nD) return null;
-             const sD = `/game/${nD}`;
-             return window.history.replaceState(window.history.state, "", sD + cD + kD), {
-               from: aD + cD + kD,
- ... (3 more removed lines; see GitHub link above)
+           if (/true|null/.test(UU.slice(pU - 1, pU + 3))) return pU + 3;
+           if (/false/.test(UU.slice(pU - 1, pU + 4))) return pU + 4;
+           var EU = 0,
+             cU = !1;
+           do {
+             switch (aU) {
+               case "{":
+               case "[":
+                 cU || EU++;
+                 break;
+               case "}":
+               case "]":
+                 if (!cU && !--EU) return pU;
+                 break;
+               case '"':
+                 if (cU = !cU, !EU && !cU) return pU;
+ ... (3 more added lines; see GitHub link above)
```

#### 909. `bundles/bloxd.io/main.js` (Changed code · before: `L24385-L24483` → after: `L93950-L94092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R93950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L93950-L94092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L93950-L94092) · [Before (L24385-L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24385-L24483)

```diff
-           }();
-           let sD = null !== (cD = null === nD || void 0 === nD ? void 0 : nD.from) && void 0 !== cD ? cD : null;
-           const ID = uD();
- 
-           function uD() {
-             var DD;
-             return null !== (DD = (0, kD.b)()) && void 0 !== DD ? DD : 0
-           }
- 
-           function yD() {
-             if (null === sD || uD() !== ID) return null;
-             const DD = sD;
-             return sD = null, DD
-           }
- 
-           function SD(DD) {
- ... (83 more removed lines; see GitHub link above)
+           } while (aU = UU.charAt(pU++));
+           return -1
+         },
+         newBuffer: DU,
+         objectValues: function(UU) {
+           return Object.keys(UU).map((function(pU) {
+             return UU[pU]
+           }))
+         },
+         qualify: function(UU, pU) {
+           return ~UU.indexOf(".") ? UU = UU.replace(/^\./, "") : pU && (UU = pU + "." + UU), UU.split(".").forEach((function(pU) {
+             if (!nU(pU)) throw new Error(hU("invalid name: %j", UU))
+           })), UU
+         },
+         toMap: function(UU, pU) {
+           var aU, EU, cU = {};
+ ... (127 more added lines; see GitHub link above)
```

#### 910. `bundles/bloxd.io/main.js` (Changed code · before: `L24485-L24492` → after: `L94094-L94095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94094-L94095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94094-L94095) · [Before (L24485-L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24485-L24492)

```diff
-               }
-             }
-             const TD = await ED.activityDiscordContextWithin(3e4);
-             return null === TD ? {
-               next: "joinByName"
-             } : {
-               next: "joinWithContext",
-               discordContext: TD
+               default:
+                 return UU
```

#### 911. `bundles/bloxd.io/main.js` (Changed code · before: `L24494-L24572` → after: `L94097-L94345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94097-L94345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94097-L94345) · [Before (L24494-L24572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24494-L24572)

```diff
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           function cD() {
-             var DD;
-             const ED = "undefined" === typeof window || null === (DD = window.history.state) || void 0 === DD ? void 0 : DD.idx;
-             return "number" === typeof ED ? ED : null
-           }
- 
-           function mD(DD, ED) {
-             const aD = cD();
-             return null === aD || "PUSH" !== ED || window.history.state.key === DD.key ? aD : aD + 1
-           }
-           aD.d(ED, {
-             b: () => cD,
-             e: () => mD
-           })
- ... (63 more removed lines; see GitHub link above)
+           })), sU = EU[aU]; aU < XU; sU = EU[++aU]) rU(sU) || !lU(sU) ? dU += " " + sU : dU += " " + HU(sU);
+         return dU
+       }, pU.deprecate = function(UU, aU) {
+         if ("undefined" !== typeof process && !0 === process.noDeprecation) return UU;
+         if ("undefined" === typeof process) return function() {
+           return pU.deprecate(UU, aU).apply(this, arguments)
+         };
+         var EU = !1;
+         return function() {
+           if (!EU) {
+             if (process.throwDeprecation) throw new Error(aU);
+             process.traceDeprecation ? console.trace(aU) : console.error(aU), EU = !0
+           }
+           return UU.apply(this, arguments)
+         }
+       };
+ ... (233 more added lines; see GitHub link above)
```

#### 912. `bundles/bloxd.io/main.js` (Changed code · before: `L24574-L24597` → after: `L94347-L94350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94347-L94350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94347-L94350) · [Before (L24574-L24597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24574-L24597)

```diff
- 
-           function BD(DD, ED) {
-             const aD = XD(DD, ED);
-             zD();
-             const cD = {
-               startedAt: aD.startedAt,
-               endedAt: null
-             };
-             return AD.push(cD), {
-               end: () => {
-                 wD === aD && xD(), AD = AD.filter((DD => DD !== cD))
-               }
-             }
-           }
- 
-           function JD(DD) {
- ... (8 more removed lines; see GitHub link above)
+           try {
+             UU.apply(this, cU)
+           } catch (dU) {
+             aU(dU)
```

#### 913. `bundles/bloxd.io/main.js` (Changed code · before: `L24599-L24615` → after: `L94352-L94369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94352-L94369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94352-L94369) · [Before (L24599-L24615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24599-L24615)

```diff
- 
-           function XD(DD, ED) {
-             ! function() {
-               if (tD) return;
-               tD = !0, document.addEventListener("visibilitychange", CE), window.addEventListener("pagehide", (() => {
-                 GD = !0, SE()
-               })), window.addEventListener("pageshow", (DD => {
-                 GD = !1, DD.persisted && null !== wD && (AE(), CE())
-               }))
-             }(), fD();
-             const aD = {
-               client: DD,
-               snapshot: ED,
-               startedAt: Date.now(),
-               beat: setInterval(CE, SD),
-               appCopy: TE(),
- ... (1 more removed lines; see GitHub link above)
+           return EU
+         }
+         return Object.setPrototypeOf(pU, Object.getPrototypeOf(UU)), uU && Object.defineProperty(pU, uU, {
+           value: pU,
+           enumerable: !1,
+           writable: !1,
+           configurable: !0
+         }), Object.defineProperties(pU, EU(UU))
+       }, pU.promisify.custom = uU, pU.callbackify = function(UU) {
+         if ("function" !== typeof UU) throw new TypeError('The "original" argument must be of type Function');
+ 
+         function pU() {
+           for (var pU = [], aU = 0; aU < arguments.length; aU++) pU.push(arguments[aU]);
+           var EU = pU.pop();
+           if ("function" !== typeof EU) throw new TypeError("The last argument must be of type Function");
+           var cU = this,
+ ... (2 more added lines; see GitHub link above)
```

#### 914. `bundles/bloxd.io/main.js` (Changed code · before: `L24617-L24623` → after: `L94371-L94605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94371-L94605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94371-L94605) · [Before (L24617-L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24617-L24623)

```diff
-             return wD = aD, AE(), CE(), aD
-           }
- 
-           function oD() {
-             return null === wD ? null : {
-               client: wD.client,
-               snapshot: eE(wD)
+           UU.apply(this, pU).then((function(UU) {
+             process.nextTick(XU.bind(null, null, UU))
+           }), (function(UU) {
+             process.nextTick(YU.bind(null, UU, XU))
+           }))
+         }
+         return Object.setPrototypeOf(pU, Object.getPrototypeOf(UU)), Object.defineProperties(pU, EU(UU)), pU
+       }
+     }, , , , (UU, pU, aU) => {
+       var EU = aU(4330),
+         cU = aU(4563),
+         XU = aU(4572),
+         dU = aU(4616);
+ 
+       function HU(UU) {
+         return UU.call.bind(UU)
+ ... (219 more added lines; see GitHub link above)
```

#### 915. `bundles/bloxd.io/main.js` (Changed code · before: `L24626-L24647` → after: `L94608-L94802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94608-L94802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94608-L94802) · [Before (L24626-L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24626-L24647)

```diff
- 
-           function LD() {
-             CE()
-           }
- 
-           function xD() {
-             zD(), null !== wD && "home" !== wD.client && (fD(), PD = !0, null !== MD && XD("home", MD))
-           }
- 
-           function iD() {
-             var DD;
-             const ED = AD.at(-1);
-             return void 0 === ED ? null : Math.max(0, Math.round(((null !== (DD = ED.endedAt) && void 0 !== DD ? DD : Date.now()) - ED.startedAt) / 1e3))
-           }
- 
-           function zD() {
- ... (6 more removed lines; see GitHub link above)
+         }() : qU,
+         RU = aU(4465)(),
+         FU = aU(4471),
+         PU = aU(4483),
+         IU = aU(4475),
+         ZU = aU(4516),
+         xU = aU(4512),
+         zU = {},
+         BU = "undefined" !== typeof Uint8Array && FU ? FU(Uint8Array) : EU,
+         uU = {
+           __proto__: null,
+           "%AggregateError%": "undefined" === typeof AggregateError ? EU : AggregateError,
+           "%Array%": Array,
+           "%ArrayBuffer%": "undefined" === typeof ArrayBuffer ? EU : ArrayBuffer,
+           "%ArrayIteratorPrototype%": RU && FU ? FU([][Symbol.iterator]()) : EU,
+           "%AsyncFromSyncIteratorPrototype%": EU,
+ ... (179 more added lines; see GitHub link above)
```

#### 916. `bundles/bloxd.io/main.js` (Changed code · before: `L24649-L24656` → after: `L94804-L95201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R94804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L94804-L95201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L94804-L95201) · [Before (L24649-L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24649-L24656)

```diff
- 
-           function lD(DD) {
-             let {
-               client: ED,
-               visibleOnly: aD = !1
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const cD = Date.now() - DD;
-             return YD().filter((DD => DD.at >= cD && (void 0 === ED || DD.client === ED) && (!aD || DD.visible)))
+           throw new hU("intrinsic " + UU + " does not exist!")
+         };
+       UU.exports = function(UU, pU) {
+         if ("string" !== typeof UU || 0 === UU.length) throw new DU("intrinsic name must be a non-empty string");
+         if (arguments.length > 1 && "boolean" !== typeof pU) throw new DU('"allowMissing" argument must be a boolean');
+         if (null === tU(/^%?[^%]*%?$/, UU)) throw new hU("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
+         var aU = kU(UU),
+           EU = aU.length > 0 ? aU[0] : "",
+           cU = oU("%" + EU + "%", pU),
+           XU = cU.name,
+           dU = cU.value,
+           HU = !1,
+           sU = cU.alias;
+         sU && (EU = sU[0], jU(aU, iU([0, 1], sU)));
+         for (var vU = 1, AU = !0; vU < aU.length; vU += 1) {
+           var nU = aU[vU],
+ ... (382 more added lines; see GitHub link above)
```

#### 917. `bundles/bloxd.io/main.js` (Changed code · before: `L24658-L24663` → after: `L95203-L95208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95203-L95208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95203-L95208) · [Before (L24658-L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24658-L24663)

```diff
- 
-           function hD(DD) {
-             return lD(FD, {
-               client: DD,
-               visibleOnly: !0
-             })
+         },
+         HU = function(UU) {
+           try {
+             return !dU(UU) && (EU.call(UU), !0)
+           } catch (pU) {
+             return !1
```

#### 918. `bundles/bloxd.io/main.js` (Changed code · before: `L24665-L24676` → after: `L95210-L95341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95210-L95341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95210-L95341) · [Before (L24665-L24676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24665-L24676)

```diff
- 
-           function YD() {
-             if (null === HD) {
-               const DD = nE();
-               if (null !== DD && !ZD()) {
-                 const ED = gD(DD, Date.now());
-                 QD = "reload" === OD() ? ED : {
-                   ...ED,
-                   unconfirmed: !0
-                 }
-               }
-               HD = [...IE(), ...null === QD ? [] : [QD]]
+         },
+         sU = Object.prototype.toString,
+         hU = "function" === typeof Symbol && !!Symbol.toStringTag,
+         DU = !(0 in [, ]),
+         vU = function() {
+           return !1
+         };
+       if ("object" === typeof document) {
+         var AU = document.all;
+         sU.call(AU) === sU.call(document.all) && (vU = function(UU) {
+           if ((DU || !UU) && ("undefined" === typeof UU || "object" === typeof UU)) try {
+             var pU = sU.call(UU);
+             return ("[object HTMLAllCollection]" === pU || "[object HTML document.all class]" === pU || "[object HTMLCollection]" === pU || "[object Object]" === pU) && null == UU("")
+           } catch (aU) {}
+           return !1
+         })
+ ... (116 more added lines; see GitHub link above)
```

#### 919. `bundles/bloxd.io/main.js` (Changed code · before: `L24678-L24682` → after: `L95343-L95418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95343-L95418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95343-L95418) · [Before (L24678-L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24678-L24682)

```diff
-             return HD
-           }
- 
-           function UD() {
-             return YD(), QD
+           }, {
+             name: "serverProtocol",
+             type: ["null", "string"],
+             default: null
+           }, {
+             name: "serverHash",
+             type: ["null", "MD5"],
+             default: null
+           }, {
+             name: "meta",
+             type: ["null", VU],
+             default: null
+           }]
+         }, MU),
+         TU = new fU("", vU.forSchema({
+           name: "PingRequest",
+ ... (60 more added lines; see GitHub link above)
```

#### 920. `bundles/bloxd.io/main.js` (Changed code · before: `L24685-L24688` → after: `L95422-L95429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95422-L95429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95422-L95429) · [Before (L24685-L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24685-L24688)

```diff
-           function pD() {
-             if (null !== HD && null !== QD) {
-               const DD = QD;
-               HD = HD.filter((ED => ED !== DD)), QD = null
+         function DU(UU) {
+           if (dU._matchesPrefix(UU.id)) {
+             var pU = hU.concat(UU.payload);
+             try {
+               var aU = eU(rU, pU).head;
+               aU.serverHash && (dU._adapter = dU._getAdapter(aU))
+             } catch (cU) {
+               return void dU.destroy(cU)
```

#### 921. `bundles/bloxd.io/main.js` (Changed code · before: `L24692-L24707` → after: `L95488-L95496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95488-L95496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95488-L95496) · [Before (L24692-L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24692-L24707)

```diff
-           function gD(DD, ED) {
-             const aD = jE(DD.snapshot),
-               cD = DD.visible ? DD.beatAt : ED,
-               {
-                 pageAgeS: mD
-               } = DD.snapshot;
-             return {
-               at: cD,
-               client: DD.client,
-               visible: DD.visible,
-               ...null === aD ? {} : {
-                 distance: aD
-               },
-               ..."number" === typeof mD ? {
-                 pageAgeS: mD + Math.round((cD - DD.beatAt) / 1e3)
-               } : {}
+           function DU(UU) {
+             if (!cU.destroyed) {
+               if (!cU._writable) return void cU.once("_writable", (function() {
+                 DU(UU)
+               }));
+               cU._writable.write({
+                 id: aU,
+                 payload: [rU.toBuffer(sU), UU]
+               })
```

#### 922. `bundles/bloxd.io/main.js` (Changed code · before: `L24711-L24713` → after: `L95503-L95505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95503-L95505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95503-L95505) · [Before (L24711-L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24711-L24713)

```diff
-           function ZD() {
-             return null !== window.opener && "navigate" === OD() && 1 === history.length
-           }
+         function dU() {
+           cU.destroy()
+         }
```

#### 923. `bundles/bloxd.io/main.js` (Changed code · before: `L24715-L24717` → after: `L95507-L95539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95507-L95539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95507-L95539) · [Before (L24715-L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24715-L24717)

```diff
-           function OD() {
-             var DD;
-             return null === (DD = performance.getEntriesByType("navigation")[0]) || void 0 === DD ? void 0 : DD.type
+         function HU(UU) {
+           EU.removeListener("data", XU).removeListener("end", dU), cU.destroy(UU || !0)
+         }
+         process.nextTick((function() {
+           EU = pU.call(cU, (function(UU, pU) {
+             process.nextTick((function() {
+               UU ? HU(UU) : (cU._writable = pU.on("finish", HU), cU.emit("_writable"))
+             }))
+           })).on("data", XU).on("end", dU)
+         }))
+       }
+ 
+       function xU(UU, pU, aU, EU) {
+         IU.call(this, UU, EU), this._adapter = void 0, this._writable = aU.on("finish", sU), this._readable = pU.on("data", XU).on("end", HU), this.once("_drain", (function() {
+           this._readable.removeListener("data", XU).removeListener("data", dU).removeListener("end", HU)
+         })).once("eot", (function() {
+ ... (17 more added lines; see GitHub link above)
```

#### 924. `bundles/bloxd.io/main.js` (Changed code · before: `L24721` → after: `L95543-L95546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95543-L95546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95543-L95546) · [Before (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24721)

```diff
-             return "number" === typeof DD.snapshot.msSinceLeaving
+             cU.destroyed || cU._writable.write({
+               id: pU,
+               payload: [rU.toBuffer(DU), UU]
+             })
```

#### 925. `bundles/bloxd.io/main.js` (Changed code · before: `L24724-L24741` → after: `L95550-L95559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95550-L95559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95550-L95559) · [Before (L24724-L24741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24724-L24741)

```diff
-           function DE() {
-             if (void 0 === WD) {
-               const DD = nE(),
-                 ED = null === DD ? kE() : ZD() ? null : DD,
-                 aD = null !== ED && ED.visible && (!dD(ED) || function(DD) {
-                   const {
-                     msSinceLeaving: ED,
-                     msSinceVideoAd: aD,
-                     msSinceVideoAdOpened: cD
-                   } = DD.snapshot;
-                   return "number" === typeof ED && "number" === typeof aD && "number" === typeof cD && cD >= ED && aD <= ED
-                 }(ED));
-               WD = aD && "home" !== ED.client && Date.now() - ED.beatAt <= FD ? {
-                 client: ED.client,
-                 texturePack: "string" === typeof ED.snapshot.texturePack ? ED.snapshot.texturePack : null
-               } : null
- ... (2 more removed lines; see GitHub link above)
+         function dU(UU) {
+           var pU = UU.id;
+           if (cU._matchesPrefix(pU)) {
+             var aU = hU.concat(UU.payload);
+             cU._receive(aU, cU._adapter, (function(UU, aU) {
+               cU.destroyed || aU || cU._writable.write({
+                 id: pU,
+                 payload: [UU]
+               })
+             }))
```

#### 926. `bundles/bloxd.io/main.js` (Changed code · before: `L24744-L24746` → after: `L95712-L95714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95712-L95714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95712-L95714) · [Before (L24744-L24746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24744-L24746)

```diff
-           function EE() {
-             return qD
-           }
+       function wU(UU) {
+         return UU ? cU.getHash(UU).readInt16BE(0) << 16 : 0
+       }
```

#### 927. `bundles/bloxd.io/main.js` (Changed code · before: `L24748-L24750` → after: `L95716-L95718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95716-L95718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95716-L95718) · [Before (L24748-L24750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24748-L24750)

```diff
-           function aE(DD) {
-             rD(DD)
-           }
+       function OU(UU, pU) {
+         return (UU ^ pU) >> 16 === 0
+       }
```

#### 928. `bundles/bloxd.io/main.js` (Changed code · before: `L24752-L24756` → after: `L95720-L95722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95720-L95722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95720-L95722) · [Before (L24752-L24756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24752-L24756)

```diff
-           function cE() {
-             YD(), DE();
-             const DD = nE();
-             return vD.j.removeItem(ID), DD
-           }
+       function Up(UU) {
+         return !(!UU || !UU.pipe)
+       }
```

#### 929. `bundles/bloxd.io/main.js` (Changed code · before: `L24758-L24762` → after: `L95724-L95728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95724-L95728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95724-L95728) · [Before (L24758-L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24758-L24762)

```diff
-           function mE() {
-             DE();
-             const DD = kE();
-             return vD.h.removeItem(yD), DD
-           }
+       function pp(UU, pU) {
+         var aU = UU.message(pU);
+         if (!aU) throw new Error(nU("unknown message: %s", pU));
+         return aU
+       }
```

#### 930. `bundles/bloxd.io/main.js` (Changed code · before: `L24764-L24775` → after: `L95730-L95732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95730-L95732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95730-L95732) · [Before (L24764-L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24764-L24775)

```diff
-           function kE() {
-             if (!TE()) return null;
-             const DD = vD.h.getItem(yD);
-             return function(DD) {
-               if (!sE(DD)) return !1;
-               const {
-                 visit: ED,
-                 hiddenAt: aD
-               } = DD;
-               return vE(ED) && (null === aD || "number" === typeof aD)
-             }(DD) ? DD : null
-           }
+       function ap(UU) {
+         var pU, aU = [UU.wreq, UU.wres],
+           EU = [];
```

#### 931. `bundles/bloxd.io/main.js` (Changed code · before: `L24777-L24779` → after: `L95734-L95955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95734-L95955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95734-L95955) · [Before (L24777-L24779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24777-L24779)

```diff
-           function TE() {
-             return "mobileAndroid" === TD.siteUsed || "mobileIos" === TD.siteUsed
-           }
+         function cU() {
+           var aU = EU.pop();
+           if (aU) {
+             var XU = !1;
+             aU.call(UU.ctx, pU, (function(aU) {
+               XU ? UU.onError(oU("duplicate backward middleware call", aU)) : (pU = aU, XU = !0, cU())
+             }))
+           } else UU.onCompletion.call(UU.ctx, pU)
+         }! function XU(dU) {
+           var HU = !1;
+           dU < UU.fns.length ? UU.fns[dU].apply(UU.ctx, aU.concat((function(aU, sU) {
+             if (HU) UU.onError(oU("duplicate forward middleware call", aU));
+             else {
+               if (HU = !0, aU || UU.wres && (void 0 !== UU.wres.error || void 0 !== UU.wres.response)) return pU = aU, void cU();
+               sU && EU.push(sU), XU(++dU)
+             }
+ ... (206 more added lines; see GitHub link above)
```

#### 932. `bundles/bloxd.io/main.js` (Changed code · before: `L24781-L24782` → after: `L95957-L96421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R95957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L95957-L96421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L95957-L96421) · [Before (L24781-L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24781-L24782)

```diff
-           function vE(DD) {
-             return null === DD || "string" === typeof DD && (0, cD.xc)(DD)
+             function dU(UU, pU) {
+               aU ? aU.call(cU, UU, pU) : UU && EU.emit("error", UU)
+             }
+             pU ? (UU = pU.error, EU._strict$ || (void 0 === UU ? UU = null : vU.isType(XU, "union:unwrapped") ? "string" == typeof UU && (UU = new Error(UU)) : UU && UU.string && "string" == typeof UU.string && (UU = new Error(UU.string))), dU(UU, pU.response)) : dU()
+           }))
+         } else if (this._buffering$) AU("no active client channels, buffering call"), this.once("channel", (function() {
+           this._emitMessage$(UU, pU, aU)
+         }));
+         else {
+           var HU = new Error("no active channels");
+           process.nextTick((function() {
+             aU ? aU.call(new uU(UU._msg), HU) : EU.emit("error", HU)
+           }))
+         }
+       }, qU.prototype._createMessageHandler$ = function(UU) {
+         var pU = UU.requestType.getFields().map((function(UU) {
+ ... (449 more added lines; see GitHub link above)
```

#### 933. `bundles/bloxd.io/main.js` (Changed code · before: `L24786-L24787` → after: `L96425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R96425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L96425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L96425) · [Before (L24786-L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24786-L24787)

```diff
-             const DD = vD.j.getItem(ID);
-             return sE(DD) ? DD : null
+             "function" === typeof UU.removeListener && UU.removeListener("error", cU), aU([].slice.call(arguments))
```

#### 934. `bundles/bloxd.io/main.js` (Changed code · before: `L24789-L24792` → after: `L96427-L97023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R96427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L96427-L97023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L96427-L97023) · [Before (L24789-L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24789-L24792)

```diff
- 
-           function sE(DD) {
-             const ED = DD;
-             return "object" === typeof ED && null !== ED && 1 === ED.v && "string" === typeof ED.page && ("wasm" === ED.client || "js" === ED.client || "home" === ED.client) && "number" === typeof ED.startedAt && "number" === typeof ED.beatAt && "boolean" === typeof ED.visible && … [truncated]
+           CU(UU, pU, XU, {
+             once: !0
+           }), "error" !== pU && bU(UU, cU, {
+             once: !0
+           })
+         }))
+       }, XU.EventEmitter = XU, XU.prototype._events = void 0, XU.prototype._eventsCount = 0, XU.prototype._maxListeners = void 0;
+       var dU = 10;
+ 
+       function HU(UU) {
+         if ("function" !== typeof UU) throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof UU)
+       }
+ 
+       function sU(UU) {
+         return void 0 === UU._maxListeners ? XU.defaultMaxListeners : UU._maxListeners
+       }
+ ... (581 more added lines; see GitHub link above)
```

#### 935. `bundles/bloxd.io/main.js` (Changed code · before: `L24794-L24797` → after: `L97025-L97052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97025-L97052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97025-L97052) · [Before (L24794-L24797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24794-L24797)

```diff
- 
-           function IE() {
-             const DD = vD.j.getItem(uD);
-             return Array.isArray(DD) ? DD : []
+         }, {
+           key: "unshift",
+           value: function(UU) {
+             var pU = {
+               data: UU,
+               next: this.head
+             };
+             0 === this.length && (this.tail = pU), this.head = pU, ++this.length
+           }
+         }, {
+           key: "shift",
+           value: function() {
+             if (0 !== this.length) {
+               var UU = this.head.data;
+               return 1 === this.length ? this.head = this.tail = null : this.head = this.head.next, --this.length, UU
+             }
+ ... (12 more added lines; see GitHub link above)
```

#### 936. `bundles/bloxd.io/main.js` (Changed code · before: `L24799-L24801` → after: `L97054-L97059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97054-L97059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97054-L97059) · [Before (L24799-L24801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24799-L24801)

```diff
- 
-           function uE(DD) {
-             vD.j.setItem(uD, [...IE(), DD].slice(-CD))
+         }, {
+           key: "concat",
+           value: function(UU) {
+             if (0 === this.length) return sU.alloc(0);
+             for (var pU, aU, EU, cU = sU.allocUnsafe(UU >>> 0), XU = this.head, dU = 0; XU;) pU = XU.data, aU = cU, EU = dU, sU.prototype.copy.call(pU, aU, EU), dU += XU.data.length, XU = XU.next;
+             return cU
```

#### 937. `bundles/bloxd.io/main.js` (Changed code · before: `L24803-L24815` → after: `L97061-L97109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97061-L97109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97061-L97109) · [Before (L24803-L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24803-L24815)

```diff
- 
-           function yE(DD) {
-             return "undefined" === typeof BroadcastChannel ? Promise.resolve(!1) : new Promise((ED => {
-               const aD = new BroadcastChannel(VD),
-                 cD = setTimeout((() => {
-                   aD.close(), ED(!1)
-                 }), jD);
-               aD.onmessage = mD => {
-                 var kD;
-                 (null === (kD = mD.data) || void 0 === kD ? void 0 : kD.alive) === DD && (clearTimeout(cD), aD.close(), ED(!0))
-               }, aD.postMessage({
-                 ask: DD
-               })
+         }, {
+           key: "consume",
+           value: function(UU, pU) {
+             var aU;
+             return UU < this.head.data.length ? (aU = this.head.data.slice(0, UU), this.head.data = this.head.data.slice(UU)) : aU = UU === this.head.data.length ? this.shift() : pU ? this._getString(UU) : this._getBuffer(UU), aU
+           }
+         }, {
+           key: "first",
+           value: function() {
+             return this.head.data
+           }
+         }, {
+           key: "_getString",
+           value: function(UU) {
+             var pU = this.head,
+               aU = 1,
+ ... (33 more added lines; see GitHub link above)
```

#### 938. `bundles/bloxd.io/main.js` (Changed code · before: `L24819-L24821` → after: `L97171-L97538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97171-L97538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97171-L97538) · [Before (L24819-L24821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24819-L24821)

```diff
-           function SE() {
-             var DD;
-             null === (DD = KD) || void 0 === DD || DD.close(), KD = null, vD.j.removeItem(ID), vD.h.removeItem(yD)
+           function EU(pU, aU, EU) {
+             return UU.call(this, cU(pU, aU, EU)) || this
+           }
+           return aU = UU, (pU = EU).prototype = Object.create(aU.prototype), pU.prototype.constructor = pU, pU.__proto__ = aU, EU
+         }(EU);
+         XU.prototype.name = EU.name, XU.prototype.code = UU, pU[UU] = XU
+       }
+ 
+       function EU(UU, pU) {
+         if (Array.isArray(UU)) {
+           var aU = UU.length;
+           return UU = UU.map((function(UU) {
+             return String(UU)
+           })), aU > 2 ? "one of ".concat(pU, " ").concat(UU.slice(0, aU - 1).join(", "), ", or ") + UU[aU - 1] : 2 === aU ? "one of ".concat(pU, " ").concat(UU[0], " or ").concat(UU[1]) : "of ".concat(pU, " ").concat(UU[0])
+         }
+         return "of ".concat(pU, " ").concat(String(UU))
+ ... (352 more added lines; see GitHub link above)
```

#### 939. `bundles/bloxd.io/main.js` (Changed code · before: `L24823-L24852` → after: `L97540-L98032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R97540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L97540-L98032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L97540-L98032) · [Before (L24823-L24852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24823-L24852)

```diff
- 
-           function CE() {
-             const DD = wD;
-             if (null === DD || GD) return;
-             const ED = (0, nD.v)(),
-               aD = {
-                 v: 1,
-                 page: bD,
-                 client: DD.client,
-                 startedAt: DD.startedAt,
-                 beatAt: Date.now(),
-                 visible: "visible" === document.visibilityState,
-                 snapshot: {
-                   ...wE(),
-                   ...eE(DD)
-                 },
- ... (14 more removed lines; see GitHub link above)
+         };
+ 
+       function XU(UU) {
+         if (!UU) return "utf8";
+         for (var pU;;) switch (UU) {
+           case "utf8":
+           case "utf-8":
+             return "utf8";
+           case "ucs2":
+           case "ucs-2":
+           case "utf16le":
+           case "utf-16le":
+             return "utf16le";
+           case "latin1":
+           case "binary":
+             return "latin1";
+ ... (477 more added lines; see GitHub link above)
```

#### 940. `bundles/bloxd.io/main.js` (Changed code · before: `L24855-L24867` → after: `L98036-L98037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98036-L98037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98036-L98037) · [Before (L24855-L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24855-L24867)

```diff
-           }
- 
-           function FE() {
-             return null === wD || "home" === wD.client ? null : jE(eE(wD))
-           }
- 
-           function jE(DD) {
-             let {
-               renderDistance: ED,
-               renderDistanceVertical: aD
-             } = DD;
-             return "number" === typeof ED && "number" === typeof aD ? [ED, aD] : null
-           }
+           }))
+         }
```

#### 941. `bundles/bloxd.io/main.js` (Changed code · before: `L24869-L24880` → after: `L98039-L98073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98039-L98073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98039-L98073) · [Before (L24869-L24880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24869-L24880)

```diff
-           function VE() {
-             const DD = wD;
-             return null === DD ? {
-               client: null,
-               playedS: null,
-               snapshot: wE()
-             } : {
-               client: DD.client,
-               playedS: Math.round((Date.now() - DD.startedAt) / 1e3),
-               snapshot: {
-                 ...wE(),
-                 ...eE(DD)
+         function HU(UU, aU, EU, HU) {
+           var hU = [];
+           ! function DU() {
+             var vU = aU.shift();
+             if (!vU) {
+               hU.reverse();
+               try {
+                 hU.forEach((function(pU) {
+                   sU(UU, pU)
+                 }))
+               } catch (nU) {
+                 return void HU(nU)
+               }
+               return void HU(null, UU)
+             }
+             var AU = XU.join(EU, vU.name);
+ ... (19 more added lines; see GitHub link above)
```

#### 942. `bundles/bloxd.io/main.js` (Changed code · before: `L24883-L24885` → after: `L98098-L98472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98098-L98472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98098-L98472) · [Before (L24883-L24885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24883-L24885)

```diff
-           }
- 
-           function eE(DD) {
+             aU(null, pU)
+           } else aU(new Error("empty root import"))
+         }))
+       }
+ 
+       function hU(UU, pU) {
+         pU = pU || {}, this._tk = new DU(UU), this._ackVoidMessages = !!pU.ackVoidMessages, this._implicitTags = !pU.delimitedCollections, this._typeRefs = pU.typeRefs || HU
+       }
+ 
+       function DU(UU) {
+         this._str = UU, this.pos = 0
+       }
+ 
+       function vU(UU) {
+         for (var pU = UU.replace(/^[ \t]+|[ \t]+$/g, "").split("\n").map((function(UU, pU) {
+             return pU ? UU.replace(/^\s*\*\s?/, "") : UU
+ ... (359 more added lines; see GitHub link above)
```

#### 943. `bundles/bloxd.io/main.js` (Changed code · before: `L24887` → after: `L98474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98474) · [Before (L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24887)

```diff
-               return DD.snapshot()
+               return JSON.parse(aU)
```

#### 944. `bundles/bloxd.io/main.js` (Changed code · before: `L24889` → after: `L98476-L98494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98476-L98494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98476-L98494) · [Before (L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24889)

```diff
-               return console.warn("Couldn't read the page kill snapshot", ED), {}
+               sU(UU, {
+                 importHook: EU.createSyncImportHook()
+               }, (function(UU, EU) {
+                 pU = UU ? aU : EU
+               }))
+             }
+           } else pU = UU;
+           if ("string" != typeof pU || "null" === pU) return pU;
+           try {
+             return JSON.parse(pU)
+           } catch (cU) {
+             try {
+               return hU.readProtocol(pU)
+             } catch (cU) {
+               try {
+                 return hU.readSchema(pU)
+ ... (3 more added lines; see GitHub link above)
```

#### 945. `bundles/bloxd.io/main.js` (Changed code · before: `L24892-L24901` → after: `L98497-L98598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98497-L98598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98497-L98598) · [Before (L24892-L24901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24892-L24901)

```diff
- 
-           function bE() {
-             return Date.now() - performance.timeOrigin
-           }
- 
-           function WE() {
-             const DD = performance.memory;
-             return {
-               jsHeapMiB: DD ? ME(Reflect.get(DD, "usedJSHeapSize")) : null,
-               jsHeapLimitMiB: DD ? ME(Reflect.get(DD, "jsHeapSizeLimit")) : null
+         },
+         readProtocol: hU.readProtocol,
+         readSchema: hU.readSchema
+       }
+     }, , , , , , UU => {
+       function pU() {
+         return new Error("unsupported in the browser")
+       }
+       UU.exports = {
+         createImportHook: function() {
+           return function(UU, aU, EU) {
+             EU(pU())
+           }
+         },
+         createSyncImportHook: function() {
+           return function() {
+ ... (86 more added lines; see GitHub link above)
```

#### 946. `bundles/bloxd.io/main.js` (Changed code · before: `L24903-L24911` → after: `L98600-L98639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98600-L98639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98600-L98639) · [Before (L24903-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24903-L24911)

```diff
-           }
- 
-           function wE() {
-             var DD, ED;
-             return {
-               pageAgeS: Math.round(bE() / 1e3),
-               deviceMemory: null !== (DD = navigator.deviceMemory) && void 0 !== DD ? DD : null,
-               cores: null !== (ED = navigator.hardwareConcurrency) && void 0 !== ED ? ED : null,
-               ...WE()
+             var AU = UU.charCodeAt(EU + vU);
+             if (AU !== aU.charCodeAt(HU + vU)) break;
+             47 === AU && (DU = vU)
+           }
+           var nU = "";
+           for (vU = EU + DU + 1; vU <= XU; ++vU) vU !== XU && 47 !== UU.charCodeAt(vU) || (0 === nU.length ? nU += ".." : nU += "/..");
+           return nU.length > 0 ? nU + aU.slice(HU + DU) : (HU += DU, 47 === aU.charCodeAt(HU) && ++HU, aU.slice(HU))
+         },
+         _makeLong: function(UU) {
+           return UU
+         },
+         dirname: function(UU) {
+           if (pU(UU), 0 === UU.length) return ".";
+           for (var aU = UU.charCodeAt(0), EU = 47 === aU, cU = -1, XU = !0, dU = UU.length - 1; dU >= 1; --dU)
+             if (47 === (aU = UU.charCodeAt(dU))) {
+               if (!XU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 947. `bundles/bloxd.io/main.js` (Changed code · before: `L24914-L24916` → after: `L98643-L98660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R98643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L98643-L98660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L98643-L98660) · [Before (L24914-L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24914-L24916)

```diff
- 
-           function ME(DD) {
-             return Math.round(DD / eD * 10) / 10
+           for (EU = UU.length - 1; EU >= 0; --EU)
+             if (47 === UU.charCodeAt(EU)) {
+               if (!dU) {
+                 cU = EU + 1;
+                 break
+               }
+             } else - 1 === XU && (dU = !1, XU = EU + 1);
+           return -1 === XU ? "" : UU.slice(cU, XU)
+         },
+         extname: function(UU) {
+           pU(UU);
+           for (var aU = -1, EU = 0, cU = -1, XU = !0, dU = 0, HU = UU.length - 1; HU >= 0; --HU) {
+             var sU = UU.charCodeAt(HU);
+             if (47 !== sU) - 1 === cU && (XU = !1, cU = HU + 1), 46 === sU ? -1 === aU ? aU = HU : 1 !== dU && (dU = 1) : -1 !== aU && (dU = -1);
+             else if (!XU) {
+               EU = HU + 1;
+ ... (2 more added lines; see GitHub link above)
```

#### 948. `bundles/bloxd.io/main.js` (Changed code · before: `L24919-L24954` → after: `L100247-L100252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R100247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L100247-L100252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L100247-L100252) · [Before (L24919-L24954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24919-L24954)

```diff
-           function AE() {
-             if (null === KD && "undefined" !== typeof BroadcastChannel) try {
-               const DD = new BroadcastChannel(VD);
-               DD.onmessage = ED => {
-                 var aD;
-                 (null === (aD = ED.data) || void 0 === aD ? void 0 : aD.ask) === bD && DD.postMessage({
-                   alive: bD
-                 })
-               }, KD = DD
-             } catch (DD) {
-               console.warn("Couldn't open the page kill channel", DD)
-             }
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => vD,
- ... (20 more removed lines; see GitHub link above)
+         function vU(UU) {
+           for (let pU = 0; pU < hU; pU++) {
+             if (UU < DU[pU]) return {
+               level: pU,
+               pointsIntoCurrentLevel: UU,
+               totalPointsForNextLevel: DU[pU]
```

#### 949. `bundles/bloxd.io/main.js` (Changed code · before: `L24956-L24963` → after: `L100254-L100299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R100254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L100254-L100299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L100254-L100299) · [Before (L24956-L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24956-L24963)

```diff
-           let uD = null,
-             yD = null,
-             SD = !1;
-           const CD = [];
- 
-           function FD(DD) {
-             return CD.push(DD), () => {
-               const ED = CD.indexOf(DD); - 1 !== ED && CD.splice(ED, 1)
+             UU -= DU[pU]
+           }
+           return {
+             level: hU,
+             pointsIntoCurrentLevel: UU,
+             totalPointsForNextLevel: 0
+           }
+         }
+         UU.getFriendshipLevelInfo = vU, UU.getFriendshipBarText = function(UU) {
+           let {
+             level: pU,
+             pointsIntoCurrentLevel: aU,
+             totalPointsForNextLevel: EU
+           } = UU;
+           return pU === hU ? null : `${Math.ceil(aU)}/${Math.ceil(EU)}`
+         }, UU.getIconsFromFriendshipPoints = function(UU) {
+ ... (30 more added lines; see GitHub link above)
```

#### 950. `bundles/bloxd.io/main.js` (Changed code · before: `L24965-L25003` → after: `L100301-L100321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R100301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L100301-L100321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L100301-L100321) · [Before (L24965-L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L24965-L25003)

```diff
-           }
- 
-           function jD(DD) {
-             const ED = FD(((aD, cD) => {
-               ED(), DD(aD, cD)
-             }));
-             return ED
-           }
- 
-           function VD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kD.j;
-             const ED = (0, mD.c)(DD, ID),
-               aD = null !== ED && (0, mD.e)(DD, ID),
-               TD = aD ? ED : (0, cD.e)();
-             (0, mD.l)(DD, ID, TD);
-             const vD = SD ? "return" : "load";
- ... (23 more removed lines; see GitHub link above)
+           },
+           "Special Drops": {
+             icon: (UU, pU, aU) => {
+               var EU, cU;
+               return null !== (EU = null === (cU = pU.tameInfo) || void 0 === cU ? void 0 : cU.guaranteedDrop) && void 0 !== EU ? EU : "Question Mark"
+             },
+             displayName: (UU, pU, aU) => {
+               var EU;
+               const cU = null === (EU = pU.tameInfo) || void 0 === EU ? void 0 : EU.guaranteedDrop,
+                 dU = UU.getDefaultItemStat(cU, "displayName");
+               return [{
+                 translationKey: "mobAiPlugin:specialDropsTitle"
+               }, " (", ...(0, XU.pb)(dU), ")"]
+             },
+             description: (UU, pU, aU) => {
+               var EU, cU;
+ ... (5 more added lines; see GitHub link above)
```

#### 951. `bundles/bloxd.io/main.js` (Changed code · before: `L25008-L25035` → after: `L101574-L101636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R101574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L101574-L101636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L101574-L101636) · [Before (L25008-L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25008-L25035)

```diff
-             return null !== uD
-           }
- 
-           function wD() {
-             null !== uD && (clearInterval(uD), uD = null)
-           }
- 
-           function MD() {
-             return yD
-           }
- 
-           function AD() {
-             VD();
-             const DD = () => {
-               yD = performance.now()
-             };
- ... (12 more removed lines; see GitHub link above)
+             for (var pU, aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
+             return (pU = UU.call.apply(UU, [this].concat(EU)) || this).appliedClasses = {
+               appear: {},
+               enter: {},
+               exit: {}
+             }, pU.onEnter = function(UU, aU) {
+               var EU = pU.resolveArguments(UU, aU),
+                 cU = EU[0],
+                 XU = EU[1];
+               pU.removeClasses(cU, "exit"), pU.addClass(cU, XU ? "appear" : "enter", "base"), pU.props.onEnter && pU.props.onEnter(UU, aU)
+             }, pU.onEntering = function(UU, aU) {
+               var EU = pU.resolveArguments(UU, aU),
+                 cU = EU[0],
+                 XU = EU[1] ? "appear" : "enter";
+               pU.addClass(cU, XU, "active"), pU.props.onEntering && pU.props.onEntering(UU, aU)
+             }, pU.onEntered = function(UU, aU) {
+ ... (47 more added lines; see GitHub link above)
```

#### 952. `bundles/bloxd.io/main.js` (Changed code · before: `L25037-L25070` → after: `L101638-L101777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R101638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L101638-L101777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L101638-L101777) · [Before (L25037-L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25037-L25070)

```diff
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => mD,
-             e: () => kD,
-             i: () => TD,
-             l: () => vD
-           });
-           var cD = aD(148);
- 
-           function mD(DD, ED) {
-             const aD = DD.getItem(ED.idStorageKey);
-             return "string" === typeof aD && (0, cD.xc)(aD) ? aD : null
-           }
- 
-           function kD(DD, ED) {
- ... (18 more removed lines; see GitHub link above)
+           }, pU
+         }(sU.Component);
+       qU.defaultProps = {
+         classNames: ""
+       }, qU.propTypes = {};
+       const lU = qU
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => cU
+       });
+       var EU = aU(4903);
+ 
+       function cU(UU, pU) {
+         UU.prototype = Object.create(pU.prototype), UU.prototype.constructor = UU, (0, EU.c)(UU, pU)
+       }
+     }, , , , , (UU, pU, aU) => {
+ ... (124 more added lines; see GitHub link above)
```

#### 953. `bundles/bloxd.io/main.js` (Changed code · before: `L25072-L25086` → after: `L101779-L101948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R101779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L101779-L101948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L101779-L101948) · [Before (L25072-L25086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25072-L25086)

```diff
-             mD = new Map;
- 
-           function kD(DD) {
-             "function" === typeof reportError ? reportError(DD) : setTimeout((() => {
-               throw DD
-             }))
-           }
- 
-           function TD(DD) {
-             for (const cD of null !== (ED = mD.get(DD.type)) && void 0 !== ED ? ED : []) {
-               var ED;
-               if (cD.subscribed) try {
-                 cD.handler(DD)
-               } catch (aD) {
-                 kD(aD)
+             onFailed: UU => {
+               "popup_blocked" !== UU.code && (0, WU.w)("prompt.accept", "signIn", "link_failed"), FU(UU)
+             }
+           }), !zU && !PU && (0, qU.jsx)(MU.b, {
+             onPress: pU,
+             showProgressUpdateMessage: !0,
+             onlyTypes: "crazygames" === sU.siteUsed ? xU : void 0
+           })]
+         })
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => HU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+ ... (154 more added lines; see GitHub link above)
```

#### 954. `bundles/bloxd.io/main.js` (Changed code · before: `L25088-L25089` → after: `L101950-L102034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R101950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L101950-L102034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L101950-L102034) · [Before (L25088-L25089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25088-L25089)

```diff
-             }
-           }
+             },
+             showKeys: MU,
+             hide: KU
+           })]
+         })
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => sU,
+         g: () => hU
+       });
+       var EU = aU(467),
+         cU = aU(28),
+         XU = aU(1428),
+         dU = aU(1436);
+       let HU = null;
+ ... (69 more added lines; see GitHub link above)
```

#### 955. `bundles/bloxd.io/main.js` (Changed code · before: `L25091-L25105` → after: `L102036-L102046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102036-L102046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102036-L102046) · [Before (L25091-L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25091-L25105)

```diff
-           function vD(DD, ED, aD) {
-             var kD;
-             if (null !== aD && void 0 !== aD && aD.aborted) return () => {};
-             const vD = {
-                 handler: ED,
-                 subscribed: !0
-               },
-               nD = null !== (kD = mD.get(DD)) && void 0 !== kD ? kD : [];
-             0 === nD.length && window.addEventListener(DD, TD, cD), mD.set(DD, [...nD, vD]);
-             const sD = () => {
-               var ED;
-               if (!vD.subscribed) return;
-               vD.subscribed = !1, null === aD || void 0 === aD || aD.removeEventListener("abort", sD);
-               const kD = (null !== (ED = mD.get(DD)) && void 0 !== ED ? ED : []).filter((DD => DD !== vD));
-               mD.set(DD, kD), 0 === kD.length && window.removeEventListener(DD, TD, cD)
+       function CU(UU) {
+         switch (UU.kind) {
+           case "gameTakenDown":
+             return () => {
+               (0, hU.navigatePreserveSearch)((0, DU.t)((0, XU.d)(UU.schematicId), "manage"))
+             };
+           case "thumbnailRejected":
+           case "thumbnailApproved":
+           case "thumbnailRestored":
+             return () => {
+               (0, hU.navigatePreserveSearch)(null !== UU.schematicId ? (0, DU.t)((0, XU.d)(UU.schematicId), "manage") : "/studio")
```

#### 956. `bundles/bloxd.io/main.js` (Changed code · before: `L25107` → after: `L102048-L102195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102048-L102195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102048-L102195) · [Before (L25107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25107)

```diff
-             return null === aD || void 0 === aD || aD.addEventListener("abort", sD), sD
+           case "reportActioned":
+             return null
+         }
+       }
+ 
+       function rU(UU) {
+         return "reportActioned" === UU.kind
+       }
+ 
+       function TU(UU) {
+         let {
+           notice: pU
+         } = UU;
+         return (0, MU.jsx)(sU.d, {
+           name: "reportActioned" === pU.kind ? "circle-check" : "gavel"
+         })
+ ... (132 more added lines; see GitHub link above)
```

#### 957. `bundles/bloxd.io/main.js` (Changed code · before: `L25109-L25112` → after: `L102197-L102345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102197-L102345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102197-L102345) · [Before (L25109-L25112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25109-L25112)

```diff
-         }, , , , , , , , (DD, ED, aD) => {
-           function cD() {
-             var DD;
-             return null !== (DD = "1snwdh") ? DD : ""
+         }), [dU.callToActionButton, fU]), (0, KU.jsxs)(EU.e, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: "UpdateLog AnimFadeIn",
+           style: {
+             animationDelay: .1 * (HU + 1) + "s",
+             flexDirection: TU ? "column-reverse" : "row"
+           },
+           children: [(0, KU.jsxs)("div", {
+             className: "UpdateLeft",
+             children: [(0, KU.jsx)("div", {
+               className: "UpdateDate",
+               children: dU.date.toLocaleDateString()
+             }), (0, KU.jsx)("div", {
+               className: "UpdateTitle",
+ ... (133 more added lines; see GitHub link above)
```

#### 958. `bundles/bloxd.io/main.js` (Changed code · before: `L25114-L25183` → after: `L102347-L102349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102347-L102349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102347-L102349) · [Before (L25114-L25183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25114-L25183)

```diff
- 
-           function mD() {
-             const DD = cD();
-             return "" === DD ? {} : {
-               clientBuild: DD
-             }
-           }
-           aD.d(ED, {
-             c: () => mD,
-             g: () => cD
-           })
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => bD,
-             d: () => RD,
-             f: () => oD,
- ... (54 more removed lines; see GitHub link above)
+           case "navigate":
+             return () => {
+               (0, DU.navigatePreserveSearch)(UU.to)
```

#### 959. `bundles/bloxd.io/main.js` (Changed code · before: `L25185-L25216` → after: `L102351-L102421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102351-L102421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102351-L102421) · [Before (L25185-L25216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25185-L25216)

```diff
-             for (const cD in ED)
-               if (window.location.href.includes(cD) || yD.siteUsed === cD || yD.subsiteUsed === cD) {
-                 DD = cD;
-                 break
-               } if (console.log(`Aggregator is ${DD}`), "bloxd.io" === DD && eD.n) return KD = !0,
-               function(DD) {
-                 const {
-                   topGameGroup: ED
-                 } = DD.availableGameNamesWithVariation, aD = ED[0];
-                 if (!aD || 0 === aD.length) return DD;
-                 const cD = new Set(ED.flat(2)),
-                   kD = DD => !cD.has(DD) && !(0, CD.L)(mD.c[DD]) && (cD.add(DD), !0),
-                   TD = aD.map((() => []));
-                 MD.forEach(((DD, ED) => {
-                   TD[Math.min(ED, aD.length - 1)].push(...DD.filter(kD))
-                 }));
- ... (16 more removed lines; see GitHub link above)
+           case "openUrl":
+             return () => {
+               window.open(UU.url)
+             };
+           case "openAppStore":
+             return () => {
+               (0, bU.g)(UU.store, UU.placement)
+             };
+           case "custom":
+             return TU[UU.id].callback
+         }
+       }
+       var WU = aU(3086),
+         qU = aU(3084),
+         lU = aU(5018),
+         RU = aU(5026),
+ ... (55 more added lines; see GitHub link above)
```

#### 960. `bundles/bloxd.io/main.js` (Changed code · before: `L25218-L25235` → after: `L102423-L102441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102423-L102441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102423-L102441) · [Before (L25218-L25235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25218-L25235)

```diff
-                 const aD = DD.availableGameNamesWithVariation.topGameGroup,
-                   cD = null === (ED = aD[0]) || void 0 === ED ? void 0 : ED[0];
-                 if (!cD || cD.includes(WD)) return DD;
-                 const mD = aD.map(((DD, ED) => DD.map(((DD, aD) => {
-                   var cD;
-                   const mD = DD.filter((DD => DD !== WD));
-                   return 0 !== ED ? mD : 0 === aD ? [...mD, WD] : [...mD, ...null !== (cD = wD[aD]) && void 0 !== cD ? cD : []]
-                 }))));
-                 return {
-                   ...DD,
-                   availableGameNamesWithVariation: {
-                     ...DD.availableGameNamesWithVariation,
-                     topGameGroup: mD
-                   }
-                 }
-               }(sD.d);
- ... (2 more removed lines; see GitHub link above)
+                 const {
+                   color: cU,
+                   label: XU,
+                   action: dU
+                 } = UU.callToAction, HU = "custom" === dU.type ? (EU = dU.id, TU[EU]) : void 0;
+                 pU.callToActionButton = {
+                   color: cU,
+                   content: null !== (aU = null === HU || void 0 === HU ? void 0 : HU.content) && void 0 !== aU ? aU : (0, CU.jsx)(IU, {
+                     label: XU
+                   }),
+                   callback: fU(dU)
+                 }, null !== HU && void 0 !== HU && HU.shouldShow && (pU.callToActionButton.shouldShow = HU.shouldShow)
+               }
+               var EU;
+               return pU
+             }));
+ ... (3 more added lines; see GitHub link above)
```

#### 961. `bundles/bloxd.io/main.js` (Changed code · before: `L25237-L25259` → after: `L102443-L103597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R102443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L102443-L103597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L102443-L103597) · [Before (L25237-L25259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25237-L25259)

```diff
-             return ED[DD]
-           }();
- 
-           function QD() {
-             return KD ? PD : FD.cc
-           }
- 
-           function rD() {
-             return KD ? 2 : 1
-           }
- 
-           function qD() {
-             return tD
-           }
-           const BD = null === HD || void 0 === HD ? void 0 : HD.gameConfigOverrides;
-           if (BD)
- ... (7 more removed lines; see GitHub link above)
+             return null !== (pU = UU.showIf) && void 0 !== pU ? pU : []
+           })))],
+           cU = new Set;
+         return await Promise.all(EU.map((async UU => {
+           await xU[UU]() && cU.add(UU)
+         }))), pU.filter((UU => void 0 === UU.showIf || cU.has(UU.showIf)))
+       }
+       async function BU() {
+         if (!cU.g.getItem(WU.l)) return await YU(), [];
+         const UU = await (0, WU.k)();
+         return (await zU()).filter((pU => pU.date.getTime() > UU))
+       }
+       async function uU() {
+         const [UU, pU] = await Promise.all([BU(), (0, WU.h)()]);
+         return UU.filter((UU => (0, lU.g)(UU) && !pU.has((0, lU.c)(UU))))
+       }
+ ... (1139 more added lines; see GitHub link above)
```

#### 962. `bundles/bloxd.io/main.js` (Changed code · before: `L25261-L25262` → after: `L103599-L103839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R103599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L103599-L103839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L103599-L103839) · [Before (L25261-L25262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25261-L25262)

```diff
- 
-           function RD() {
+         },
+         RU = {
+           id: "CodeEditor",
+           icon: "code",
+           noaAction: null,
+           open: () => {
+             (0, DU.q)(sU.gameBridge.lookup("localPos", null), "pause_menu")
+           }
+         },
+         FU = {
+           id: "Emotes",
+           icon: "face-smile",
+           noaAction: "OpenEmoteWheel",
+           open: () => {
+             HU.n.Ov("requestToggleEmoteWheel")
+           }
+ ... (225 more added lines; see GitHub link above)
```

#### 963. `bundles/bloxd.io/main.js` (Changed code · before: `L25264-L25268` → after: `L103841-L103845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R103841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L103841-L103845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L103841-L103845) · [Before (L25264-L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25264-L25268)

```diff
-             const ED = null !== (DD = JD().availableGameNamesWithVariation.categoryGroup) && void 0 !== DD ? DD : [];
-             return (0, ID.i)(ED)
-           }
- 
-           function XD() {
+             return null !== (pU = HU.e.values[UU]) && void 0 !== pU ? pU : null
+           },
+           [DU, vU] = (0, EU.useState)(XU);
+         return AU(UU, vU), (0, EU.useEffect)((() => {
+           vU((UU => {
```

#### 964. `bundles/bloxd.io/main.js` (Changed code · before: `L25270-L25277` → after: `L103847-L103937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R103847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L103847-L103937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L103847-L103937) · [Before (L25270-L25277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25270-L25277)

```diff
-             return KD ? function(DD) {
-               return DD.filter((DD => !GD.has(DD)))
-             }(DD) : DD
-           }
- 
-           function oD() {
-             const DD = (0, uD.c)(JD());
-             return cD.g.filter((ED => DD.includes(ED)))
+             return UU === pU ? UU : (0, dU.b)(pU)
+           }))
+         }), [UU]), pU.inGameUi || "inGame" === cU ? DU : null
+       }
+ 
+       function vU(UU) {
+         const pU = DU(UU),
+           aU = DU("_spectatorHud");
+         return (0, cU.e)(aU, UU, pU)
+       }
+ 
+       function AU(UU, pU) {
+         const aU = (0, EU.useRef)(pU);
+         aU.current = pU, (0, EU.useEffect)((() => HU.e.subscribe(UU, (UU => {
+           aU.current((0, dU.b)(UU))
+         }))), [UU])
+ ... (75 more added lines; see GitHub link above)
```

#### 965. `bundles/bloxd.io/main.js` (Changed code · before: `L25279-L25289` → after: `L103939-L104967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R103939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L103939-L104967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L103939-L104967) · [Before (L25279-L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25279-L25289)

```diff
- 
-           function LD(DD, ED) {
-             const aD = DD.trim().toLowerCase();
-             if (!aD) return [];
-             const kD = new Set((0, FD.sc)(aD)),
-               TD = [...(0, uD.e)(JD()), ...(0, cD.m)(oD())];
-             return [...new Set(TD)].filter((DD => {
-               if ((0, jD.k)(DD)) return !1;
-               const cD = mD.c[DD];
-               return !(0, CD.L)(cD) && (ED(cD.title).toLowerCase().includes(aD) || ED(cD.description).toLowerCase().includes(aD) || kD.has(cD.type))
-             }))
+         }
+         show() {
+           if (this.isShown) return;
+           if (this.isShown = !0, hU(this.waitingAtShow), null === this.scheduleStarts) return void hU(this.waiting);
+           let UU = !1;
+           const pU = this.scheduleStarts((() => {
+             UU = !0, this.cancelStarts = null, hU(this.waiting)
+           }));
+           UU || (this.cancelStarts = pU)
+         }
+         dispose() {
+           var UU;
+           null === (UU = this.cancelStarts) || void 0 === UU || UU.call(this), this.cancelStarts = null
+         }
+       }
+ 
+ ... (1013 more added lines; see GitHub link above)
```

#### 966. `bundles/bloxd.io/main.js` (Changed code · before: `L25291-L25302` → after: `L104969-L104971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R104969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L104969-L104971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L104969-L104971) · [Before (L25291-L25302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25291-L25302)

```diff
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => SD,
-             h: () => VD,
-             l: () => uD,
-             o: () => jD
-           });
-           var cD = aD(1300),
-             mD = aD(785),
-             kD = aD(806),
-             TD = aD(44);
-           const vD = "cg_first_screen_v1_games",
+           var cU, XU;
+           const dU = Array.isArray(pU.hudLocked) ? pU.hudLocked : [],
+             sU = fU.filter((UU => dU.includes(UU))),
```

#### 967. `bundles/bloxd.io/main.js` (Changed code · before: `L25304-L25306` → after: `L104973-L105107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R104973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L104973-L105107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L104973-L105107) · [Before (L25304-L25306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25304-L25306)

```diff
-               hero_bedwars: {
-                 game: "bedwars",
-                 taglineKey: "homePage:cgHeroBedwarsTagline"
+               hudElements: EU,
+               hudSafe: gU(pU.hudSafe),
+               hudLocked: sU
+             };
+           if (sU.includes("inventory") && "number" === typeof pU.hudLockedEndsScale && Number.isFinite(pU.hudLockedEndsScale)) {
+             const UU = jU(pU.hudLockedEndsScale);
+             1 !== UU && (hU.hudLockedEndsScale = UU)
+           }
+           return !0 === pU.hudPairAbove && (0, CU.e)(hU) && (hU.hudPairAbove = !0), hU
+         },
+         wU = UU => {
+           const pU = HU(UU) ? UU : {},
+             aU = HU(pU.hudLayouts) ? pU.hudLayouts : {};
+           return {
+             hudShape: "round" === pU.hudShape ? "round" : "square",
+             hudKeyOpacity: SU(GU(iU(pU.hudKeyOpacity, 1), xU, 1), 2),
+ ... (119 more added lines; see GitHub link above)
```

#### 968. `bundles/bloxd.io/main.js` (Changed code · before: `L25308-L25310` → after: `L105109-L105112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R105109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L105109-L105112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L105109-L105112) · [Before (L25308-L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25308-L25310)

```diff
-               hero_factory: {
-                 game: "buildAFactory2",
-                 taglineKey: "homePage:cgHeroFactoryTagline"
+               portrait: {
+                 hudElements: {},
+                 hudSafe: null,
+                 hudLocked: []
```

#### 969. `bundles/bloxd.io/main.js` (Changed code · before: `L25312-L25334` → after: `L105114-L106660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R105114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L105114-L106660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L105114-L106660) · [Before (L25312-L25334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25312-L25334)

```diff
-             },
-             sD = 3,
-             ID = (0, cD.e)("cg_first_screen_v1", (() => (0, cD.i)("cg_first_screen_v1"))),
-             uD = ID.joinedThisLoad,
-             yD = ID.inCohort ? mD.b.cg_first_screen_v1 : null,
-             SD = "eight_tiles" === yD;
- 
-           function CD() {
-             return null !== yD && yD in nD ? yD : null
-           }
- 
-           function FD() {
-             const DD = TD.h.getItem(vD);
-             return "number" === typeof DD && Number.isFinite(DD) ? DD : 0
-           }
- 
- ... (7 more removed lines; see GitHub link above)
+             }
+           } : np(UU, (UU => ({
+             ...UU,
+             hudElements: {},
+             hudSafe: null
+           })))), pU && lp === aU && Hp(lp)
+         },
+         Cp = (UU, pU, aU, EU) => {
+           const cU = UU.hudLayouts[pU],
+             XU = cU.hudLocked.filter((UU => UU !== aU)),
+             dU = {
+               ...cU,
+               hudLocked: EU ? [...XU, aU] : XU
+             };
+           if ("inventory" === aU) {
+             const aU = Ap(UU, pU, "hotbar")[2];
+ ... (1531 more added lines; see GitHub link above)
```

#### 970. `bundles/bloxd.io/main.js` (Changed code · before: `L25336-L25349` → after: `L106662-L106735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R106662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L106662-L106735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L106662-L106735) · [Before (L25336-L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25336-L25349)

```diff
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => yD,
-             i: () => SD
-           });
-           var cD = aD(1306),
-             mD = aD(785),
-             kD = aD(806),
-             TD = aD(117),
-             vD = aD(1309),
-             nD = aD(44);
-           const sD = {
-               cg_first_screen_v1: "cg_first_screen_v1_cohort",
-               classic_home_v1: "classic_home_v1_cohort"
+         }), [UU]), pU
+       }
+ 
+       function YU(UU) {
+         let {
+           store: pU,
+           onBack: aU
+         } = UU;
+         const {
+           t: EU
+         } = (0, HU.J)(), cU = (0, XU.Jb)(pU, zU, WU.d), dU = uU(fU(RU(), pU, BU, WU.d));
+         return (0, xU.jsxs)(xU.Fragment, {
+           children: [(0, xU.jsx)(hU.y, {
+             className: "GenericPopupCornerButton",
+             icon: "arrow-left",
+             Button: hU.c,
+ ... (58 more added lines; see GitHub link above)
```

#### 971. `bundles/bloxd.io/main.js` (Changed code · before: `L25351-L25378` → after: `L106737-L106931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R106737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L106737-L106931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L106737-L106931) · [Before (L25351-L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25351-L25378)

```diff
-             ID = "cg_new_player_split";
-           let uD = null;
- 
-           function yD(DD, ED) {
-             if ("undefined" === typeof window || !(0, mD.e)(DD)) return {
-               inCohort: !1,
-               joinedThisLoad: !1
-             };
-             const aD = nD.h.getItem(sD[DD]);
-             if ("in" === aD || "out" === aD) return {
-               inCohort: "in" === aD,
-               joinedThisLoad: !1
-             };
-             const cD = ED(),
-               kD = nD.h.setItem(sD[DD], cD ? "in" : "out"),
-               TD = cD && kD;
- ... (12 more removed lines; see GitHub link above)
+             children: [(0, xU.jsx)(PU.e, {
+               as: "span",
+               level: 2,
+               className: "LinksPopupLinkIcon",
+               children: (0, xU.jsx)(vU.d, {
+                 name: "download"
+               })
+             }), (0, xU.jsxs)("span", {
+               className: "LinksPopupLinkText",
+               children: [(0, xU.jsx)("span", {
+                 className: "LinksPopupLinkName",
+                 children: EU("general:install")
+               }), (0, xU.jsx)("span", {
+                 className: "LinksPopupLinkHandle",
+                 children: EU("homePage:pwaPrompt")
+               })]
+ ... (179 more added lines; see GitHub link above)
```

#### 972. `bundles/bloxd.io/main.js` (Changed code · before: `L25380-L25391` → after: `L106933-L106979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R106933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L106933-L106979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L106933-L106979) · [Before (L25380-L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25380-L25391)

```diff
-             const SD = "classic_home_v1" === DD ? "cg_first_screen_v1" : "classic_home_v1";
-             return ! function(DD) {
-               const ED = nD.h.getItem(sD[DD]);
-               return "in" === ED || "out" === ED
-             }(SD) && (!(0, mD.e)(SD) || (uD = Math.random() < .5 ? DD : SD, nD.h.setItem(ID, uD), uD === DD))
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => yD,
-             g: () => uD,
-             h: () => vD,
-             k: () => ID
+             return (0, vU.jsx)(nU, {
+               link: UU,
+               mM: null !== (pU = null === XU || void 0 === XU ? void 0 : XU(UU)) && void 0 !== pU ? pU : null
+             }, UU.name)
+           }))]
+         })
+       }
+ 
+       function nU(UU) {
+         let {
+           link: pU,
+           mM: aU
+         } = UU;
+         const EU = "youtube" === pU.icon,
+           {
+             achLink: cU
+ ... (31 more added lines; see GitHub link above)
```

#### 973. `bundles/bloxd.io/main.js` (Changed code · before: `L25393-L25410` → after: `L106981-L107710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R106981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L106981-L107710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L106981-L107710) · [Before (L25393-L25410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25393-L25410)

```diff
-           var cD = aD(28),
-             mD = aD(806),
-             kD = aD(117),
-             TD = aD(1309);
- 
-           function vD() {
-             return (0, TD.p)() || kD.currentUrl.hasSearchParam("g") || (0, mD.is99NightsCrazyGamesBundle)()
-           }
-           const nD = ["findingLobby", "loadingScreen"],
-             sD = new Set;
- 
-           function ID() {
-             for (const DD of [...sD]) DD()
-           }
- 
-           function uD(DD) {
- ... (2 more removed lines; see GitHub link above)
+         return null !== aU ? (0, vU.jsx)(hU.e, {
+           as: "button",
+           type: "button",
+           level: 2,
+           surface: "control",
+           className: "LinksPopupLink LinksPopupLinkPick",
+           ...(0, DU.getAnalyticsClickAttributes)(aU.click),
+           onClick: aU.onPick,
+           children: AU
+         }) : (0, vU.jsx)(hU.e, {
+           as: "a",
+           level: 2,
+           surface: "control",
+           href: pU.url,
+           target: "_blank",
+           rel: "noopener noreferrer",
+ ... (714 more added lines; see GitHub link above)
```

#### 974. `bundles/bloxd.io/main.js` (Changed code · before: `L25413-L25416` → after: `L108079-L108367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108079-L108367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108079-L108367) · [Before (L25413-L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25413-L25416)

```diff
-           function yD(DD, ED) {
-             let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TD.p;
-             if (!uD(DD, aD)) return void ED();
-             let mD = nD.includes(DD);
+       function DU() {
+         const [UU, pU] = (0, EU.useState)(sU);
+         return (0, EU.useEffect)((() => {
+           const UU = () => {
+             pU(sU())
+           };
+           return XU.add(UU), UU(), () => {
+             XU.delete(UU)
+           }
+         }), []), UU
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => qU,
+         d: () => WU,
+         e: () => fU,
+ ... (273 more added lines; see GitHub link above)
```

#### 975. `bundles/bloxd.io/main.js` (Changed code · before: `L25418-L25421` → after: `L108369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108369) · [Before (L25418-L25421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25418-L25421)

```diff
-                 cD.l.unsubscribe(ID), sD.delete(vD), ED()
-               },
-               vD = () => {
-                 mD || aD() || kD()
+                 aU(nU.getSnapshot())
```

#### 976. `bundles/bloxd.io/main.js` (Changed code · before: `L25423-L25440` → after: `L108371-L108776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108371-L108776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108371-L108776) · [Before (L25423-L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25423-L25440)

```diff
-               ID = cD.l.subscribe("appManagerUpdated|gameState", (DD => {
-                 nD.includes(DD) ? mD = !0 : "inGame" !== DD && !mD && aD() || kD()
-               }));
-             sD.add(vD)
-           }
-         }, , , (DD, ED, aD) => {
-           function cD(DD) {
-             const ED = DD.toLowerCase();
-             return "/play" === ED || ED.startsWith("/play/")
-           }
-           aD.d(ED, {
-             c: () => mD,
-             g: () => cD,
-             h: () => kD,
-             i: () => sD,
-             m: () => nD,
- ... (2 more removed lines; see GitHub link above)
+               EU = "fetch" === UU ? nU.subscribe(pU) : nU.listen(pU);
+             return pU(), EU
+           }), [UU]), "loaded" === pU.status) {
+           const {
+             endsAtMs: UU,
+             claimGraceMs: aU
+           } = pU.view.config;
+           return (0, vU.A)() < UU + aU ? pU : bU
+         }
+         return pU
+       }
+ 
+       function rU() {
+         const UU = VU(),
+           pU = (0, vU.f)(),
+           aU = (0, vU.d)();
+ ... (390 more added lines; see GitHub link above)
```

#### 977. `bundles/bloxd.io/main.js` (Changed code · before: `L25442-L25449` → after: `L108778-L108936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108778-L108936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108778-L108936) · [Before (L25442-L25449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25442-L25449)

```diff
-           const mD = "/updating";
- 
-           function kD(DD) {
-             return DD.toLowerCase() === mD
-           }
- 
-           function TD() {
-             return kD(window.location.pathname)
+           aU || (0, bU.u)(EU, UU, pU), this.loaded = {
+             config: EU,
+             state: UU,
+             fetchedAtMs: pU
+           }, this.publishLoaded()
+         }
+         publishLoaded() {
+           if (!this.loaded) return;
+           const {
+             config: UU,
+             state: pU,
+             fetchedAtMs: aU
+           } = this.loaded, EU = "loaded" === this.snapshot.status && this.snapshot.view.state === pU ? this.snapshot.view : RU(UU, pU, aU);
+           this.update({
+             status: "loaded",
+             view: EU,
+ ... (143 more added lines; see GitHub link above)
```

#### 978. `bundles/bloxd.io/main.js` (Changed code · before: `L25451-L25462` → after: `L108938-L109091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R108938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L108938-L109091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L108938-L109091) · [Before (L25451-L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25451-L25462)

```diff
- 
-           function vD() {
-             return cD(window.location.pathname)
-           }
-           const nD = "undefined" !== typeof window && vD(),
-             sD = "undefined" !== typeof window && "/" === window.location.pathname
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => uD,
-             g: () => nD,
-             k: () => ID,
-             n: () => yD
+         }
+       }
+     }, , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => EU
+       });
+       const EU = [{
+         rarity: "legendary",
+         label: "Legendary",
+         ticketItemName: "Legendary Lottery Ticket",
+         colour: "#ffa500",
+         probability: .015625
+       }, {
+         rarity: "epic",
+         label: "Epic",
+         ticketItemName: "Epic Lottery Ticket",
+ ... (138 more added lines; see GitHub link above)
```

#### 979. `bundles/bloxd.io/main.js` (Changed code · before: `L25464-L25479` → after: `L109093-L109176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109093-L109176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109093-L109176) · [Before (L25464-L25479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25464-L25479)

```diff
-           var cD = aD(785),
-             mD = aD(1300),
-             kD = aD(806),
-             TD = aD(1317),
-             vD = aD(44);
-           const nD = "classic_home_v1_flag_off";
-           const sD = (0, mD.e)("classic_home_v1", (function() {
-               return "crazygames" === kD.siteUsed ? (0, mD.i)("classic_home_v1") : TD.f
-             })),
-             ID = sD.joinedThisLoad,
-             uD = sD.inCohort ? cD.b.classic_home_v1 : null,
-             yD = "classic" === uD && !0 !== vD.h.getItem(nD) && !(0, kD.is99NightsCrazyGamesBundle)()
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => SD,
-             f: () => yD
+         return aU
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         B: () => fU,
+         b: () => lU,
+         e: () => RU,
+         i: () => KU,
+         k: () => WU,
+         m: () => PU,
+         o: () => TU,
+         q: () => CU,
+         r: () => qU,
+         v: () => bU,
+         w: () => VU,
+         z: () => FU
+ ... (68 more added lines; see GitHub link above)
```

#### 980. `bundles/bloxd.io/main.js` (Changed code · before: `L25481-L25506` → after: `L109178-L109188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109178-L109188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109178-L109188) · [Before (L25481-L25506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25481-L25506)

```diff
-           var cD = aD(1323),
-             mD = aD(1306),
-             kD = aD(104),
-             TD = aD(1309),
-             vD = aD(44),
-             nD = aD(1126);
-           const sD = "onboarding_popup_v1_cohort";
- 
-           function ID() {
-             return kD.featureFlags.tellsNewPlayers && TD.i && !(0, mD.h)() && !cD.e
-           }
- 
-           function uD() {
-             const DD = vD.h.getItem(sD);
-             return "in" === DD || "out" === DD
-           }
- ... (10 more removed lines; see GitHub link above)
+           "ok" !== aU.outcome && console.warn("Couldn't mark the Inventory seen", aU.outcome)
+         } catch (aU) {
+           console.warn("Couldn't mark the Inventory seen", aU)
+         }
+       }
+       async function qU(UU, pU) {
+         try {
+           const aU = await XU.e.makeSocialApiRequest("/social/inventory/use", UU, {
+             itemId: pU
+           }, {
+             retries: 0
```

#### 981. `bundles/bloxd.io/main.js` (Changed code · before: `L25508-L25517` → after: `L109190-L109200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109190-L109200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109190-L109200) · [Before (L25508-L25517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25508-L25517)

```diff
-           const cD = "undefined" !== typeof window && void 0 !== window.bloxdRecoveryLink;
- 
-           function mD() {
-             var DD;
-             const ED = null !== (DD = window.bloxdRecoveryLink) && void 0 !== DD ? DD : null;
-             return delete window.bloxdRecoveryLink, ED
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => cD
+           return "used" === aU.outcome && (sU = aU.view, hU = UU, MU()), aU.outcome
+         } catch (aU) {
+           return console.warn("Couldn't use an Inventory item", aU), "failed"
+         }
+       }
+       async function lU(UU, pU) {
+         try {
+           const aU = await XU.e.makeSocialApiRequest("/social/inventory/claim", UU, {
+             itemId: pU
+           }, {
+             retries: 0
```

#### 982. `bundles/bloxd.io/main.js` (Changed code · before: `L25519-L25532` → after: `L109202-L109575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109202-L109575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109202-L109575) · [Before (L25519-L25532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25519-L25532)

```diff
-           const cD = {
-             title: "Escape the Forest",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["ninetyNineNights"]
-                 ]
-               ]
-             },
-             homeRowSize: 1.5,
-             y8AppId: "634d5cecb4439c4ae71e9d1f",
-             gameConfigOverrides: {
-               ninetyNineNights: {
-                 smallPicture: "bloxd_99_nights_thumbnail_large_v3"
+           return "claimed" === aU.outcome && (sU = aU.view, hU = UU, MU()), aU.outcome
+         } catch (aU) {
+           return console.warn("Couldn't claim an Inventory item", aU), "failed"
+         }
+       }
+       async function RU(UU, pU, aU) {
+         let EU;
+         try {
+           EU = (await XU.e.makeSocialApiRequest("/social/inventory/gift", UU, {
+             itemId: pU,
+             recipientName: aU
+           }, {
+             retries: 0
+           })).outcome
+         } catch (cU) {
+           return console.warn("Couldn't gift an Inventory item", cU), "failed"
+ ... (358 more added lines; see GitHub link above)
```

#### 983. `bundles/bloxd.io/main.js` (Changed code · before: `L25534-L25565` → after: `L109577-L109580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109577-L109580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109577-L109580) · [Before (L25534-L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25534-L25565)

```diff
-             }
-           }
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => cD
-           });
-           const cD = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic", "classic_creative", "plots", "greenville", "oneBlock", "eviltower", "doodle", "parkour", "hideseek"]
-                 ]
-               ]
-             },
-             homeRowSize: 6,
- ... (16 more removed lines; see GitHub link above)
+             }), (0, sU.jsx)("div", {
+               className: "LuckySkinBlockFace LuckySkinBlockSide",
+               style: {
+                 backgroundImage: `url(${XU})`
```

#### 984. `bundles/bloxd.io/main.js` (Changed code · before: `L25567` → after: `L109582-L109623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109582-L109623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109582-L109623) · [Before (L25567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25567)

```diff
-             }
+             }), (0, sU.jsx)("div", {
+               className: "LuckySkinBlockFace LuckySkinBlockTop",
+               style: {
+                 backgroundImage: `url(${dU})`
+               }
+             })]
+           })
+         })
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => sU,
+         f: () => XU,
+         g: () => dU,
+         j: () => hU,
+         l: () => HU
+ ... (26 more added lines; see GitHub link above)
```

#### 985. `bundles/bloxd.io/main.js` (Changed code · before: `L25569-L25636` → after: `L109625-L110001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R109625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L109625-L110001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L109625-L110001) · [Before (L25569-L25636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25569-L25636)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => cD
-           });
-           const cD = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   [...aD(1346).e]
-                 ]
-               ]
-             },
-             homeRowSize: 11
-           }
-         }, , , , , , , , (DD, ED, aD) => {
- ... (52 more removed lines; see GitHub link above)
+       }
+ 
+       function hU(UU) {
+         return cU.add(UU), () => {
+           cU.delete(UU)
+         }
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         D: () => nU,
+         E: () => LU,
+         F: () => VU,
+         H: () => TU,
+         K: () => RU,
+         L: () => BU,
+         O: () => zU,
+ ... (361 more added lines; see GitHub link above)
```

#### 986. `bundles/bloxd.io/main.js` (Changed code · before: `L25638-L25657` → after: `L110003-L110332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110003-L110332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110003-L110332) · [Before (L25638-L25657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25638-L25657)

```diff
-           var cD = aD(144),
-             mD = aD(1346),
-             kD = aD(1366),
-             TD = aD(1375),
-             vD = aD(453),
-             nD = aD(128);
-           const sD = new Set([...TD.e, vD.n]);
-           const ID = function() {
-             const DD = [],
-               ED = new Set;
-             for (const aD of Object.keys(nD.c)) {
-               const TD = aD;
-               if (!sD.has(aD) || (0, cD.k)(TD) || mD.f.has(TD)) continue;
-               const vD = (0, kD.f)(TD, !0);
-               ED.add(vD), vD === aD && DD.push(TD)
-             }
- ... (4 more removed lines; see GitHub link above)
+         return "inButton" === EU ? (0, hU.jsx)("span", {
+           className: vU,
+           children: AU
+         }) : (0, hU.jsx)(HU.e, {
+           level: 2,
+           as: "span",
+           className: vU,
+           children: AU
+         })
+       }
+     }, , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => AU,
+         f: () => nU
+       });
+       var EU = aU(76),
+ ... (314 more added lines; see GitHub link above)
```

#### 987. `bundles/bloxd.io/main.js` (Changed code · before: `L25659-L25662` → after: `L110334-L110370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110334-L110370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110334-L110370) · [Before (L25659-L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25659-L25662)

```diff
-             return DD
-           }();
- 
-           function uD(DD) {
+             return console.error("Failed to gift a Block Pass skip", UU.seasonId, UU.tier, pU), {
+               errorMessageForUser: "homePage:premiumCurrencyPurchaseFailed"
+             }
+           }
+         }
+       }
+       const nU = new AU;
+ 
+       function MU() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         return (0, XU.f)(nU, UU || "unlessFresh")
+       }
+ 
+       function KU() {
+         return MU(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]).data
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 988. `bundles/bloxd.io/main.js` (Changed code · before: `L25664-L25687` → after: `L110372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110372) · [Before (L25664-L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25664-L25687)

```diff
-             return null !== (ED = ID.find((ED => ED === DD))) && void 0 !== ED ? ED : null
-           }
- 
-           function yD(DD) {
-             const ED = new Set;
-             for (const aD of DD) {
-               const DD = uD(aD);
-               DD && ED.add(DD)
-             }
-             return [...ED].sort()
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => nD,
-             f: () => vD,
-             h: () => sD
- ... (8 more removed lines; see GitHub link above)
+             return null !== (pU = this.inFlight.get(UU)) && void 0 !== pU ? pU : 0
```

#### 989. `bundles/bloxd.io/main.js` (Changed code · before: `L25689-L25691` → after: `L110374-L110375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110374-L110375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110374-L110375) · [Before (L25689-L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25689-L25691)

```diff
- 
-           function nD(DD) {
-             return (0, cD.t)(DD)
+           setInFlight(UU, pU) {
+             this.getInFlight(UU) !== pU && (this.inFlight.set(UU, pU), this.notify())
```

#### 990. `bundles/bloxd.io/main.js` (Changed code · before: `L25693-L25696` → after: `L110377-L110378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110377-L110378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110377-L110378) · [Before (L25693-L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25693-L25696)

```diff
- 
-           function sD(DD) {
-             const ED = (0, cD.r)(DD);
-             return ED && (0, mD.xc)(ED) ? ED : null
+           addInFlight(UU, pU) {
+             this.setInFlight(UU, Math.max(0, this.getInFlight(UU) + pU))
```

#### 991. `bundles/bloxd.io/main.js` (Changed code · before: `L25698-L25714` → after: `L110380-L110383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110380-L110383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110380-L110383) · [Before (L25698-L25714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25698-L25714)

```diff
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => mD,
-             e: () => cD
-           });
-           const cD = ["arcadeMode", "backrooms", "bedwars", "bedwars_1v1", "bedwars_4v4", "bedwars_4v4v4v4", "bedwars_duo", "bedwars_solo", "bedwars_trio", "bingo", "brainrotBedwars", "bridge", "bridgeBattle", "buildAFactory2", "carDash", "classic", "classic_2d", "classic_anarchy … [truncated]
-             mD = ["ranked", "customGames", "survivalFactory", "parkourPlace", "holidayPlace"]
-         }, , , , , (DD, ED, aD) => {
-           function cD(DD) {
-             const ED = [],
-               aD = DD => {
-                 if (Array.isArray(DD))
-                   for (const ED of DD) aD(ED);
-                 else ED.push(DD)
-               };
-             for (const cD of Object.values(DD.availableGameNamesWithVariation)) cD && aD(cD);
- ... (1 more removed lines; see GitHub link above)
+           subscribe(UU) {
+             return this.listeners.add(UU), () => {
+               this.listeners.delete(UU)
+             }
```

#### 992. `bundles/bloxd.io/main.js` (Changed code · before: `L25716-L25717` → after: `L110385-L110389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110385-L110389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110385-L110389) · [Before (L25716-L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25716-L25717)

```diff
- 
-           function mD(DD) {
+           getLanding(UU) {
+             var pU, aU;
+             return null !== (pU = null === (aU = this.landings.get(UU)) || void 0 === aU ? void 0 : aU.at(-1)) && void 0 !== pU ? pU : null
+           }
+           getLandings(UU) {
```

#### 993. `bundles/bloxd.io/main.js` (Changed code · before: `L25719-L25739` → after: `L110391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110391) · [Before (L25719-L25739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25719-L25739)

```diff
-             return [...cD(DD), ...null !== (ED = DD.openGamesOffHomePage) && void 0 !== ED ? ED : []]
-           }
-           aD.d(ED, {
-             c: () => cD,
-             e: () => mD
-           })
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => nD,
-             g: () => mD,
-             j: () => uD,
-             m: () => yD,
-             q: () => SD,
-             u: () => ID,
-             w: () => kD
-           });
- ... (5 more removed lines; see GitHub link above)
+             return [...null !== (pU = this.landings.get(UU)) && void 0 !== pU ? pU : []].reverse()
```

#### 994. `bundles/bloxd.io/main.js` (Changed code · before: `L25741-L25813` → after: `L110393-L110395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110393-L110395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110393-L110395) · [Before (L25741-L25813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25741-L25813)

```diff
-           const TD = {
-               parkourPlace: "parkourObby",
-               holidayPlace: "other"
-             },
-             vD = "classic_playerSchematic|dR2m6qyt6euJs6N6nmMpD",
-             nD = {
-               parkourPlace: [{
-                 id: "coolParkour",
-                 category: "Cool Parkour",
-                 displayTranslationKey: "customGame:coolParkour",
-                 tintColour: "#3478db",
-                 selectedGames: ["classic_playerSchematic|jIfAJMhswKPXQjVMG5Bo4", "classic_playerSchematic|d9obQf6_rqQKEcaT9Tm2a", "classic_playerSchematic|OU880KInxcJrP66zAlGCU", "classic_playerSchematic|EXTuVGBlNOGyBQqNp4zY6"],
-                 maxGames: 4
-               }, {
-                 id: "progressiveParkour",
-                 category: "Progressive Parkour",
- ... (57 more removed lines; see GitHub link above)
+           hasLanding(UU, pU) {
+             var aU, EU;
+             return null !== (aU = null === (EU = this.landings.get(UU)) || void 0 === EU ? void 0 : EU.includes(pU)) && void 0 !== aU && aU
```

#### 995. `bundles/bloxd.io/main.js` (Changed code · before: `L25815-L25820` → after: `L110397-L110402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110397-L110402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110397-L110402) · [Before (L25815-L25820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25815-L25820)

```diff
- 
-           function uD(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             const aD = sD[DD],
-               mD = void 0 === aD ? 0 : cD.g[aD].startsAt.getTime() - ED;
-             return mD > 0 ? mD : null
+           addLanding(UU, pU) {
+             var aU;
+             const EU = null !== (aU = this.landings.get(UU)) && void 0 !== aU ? aU : [];
+             return this.landings.set(UU, [...EU, pU]), this.notify(), () => {
+               this.landings.set(UU, this.landings.get(UU).filter((UU => UU !== pU))), this.notify()
+             }
```

#### 996. `bundles/bloxd.io/main.js` (Changed code · before: `L25822-L25824` → after: `L110404-L110405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110404-L110405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110404-L110405) · [Before (L25822-L25824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25822-L25824)

```diff
- 
-           function yD(DD) {
-             return DD.flatMap((DD => nD[DD].flatMap((DD => DD.selectedGames))))
+           notify() {
+             for (const UU of this.listeners) UU()
```

#### 997. `bundles/bloxd.io/main.js` (Changed code · before: `L25827-L25889` → after: `L110410-L110561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110410-L110561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110410-L110561) · [Before (L25827-L25889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25827-L25889)

```diff
-           function SD(DD, ED) {
-             return DD.filter((DD => TD[DD] === ED))
-           }
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => vD,
-             g: () => kD,
-             k: () => TD
-           });
-           const cD = new Date("2026-12-26T16:00:00Z"),
-             mD = {
-               startsAt: new Date("2026-12-11T15:00:00Z"),
-               endsAt: cD
-             },
-             kD = {
-               halloween2026: {
- ... (47 more removed lines; see GitHub link above)
+       function dU(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         const [XU, dU] = (0, EU.useState)((() => cU.getInFlight(UU)));
+         return (0, EU.useLayoutEffect)((() => {
+           if (!aU) return;
+           const pU = () => {
+             dU(cU.getInFlight(UU))
+           };
+           return pU(), cU.subscribe(pU)
+         }), [UU, aU]), Math.max(0, pU - XU)
+       }
+ 
+       function HU(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         (0, EU.useLayoutEffect)((() => {
+           if (aU) return cU.addLanding(UU, pU.current)
+ ... (136 more added lines; see GitHub link above)
```

#### 998. `bundles/bloxd.io/main.js` (Changed code · before: `L25891-L25906` → after: `L110563-L110582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110563-L110582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110563-L110582) · [Before (L25891-L25906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25891-L25906)

```diff
-                 prizeGoals: [{
-                   board: "holiday_minutes",
-                   target: 100,
-                   labelKey: "gameEvents:festiveKnit2026MinutesGoal"
-                 }]
-               },
-               jollyJim2026: {
-                 gameName: "snowballForts",
-                 ...mD,
-                 titleKey: "gameEvents:jollyJim2026Title",
-                 descriptionKey: "gameEvents:jollyJim2026Description",
-                 prizePack: "jollyJim2026",
-                 prizeNameKey: "gameEvents:jollyJim2026PrizeName",
-                 leaderboard: {
-                   board: "holiday_round_wins",
-                   titleKey: "gameEvents:jollyJim2026LeaderboardTitle"
+                 children: dU && (0, RU.jsx)(KU.c, {
+                   surface: "socialBar",
+                   bubble: "beside"
+                 })
+               }), null !== fU && "onShopEdge" === uU && (0, RU.jsx)(bU.e, {
+                 deal: fU,
+                 className: "SocialBarShopDealTag",
+                 look: "tag"
+               })]
+             }), null !== fU && "underShop" === uU && (0, RU.jsx)("div", {
+               ref: zU,
+               className: "SocialBarDealChipRow",
+               children: (0, RU.jsx)("button", {
+                 type: "button",
+                 className: "SocialBarDealChipButton",
+                 onClick: () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 999. `bundles/bloxd.io/main.js` (Changed code · before: `L25908-L25912` → after: `L110584-L110787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110584-L110787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110584-L110787) · [Before (L25908-L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25908-L25912)

```diff
-                 prizeGoals: [{
-                   board: "holiday_round_wins",
-                   target: 10,
-                   labelKey: "gameEvents:jollyJim2026WinsGoal"
-                 }]
+                 children: (0, RU.jsx)(bU.e, {
+                   deal: fU,
+                   look: "pill"
+                 })
+               })
+             }), YU && (0, RU.jsx)(MU.e, {
+               className: "SocialBarActionButton"
+             })]
+           })
+         })
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => TU
+       });
+       var EU = aU(1423),
+ ... (188 more added lines; see GitHub link above)
```

#### 1000. `bundles/bloxd.io/main.js` (Changed code · before: `L25914-L25918` → after: `L110789-L110798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110789-L110798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110789-L110798) · [Before (L25914-L25918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25914-L25918)

```diff
-             };
- 
-           function TD(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             return ED >= DD.startsAt.getTime() && ED < DD.endsAt.getTime()
+             })
+           })).catch((aU => {
+             (0, fU.j)(aU) ? (0, LU.b)(UU) : console.warn("Buy or gift: the own rank refund preview failed:", aU), pU && cU({
+               key: XU,
+               refund: {
+                 kind: (0, fU.j)(aU) ? "notSold" : "failed"
+               }
+             })
+           })), () => {
+             pU = !1
```

#### 1001. `bundles/bloxd.io/main.js` (Changed code · before: `L25920-L25921` → after: `L110800-L110905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110800-L110905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110800-L110905) · [Before (L25920-L25921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25920-L25921)

```diff
-           const vD = ["overall", "friends"]
-         }, , , , , (DD, ED) => {
+         }), [UU, XU]), null === UU ? null : null !== aU && aU.key === XU ? aU.refund : {
+           kind: "loading"
+         }
+       }
+       var SU = aU(6263),
+         iU = aU(6125),
+         jU = aU(5863),
+         eU = aU(6271),
+         QU = aU(1455);
+ 
+       function tU(UU) {
+         return "rankTime" === UU.product.kind ? "superRank" : UU.product.pack
+       }
+ 
+       function JU(UU) {
+         let {
+ ... (90 more added lines; see GitHub link above)
```

#### 1002. `bundles/bloxd.io/main.js` (Changed code · before: `L25923-L25957` → after: `L110907-L110909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110907-L110909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110907-L110909) · [Before (L25923-L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25923-L25957)

```diff
-           ! function() {
-             var cD = {}.hasOwnProperty;
- 
-             function mD() {
-               for (var DD = [], ED = 0; ED < arguments.length; ED++) {
-                 var aD = arguments[ED];
-                 if (aD) {
-                   var kD = typeof aD;
-                   if ("string" === kD || "number" === kD) DD.push(aD);
-                   else if (Array.isArray(aD)) {
-                     if (aD.length) {
-                       var TD = mD.apply(null, aD);
-                       TD && DD.push(TD)
-                     }
-                   } else if ("object" === kD)
-                     if (aD.toString === Object.prototype.toString)
- ... (19 more removed lines; see GitHub link above)
+           if (Mp.current) return;
+           Mp.current = !0, pp({
+             kind: "paying"
```

#### 1003. `bundles/bloxd.io/main.js` (Changed code · before: `L25959-L26015` → after: `L110911-L111563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110911-L111563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110911-L111563) · [Before (L25959-L26015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L25959-L26015)

```diff
-           var cD = aD(442),
-             mD = aD(70),
-             kD = aD(25),
-             TD = aD(1411),
-             vD = aD(28),
-             nD = aD(1415),
-             sD = aD(1424);
-           const ID = new class {
-             constructor(DD) {
-               this.app = DD, this.backHandlers = [], this.dialogGate = null
-             }
-             stack() {
-               return this.app.get("menuStack")
-             }
-             top() {
-               return (0, nD.O)(this.stack())
- ... (41 more removed lines; see GitHub link above)
+           const cU = null !== (EU = null === UU || void 0 === UU ? void 0 : UU.toLowerCase()) && void 0 !== EU ? EU : null,
+             XU = Kp.take(cU, {
+               picks: pU
+             }),
+             {
+               purchaseId: dU,
+               picks: sU
+             } = XU;
+           (0, WU.reportAnalyticsClick)({
+             id: "buy_or_gift.pay",
+             value: `${null!==UU?"gift":"self"}:${tU(aU)}`
+           }), null !== UU && (0, FU.j)("gift.send", fp, sU.giftWrap ? `${aU.id}:${sU.giftWrap}` : aU.id);
+           const hU = await KU.premiumCurrencyWalletStore.purchase(aU.id, UU, sU, jU, dU);
+           if (Kp.settle(cU, XU, hU), Mp.current = !1, hU === HU.h.rankTierNotSold && (0, LU.b)(aU.id), hU) return np.current = !1, Yp((UU => UU + 1)), void(Ap.current && (Ep(hU), pp({
+             kind: "choose"
+           })));
+ ... (637 more added lines; see GitHub link above)
```

#### 1004. `bundles/bloxd.io/main.js` (Changed code · before: `L26017-L26018` → after: `L111565-L111639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111565-L111639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111565-L111639) · [Before (L26017-L26018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26017-L26018)

```diff
-             back() {
-               this.leaveTop(!1)
+           })]
+         })
+       }
+ 
+       function Ap(UU) {
+         let {
+           label: pU,
+           price: aU,
+           disabled: EU,
+           padDefaultFocus: cU,
+           onCancel: XU,
+           onBuy: dU,
+           children: HU
+         } = UU;
+         const {
+           t: sU
+ ... (59 more added lines; see GitHub link above)
```

#### 1005. `bundles/bloxd.io/main.js` (Changed code · before: `L26020-L26021` → after: `L111641-L111651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111641-L111651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111641-L111651) · [Before (L26020-L26021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26020-L26021)

```diff
-             closeTop() {
-               this.leaveTop(!0)
+           }), WU > 0 && (0, Up.jsx)(vp, {
+             shortBy: WU,
+             source: dU,
+             onBuy: null === aU ? void 0 : UU => {
+               (0, LU.j)("gift.topup", KU, `${pU.id}:${UU}`)
+             },
+             onClose: () => {
+               vU(null)
+             },
+             logIn: () => {
+               EU(pU, aU)
```

#### 1006. `bundles/bloxd.io/main.js` (Changed code · before: `L26023-L26027` → after: `L111653-L111694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111653-L111694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111653-L111694) · [Before (L26023-L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26023-L26027)

```diff
-             closeBackTo(DD) {
-               for (;
-                 (0, nD.g)(this.stack(), DD) && (0, nD.y)(this.stack()) !== DD;) {
-                 const DD = this.stack();
-                 if (this.closeTop(), this.stack() === DD) return !1
+           }), VU && CU && aU && (0, Up.jsx)(NU.c, {
+             sender: VU,
+             recipientName: aU,
+             picks: CU,
+             onPicks: rU,
+             now: bU
+           }), (0, Up.jsx)(Ap, {
+             label: aU ? `${FU.b} ${nU("general:gift")}` : nU("general:buy"),
+             price: pU.price,
+             disabled: null === fU || WU > 0,
+             padDefaultFocus: null !== VU || null !== sU,
+             onCancel: () => {
+               null !== aU && (0, LU.j)("gift.cancel", KU, pU.id), vU(null)
+             },
+             onBuy: () => {
+               null !== aU && (0, LU.j)("gift.send", KU, CU ? `${pU.id}:${CU.wrap}` : pU.id), vU(TU)
+ ... (26 more added lines; see GitHub link above)
```

#### 1007. `bundles/bloxd.io/main.js` (Changed code · before: `L26029-L26036` → after: `L111696-L111755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111696-L111755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111696-L111755) · [Before (L26029-L26036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26029-L26036)

```diff
-               return (0, nD.y)(this.stack()) === DD
-             }
-             close() {
-               let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-               this.write([], DD)
-             }
-             toggleFromKey(DD) {
-               this.write(sD.C(this.stack(), DD))
+             } : void 0,
+             confirmText: "general:ok",
+             unlockPointerKey: "rankCheckFailed"
+           }), null
+         }
+         return "refund" !== aU.kind ? 0 : await (0, zU.f)(aU) ? aU.premiumCurrency : null
+       }
+       async function Kp(UU, pU, aU, EU) {
+         const cU = (0, XU.g)(UU);
+         if (!cU) return console.warn("Asked to confirm spending on a product the store doesn't sell:", UU), null;
+         const dU = "rankTime" === cU.product.kind && cU.product.tierId === sU.e.id ? await Mp(UU, pU) : 0;
+         if (null === dU) return null;
+         const HU = "cosmeticPack" === cU.product.kind && null === pU ? await cp(cU.product.pack, !0, Date.now()) : null;
+         return (0, YU.e)((UU => (0, Up.jsx)(np, {
+           priced: cU,
+           giftRecipient: pU,
+ ... (44 more added lines; see GitHub link above)
```

#### 1008. `bundles/bloxd.io/main.js` (Changed code · before: `L26038-L26039` → after: `L111757-L112215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111757-L112215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111757-L112215) · [Before (L26038-L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26038-L26039)

```diff
-             gameStateChanged() {
-               this.inGame() || this.write(sD.t(this.stack()))
+           })]
+         })
+       }
+       async function bp(UU, pU, aU, EU, cU) {
+         return !0 === await (0, YU.e)((XU => (0, Up.jsx)(Vp, {
+           title: UU,
+           card: "function" === typeof pU ? pU((() => {
+             XU(null)
+           })) : pU,
+           price: aU,
+           source: EU,
+           buyLabel: cU,
+           onDecide: XU
+         })), "SuperGemSpendConfirm")
+       }
+     }, , , , , , , (UU, pU, aU) => {
+ ... (443 more added lines; see GitHub link above)
```

#### 1009. `bundles/bloxd.io/main.js` (Changed code · before: `L26041-L26043` → after: `L112217-L112227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112217-L112227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112217-L112227) · [Before (L26041-L26043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26041-L26043)

```diff
-             registerDialogGate(DD) {
-               return this.dialogGate = DD, () => {
-                 this.dialogGate === DD && (this.dialogGate = null)
+           } catch (dU) {
+             const pU = dU instanceof XU.e && "invalidProof" === dU.code;
+             if (!pU || "googlePlay" !== UU.store) {
+               if (pU && "appStore" === UU.store) return console.error(`Billing: billing refused appStore transaction ${EU}'s proof, which Apple signed, so it stays unfinished: billing's App Store setup or policy refuses it`), {
+                 status: "refused"
+               };
+               {
+                 const pU = (0, XU.g)(dU);
+                 return console[pU ? "error" : "warn"](`Billing: ${UU.store} transaction ${EU} stays unfinished, as its receipt wasn't recorded:`, dU), {
+                   status: pU ? "failed" : "refused"
+                 }
```

#### 1010. `bundles/bloxd.io/main.js` (Changed code · before: `L26046-L26049` → after: `L112230-L112283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112230-L112283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112230-L112283) · [Before (L26046-L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26046-L26049)

```diff
-             registerStepBack(DD) {
-               return this.register({
-                 run: DD,
-                 kind: "stepBack"
+             console.error(`Billing: billing refused googlePlay transaction ${EU}'s proof, so it is finished unrecorded`), cU = {
+               status: "invalidProof"
+             }
+           }
+           return this.intentOfUnrecorded.delete(EU), await this.finish(EU), cU
+         }
+         async finish(UU) {
+           try {
+             await this.transport.request("finishTransaction", {
+               transactionId: UU
+             })
+           } catch (pU) {
+             console.error(`Billing: finishing ${this.store} transaction ${UU} failed:`, pU)
+           }
+         }
+       }
+ ... (38 more added lines; see GitHub link above)
```

#### 1011. `bundles/bloxd.io/main.js` (Changed code · before: `L26052-L26055` → after: `L112286-L112614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112286-L112614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112286-L112614) · [Before (L26052-L26055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26052-L26055)

```diff
-             registerHold(DD) {
-               return this.register({
-                 run: DD,
-                 kind: "hold"
+             case "failed":
+               throw new XU.e("network" === dU.failure ? "networkError" : "serverError", `Billing's ${EU} failed: ${dU.message}`)
+           }
+         }
+       }
+ 
+       function MU(UU) {
+         return "object" !== typeof UU || null === UU || "string" !== typeof UU.code ? null : UU
+       }
+       const KU = /^(?:[A-Za-z][A-Za-z_-]{0,39}\d{0,4}|(?!.*\d{5})(?:PUR|IAP)[-_][A-Za-z0-9_-]{1,36}|0x[0-9A-Fa-f]{8}|-\d{10}|\d{1,5})$/;
+ 
+       function VU(UU) {
+         const pU = "number" === typeof UU ? String(UU) : UU;
+         return "string" === typeof pU && KU.test(pU) ? pU : "unnamed_code"
+       }
+ 
+ ... (313 more added lines; see GitHub link above)
```

#### 1012. `bundles/bloxd.io/main.js` (Changed code · before: `L26057-L26088` → after: `L112616-L112636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112616-L112636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112616-L112636) · [Before (L26057-L26088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26057-L26088)

```diff
-             }
-             register(DD) {
-               return this.backHandlers.push(DD), () => {
-                 const ED = this.backHandlers.lastIndexOf(DD); - 1 !== ED && this.backHandlers.splice(ED, 1)
-               }
-             }
-             leaveTop(DD) {
-               if (!this.isOpen()) return;
-               if (null !== this.topDialog()) return void this.closeDialog();
-               const ED = () => {
-                 this.leaveTop(DD)
-               };
-               for (let aD = this.backHandlers.length - 1; aD >= 0; aD--) {
-                 const {
-                   run: cD,
-                   kind: mD
- ... (16 more removed lines; see GitHub link above)
+             };
+           this.waitingPurchases.add(hU), null === (EU = this.releaseWaiting) || void 0 === EU || EU.call(this);
+           const DU = this.exclusively((async () => {
+             if (!this.waitingPurchases.delete(hU)) return sU;
+             if (this.heldPacks.isConsuming(XU.storeId)) return dU({
+               kind: "failed",
+               code: "consume_unanswered"
+             }), {
+               status: "alreadyOwned"
+             };
+             let UU, EU;
+             (this.heldPacks.hasUnrecorded(XU.storeId) || this.keepsReceipt(XU.storeId)) && (this.cancelRetry(), this.extraSweep());
+             try {
+               UU = await this.options.iap()
+             } catch (MU) {
+               return console.error(`Billing: MSN Play's purchases couldn't load for intent ${cU}:`, MU), dU({
+ ... (5 more added lines; see GitHub link above)
```

#### 1013. `bundles/bloxd.io/main.js` (Changed code · before: `L26092-L26093` → after: `L112639-L112648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112639-L112648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112639-L112648) · [Before (L26092-L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26092-L26093)

```diff
-             inGame() {
-               return "inGame" === this.app.get("gameState")
+             dU({
+               kind: "opened"
+             });
+             try {
+               EU = await zU(UU.purchaseAsync({
+                 productId: XU.storeId
+               }))
+             } catch (MU) {
+               const UU = this.purchaseFailure(MU, cU, aU);
+               return dU(SU(UU.status, MU)), "pending" === UU.status ? (this.heldPacks.notePaid(XU.storeId), this.sweep()) : "alreadyOwned" === UU.status ? (this.heldPacks.noteSought(XU.storeId), this.sweep()) : (this.maybePaidUnseen.add(XU.storeId), this.listLacksSignIn && ("Fp"  … [truncated]
```

#### 1014. `bundles/bloxd.io/main.js` (Changed code · before: `L26095-L26100` → after: `L112650-L112686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112650-L112686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112650-L112686) · [Before (L26095-L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26095-L26100)

```diff
-             write(DD) {
-               let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-               this.app.set({
-                 ...ED,
-                 menuStack: DD
-               })
+             aU();
+             const DU = ZU(EU);
+             null !== DU && (console.error(`Billing: MSN Play answered intent ${cU}'s purchase with ${DU.detail}`), this.report("purchase", DU));
+             const vU = {
+                 signedJson: BU(EU.receipt),
+                 signature: EU.receiptSignature
+               },
+               AU = YU(vU.signedJson).at(0),
+               nU = await this.post(vU, pU, cU);
+             switch ("recorded" !== nU.kind && this.heldPacks.notePaid(XU.storeId, AU), nU.kind) {
+               case "recorded":
+                 return dU({
+                   kind: "completed"
+                 }), this.listLacksSignIn ? (HU({
+                   status: "completed"
+                 }), await this.sweepNow(!0, nU.toConsume)) : await this.heldPacks.consume(UU, nU.toConsume) || this.sweepSoon(), {
+ ... (21 more added lines; see GitHub link above)
```

#### 1015. `bundles/bloxd.io/main.js` (Changed code · before: `L26102-L26109` → after: `L112688-L112721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112688-L112721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112688-L112721) · [Before (L26102-L26109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26102-L26109)

```diff
-           }(kD.d);
- 
-           function uD(DD) {
-             (0, TD.d)(DD) && ID.close()
-           }
- 
-           function yD() {
-             return (0, kD.n)(["menuStack"]).menuStack
+           }));
+           return Promise.race([DU, sU])
+         }
+         sweep() {
+           return this.failedSweeps = 0, this.queueSweep(!1)
+         }
+         extraSweep() {
+           return this.failedSweeps = 0, this.queueSweep(!0)
+         }
+         sweepSoon() {
+           this.failedSweeps = 0, this.retryAfter(!0, !0)
+         }
+         queueSweep(UU) {
+           return null !== this.queuedSweep ? (this.queuedSweepExtra &&= UU, this.queuedSweep) : (this.queuedSweepExtra = UU, this.queuedSweep = this.exclusively((() => (this.queuedSweep = null, this.sweepNow(this.queuedSweepExtra)))), this.queuedSweep)
+         }
+         async sweepNow(UU) {
+ ... (18 more added lines; see GitHub link above)
```

#### 1016. `bundles/bloxd.io/main.js` (Changed code · before: `L26111-L26123` → after: `L112723-L112772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112723-L112772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112723-L112772) · [Before (L26111-L26123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26111-L26123)

```diff
- 
-           function SD(DD) {
-             const [ED, aD] = (0, mD.useState)((() => DD(ID.stack()))), cD = (0, mD.useRef)(ED);
-             return (0, mD.useEffect)((() => {
-               const ED = () => {
-                   const ED = DD(ID.stack());
-                   ED !== cD.current && (cD.current = ED, aD(ED))
-                 },
-                 mD = vD.l.subscribe("appManagerUpdated|menuStack", ED);
-               return ED(), () => {
-                 vD.l.unsubscribe(mD)
-               }
-             }), [DD]), ED
+           const dU = await this.postList(pU, {
+             extra: UU,
+             consumable: EU,
+             repostFailed: cU.failed,
+             unconsumed: !1
+           });
+           await this.heldPacks.consume(pU, XU.filter((UU => !dU.includes(UU)))) || this.listLacksSignIn || null !== this.retryTimer || this.sweepSoon()
+         }
+         async postList(UU, pU) {
+           let aU, {
+             extra: EU,
+             consumable: cU,
+             repostFailed: XU,
+             unconsumed: dU
+           } = pU;
+           try {
+ ... (34 more added lines; see GitHub link above)
```

#### 1017. `bundles/bloxd.io/main.js` (Changed code · before: `L26125-L26127` → after: `L112774-L112793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112774-L112793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112774-L112793) · [Before (L26125-L26127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26125-L26127)

```diff
- 
-           function CD() {
-             return (0, nD.d)(yD())
+           return pU
+         }
+         async listing(UU) {
+           let pU;
+           const aU = new Promise(((UU, aU) => {
+             pU = setTimeout((() => {
+               this.releaseWaiting = () => {
+                 if (0 !== this.waitingPurchases.size)
+                   if ("tryAgain" !== this.options.whenListOverdue) this.failedSweeps = 0, aU(new Error("MSN Play didn't list them within 5000 ms, and a purchase waits"));
+                   else {
+                     for (const UU of this.waitingPurchases) UU();
+                     this.waitingPurchases.clear()
+                   }
+               }, this.releaseWaiting()
+             }), 5e3)
+           }));
+ ... (4 more added lines; see GitHub link above)
```

#### 1018. `bundles/bloxd.io/main.js` (Changed code · before: `L26129-L26131` → after: `L112795-L112830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112795-L112830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112795-L112830) · [Before (L26129-L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26129-L26131)

```diff
- 
-           function FD() {
-             return (0, nD.K)(yD())
+         }
+         async postReceiptsAgain() {
+           const UU = [];
+           let pU = !1;
+           for (const aU of this.receiptsToRepost) {
+             const {
+               storeId: EU,
+               proof: cU,
+               intentId: XU
+             } = aU, dU = await this.post(cU, this.options.billing, XU);
+             "failed" === dU.kind ? pU = !0 : "refused" !== dU.kind && this.receiptsToRepost.delete(aU), "invalidProof" === dU.kind && this.maybePaidUnseen.add(EU), "recorded" === dU.kind && UU.push(...dU.toConsume)
+           }
+           return {
+             toConsume: UU,
+             failed: pU
+           }
+ ... (20 more added lines; see GitHub link above)
```

#### 1019. `bundles/bloxd.io/main.js` (Changed code · before: `L26133-L26135` → after: `L112832-L112837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112832-L112837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112832-L112837) · [Before (L26133-L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26133-L26135)

```diff
- 
-           function jD() {
-             return (0, nD.u)(yD())
+         }
+         report(UU, pU) {
+           try {
+             this.options.reportFailure(UU, pU)
+           } catch (aU) {
+             console.error(`Billing: reporting MSN Play's ${UU} failure ${pU.code} threw:`, aU)
```

#### 1020. `bundles/bloxd.io/main.js` (Changed code · before: `L26137-L26168` → after: `L112839-L112844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112839-L112844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112839-L112844) · [Before (L26137-L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26137-L26168)

```diff
-           vD.l.subscribe("appManagerUpdated|gameState", (() => {
-             ID.gameStateChanged()
-           }))
-         }, , , , (DD, ED, aD) => {
-           function cD(DD) {
-             return 0 === DD.button && !DD.metaKey && !DD.ctrlKey && !DD.shiftKey && !DD.altKey
-           }
-           aD.d(ED, {
-             d: () => cD
-           })
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             D: () => sD,
-             H: () => mD,
-             K: () => jD,
-             O: () => vD,
- ... (16 more removed lines; see GitHub link above)
+         }
+         purchaseFailure(UU, pU, aU) {
+           var EU;
+           const cU = MU(UU);
+           if ("IAP_PURCHASE_RECEIPT_FAILURE" === (null === cU || void 0 === cU ? void 0 : cU.code)) return aU(), {
+             status: "pending"
```

#### 1021. `bundles/bloxd.io/main.js` (Changed code · before: `L26170-L26178` → after: `L112846-L112867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112846-L112867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112846-L112867) · [Before (L26170-L26178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26170-L26178)

```diff
- 
-           function kD(DD) {
-             return {
-               kind: "page",
-               page: DD
-             }
-           }
- 
-           function TD(DD) {
+           if ("PUR-UserAlreadyOwnsContent" === CU(UU)) return {
+             status: "alreadyOwned"
+           };
+           const XU = null !== (EU = null === cU || void 0 === cU ? void 0 : cU.description) && void 0 !== EU ? EU : "";
+           return /dismissed/i.test(XU) ? {
+             status: "Fp"
+           } : /popup/i.test(XU) ? {
+             status: "blocked"
+           } : (console.error(`Billing: MSN Play's purchase failed for intent ${pU}:`, UU), bU(UU) || this.report("purchase", WU(UU)), {
+             status: "failed",
+             message: `MSN Play couldn't take the payment: ${XU||(null===cU||void 0===cU?void 0:cU.code)||String(UU)}`
+           })
+         }
+         async post(UU, pU, aU) {
+           try {
+             const {
+ ... (6 more added lines; see GitHub link above)
```

#### 1022. `bundles/bloxd.io/main.js` (Changed code · before: `L26180-L26182` → after: `L112869-L112870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112869-L112870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112869-L112870) · [Before (L26180-L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26180-L26182)

```diff
-               kind: "dialog",
-               menu: DD,
-               opt: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null
+               kind: "recorded",
+               toConsume: this.heldPacks.noteRecorded(YU(UU.signedJson), EU).filter((pU => !this.keepsUnrecorded(pU, UU)))
```

#### 1023. `bundles/bloxd.io/main.js` (Changed code · before: `L26184-L26186` → after: `L112872-L112896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112872-L112896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112872-L112896) · [Before (L26184-L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26184-L26186)

```diff
-           }
- 
-           function vD(DD) {
+           } catch (EU) {
+             if (EU instanceof XU.e && "invalidProof" === EU.code) return console.error("Billing: billing refused MSN Play's receipt, which stays unconsumed:", EU), {
+               kind: "invalidProof"
+             };
+             const UU = (0, XU.g)(EU);
+             return console[UU ? "error" : "warn"]("Billing: MSN Play's receipt stays unconsumed, as billing didn't record it:", EU), {
+               kind: UU ? "failed" : "refused"
+             }
+           }
+         }
+         keepsReceipt(UU) {
+           return [...this.receiptsToRepost].some((pU => pU.storeId === UU))
+         }
+         keepsUnrecorded(UU, pU) {
+           return [...this.receiptsToRepost].some((aU => aU.storeId === UU && aU.proof !== pU && (void 0 === aU.order || !this.heldPacks.isRecorded(aU.order))))
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 1024. `bundles/bloxd.io/main.js` (Changed code · before: `L26188-L26211` → after: `L112898-L112906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112898-L112906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112898-L112906) · [Before (L26188-L26211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26188-L26211)

```diff
-             return null !== (ED = DD.at(-1)) && void 0 !== ED ? ED : null
-           }
- 
-           function nD(DD) {
-             const ED = vD(DD);
-             return "page" === (null === ED || void 0 === ED ? void 0 : ED.kind) ? ED.page : null
-           }
- 
-           function sD(DD) {
-             const ED = vD(DD),
-               aD = "dialog" === (null === ED || void 0 === ED ? void 0 : ED.kind) ? DD.at(-2) : ED;
-             return "page" === (null === aD || void 0 === aD ? void 0 : aD.kind) ? aD.page : null
-           }
- 
-           function ID(DD, ED) {
-             return DD.some((DD => "page" === DD.kind && DD.page === ED))
- ... (8 more removed lines; see GitHub link above)
+             EU(UU) && (cU.created = UU, null === (pU = cU.onCreated) || void 0 === pU || pU.call(cU))
+           })).catch((UU => (console.warn("Billing: not listening for Discord's ENTITLEMENT_CREATE, so a purchase reads its entitlements instead:", UU), () => {})));
+         let dU = !1;
+         const HU = async () => {
+           try {
+             const pU = (await UU.getEntitlements()).find(EU);
+             return dU = !1, pU
+           } catch (pU) {
+             return console.warn("Billing: reading Discord's entitlements after a purchase failed:", pU), void(dU = !0)
```

#### 1025. `bundles/bloxd.io/main.js` (Changed code · before: `L26213-L26214` → after: `L112908-L112914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112908-L112914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112908-L112914) · [Before (L26213-L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26213-L26214)

```diff
- 
-           function SD(DD) {
+         };
+         try {
+           var sU, hU, DU, vU;
+           const aU = await QU(UU.startPurchase(pU));
+           let XU = null !== (sU = null !== (hU = "answered" === aU.kind ? null === (DU = aU.entitlements) || void 0 === DU ? void 0 : DU.find(EU) : void 0) && void 0 !== hU ? hU : cU.created) && void 0 !== sU ? sU : await HU();
+           const nU = "rejected" === aU.kind || "answered" === aU.kind && null === aU.entitlements;
+           if (void 0 === XU && nU) {
```

#### 1026. `bundles/bloxd.io/main.js` (Changed code · before: `L26216` → after: `L112916-L112996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112916-L112996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112916-L112996) · [Before (L26216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26216)

```diff
-             return "pause" === (null === (ED = vD(DD)) || void 0 === ED ? void 0 : ED.kind)
+             let UU;
+             await new Promise((pU => {
+               UU = setTimeout(pU, 5e3), cU.onCreated = pU, void 0 !== cU.created && pU()
+             })), clearTimeout(UU), XU = null !== (AU = cU.created) && void 0 !== AU ? AU : await HU()
+           }
+           return {
+             entitlement: null !== (vU = XU) && void 0 !== vU ? vU : null,
+             modal: aU,
+             mayHavePaidUnseen: void 0 === XU && nU && dU
+           }
+         } finally {
+           XU()
+         }
+       }
+       async function QU(UU) {
+         let pU;
+ ... (65 more added lines; see GitHub link above)
```

#### 1027. `bundles/bloxd.io/main.js` (Changed code · before: `L26218-L26220` → after: `L112998-L113053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112998-L113053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112998-L113053) · [Before (L26218-L26220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26218-L26220)

```diff
- 
-           function CD(DD) {
-             return DD.some((DD => "pause" === DD.kind))
+           const dU = Date.now();
+           if (EU.some((UU => UU.sku_id === XU && !this.recorded.has(UU.id) && tU(UU, dU)))) return this.drainUnfinished(), {
+             status: "alreadyOwned"
+           };
+           const HU = new Set(EU.map((UU => {
+             let {
+               id: pU
+             } = UU;
+             return pU
+           })));
+           let sU;
+           this.ungranted.delete(XU), this.skusUnderWay.add(XU);
+           try {
+             sU = await this.buy(XU, HU, cU, pU, aU)
+           } finally {
+             this.skusUnderWay.delete(XU)
+ ... (40 more added lines; see GitHub link above)
```

#### 1028. `bundles/bloxd.io/main.js` (Changed code · before: `L26222-L26224` → after: `L113055-L113067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113055-L113067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113055-L113067) · [Before (L26222-L26224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26222-L26224)

```diff
- 
-           function FD(DD) {
-             return DD.some((DD => "dialog" !== DD.kind))
+         }
+         async recordPurchase(UU, pU, aU) {
+           try {
+             return await this.postReceipt(UU, pU, aU), {
+               status: "completed"
+             }
+           } catch (EU) {
+             return EU instanceof XU.e && "invalidProof" === EU.code ? (console.error(`Billing: billing refused Discord entitlement ${UU} of intent ${pU}`), {
+               status: "failed",
+               message: `Billing refused Discord's entitlement ${UU}`
+             }) : (console[(0, XU.g)(EU) ? "error" : "warn"](`Billing: Discord entitlement ${UU} of intent ${pU} wasn't recorded yet:`, EU), this.intentOfUnrecorded.set(UU, pU), {
+               status: "pending"
+             })
```

#### 1029. `bundles/bloxd.io/main.js` (Changed code · before: `L26226-L26229` → after: `L113069-L113085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113069-L113085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113069-L113085) · [Before (L26226-L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26226-L26229)

```diff
- 
-           function jD(DD) {
-             const ED = vD(DD);
-             return "dialog" === (null === ED || void 0 === ED ? void 0 : ED.kind) ? ED : null
+         }
+         async postReceipt(UU, pU, aU) {
+           const EU = {
+             entitlementId: UU
+           };
+           await aU.request("receipts", {
+             store: this.store,
+             proof: EU,
+             intentId: pU
+           }), this.recorded.add(UU), this.intentOfUnrecorded.delete(UU)
+         }
+         async drainOnce() {
+           let UU;
+           try {
+             UU = await this.transport.getEntitlements()
+           } catch (aU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 1030. `bundles/bloxd.io/main.js` (Changed code · before: `L26231-L26240` → after: `L113087-L113153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113087-L113153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113087-L113153) · [Before (L26231-L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26231-L26240)

```diff
- 
-           function VD(DD) {
-             var ED;
-             switch (DD.kind) {
-               case "pause":
-                 return "PAUSE";
-               case "page":
-                 return "number" === typeof DD.page ? null !== (ED = cD.p[DD.page]) && void 0 !== ED ? ED : String(DD.page) : DD.page;
-               case "dialog":
-                 return DD.menu
+           let pU = !1;
+           for (const EU of UU) {
+             const {
+               id: UU,
+               sku_id: cU
+             } = EU;
+             if (!this.recorded.has(UU) && !this.skusUnderWay.has(cU) && tU(EU, Date.now())) try {
+               await this.postReceipt(UU, this.intentOf(EU), this.billing)
+             } catch (aU) {
+               const EU = (0, XU.g)(aU);
+               console[EU ? "error" : "warn"](`Billing: Discord entitlement ${UU} of SKU ${cU} wasn't recorded:`, aU), pU ||= EU
+             }
+           }
+           return pU
+         }
+         intentOf(UU) {
+ ... (51 more added lines; see GitHub link above)
```

#### 1031. `bundles/bloxd.io/main.js` (Changed code · before: `L26243-L26264` → after: `L113156-L113168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113156-L113168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113156-L113168) · [Before (L26243-L26264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26243-L26264)

```diff
- 
-           function eD(DD) {
-             return VD(DD).toLowerCase()
-           }
- 
-           function bD(DD) {
-             var ED, aD;
-             return null !== (ED = null === (aD = jD(DD)) || void 0 === aD ? void 0 : aD.menu) && void 0 !== ED ? ED : null
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             C: () => VD,
-             e: () => SD,
-             f: () => yD,
-             i: () => ID,
-             m: () => sD,
- ... (6 more removed lines; see GitHub link above)
+           dU.init({
+             access_token: EU,
+             sandbox: cU,
+             iframeOnly: !0,
+             lightbox: {
+               closeByClick: !1,
+               closeByKeyboard: !1
+             },
+             ...null === XU ? {} : {
+               queryParams: {
+                 parent_domain: XU
+               }
+             }
```

#### 1032. `bundles/bloxd.io/main.js` (Changed code · before: `L26266-L26271` → after: `L113170-L113180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113170-L113180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113170-L113180) · [Before (L26266-L26271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26266-L26271)

```diff
-           var cD = aD(442),
-             mD = aD(1415);
-           const kD = new Set(["makeReport", "makeDiscordReport", "inviteLink", "retentionFeatures"]);
- 
-           function TD(DD, ED) {
-             return nD(DD, ED, !1)
+           const HU = new Promise((UU => {
+             this.openCheckout = {
+               payment: "none",
+               resolve: UU,
+               listeners: pU
+             }
+           }));
+           try {
+             dU.open()
+           } catch (hU) {
+             throw this.openCheckout = null, hU
```

#### 1033. `bundles/bloxd.io/main.js` (Changed code · before: `L26273-L26275` → after: `L113182-L113190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113182-L113190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113182-L113190) · [Before (L26273-L26275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26273-L26275)

```diff
- 
-           function vD(DD, ED) {
-             return nD(DD, ED, !0)
+           this.showing = !0, Up(window.history.state) || window.history.pushState({
+             ...window.history.state,
+             [gU]: mU
+           }, "");
+           try {
+             var sU;
+             null === (sU = pU.onOpened) || void 0 === sU || sU.call(pU)
+           } catch (hU) {
+             console.error("Billing: a Pay Station opened listener threw:", hU)
```

#### 1034. `bundles/bloxd.io/main.js` (Changed code · before: `L26277-L26279` → after: `L113192-L113243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113192-L113243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113192-L113243) · [Before (L26277-L26279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26277-L26279)

```diff
- 
-           function nD(DD, ED, aD) {
-             var cD, kD;
+           return HU
+         }
+         close() {
+           var UU;
+           this.showing && (null === (UU = this.widget) || void 0 === UU || UU.close())
+         }
+         closed() {
+           return this.showing ? new Promise((UU => {
+             this.closeWaiters.push(UU)
+           })) : Promise.resolve()
+         }
+         load() {
+           return this.widgetLoad ??= new Promise(((UU, pU) => {
+             const aU = document.createElement("script"),
+               EU = UU => {
+                 clearTimeout(cU), aU.remove(), pU(new Error(`${oU} ${UU}`))
+ ... (36 more added lines; see GitHub link above)
```

#### 1035. `bundles/bloxd.io/main.js` (Changed code · before: `L26281-L26317` → after: `L113245-L113560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113245-L113560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113245-L113560) · [Before (L26281-L26317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26281-L26317)

```diff
-             return "page" !== (null === (cD = (0, mD.O)(TD)) || void 0 === cD ? void 0 : cD.kind) ? [...TD, (0, mD.z)(ED)] : (0, mD.y)(TD) === ED ? TD.length === DD.length ? DD : TD : aD ? [...yD(TD, ED), (0, mD.z)(ED)] : null !== (kD = function(DD, ED, aD) {
-               const cD = ED.findIndex((DD => "page" === DD.kind && DD.page === aD));
-               if (-1 === cD) return null;
-               const mD = ED.slice(0, cD + 1);
-               return mD.length === DD.length ? DD : mD
-             }(DD, TD, ED)) && void 0 !== kD ? kD : [...TD.slice(0, -1), (0, mD.z)(ED)]
-           }
- 
-           function sD(DD) {
-             return DD.length > 0 ? DD : [mD.H]
-           }
- 
-           function ID(DD, ED, aD) {
-             const cD = (0, mD.K)(DD);
-             return null !== cD && cD.menu === ED && cD.opt === aD ? DD : kD.has(ED) ? [...SD(DD), (0, mD.b)(ED, aD)] : [(0, mD.b)(ED, aD)]
-           }
- ... (21 more removed lines; see GitHub link above)
+             if (void 0 === pU) return;
+             const {
+               command: aU,
+               data: EU
+             } = pU;
+             var cU, XU, dU;
+             if ("error" === aU) null === (cU = this.openCheckout) || void 0 === cU || null === (XU = (dU = cU.listeners).onError) || void 0 === XU || XU.call(dU, pp(EU));
+             else if ("string" === typeof aU && aU.startsWith("open-") && !aU.startsWith("open-paystation")) {
+               var HU;
+               null === (HU = this.openCheckout) || void 0 === HU || HU.listeners.onPageOpened(aU.slice(5))
+             }
+           }))
+         }
+         onClosed() {
+           this.showing = !1, !this.reopening && Up(window.history.state) && window.history.back();
+           for (const UU of this.closeWaiters.splice(0)) UU();
+ ... (300 more added lines; see GitHub link above)
```

#### 1036. `bundles/bloxd.io/main.js` (Changed code · before: `L26319-L26321` → after: `L113562-L113572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113562-L113572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113562-L113572) · [Before (L26319-L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26319-L26321)

```diff
- 
-           function jD(DD) {
-             return 0 === DD.length || (0, mD.m)(DD)
+           this.holders.set(XU, (null !== (EU = this.holders.get(XU)) && void 0 !== EU ? EU : 0) + 1);
+           let hU = !1;
+           return {
+             asked: sU,
+             release: () => {
+               var UU;
+               if (hU) return;
+               hU = !0;
+               const pU = (null !== (UU = this.holders.get(XU)) && void 0 !== UU ? UU : 1) - 1;
+               pU > 0 ? this.holders.set(XU, pU) : (this.holders.delete(XU), this.prefetched.delete(XU))
+             }
```

#### 1037. `bundles/bloxd.io/main.js` (Changed code · before: `L26323-L26325` → after: `L113574-L113625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113574-L113625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113574-L113625) · [Before (L26323-L26325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26323-L26325)

```diff
- 
-           function VD(DD, ED) {
-             return 0 === DD.length ? [ED] : "page" === ED.kind && jD(DD) ? TD(DD, ED.page) : []
+         }
+         dropAll() {
+           this.prefetched.clear()
+         }
+         intentFor(UU, pU) {
+           var aU, EU;
+           const cU = Ap(UU, pU);
+           this.lastPurchase = cU;
+           const XU = async () => ({
+             source: "asked",
+             intent: await this.ask(UU, pU)
+           }), dU = this.prefetched.get(cU);
+           if (void 0 === dU || !np(dU, Date.now(), Dp)) return this.prefetched.delete(cU), XU();
+           if (null !== dU.settled) {
+             this.prefetched.delete(cU);
+             const {
+ ... (36 more added lines; see GitHub link above)
```

#### 1038. `bundles/bloxd.io/main.js` (Changed code · before: `L26327-L26329` → after: `L113627-L113722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113627-L113722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113627-L113722) · [Before (L26327-L26329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26327-L26329)

```diff
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => TD
+         }
+         wasLastPurchase(UU, pU) {
+           return this.lastPurchase === Ap(UU, pU)
+         }
+         ask(UU, pU) {
+           let {
+             hostInput: aU,
+             language: EU,
+             promoCode: cU
+           } = pU;
+           return this.api.request("createPurchaseIntent", {
+             surface: this.surface,
+             placementId: UU.placementId,
+             offeringId: UU.offeringId,
+             packageId: UU.id,
+             hostInput: aU,
+ ... (80 more added lines; see GitHub link above)
```

#### 1039. `bundles/bloxd.io/main.js` (Changed code · before: `L26331-L26337` → after: `L113724-L113777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113724-L113777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113724-L113777) · [Before (L26331-L26337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26331-L26337)

```diff
-           var cD = aD(1399),
-             mD = aD.n(cD),
-             kD = aD(1435);
- 
-           function TD(DD) {
-             let {
-               className: ED
+           if (null === (aU = this.onGuestsMayBuy) || void 0 === aU || aU.call(this, XU, UU), null === dU) return {
+             store: cU,
+             offering: null
+           };
+           const HU = dU.packages.map((UU => ({
+               ...UU,
+               placementId: dU.placementId,
+               offeringId: dU.id,
+               displayPrice: null
+             }))),
+             sU = null !== cU && (null === (EU = this.provider) || void 0 === EU ? void 0 : EU.store) === cU.id ? this.provider : null;
+           return {
+             store: cU,
+             offering: {
+               ...dU,
+               packages: null !== sU && void 0 !== sU && sU.presentPackages ? await sU.presentPackages(HU) : HU
+ ... (38 more added lines; see GitHub link above)
```

#### 1040. `bundles/bloxd.io/main.js` (Changed code · before: `L26339-L26376` → after: `L113779-L113956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113779-L113956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113779-L113956) · [Before (L26339-L26376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26339-L26376)

```diff
-             return (0, kD.jsx)("div", {
-               className: mD()("ChristmasSnowfall", ED),
-               "aria-hidden": "true"
-             })
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           DD.exports = aD(1439)
-         }, , , , (DD, ED, aD) => {
-           aD(81);
-           var cD = aD(70),
-             mD = 60103;
-           if (ED.Fragment = 60107, "function" === typeof Symbol && Symbol.for) {
-             var kD = Symbol.for;
-             mD = kD("react.element"), ED.Fragment = kD("react.fragment")
-           }
-           var TD = cD.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
- ... (22 more removed lines; see GitHub link above)
+           if (Kp([dU], DU, "intent ready"), nU.store !== HU.store) {
+             const UU = `Billing sells through ${nU.store} on surface ${this.surface}, but its provider pays at ${HU.store}`;
+             throw console.error(`Billing: ${UU}`), new XU.e("storeUnavailable", UU)
+           }
+           const MU = await HU.purchase({
+             intentId: AU,
+             start: nU
+           }, this.api, (() => {
+             Kp([cU], void 0, "confirming payment")
+           }));
+           switch (MU.status) {
+             case "completed":
+               return {
+                 customerInfo: await this.getCustomerInfo().catch((UU => (console.error(`Billing: intent ${AU} completed, but loading CustomerInfo after it failed:`, UU), null))), storeOrder: MU.storeOrder, intentId: AU
+               };
+             case "pending":
+ ... (162 more added lines; see GitHub link above)
```

#### 1041. `bundles/bloxd.io/main.js` (Changed code · before: `L26378-L26382` → after: `L113958-L114052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113958-L114052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113958-L114052) · [Before (L26378-L26382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26378-L26382)

```diff
-           }
-           ED.jsx = sD, ED.jsxs = sD
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => mD
+             return cU
+           } catch (cU) {
+             if (cU instanceof xp.e && "busy" === cU.code) {
+               if (Np(UU) || "restore" === UU) {
+                 const aU = Np(UU) ? pU : {
+                   store: this.store,
+                   productId: "restore"
+                 };
+                 this.report(aU, "busy", EU, cU.message)
+               }
+               throw new dU(cU.message)
+             }
+             if (Np(UU)) {
+               const UU = `error_${cU instanceof xp.e?cU.code:"thrown"}`;
+               this.report(pU, UU, EU, cU instanceof Error ? cU.message : String(cU))
+             }
+ ... (79 more added lines; see GitHub link above)
```

#### 1042. `bundles/bloxd.io/main.js` (Changed code · before: `L26384-L26387` → after: `L114054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114054) · [Before (L26384-L26387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26384-L26387)

```diff
-           var cD = aD(104);
- 
-           function mD() {
-             const DD = cD.featureFlags.useChristmasTheme;
+           try {
```

#### 1043. `bundles/bloxd.io/main.js` (Changed code · before: `L26389-L26424` → after: `L114056-L114060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114056-L114060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114056-L114060) · [Before (L26389-L26424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26389-L26424)

```diff
-               theme: DD,
-               motion: DD && !("ios" === (0, cD.getOperatingSystem)() && !(0, cD.isMobileApp)())
-             }
-           }
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => yD,
-             e: () => sD,
-             f: () => mD,
-             h: () => SD,
-             j: () => uD,
-             k: () => CD,
-             o: () => TD,
-             p: () => nD,
-             r: () => FD
-           });
- ... (20 more removed lines; see GitHub link above)
+               kind: "ok",
+               body: await (0, Zp.l)(cU, EU, `${UU} got no answer in ${EU/1e3} s of visible time`)
+             }
+           } catch (XU) {
+             return ep(XU)
```

#### 1044. `bundles/bloxd.io/main.js` (Changed code · before: `L26426-L26429` → after: `L114062-L114142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114062-L114142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114062-L114142) · [Before (L26426-L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26426-L26429)

```diff
-           const yD = `(orientation: landscape) and (max-height: ${ID}px)`;
- 
-           function SD(DD, ED) {
-             return !mD(DD, ED) && ED <= ID
+         }
+       }
+ 
+       function ep(UU) {
+         if (UU instanceof bp.c) return 435 === UU.httpCode ? {
+           kind: "refused",
+           body: UU.responseBody
+         } : {
+           kind: "failed",
+           failure: "server",
+           message: UU.message
+         };
+         return {
+           kind: "failed",
+           failure: UU instanceof TypeError || UU instanceof Zp.f ? "network" : "server",
+           message: String(UU)
+ ... (65 more added lines; see GitHub link above)
```

#### 1045. `bundles/bloxd.io/main.js` (Changed code · before: `L26432-L26433` → after: `L114149-L114173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114149-L114173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114149-L114173) · [Before (L26432-L26433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26432-L26433)

```diff
-           function CD(DD, ED) {
-             return TD(DD, ED) || SD(DD, ED)
+       function Op() {
+         return mp ??= new jU({
+           iap: async () => {
+             const {
+               bloxdSdkManager: UU
+             } = await Promise.resolve().then((() => aU(1832))), pU = await UU.msn();
+             if (null === pU) throw new Error("MSN Play's SDK is unavailable");
+             return await pU.iap()
+           },
+           billing: new nU(new jp),
+           whenListOverdue: "tryAgain",
+           reportFailure: (UU, pU) => {
+             let {
+               code: aU,
+               detail: EU
+             } = pU;
+ ... (9 more added lines; see GitHub link above)
```

#### 1046. `bundles/bloxd.io/main.js` (Changed code · before: `L26435-L26437` → after: `L114175-L114615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114175-L114615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114175-L114615) · [Before (L26435-L26437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26435-L26437)

```diff
- 
-           function FD() {
-             return (0, cD.k)(cD.i)
+         }), mp
+       }
+ 
+       function Ua(UU) {
+         return Jp.add(UU), () => {
+           Jp.delete(UU)
+         }
+       }
+       let pa = null;
+ 
+       function aa() {
+         return pa ??= new JU({
+           app: (0, Sp.g)(),
+           transport: new Sp.e,
+           billing: new nU(new jp)
+         }), pa
+ ... (425 more added lines; see GitHub link above)
```

#### 1047. `bundles/bloxd.io/main.js` (Changed code · before: `L26439-L26449` → after: `L114617-L114834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114617-L114834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114617-L114834) · [Before (L26439-L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26439-L26449)

```diff
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => SD
-           });
-           var cD = aD(70),
-             mD = aD(85),
-             kD = aD(28),
-             TD = aD(1456);
-           let vD = {
-             userContext: TD.NULL_USER_CONTEXT,
-             isUserContextUpdating: !0
+         },
+         lU = EU.n(["loginRequired", "storeUnavailable", "unknownPlacement", "unknownPackage", "unknownIntent", "invalidProof", "refusedByHost", "alreadySubscribed", "unknownSubscription", "subscriptionActionUnavailable", "planChangedToday", "promoCodeRefused"]),
+         RU = EU.E({
+           billingError: EU.E({
+             code: lU
+           })
+         })
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => nU,
+         g: () => MU,
+         j: () => AU,
+         l: () => HU,
+         o: () => vU
+       });
+       var EU = aU(882),
+ ... (202 more added lines; see GitHub link above)
```

#### 1048. `bundles/bloxd.io/main.js` (Changed code · before: `L26451-L26458` → after: `L114836-L114869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114836-L114869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114836-L114869) · [Before (L26451-L26458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26451-L26458)

```diff
-           const nD = new Set;
-           let sD = !1,
-             ID = 0,
-             uD = null;
- 
-           function yD(DD) {
-             vD = DD, (0, mD.unstable_batchedUpdates)((() => {
-               for (const ED of nD) ED(DD)
+         return null === pU ? {
+           kind: "info",
+           key: "inGameLogin:linked",
+           values: aU
+         } : (0, RU.t)(pU.code) ? null : {
+           kind: "error",
+           key: (0, lU.g)({
+             ...pU,
+             login: UU
+           }, "inGameLogin:linkFailed"),
+           values: aU
+         }
+       }
+ 
+       function zU(UU, pU) {
+         const [aU, cU] = (0, EU.useState)(!1), XU = (0, dU.b)();
+ ... (18 more added lines; see GitHub link above)
```

#### 1049. `bundles/bloxd.io/main.js` (Changed code · before: `L26461-L26513` → after: `L114872-L114915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114872-L114915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114872-L114915) · [Before (L26461-L26513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26461-L26513)

```diff
- 
-           function SD() {
-             const [DD, ED] = (0, cD.useState)(vD);
-             return (0, cD.useEffect)((() => (sD || (sD = !0, kD.l.subscribe("userContextUpdated", (DD => {
-               ID++, yD({
-                 userContext: DD,
-                 isUserContextUpdating: DD === TD.NULL_USER_CONTEXT
-               })
-             })), kD.l.subscribe("userContextIsUpdating", (() => {
-               ID++, vD.isUserContextUpdating || yD({
-                 ...vD,
-                 isUserContextUpdating: !0
-               })
-             }))), nD.add(ED), ED(vD), (vD.isUserContextUpdating || vD.userContext.hasExpired()) && function() {
-               const DD = ID;
-               uD !== DD && (uD = DD, TD.userContextManager.getCurrentUserContext().then((ED => {
- ... (37 more removed lines; see GitHub link above)
+         }
+       }
+       var BU = aU(5784),
+         uU = aU(5676);
+ 
+       function YU(UU) {
+         return UU.isLoggedIn() && UU.hasLogin()
+       }
+ 
+       function NU() {
+         var UU, pU;
+         let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bU.d;
+         const {
+           userContext: WU
+         } = (0, sU.d)(), qU = (0, fU.b)(), [lU, RU] = (0, EU.useState)(!1), FU = (0, dU.b)(), [PU, IU] = (0, EU.useState)(null), {
+           linking: ZU,
+ ... (28 more added lines; see GitHub link above)
```

#### 1050. `bundles/bloxd.io/main.js` (Changed code · before: `L26515-L26533` → after: `L114917-L114960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114917-L114960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114917-L114960) · [Before (L26515-L26533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26515-L26533)

```diff
-           var cD = aD(1153),
-             mD = aD(1463),
-             kD = aD.n(mD),
-             TD = aD(412),
-             vD = aD(436),
-             nD = aD(1222),
-             sD = aD(2697),
-             ID = aD(409),
-             uD = aD(711),
-             yD = aD(453);
- 
-           function SD(DD, ED) {
-             return "bloxd" === DD.type && "bloxd" === ED.type ? DD.gameNameWithVariation === ED.gameNameWithVariation : "custom" === DD.type && "custom" === ED.type && DD.schematicId === ED.schematicId
-           }
-           var CD = aD(128),
-             FD = aD(144),
- ... (3 more removed lines; see GitHub link above)
+           xU(UU, pU)
+         }
+ 
+         function gU(UU, pU) {
+           const aU = uU.pageBilling.purchaseRefusal(WU);
+           return "appBackup" !== aU ? mU(aU, UU, pU) : (RU(!0), DU.b.untilKnown().then((() => !FU.current || (RU(!1), mU(uU.pageBilling.purchaseRefusal(WU), UU, pU)))))
+         }
+ 
+         function mU(UU, pU, aU) {
+           return "appBackup" === UU ? IU({
+             kind: "info",
+             key: "payments:reopenAppToBuy"
+           }) : "login" === UU && oU(pU, aU), null !== UU
+         }
+ 
+         function wU(UU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 1051. `bundles/bloxd.io/main.js` (Changed code · before: `L26535-L26549` → after: `L114962-L115006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114962-L115006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114962-L115006) · [Before (L26535-L26549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26535-L26549)

```diff
-             const mD = null === (cD = CD.c[ED]) || void 0 === cD ? void 0 : cD.recentlyPlayedAs,
-               kD = function(DD, ED) {
-                 var aD;
-                 if ((0, FD.k)(DD)) return {
-                   type: "custom",
-                   name: "",
-                   schematicId: (0, FD.r)(DD),
-                   recentLobbies: []
-                 };
-                 if ("classic" === DD && ED && !(0, jD.y)(ED)) return {
-                   type: "bloxd",
-                   gameNameWithVariation: "classic_worlds",
-                   recentLobbies: []
-                 };
-                 const cD = null === (aD = CD.c[DD]) || void 0 === aD ? void 0 : aD.recentlyPlayedAs;
+             let {
+               followPending: dU = !0,
+               heldBonus: HU
+             } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+             IU(null), LU(null), SU(null);
+             const sU = null !== (EU = null === pU || void 0 === pU ? void 0 : pU.recipientName) && void 0 !== EU ? EU : null,
+               DU = gU(UU.sku, sU);
+             if ("boolean" === typeof DU ? DU : await DU) return {
+               kind: "loginRequired"
+             };
+             cU.n.Ov("purchaseStarted", {
+               product: UU.sku
+             });
+             const AU = null === pU ? (0, KU.m)() : null;
+             let VU;
+             null === pU && (0, XU.k)(UU.tier);
+ ... (29 more added lines; see GitHub link above)
```

#### 1052. `bundles/bloxd.io/main.js` (Changed code · before: `L26551-L26553` → after: `L115008-L115011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115008-L115011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115008-L115011) · [Before (L26551-L26553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26551-L26553)

```diff
-                   type: "bloxd",
-                   gameNameWithVariation: null !== cD && void 0 !== cD ? cD : DD,
-                   recentLobbies: []
+                   amount: UU.amount,
+                   bonus: null !== (aU = null === pU || void 0 === pU ? void 0 : pU.bonusGems) && void 0 !== aU ? aU : 0,
+                   bonusTrack: null !== (EU = null === pU || void 0 === pU ? void 0 : pU.track) && void 0 !== EU ? EU : null,
+                   tier: UU.tier
```

#### 1053. `bundles/bloxd.io/main.js` (Changed code · before: `L26555-L26566` → after: `L115013-L115081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115013-L115081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115013-L115081) · [Before (L26555-L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26555-L26566)

```diff
-               }(ED, aD);
-             return function(DD, ED, aD) {
-               const cD = DD.find((DD => SD(DD, ED)));
-               let mD = cD ? cD.recentLobbies : [];
-               if (aD && aD.length <= 256) {
-                 mD = mD.filter((DD => DD !== aD)), mD.unshift(aD);
-                 const DD = "bloxd" === ED.type && "classic_worlds" === ED.gameNameWithVariation ? 20 : 5;
-                 mD = mD.slice(0, DD)
-               }
-               let kD = {
-                 ...ED,
-                 recentLobbies: mD
+               }));
+             switch (VU.kind) {
+               case "completed":
+                 null === pU ? (0, CU.h)(WU, TU, fU.then((UU => (0, MU.creditedOwnCheckout)(UU, AU)))) : pU.onSent(pU.recipientName);
+                 break;
+               case "pending":
+               case "blocked":
+                 if (null === pU) {
+                   const {
+                     intentId: pU
+                   } = VU;
+                   fU.then((aU => {
+                     (0, MU.followOwnPendingPack)(WU, pU, UU.sku, aU)
+                   })), (0, CU.f)(WU, {
+                     intentId: VU.intentId,
+                     item: TU
+ ... (53 more added lines; see GitHub link above)
```

#### 1054. `bundles/bloxd.io/main.js` (Changed code · before: `L26568-L26576` → after: `L115083-L115089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115083-L115089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115083-L115089) · [Before (L26568-L26576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26568-L26576)

```diff
-               "custom" === kD.type && 0 === kD.name.length && "custom" === (null === cD || void 0 === cD ? void 0 : cD.type) && cD.name.length > 0 && (kD = {
-                 ...kD,
-                 name: cD.name
-               });
-               const TD = DD.filter((DD => !SD(DD, ED)));
-               TD.unshift(kD);
-               const vD = {
-                 bloxd: 0,
-                 custom: 0
+             IU((0, nU.o)(qU, RU));
+             const PU = EU.purchasedItem,
+               ZU = pU => {
+                 null !== DU && (0, MU.followOwnPendingPack)(WU, pU, "productId" in UU.storeProduct ? UU.storeProduct.productId : UU.productId, DU)
+               },
+               xU = () => {
+                 (0, VU.d)(), eU((UU => UU + 1)), null !== DU && hU.premiumCurrencyWalletStore.refresh()
```

#### 1055. `bundles/bloxd.io/main.js` (Changed code · before: `L26578-L26585` → after: `L115091-L115115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115091-L115115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115091-L115115) · [Before (L26578-L26585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26578-L26585)

```diff
-               return TD.filter((DD => "bloxd" === DD.type && "classic_worlds" === DD.gameNameWithVariation || (vD[DD.type]++, vD[DD.type] <= 10)))
-             }(DD, kD, !!aD && (0, jD.n)(aD) === yD.c.STANDARD && !mD ? aD : void 0)
-           }
-           var eD = aD(28),
-             bD = aD(1468);
-           class WD extends Error {
-             constructor(DD) {
-               super(DD), this.name = "TimeoutError"
+             switch (qU.kind) {
+               case "completed":
+                 null === DU ? (0, CU.h)(WU, PU) : (hU.premiumCurrencyWalletStore.refresh(), (0, CU.h)(WU, PU, (0, MU.creditedOwnCheckout)(DU, fU)));
+                 break;
+               case "pending": {
+                 ZU(qU.intentId), (0, CU.f)(WU, {
+                   intentId: qU.intentId,
+                   item: PU
+                 });
+                 const UU = {
+                     outcome: qU,
+                     notice: (0, nU.r)(qU, RU)
+                   },
+                   pU = TU.m.add(WU.whamm, EU.item, UU, yU(qU.intentId, xU));
+                 null !== DU && null !== WU.whamm && SU(EU.item), FU.current ? tU.add(pU) : pU();
+                 break
+ ... (9 more added lines; see GitHub link above)
```

#### 1056. `bundles/bloxd.io/main.js` (Changed code · before: `L26587-L26590` → after: `L115117-L115401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115117-L115401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115117-L115401) · [Before (L26587-L26590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26587-L26590)

```diff
-           }
-           class wD extends Error {
-             constructor(DD) {
-               super(), this.name = "AbortError", this.message = DD
+             return qU
+           },
+           askLoginToSubscribe: Up,
+           subscriptionHeld: function(UU) {
+             return null !== wU(UU) && (OU(UU), !0)
+           },
+           subscriptionsRecordedLater: jU
+         }
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => XU,
+         e: () => hU,
+         g: () => DU,
+         k: () => vU
+       });
+ ... (269 more added lines; see GitHub link above)
```

#### 1057. `bundles/bloxd.io/main.js` (Changed code · before: `L26593` → after: `L115404-L115612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115404-L115612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115404-L115612) · [Before (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26593)

```diff
-           const MD = DD => void 0 === globalThis.DOMException ? new wD(DD) : new DOMException(DD),
+         }
+       }
+ 
+       function WU(UU) {
+         hU.n.Ov("checkoutIntentReady", UU)
+       }
+       async function qU(UU, pU, aU, EU, cU) {
+         let XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {},
+           dU = arguments.length > 6 ? arguments[6] : void 0;
+         try {
+           var HU;
+           const {
+             storeOrder: hU
+           } = await UU.purchasePackage(pU.package, {
+             hostInput: (0, MU.d)(EU, aU, XU),
+             language: sU.f.get().getCurrentLanguageCode(),
+ ... (193 more added lines; see GitHub link above)
```

#### 1058. `bundles/bloxd.io/main.js` (Changed code · before: `L26595-L26596` → after: `L115614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115614) · [Before (L26595-L26596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26595-L26596)

```diff
-               const ED = void 0 === DD.reason ? MD("This operation was aborted.") : DD.reason;
-               return ED instanceof Error ? ED : MD(ED)
+               console.error(`AD: CrazyGames ${UU} ad request failed:`, pU), cU(!1)
```

#### 1059. `bundles/bloxd.io/main.js` (Changed code · before: `L26598-L26680` → after: `L115616-L115629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115616-L115629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115616-L115629) · [Before (L26598-L26680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26598-L26680)

```diff
-           class PD {
-             #DD = [];
-             enqueue(DD, ED) {
-               const aD = {
-                 priority: (ED = {
-                   priority: 0,
-                   ...ED
-                 }).priority,
-                 run: DD
-               };
-               if (this.size && this.#DD[this.size - 1].priority >= ED.priority) return void this.#DD.push(aD);
-               const cD = function(DD, ED, aD) {
-                 let cD = 0,
-                   mD = DD.length;
-                 for (; mD > 0;) {
-                   const kD = Math.trunc(mD / 2);
- ... (67 more removed lines; see GitHub link above)
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), console.log(`AD: Requesting CrazyGames ${UU} ad`);
+           try {
+             const pU = this.isDirectTraffic ? this.sdk : window.CrazyGames.SDK.ad;
+             fU(pU.requestAd(UU, {
+               adStarted: () => {
+                 console.log(`AD: CrazyGames ${UU} ad started`)
+               },
+               adError: pU => {
+                 console.error(`AD: Error while playing CrazyGames ${UU} ad:`, pU), cU(!1)
+               },
+               adFinished: () => {
+                 console.log(`AD: CrazyGames ${UU} ad finished`), cU(!0)
```

#### 1060. `bundles/bloxd.io/main.js` (Changed code · before: `L26682-L26691` → after: `L115631-L115724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115631-L115724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115631-L115724) · [Before (L26682-L26691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26682-L26691)

```diff
-               return !1
-             }
-             #VD() {
-               if (0 === this.#DD.size) return this.#vD && clearInterval(this.#vD), this.#vD = void 0, this.emit("empty"), 0 === this.#ID && this.emit("idle"), !1;
-               if (!this.#yD) {
-                 const DD = !this.#wD;
-                 if (this.#CD && this.#FD) {
-                   const ED = this.#DD.dequeue();
-                   return !!ED && (this.emit("active"), ED(), DD && this.#WD(), !0)
-                 }
+             }), XU)
+           } catch (dU) {
+             XU(dU)
+           }
+         }
+         willRequestBanner() {
+           return this.isDirectTraffic || !0 !== window.CrazyGames.SDK.ad.isAdPlaying
+         }
+         renderBanner(UU) {
+           if (!this.willRequestBanner()) return void console.log(`AD ${UU.divId}: not requesting banner while a video ad is playing`);
+           const pU = this.isDirectTraffic ? this.sdk : window.CrazyGames.SDK.banner;
+           let aU;
+           aU = "responsive" === UU.dims ? pU.requestResponsiveBanner(UU.divId) : this.isDirectTraffic ? pU.requestBanner([{
+             containerId: UU.divId,
+             size: UU.dims
+           }]) : pU.requestBanner({
+ ... (78 more added lines; see GitHub link above)
```

#### 1061. `bundles/bloxd.io/main.js` (Changed code · before: `L26693-L26863` → after: `L115726-L115788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115726-L115788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115726-L115788) · [Before (L26693-L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26693-L26863)

```diff
-               return !1
-             }
-             #WD() {
-               this.#aD || void 0 !== this.#vD || (this.#vD = setInterval((() => {
-                 this.#bD()
-               }), this.#kD), this.#TD = Date.now() + this.#kD)
-             }
-             #bD() {
-               0 === this.#cD && 0 === this.#ID && this.#vD && (clearInterval(this.#vD), this.#vD = void 0), this.#cD = this.#ED ? this.#ID : 0, this.#MD()
-             }
-             #MD() {
-               for (; this.#VD(););
-             }
-             get concurrency() {
-               return this.#uD
-             }
- ... (155 more removed lines; see GitHub link above)
+             }))
+           } catch (pU) {
+             console.error("Failed to add the CrazyGames settings listener:", pU)
+           }
+         }
+         getApplicationType() {
+           return this.isDirectTraffic ? this.sdk.user.systemInfo.applicationType : window.CrazyGames.SDK.user.systemInfo.applicationType
+         }
+         partyUpdatedOnHomescreenCallback(UU) {
+           this.isDirectTraffic || (null === UU ? (this.homepageInvitePartyCode = null, console.log("CrazyGames SDK: leftRoom (party cleared on homescreen)"), WU(window.CrazyGames.SDK.game.leftRoom(), "leftRoom failed")) : this.homepageInvitePartyCode !== UU.partyCode && (this.hom … [truncated]
+             roomId: `party__${UU.partyCode}`,
+             isJoinable: !0,
+             inviteParams: {
+               partyCode: UU.partyCode
+             }
+           }), "updateRoom failed")))
+ ... (47 more added lines; see GitHub link above)
```

#### 1062. `bundles/bloxd.io/main.js` (Changed code · before: `L26865-L26867` → after: `L115790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115790) · [Before (L26865-L26867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26865-L26867)

```diff
-                 aD = await ED(DD, (ED => {
-                   if (cD = this.refusedReplacement(ED, DD), null !== cD) throw ED
-                 }))
+                 UU(pU)
```

#### 1063. `bundles/bloxd.io/main.js` (Changed code · before: `L26869-L26870` → after: `L115792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115792) · [Before (L26869-L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26869-L26870)

```diff
-                 if (null === cD) throw mD;
-                 return await ED(cD, (() => {}))
+                 console.error("CrazyGames auth listener failed:", aU)
```

#### 1064. `bundles/bloxd.io/main.js` (Changed code · before: `L26872-L26899` → after: `L115794-L116221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115794-L116221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115794-L116221) · [Before (L26872-L26899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26872-L26899)

```diff
-               return cD = !0 === aD.deleted ? this.deletedReplacement(DD) : null, null === cD ? aD : await ED(cD, (() => {}))
-             }
-             refusedReplacement(DD, ED) {
-               if (!(DD instanceof TD.e && 401 === DD.httpCode)) return null;
-               const aD = (0, gD.f)();
-               if (aD !== ED) return aD;
-               const cD = (0, gD.t)(ED),
-                 mD = null === cD ? null : this.freshGuest("refusedRecovery");
-               return null !== mD && (console.error(`guest_token_fallback: the index refused recovered guest ${cD}'s token, so the page plays as a fresh guest`), (0, ZD.g)((0, gD.i)(mD))), mD
-             }
-             deletedReplacement(DD) {
-               const ED = (0, gD.f)();
-               if (ED !== DD) return ED;
-               const aD = "none" === gD.c.state() ? null : this.freshGuest("deleted");
-               return null !== aD && console.warn(`guest_token_fallback: the page's guest ${(0,gD.i)(DD)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), aD
-             }
- ... (12 more removed lines; see GitHub link above)
+             }))
+           } catch (pU) {
+             console.error("Failed to add the CrazyGames auth listener:", pU)
+           } else console.warn("CrazyGames SDK has no auth listener")
+         }
+         async doesUserWantToTieExistingAccount() {
+           return "yes" === (await this.sdk.user.showAccountLinkPrompt()).response
+         }
+       }
+ 
+       function FU(UU) {
+         var pU, aU, EU;
+         null !== (pU = window.CrazyGames) && void 0 !== pU && null !== (aU = pU.SDK) && void 0 !== aU && null !== (EU = aU.analytics) && void 0 !== EU && EU.trackOrder ? WU(window.CrazyGames.SDK.analytics.trackOrder("xsolla", UU), "trackOrder failed") : console.error("CrazyGames  … [truncated]
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (412 more added lines; see GitHub link above)
```

#### 1065. `bundles/bloxd.io/main.js` (Changed code · before: `L26902` → after: `L116224-L116588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116224-L116588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116224-L116588) · [Before (L26902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26902)

```diff
-             return DD instanceof TD.e && 435 === DD.httpCode ? DD.responseBody : null
+             clearTimeout(EU), cU(), aU(UU)
+           }
+         }))
+       }
+ 
+       function AU() {
+         const UU = (0, EU.o)() ? hU() : null;
+         let pU = !1,
+           aU = 0,
+           cU = () => {};
+         return null !== UU && (cU = XU.premiumCurrencyWalletStore.subscribe((() => {
+           const EU = DU(UU);
+           null !== EU && (pU = !0, aU = sU(EU), cU())
+         }))), {
+           before: UU,
+           take: () => (cU(), pU ? aU : null),
+ ... (349 more added lines; see GitHub link above)
```

#### 1066. `bundles/bloxd.io/main.js` (Changed code · before: `L26904-L26915` → after: `L116590-L116632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116590-L116632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116590-L116632) · [Before (L26904-L26915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26904-L26915)

```diff
-           async function nE(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {},
-               aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             for (let mD = 1;; mD++) try {
-               return await DD()
-             } catch (cD) {
-               const DD = vE(cD);
-               if (3 === mD || null === DD) throw cD;
-               if (!0 === DD.guestAccountDeleted) ED();
-               else {
-                 if (void 0 === DD.pendingAccountDeletion || !aD) throw cD;
-                 await sE(DD.pendingAccountDeletion) && ED()
+         }), [DU, bU]);
+         let TU = hU;
+ 
+         function fU(UU) {
+           var pU, aU;
+           if (null === DU) return Promise.resolve(null);
+           if ((null === vU || void 0 === vU ? void 0 : vU.accountId) === DU) return Promise.resolve(null !== (aU = TU.get(UU)) && void 0 !== aU ? aU : null);
+           const EU = rU.current;
+           return (null === EU || void 0 === EU ? void 0 : EU.accountId) !== DU || null !== (pU = KU.get(DU)) && void 0 !== pU && pU.has(UU) ? Promise.resolve(null) : EU.held.then((pU => {
+             var aU;
+             return null !== (aU = null === pU || void 0 === pU ? void 0 : pU.get(UU)) && void 0 !== aU ? aU : null
+           }))
+         }
+         null !== DU && null !== vU && vU.accountId === DU && (TU = new Map([...vU.held].filter((UU => {
+           var pU;
+           let [aU] = UU;
+ ... (27 more added lines; see GitHub link above)
```

#### 1067. `bundles/bloxd.io/main.js` (Changed code · before: `L26919-L26925` → after: `L116813-L116854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116813-L116854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116813-L116854) · [Before (L26919-L26925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26919-L26925)

```diff
-           async function sE(DD) {
-             TE ??= {
-               asked: DD,
-               purged: IE(DD).finally((() => {
-                 TE = null
-               }))
-             };
+           return {
+             groupName: cU,
+             cosmetics: sU
+           }
+         }))
+       }
+       const cp = 200;
+ 
+       function Xp(UU, pU) {
+         const aU = {};
+         for (const [XU, dU] of Object.entries(pU)) {
+           var EU, cU;
+           const pU = null !== (EU = null === (cU = (0, HU.k)(XU, dU)) || void 0 === cU ? void 0 : cU.colourGroup) && void 0 !== EU ? EU : null,
+             sU = pU ? (0, HU.g)(dU) : null;
+           sU && (aU[`${UU}_${XU}_${pU}`] = Number(sU[1]))
+         }
+ ... (26 more added lines; see GitHub link above)
```

#### 1068. `bundles/bloxd.io/main.js` (Changed code · before: `L26927-L26972` → after: `L116856-L116860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116856-L116860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116856-L116860) · [Before (L26927-L26972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26927-L26972)

```diff
-               asked: ED,
-               purged: aD
-             } = TE;
-             return await aD && ED.name === DD.name && ED.purgeAt === DD.purgeAt
-           }
-           async function IE(DD) {
-             const ED = (0, aE.e)(DD.name, !pD.featureFlags.canSeeRealPlayerNames),
-               aD = new Date(DD.purgeAt).toLocaleDateString();
-             for (;;) {
-               const cD = await LD.NotificationProvider.showPromptPopup({
-                 title: "accountDeletion:pendingTitle",
-                 subtitle: "accountDeletion:pendingSubtitle",
-                 textOpts: {
-                   title: {
-                     playerName: ED
-                   },
- ... (30 more removed lines; see GitHub link above)
+               rX: UU,
+               TX: pU
+             } = (0, sU.s)(lU);
+             return {
+               [UU]: pU
```

#### 1069. `bundles/bloxd.io/main.js` (Changed code · before: `L26975-L26988` → after: `L116863-L116927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116863-L116927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116863-L116927) · [Before (L26975-L26988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26975-L26988)

```diff
-           async function uE(DD, ED) {
-             let aD;
-             try {
-               const cD = await (0, mE.retryTransientHttpFailures)(DD, (async () => {
-                 const aD = await (0, cE.g)(`${xD.clientSideServerUrls.indexUrl}${DD}`, {
-                   restoreToken: ED
-                 });
-                 if (aD.status >= 500) throw new TD.e(aD.status, `${aD.status} ${DD}`, null, null, null, (0, kE.h)(aD));
-                 return aD
-               }));
-               if (cD.ok) return await cD.json();
-               aD = 435 === cD.status ? (await cD.json()).errorMessageForUser : "accountDeletion:promptExpired"
-             } catch (cD) {
-               console.error(`Failed to post ${DD}:`, cD), aD = "accountDeletion:failed"
+           return {
+             ...Mp
+           }
+         })), bp = (0, EU.useRef)(Kp), Cp = void 0 !== Mp && Kp === bp.current, [rp, Tp] = (0, EU.useState)((() => Mp ? Xp(lU, Mp) : {})), [fp, Wp] = (0, EU.useState)(!1), [qp] = (0, EU.useState)(gU.l), [lp, Rp] = (0, EU.useState)(!1), [Fp, Pp] = (0, EU.useState)(!1), Ip = () => {
+           Rp(!0)
+         };
+         (0, EU.useEffect)((() => {
+           if (!lp || Fp) return;
+           let UU = requestAnimationFrame((() => {
+             UU = requestAnimationFrame((() => {
+               Pp(!0)
+             }))
+           }));
+           return () => {
+             cancelAnimationFrame(UU)
+           }
+ ... (49 more added lines; see GitHub link above)
```

#### 1070. `bundles/bloxd.io/main.js` (Changed code · before: `L26990-L27006` → after: `L116929-L116934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116929-L116934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116929-L116934) · [Before (L26990-L27006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L26990-L27006)

```diff
-             return await LD.NotificationProvider.showAlertPopup({
-               title: aD,
-               confirmText: "general:ok"
-             }).getResult(), null
-           }
-           var yE = aD(2388),
-             SE = aD(25),
-             CE = aD(845),
-             FE = aD(2405),
-             jE = aD(2429),
-             VE = aD(2536),
-             eE = aD(2571),
-             bE = aD(2599),
-             WE = aD(2606),
-             wE = aD(1546),
-             ME = aD(1762);
- ... (1 more removed lines; see GitHub link above)
+             return {
+               ...aU,
+               [UU]: pU
+             }
+           }))
+         }
```

#### 1071. `bundles/bloxd.io/main.js` (Changed code · before: `L27008-L27015` → after: `L116936-L116953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116936-L116953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116936-L116953) · [Before (L27008-L27015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L27008-L27015)

```diff
-           function PE(DD, ED) {
-             const aD = function(DD) {
-               var ED;
-               if (DD instanceof TD.e) return String(DD.httpCode);
-               if (DD instanceof jE.e && "timeout" === DD.code) return;
-               return null === (ED = /-?\d{1,12}/.exec(DD instanceof Error ? DD.message : String(DD))) || void 0 === ED ? void 0 : ED[0]
-             }(ED);
-             (0, VE.reportClientError)("app_check", ED, void 0 === aD ? DD : `${DD}_${aD}`)
+         function Ha(UU) {
+           return Object.entries(UU).every((UU => {
+             let [pU, aU] = UU;
+             return Kp[pU] === aU
+           }))
+         }
+ 
+         function sa(UU) {
+           if (Ha(UU)) Vp({});
+           else {
+             Vp({
+               ...UU
+             });
+             const pU = Xp(lU, UU);
+             Object.keys(pU).length > 0 && Tp((UU => ({
+               ...UU,
+ ... (2 more added lines; see GitHub link above)
```

#### 1072. `bundles/bloxd.io/main.js` (Changed code · before: `L27017-L27031` → after: `L116955-L116987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116955-L116987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116955-L116987) · [Before (L27017-L27031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L27017-L27031)

```diff
-           async function NE(DD) {
-             try {
-               const {
-                 token: DD
-               } = await (0, bE.b)(AE);
-               return {
-                 method: "appCheck",
-                 token: DD
-               }
-             } catch (ED) {
-               const aD = function(DD) {
-                 return DD instanceof jE.e && "failed" === DD.code ? "failed" : DD instanceof jE.e && "timeout" === DD.code ? "timeout" : "error"
-               }(ED);
-               return DD.reason = aD, "failed" === aD ? console.warn("The app couldn't get an App Check token:", ED) : console.error("Failed to get an App Check token:", ED), PE(aD, ED), null
-             }
+         }
+ 
+         function ha(UU, pU) {
+           if (Cp && UU === Mp) return Vp({
+             ...UU
+           }), void(pU && (Np ? (zp({
+             id: pU,
+             ofCharacter: !0
+           }), Ip()) : (xp.current = !0, tp(pU))));
+           const aU = !Ha(UU);
+           if (sa(UU), Np) {
+             const UU = Zp.current;
+             aU && pU ? zp({
+               id: pU,
+               ofCharacter: !0
+             }) : aU ? Yp() : null !== UU && UU.id === pU && zp(null)
+ ... (17 more added lines; see GitHub link above)
```

#### 1073. `bundles/bloxd.io/main.js` (Changed code · before: `L27036-L27049` → after: `L118055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118055) · [Before (L27036-L27049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L27036-L27049)

```diff
-             const DD = {
-                 reason: null
-               },
-               ED = {
-                 token: NE(DD),
-                 failure: DD,
-                 askedAt: Date.now(),
-                 gaveNoToken: !1,
-                 posted: !1,
-                 holders: 0
-               };
-             return ED.token.then((DD => {
-               ED.gaveNoToken = null === DD
-             })), ED
+             dU.current && clearTimeout(dU.current), dU.current = void 0
```

#### 1074. `bundles/bloxd.io/main.js` (Changed code · before: `L27054-L27056` → after: `L118059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118059) · [Before (L27054-L27056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L27054-L27056)

```diff
-             if (null === GE || GE.gaveNoToken || GE.posted || GE.holders > 0) return null;
-             const DD = Date.now() - GE.askedAt;
-             return DD >= 0 && DD < 18e4 ? GE : null
+             dU.current = void 0
```

#### 1075. `bundles/bloxd.io/main.js` (Changed code · before: `L27058-L27067` → after: `L118061-L118090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118061-L118090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118061-L118090) · [Before (L27058-L27067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L27058-L27067)

```diff
-           async function QE(DD, ED) {
-             let aD = null;
-             const cD = () => (null === aD && ((0, DE.g)("appCheck_b"), aD = async function() {
-               try {
-                 return {
-                   method: "b",
-                   token: await HD.e.getRecaptchaToken()
-                 }
-               } catch (DD) {
-                 return console.error("Failed to get token via method B:", DD), null
+           return EU.useEffect((() => sU), HU), EU.useCallback((function() {
+             const UU = arguments,
+               {
+                 current: EU
+               } = dU;
+             if (void 0 === EU && aU) return dU.current = setTimeout(hU, pU), XU.current.apply(null, UU);
+             EU && clearTimeout(EU), dU.current = setTimeout((() => {
+               dU.current = void 0, XU.current.apply(null, UU)
+             }), pU)
+           }), HU)
+         },
+         dU = (UU, pU, aU) => {
+           const cU = EU.useState(UU);
+           return [cU[0], XU(cU[1], pU, aU)]
+         },
+         HU = EU["undefined" !== typeof document && void 0 !== document.createElement ? "useLayoutEffect" : "useEffect"];
+ ... (14 more added lines; see GitHub link above)
```

#### 1076. `bundles/bloxd.io/main.js` (Changed code · before: `L27120-L27125` → after: `L118093-L118159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118093-L118159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118093-L118159) · [Before (L27120-L27125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L27120-L27125)

```diff
-             const SD = "b" === (null === ID || void 0 === ID ? void 0 : ID.method) ? ID : await cD();
-             if (null === SD) throw new Error("No anti-bot token, as App Check and method B both failed");
-             const CD = await rE({
-               b: SD.token
-             }, DD);
-             return (0, eE.n)(`appCheck_b_${(kD?ED.refused:nD)?"refused":null!==yD&&void 0!==yD?yD:"late"}`), CD
+             aU.addEventListener(pU, cU);
+             const HU = dU.current;
+             return () => {
+               EU = 1, aU.removeEventListener(pU, cU), HU && HU()
+             }
+           }), [UU, pU])
+         },
+         hU = {},
+         DU = "undefined" === typeof window ? null : window,
+         vU = () => [document.documentElement.clientWidth, document.documentElement.clientHeight],
+         AU = function() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hU;
+           const {
+             wait: pU,
+             leading: aU,
+             initialWidth: EU = 0,
+ ... (51 more added lines; see GitHub link above)
```
