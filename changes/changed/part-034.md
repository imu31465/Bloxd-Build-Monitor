# Changed — Bundle Modifications Report (Part 034 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `34 / 168` (**407** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (2751 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 2450. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26312-L26316` → after: `L26289-L26301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26289-L26301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26289-L26301) · [Before (L26312-L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26312-L26316)

```diff
-           function fP(...PP) {
-             return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = function(...PP) {
-               for (TR(PP[LR[12]] = LR[0], PP[LR[22]] = '6sEPnNkUSrDoh:!G)t79?`I1%8xXOv>B0(#Am3fuHb_"*=}d<cCJyTR,@2z$l{~]YLVw+[Z^|eQ&Mpg/q;a4j5K.WiF', PP[-LR[61]] = "" + (PP[LR[2]] || ""), PP[LR[15]] = PP[-LR[61]].length, PP[LR[65]] = [], PP[LR[63]] = LR[2], PP[LR[64]] = LR[2], PP … [truncated]
-                 if (PP[LR[5]] = PP[LR[22]].indexOf(PP[-LR[61]][PP[LR[57]]]), PP[LR[5]] !== -LR[0])
-                   if (PP[LR[62]] < LR[2]) PP[LR[62]] = PP[LR[5]];
+         function je(...ee) {
+           return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = Qe(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
+         }
+         ee[Pj[12]] = Pj[1],
+           function(ee) {
+             var Qe, je, le, Me;
+ 
+             function ae(ee) {
+               var Qe, je, le, Me, ae, Re, ne, Ye = '7GHVXTfieJku6!04#[%a_p1(:N;}@LMRsvEh=)mWdYg{3w,5bB+P`/Q"S.IAc?2xF^D8oK*n>UCy9|Ztz<ql$Oj~&]r';
+               for (hj(Qe = "" + (ee || ""), je = Qe.length, le = [], Me = Pj[1], ae = Pj[1], Re = -Pj[2]), ne = Pj[1]; ne < je; ne++) {
+                 var re = Ye.indexOf(Qe[ne]);
+                 if (re !== -Pj[2])
+                   if (Re < Pj[1]) Re = re;
```

#### 2451. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26318` → after: `L26303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26303) · [Before (L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26318)

```diff
-                     TR(PP[LR[62]] += PP[LR[5]] * LR[40], PP[LR[63]] |= PP[LR[62]] << PP[LR[64]], PP[LR[64]] += (PP[LR[62]] & LR[42]) > LR[19] ? LR[43] : LR[44]);
+                     hj(Re += re * Pj[29], Me |= Re << ae, ae += (Re & Pj[33]) > Pj[34] ? Pj[32] : Pj[35]);
```

#### 2452. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26320-L26337` → after: `L26305-L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26305-L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26305-L26308) · [Before (L26320-L26337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26320-L26337)

```diff
-                       TR(PP[LR[65]].push(PP[LR[63]] & LR[11]), PP[LR[63]] >>= LR[10], PP[LR[64]] -= LR[10])
-                     } while (PP[LR[64]] > LR[6]);
-                     PP[LR[62]] = -LR[0]
-                   } return PP[LR[62]] > -LR[0] && PP[LR[65]].push((PP[LR[63]] | PP[LR[62]] << PP[LR[64]]) & LR[11]), ZR(PP[LR[65]])
-             }(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
-           }
-           return JP[LR[12]] = LR[2], fP(102) + "k" in nR && function(...PP) {
-             PP[LR[12]] = LR[2];
-             const JP = require("big-integer");
-             TR(PP[-LR[68]] = class {
-               static randomPrime(...PP) {
-                 PP[LR[12]] = LR[0];
-                 const RP = JP.one.shiftLeft(PP[LR[2]] - LR[0]),
-                   AP = JP.one.shiftLeft(PP[LR[2]]).prev();
-                 for (; LR[54];) {
-                   let PP = JP.randBetween(RP, AP);
- ... (2 more removed lines; see GitHub link above)
+                       hj(le.push(Me & Pj[11]), Me >>= Pj[3], ae -= Pj[3])
+                     } while (ae > Pj[25]);
+                     Re = -Pj[2]
+                   }
```

#### 2453. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26339-L26350` → after: `L26310-L26339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26310-L26339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26310-L26339) · [Before (L26339-L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26339-L26350)

```diff
-               static generate(...PP) {
-                 PP[LR[12]] = LR[0];
-                 const RP = JP(65537);
-                 let AP, fP;
-                 PP[-LR[66]] = LR[20];
-                 do {
-                   TR(AP = this.randomPrime(PP[LR[2]] / LR[29]), fP = this.randomPrime(PP[LR[2]] / LR[29]), PP[-LR[66]] = JP.lcm(AP.prev(), fP.prev()))
-                 } while (JP.gcd(RP, PP[-LR[66]]).notEquals(LR[0]) || AP.minus(fP).abs().shiftRight(PP[LR[2]] / LR[29] - LR[67]).isZero());
-                 return {
-                   e: RP,
-                   n: AP.multiply(fP),
-                   d: RP.modInv(PP[-LR[66]])
+               return Re > -Pj[2] && le.push((Me | Re << ae) & Pj[11]), pj(le)
+             }
+ 
+             function Re(...ee) {
+               return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = ae(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
+             }
+ 
+             function ne(...ee) {
+               for (hj(ee[Pj[12]] = Pj[2], ee[Pj[41]] = [], ee[-Pj[58]] = Pj[1], ee[Pj[59]] = ee[Pj[1]].length, ee[Pj[16]] = Pj[18], ee[Pj[8]] = Pj[18]); ee[-Pj[58]] < ee[Pj[59]];) hj(ee[Pj[16]] = ee[Pj[1]].charCodeAt(ee[-Pj[58]]++), ee[Pj[16]] >= Pj[65] && ee[Pj[16]] <= 56319 &&  … [truncated]
+               return ee[Pj[41]]
+             }
+ 
+             function Ye(...ee) {
+               for (hj(ee[Pj[12]] = Pj[2], ee[-Pj[61]] = ee[Pj[1]].length, ee[Pj[0]] = -Pj[2], ee[-Pj[62]] = Pj[18], ee[Pj[28]] = ""); ++ee[Pj[0]] < ee[-Pj[61]];) ee[-Pj[62]] = ee[Pj[1]][ee[Pj[0]]], ee[-Pj[62]] > 65535 && hj(ee[-Pj[62]] -= Pj[63], ee[Pj[28]] += Qe(ee[-Pj[62]] >>>  … [truncated]
+               return ee[Pj[28]]
+             }
+ ... (14 more added lines; see GitHub link above)
```

#### 2454. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26352-L26370` → after: `L26341-L26343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26341-L26343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26341-L26343) · [Before (L26352-L26370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26352-L26370)

```diff
-               }
-               static encrypt(...PP) {
-                 return PP[LR[12]] = LR[15], JP(PP[LR[2]]).modPow(PP[LR[29]], PP[LR[0]])
-               }
-               static decrypt(PP, RP, AP) {
-                 return JP(PP).modPow(RP, AP)
-               }
-               static encode(...PP) {
-                 PP[LR[12]] = LR[0];
-                 const RP = PP[LR[2]].split("").map((PP => PP.charCodeAt())).join("");
-                 return JP(RP)
-               }
-               static decode(...PP) {
-                 PP[LR[12]] = LR[0];
-                 const JP = PP[LR[2]].toString();
-                 PP[LR[36]] = "";
- ... (3 more removed lines; see GitHub link above)
+ 
+                 function je(...ee) {
+                   return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = Qe(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
```

#### 2455. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26372` → after: `L26345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26345) · [Before (L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26372)

```diff
-                 return PP[LR[36]]
+                 throw Error(je(121) + je(Pj[96]) + je(123) + ee[Pj[1]].toString(Pj[105]).toUpperCase() + (je(124) + je(125) + je(Pj[109]) + je(Pj[69])))
```

#### 2456. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26394` → after: `L26350-L26355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26350-L26355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26350-L26355) · [Before (L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26394)

```diff
-               return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = JP(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
+               return ee[Pj[12]] = Pj[0], Qe(ee[Pj[1]] >> ee[Pj[2]] & Pj[22] | Pj[70])
+             }
+ 
+             function Ke(ee) {
+               var je;
+               return (4294967168 & ee) == Pj[1] ? Qe(ee) : (je = "", (4294965248 & ee) == Pj[1] ? je = Qe(ee >> Pj[23] & Pj[71] | Pj[80]) : (4294901760 & ee) == Pj[1] ? hj(re(ee), je = Qe(ee >> Pj[26] & Pj[72] | Pj[84]), je += oe(ee, Pj[23])) : (4292870144 & ee) == Pj[1] && hj(je … [truncated]
```

#### 2457. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26399-L26403` → after: `L26359-L26360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26359-L26360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26359-L26360) · [Before (L26399-L26403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26399-L26403)

```diff
-               TR(PP[LR[12]] = LR[2], PP[LR[36]] = function(...PP) {
-                 for (TR(PP[LR[12]] = LR[0], PP[LR[0]] = PP[LR[2]].length, PP[LR[51]] = [], PP[LR[15]] = LR[2]), PP[LR[9]] = LR[2]; PP[LR[9]] < PP[LR[0]]; PP[LR[9]]++) PP[LR[51]].push(PP[LR[9]] !== LR[2] && PP[LR[2]][PP[LR[9]]] > PP[LR[2]][PP[LR[9]] - LR[0]] ? PP[LR[51]][PP[LR[9]] … [truncated]
-                 for (PP[LR[60]] = PP[LR[0]] - LR[0]; PP[LR[60]] >= LR[2]; PP[LR[60]]--) PP[LR[60]] !== PP[LR[0]] - LR[0] && PP[LR[2]][PP[LR[60]]] > PP[LR[2]][PP[LR[60]] + LR[0]] && (PP[LR[51]][PP[LR[60]]] = Math.max(PP[LR[51]][PP[LR[60]]], PP[LR[51]][PP[LR[60]] + LR[0]] + LR[0])) … [truncated]
-                 return PP[LR[15]]
-               }, console.log(PP[LR[36]]))
+               for (hj(ee[Pj[12]] = Pj[2], ee[-Pj[74]] = ne(ee[Pj[1]]), ee[Pj[0]] = ee[-Pj[74]].length, ee[Pj[4]] = -Pj[2], ee[Pj[74]] = Pj[18], ee[Pj[6]] = ""); ++ee[Pj[4]] < ee[Pj[0]];) hj(ee[Pj[74]] = ee[-Pj[74]][ee[Pj[4]]], ee[Pj[6]] += Ke(ee[Pj[74]]));
+               return ee[Pj[6]]
```

#### 2458. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26405-L26445` → after: `L26362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26362) · [Before (L26405-L26445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26405-L26445)

```diff
-           }(RP, JP[LR[36]]), RP
-         }
-         sP(LR[86]) + LR[38] in nR && (module.exports = async (PP = (...PP) => {
-           throw PP[LR[12]] = LR[2], new Error(function(...PP) {
-             if (PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18]) return GR[PP[LR[2]]] = function(...PP) {
-               for (TR(PP[LR[12]] = LR[0], PP[LR[36]] = '0bZjCXkct`{iM}gU8.W|G;Ah7y1@$~_23ExSw,#VenO54aLBdPf9(+<H?F%vY*=sp:om/)D!"6]^QKq[&JIrNRT>uzl', PP[LR[51]] = "" + (PP[LR[2]] || ""), PP[LR[4]] = PP[LR[51]].length, PP[LR[21]] = [], PP[LR[14]] = LR[2], PP[-LR[49]] = LR[2], PP[L … [truncated]
-                 if (PP[LR[5]] = PP[LR[36]].indexOf(PP[LR[51]][PP[-LR[56]]]), PP[LR[5]] !== -LR[0])
-                   if (PP[LR[55]] < LR[2]) PP[LR[55]] = PP[LR[5]];
-                   else {
-                     TR(PP[LR[55]] += PP[LR[5]] * LR[40], PP[LR[14]] |= PP[LR[55]] << PP[-LR[49]], PP[-LR[49]] += (PP[LR[55]] & LR[42]) > LR[19] ? LR[43] : LR[44]);
-                     do {
-                       TR(PP[LR[21]].push(PP[LR[14]] & LR[11]), PP[LR[14]] >>= LR[10], PP[-LR[49]] -= LR[10])
-                     } while (PP[-LR[49]] > LR[6]);
-                     PP[LR[55]] = -LR[0]
-                   } PP[LR[55]] > -LR[0] && PP[LR[21]].push((PP[LR[14]] | PP[LR[55]] << PP[-LR[49]]) & LR[11]);
-               return ZR(PP[LR[21]])
- ... (25 more removed lines; see GitHub link above)
+ 
```

#### 2459. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26447-L26452` → after: `L26364-L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26364-L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26364-L26367) · [Before (L26447-L26452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26447-L26452)

```diff
-               return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = function(PP) {
-                 var JP, RP, AP, fP, sP, SP, GP, lP = 'bKIHkASQBFgmdNZrhTMElXCqOtp=xYn&1o4"|7Usv,JD9ceLG_`fRPVjW?a!u/.wy%+<z5#$(*{36>}:)80]2^@[i;~';
-                 for (TR(JP = "" + (PP || ""), RP = JP.length, AP = [], fP = LR[2], sP = LR[2], SP = -LR[0]), GP = LR[2]; GP < RP; GP++) {
-                   var wP = lP.indexOf(JP[GP]);
-                   if (wP !== -LR[0])
-                     if (SP < LR[2]) SP = wP;
+               function Qe(...ee) {
+                 for (hj(ee[Pj[12]] = Pj[2], ee[-Pj[75]] = '[x@8`w1}0&QLpzC7Ks<mtY5+:N"aBPoVTUJ]rGMydZ!.f*|iHWI9R;#6{c%$>Fl4/ven_2Aqj^~uE?D,=k(hOgSX)3b', ee[Pj[0]] = "" + (ee[Pj[1]] || ""), ee[Pj[4]] = ee[Pj[0]].length, ee[Pj[16]] = [], ee[Pj[14]] = Pj[1], ee[Pj[23]] = Pj[1], ee[P … [truncated]
+                   if (ee[Pj[42]] = ee[-Pj[75]].indexOf(ee[Pj[0]][ee[Pj[47]]]), ee[Pj[42]] !== -Pj[2])
+                     if (ee[Pj[76]] < Pj[1]) ee[Pj[76]] = ee[Pj[42]];
```

#### 2460. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26454` → after: `L26369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26369) · [Before (L26454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26454)

```diff
-                       TR(SP += wP * LR[40], fP |= SP << sP, sP += (SP & LR[42]) > LR[19] ? LR[43] : LR[44]);
+                       hj(ee[Pj[76]] += ee[Pj[42]] * Pj[29], ee[Pj[14]] |= ee[Pj[76]] << ee[Pj[23]], ee[Pj[23]] += (ee[Pj[76]] & Pj[33]) > Pj[34] ? Pj[32] : Pj[35]);
```

#### 2461. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26456-L26459` → after: `L26371-L26391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26371-L26391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26371-L26391) · [Before (L26456-L26459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26456-L26459)

```diff
-                         TR(AP.push(fP & LR[11]), fP >>= LR[10], sP -= LR[10])
-                       } while (sP > LR[6]);
-                       SP = -LR[0]
-                     }
+                         hj(ee[Pj[16]].push(ee[Pj[14]] & Pj[11]), ee[Pj[14]] >>= Pj[3], ee[Pj[23]] -= Pj[3])
+                       } while (ee[Pj[23]] > Pj[25]);
+                       ee[Pj[76]] = -Pj[2]
+                     } return ee[Pj[76]] > -Pj[2] && ee[Pj[16]].push((ee[Pj[14]] | ee[Pj[76]] << ee[Pj[23]]) & Pj[11]), pj(ee[Pj[16]])
+               }
+ 
+               function ae(...ee) {
+                 return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = Qe(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
+               }
+               if (ee[Pj[12]] = Pj[1], Me >= le) {
+                 function Re(...ee) {
+                   for (hj(ee[Pj[12]] = Pj[2], ee[-Pj[77]] = 'X1crPJYSLqVFplsnOfRhEmH7504NWD_&3+d}|go@z)j6/C;9b]aGUkM`:ByK!teZ8i[>=*("I.#~^?%<QxAw,$v2uT{', ee[Pj[0]] = "" + (ee[Pj[1]] || ""), ee[Pj[4]] = ee[Pj[0]].length, ee[Pj[22]] = [], ee[-Pj[78]] = Pj[1], ee[Pj[79]] = Pj[1], e … [truncated]
+                     if (ee[Pj[6]] = ee[-Pj[77]].indexOf(ee[Pj[0]][ee[Pj[47]]]), ee[Pj[6]] !== -Pj[2])
+                       if (ee[Pj[25]] < Pj[1]) ee[Pj[25]] = ee[Pj[6]];
+                       else {
+                         hj(ee[Pj[25]] += ee[Pj[6]] * Pj[29], ee[-Pj[78]] |= ee[Pj[25]] << ee[Pj[79]], ee[Pj[79]] += (ee[Pj[25]] & Pj[33]) > Pj[34] ? Pj[32] : Pj[35]);
+ ... (5 more added lines; see GitHub link above)
```

#### 2462. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26461-L26463` → after: `L26393-L26400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26393-L26400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26393-L26400) · [Before (L26461-L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26461-L26463)

```diff
-                 SP > -LR[0] && AP.push((fP | SP << sP) & LR[11]);
-                 return ZR(AP)
-               }(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
+ 
+                 function ne(...ee) {
+                   return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = Re(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
+                 }
+                 throw Error(ne(Pj[70]))
+               }
+               if (hj(ee[Pj[41]] = je[Me] & Pj[11], Me++), (ee[Pj[41]] & Pj[80]) == Pj[70]) return ee[Pj[41]] & Pj[22];
+               throw Error(ae(129))
```

#### 2463. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26482-L26484` → after: `L26403-L26429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26403-L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26403-L26429) · [Before (L26482-L26484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26482-L26484)

```diff
-         function jP(...PP) {
-           return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = gP(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
-         }
+             function we(...ee) {
+               if (hj(ee[Pj[12]] = Pj[1], ee[Pj[83]] = Pj[18], ee[Pj[37]] = Pj[18], ee[Pj[4]] = Pj[18], ee[Pj[81]] = Pj[18], ee[Pj[14]] = Pj[18]), Me > le) throw Error(mj(130));
+               if (Me == le) return Pj[82];
+               if (hj(ee[Pj[83]] = je[Me] & Pj[11], Me++), (ee[Pj[83]] & Pj[70]) == Pj[1]) return ee[Pj[83]];
+               if ((ee[Pj[83]] & Pj[84]) == Pj[80]) {
+                 if (hj(ee[Pj[37]] = Ae(), ee[Pj[14]] = (ee[Pj[83]] & Pj[71]) << Pj[23] | ee[Pj[37]]), ee[Pj[14]] >= Pj[70]) return ee[Pj[14]];
+                 throw Error(mj(Pj[77]))
+               }
+               if ((ee[Pj[83]] & Pj[57]) == Pj[84]) {
+                 if (hj(ee[Pj[37]] = Ae(), ee[Pj[4]] = Ae(), ee[Pj[14]] = (ee[Pj[83]] & Pj[72]) << Pj[26] | ee[Pj[37]] << Pj[23] | ee[Pj[4]]), ee[Pj[14]] >= 2048) return re(ee[Pj[14]]), ee[Pj[14]];
+                 {
+                   function Qe(ee) {
+                     var Qe, je, le, Me, ae, Re, ne, Ye = 'AwubFh5<LY1pNj=(qzW~:oiK#H?eR;*rvmBQ]PD!U$^.OGT+x[,EX)92/ts3_@6%">C8y7}0I`d{JV4f&a|SgkcMZln';
+                     for (hj(Qe = "" + (ee || ""), je = Qe.length, le = [], Me = Pj[1], ae = Pj[1], Re = -Pj[2]), ne = Pj[1]; ne < je; ne++) {
+                       var re = Ye.indexOf(Qe[ne]);
+                       if (re !== -Pj[2])
+ ... (11 more added lines; see GitHub link above)
```

#### 2464. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26486-L26517` → after: `L26431-L26439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26431-L26439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26431-L26439) · [Before (L26486-L26517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26486-L26517)

```diff
-         function vP(...PP) {
-           function JP(...PP) {
-             return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = function(...PP) {
-               for (TR(PP[LR[12]] = LR[0], PP[LR[73]] = 'E)F!^V%3LQ;?Pkja@pt5e`i#MmsG.*h}{2T0B4g|9nW(SbZXuH7A&:vNoqflDJrwyU"6~<8+[YKCd>x_IcR,1z$]=/O', PP[LR[71]] = "" + (PP[LR[2]] || ""), PP[LR[4]] = PP[LR[71]].length, PP[LR[9]] = [], PP[-LR[74]] = LR[2], PP[LR[72]] = LR[2], PP[LR … [truncated]
-                 if (PP[LR[38]] = PP[LR[73]].indexOf(PP[LR[71]][PP[LR[10]]]), PP[LR[38]] !== -LR[0])
-                   if (PP[LR[6]] < LR[2]) PP[LR[6]] = PP[LR[38]];
-                   else {
-                     TR(PP[LR[6]] += PP[LR[38]] * LR[40], PP[-LR[74]] |= PP[LR[6]] << PP[LR[72]], PP[LR[72]] += (PP[LR[6]] & LR[42]) > LR[19] ? LR[43] : LR[44]);
-                     do {
-                       TR(PP[LR[9]].push(PP[-LR[74]] & LR[11]), PP[-LR[74]] >>= LR[10], PP[LR[72]] -= LR[10])
-                     } while (PP[LR[72]] > LR[6]);
-                     PP[LR[6]] = -LR[0]
-                   } return PP[LR[6]] > -LR[0] && PP[LR[9]].push((PP[-LR[74]] | PP[LR[6]] << PP[LR[72]]) & LR[11]), ZR(PP[LR[9]])
-             }(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
-           }
-           PP[LR[12]] = LR[2], TR(PP[-LR[75]] = jP(105) + jP(106) + JP(107) + JP(108) + JP(LR[22]) + JP(110) + "om", PP[LR[0]] = JP(111) + JP(112) + JP(113) + JP(114) + JP(115) + LR[89], PP[LR[4]] = JP(LR[71]) + JP(117) + JP(118) + JP(LR[88]) + JP(120), PP[-LR[75]].match(PP[LR[0]] … [truncated]
- ... (16 more removed lines; see GitHub link above)
+                   function ae(...ee) {
+                     return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = Qe(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
+                   }
+                   throw Error(ae(132))
+                 }
+               }
+               if ((248 & ee[Pj[83]]) == Pj[57] && (hj(ee[Pj[37]] = Ae(), ee[Pj[4]] = Ae(), ee[Pj[81]] = Ae(), ee[Pj[14]] = (ee[Pj[83]] & Pj[25]) << Pj[73] | ee[Pj[37]] << Pj[26] | ee[Pj[4]] << Pj[23] | ee[Pj[81]]), ee[Pj[14]] >= Pj[63] && ee[Pj[14]] <= 1114111)) return ee[Pj[14]] … [truncated]
+               throw Error(mj(133))
+             }
```

#### 2465. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26519-L26526` → after: `L26441-L26448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26441-L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26441-L26448) · [Before (L26519-L26526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26519-L26526)

```diff
-         function zP(PP) {
-           return typeof GR[PP] === LR[18] ? GR[PP] = yP(lR[PP]) : GR[PP]
-         }
-         return {
-           [sP(LR[96]) + zP(124)]: GP
-         }
-       }
-       return GP
+             function fe(...ee) {
+               for (hj(ee[Pj[12]] = Pj[2], je = ne(ee[Pj[1]]), le = je.length, Me = Pj[1], ee[Pj[2]] = [], ee[Pj[0]] = Pj[18]);
+                 (ee[Pj[0]] = we()) !== Pj[82];) ee[Pj[2]].push(ee[Pj[0]]);
+               return Ye(ee[Pj[2]])
+             }
+             Qe = String.fromCharCode, hj(je = void 0, le = void 0, Me = void 0), hj(ee.version = Re(134), ee.encode = ie, ee.decode = fe)
+           }(typeof exports === je(135) + je(136) ? this.utf8 = {} : exports)
+       }()
```

#### 2466. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26532-L26533` → after: `L26454-L26455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26454-L26455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26454-L26455) · [Before (L26532-L26533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26532-L26533)

```diff
-     TR(GR = {}, lR = ["Mb?wy?8CRbAMQx0D*mr7/JRoKeCpAW1UVdz7", "eL18|dcTldWy},pkw!eb[L/2rFhULyF^R/", "`(V5XHTS`", 'nr"f3|(28=&<`@Uq`bzE($#;sd7w+9Du}M4.y"T6x=T<EV^4', "Tmct&yU;IF{;871pHdc.XXC[2Txl[@)DlU8^Z5.KlR1G_VgO", "w4n:PO)rJ[cT~164Jc*`>bZt8U|9yuuQ/Iot6?+uJ=", 'IUU^k2rpKx6p,k8] … [truncated]
-       TR(PP[LR[12]] = LR[2], PP[-LR[16]] = [function() {
+     hj(Rj = {}, nj = ["8nBG4ndbQQp+2D&", ".EkwZg7cmH*1py@h6Q*7*z)ZB4!)8", "j|/$+z|Isqzt8", "K[zPjEgHr)UCz|~y", 'e1E(?mz"IBL_6Pfy"o8Gu=uLtK7h3Jo+{EJ"?uTRmM;dj@X', 'VN$;FzE9*bo6|md7gehGy986Jb>"n.}d:>', "WA@}cbB87QSvf!q*gq85TL$ZGKRq,.", 'vN,"o1}XW)VHnQq7bu&"', '?&k|n2"rI+QSy~0,a>',  … [truncated]
+       hj(ee[Pj[12]] = Pj[1], ee[-Pj[15]] = [function() {
```

#### 2467. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26541` → after: `L26463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26463) · [Before (L26541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26541)

```diff
-       }], PP[LR[13]] = LR[20], PP[LR[14]] = []);
+       }], ee[-Pj[13]] = Pj[18], ee[Pj[0]] = []);
```

#### 2468. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26543` → after: `L26465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26465) · [Before (L26543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26543)

```diff
-         TR(PP[LR[13]] = Object, PP[LR[14]][LR[27]]("".__proto__.constructor.name))
+         hj(ee[-Pj[13]] = Object, ee[Pj[0]][Pj[27]]("".__proto__.constructor.name))
```

#### 2469. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26545-L26548` → after: `L26467-L26470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26467-L26470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26467-L26470) · [Before (L26545-L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26545-L26548)

```diff
-       PP: for (PP[LR[15]] = LR[2]; PP[LR[15]] < PP[-LR[16]][LR[12]]; PP[LR[15]]++) try {
-         for (PP[LR[13]] = PP[-LR[16]][PP[LR[15]]](), PP[-LR[17]] = LR[2]; PP[-LR[17]] < PP[LR[14]][LR[12]]; PP[-LR[17]]++)
-           if (typeof PP[LR[13]][PP[LR[14]][PP[-LR[17]]]] === LR[18]) continue PP;
-         return PP[LR[13]]
+       ee: for (ee[Pj[14]] = Pj[1]; ee[Pj[14]] < ee[-Pj[15]][Pj[12]]; ee[Pj[14]]++) try {
+         for (ee[-Pj[13]] = ee[-Pj[15]][ee[Pj[14]]](), ee[Pj[16]] = Pj[1]; ee[Pj[16]] < ee[Pj[0]][Pj[12]]; ee[Pj[16]]++)
+           if (typeof ee[-Pj[13]][ee[Pj[0]][ee[Pj[16]]]] === Pj[17]) continue ee;
+         return ee[-Pj[13]]
```

#### 2470. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26550-L26552` → after: `L26472-L26474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26472-L26474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26472-L26474) · [Before (L26550-L26552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26550-L26552)

```diff
-       return PP[LR[13]] || this
-     }() || {}, IR = wR.TextDecoder, gR = wR.Uint8Array, jR = wR[LR[92]], vR = wR.String || String, yR = wR.Array || Array, zR = function(...PP) {
-       return TR(PP[LR[12]] = LR[2], PP[LR[19]] = new yR(LR[55]), PP[LR[28]] = vR[LR[25]] || vR.fromCharCode, PP[LR[9]] = []),
+       return ee[-Pj[13]] || this
+     }() || {}, rj = Yj.TextDecoder, oj = Yj.Uint8Array, Kj = Yj[Pj[102]], ij = Yj.String || String, Aj = Yj.Array || Array, wj = function(...ee) {
+       return hj(ee[Pj[12]] = Pj[1], ee[Pj[28]] = new Aj(Pj[70]), ee[Pj[14]] = ij[Pj[24]] || ij.fromCharCode, ee[-Pj[19]] = []),
```

#### 2471. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26554-L26555` → after: `L26476-L26477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26476-L26477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26476-L26477) · [Before (L26554-L26555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26554-L26555)

```diff
-           for (TR(JP[LR[12]] = LR[0], JP[LR[23]] = LR[20], JP[LR[22]] = LR[20], JP[LR[4]] = JP[LR[2]][LR[12]], PP[LR[9]][LR[12]] = LR[2]), JP[LR[21]] = LR[2]; JP[LR[21]] < JP[LR[4]];) TR(JP[LR[22]] = JP[LR[2]][JP[LR[21]]++], JP[LR[22]] <= LR[83] ? JP[LR[23]] = JP[LR[22]] : JP[LR[ … [truncated]
-           return PP[LR[9]].join("")
+           for (hj(Qe[Pj[12]] = Pj[2], Qe[-Pj[21]] = Pj[18], Qe[Pj[0]] = Pj[18], Qe[Pj[4]] = Qe[Pj[1]][Pj[12]], ee[-Pj[19]][Pj[12]] = Pj[1]), Qe[Pj[20]] = Pj[1]; Qe[Pj[20]] < Qe[Pj[4]];) hj(Qe[Pj[0]] = Qe[Pj[1]][Qe[Pj[20]]++], Qe[Pj[0]] <= Pj[69] ? Qe[-Pj[21]] = Qe[Pj[0]] : Qe[Pj[ … [truncated]
+           return ee[-Pj[19]].join("")
```

#### 2472. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26557-L26568` → after: `L26479-L26484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26479-L26484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26479-L26484) · [Before (L26557-L26568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26557-L26568)

```diff
-     }()), HR(81) in nR && function(...PP) {
-       function JP() {}
-       PP[LR[12]] = LR[2], TR(PP[LR[36]] = function(...PP) {
-         for (TR(PP[LR[12]] = LR[29], PP[LR[29]] = LR[2], PP[-LR[33]] = LR[2], PP[-LR[30]] = new JP(LR[2]), PP[LR[34]] = PP[-LR[30]], PP[LR[14]] = PP[LR[2]], PP[LR[31]] = PP[LR[0]]); PP[LR[14]] !== LR[32] || PP[LR[31]] !== LR[32];) TR(PP[-LR[33]] = (PP[LR[14]] ? PP[LR[14]].val : L … [truncated]
-         return PP[LR[29]] && (PP[LR[34]].next = new JP(PP[LR[29]])), PP[-LR[30]].next
-       }, console.log(PP[LR[36]]))
-     }(), TR(pR = Object[HR(82)](LR[32]), xR = void 0), TR(sR = (...PP) => {
-       function JP(...PP) {
-         return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = function(...PP) {
-           for (TR(PP[LR[12]] = LR[0], PP[-LR[81]] = '0u_7v.AL2qB*k|6Cx=K8f<9pX5Voy(bJW@:R#MgD~/n+Id1}EHiUFZN]%&z,YjT){w4c^aP$?ls>QS`m!h3Gr[O"t;e', PP[LR[29]] = "" + (PP[LR[2]] || ""), PP[LR[15]] = PP[LR[29]].length, PP[LR[21]] = [], PP[LR[60]] = LR[2], PP[LR[8]] = LR[2], PP[LR[82 … [truncated]
-             if (PP[LR[38]] = PP[-LR[81]].indexOf(PP[LR[29]][PP[LR[57]]]), PP[LR[38]] !== -LR[0])
-               if (PP[LR[82]] < LR[2]) PP[LR[82]] = PP[LR[38]];
+     }()), hj(fj = Object[mj(Pj[29])](Pj[36]), Nj = void 0), hj(Mj = (...ee) => {
+       function Qe(ee) {
+         return typeof Rj[ee] === Pj[17] ? Rj[ee] = function(...ee) {
+           for (hj(ee[Pj[12]] = Pj[2], ee[Pj[2]] = 'BDYMerZChdfHovu)K@30~.>1z"AO7QVk/$84JN&q2XIyLbPlETap{sj6x9F^i,w(;?%`R|t*mSG=5!g#]cU[nW}:_+<', ee[Pj[0]] = "" + (ee[Pj[1]] || ""), ee[Pj[58]] = ee[Pj[0]].length, ee[Pj[16]] = [], ee[Pj[8]] = Pj[1], ee[Pj[23]] = Pj[1], ee[Pj[25]] = … [truncated]
+             if (ee[Pj[31]] = ee[Pj[2]].indexOf(ee[Pj[0]][ee[Pj[3]]]), ee[Pj[31]] !== -Pj[2])
+               if (ee[Pj[25]] < Pj[1]) ee[Pj[25]] = ee[Pj[31]];
```

#### 2473. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26570` → after: `L26486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26486) · [Before (L26570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26570)

```diff
-                 TR(PP[LR[82]] += PP[LR[38]] * LR[40], PP[LR[60]] |= PP[LR[82]] << PP[LR[8]], PP[LR[8]] += (PP[LR[82]] & LR[42]) > LR[19] ? LR[43] : LR[44]);
+                 hj(ee[Pj[25]] += ee[Pj[31]] * Pj[29], ee[Pj[8]] |= ee[Pj[25]] << ee[Pj[23]], ee[Pj[23]] += (ee[Pj[25]] & Pj[33]) > Pj[34] ? Pj[32] : Pj[35]);
```

#### 2474. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26572-L26576` → after: `L26488-L26492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26488-L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26488-L26492) · [Before (L26572-L26576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26572-L26576)

```diff
-                   TR(PP[LR[21]].push(PP[LR[60]] & LR[11]), PP[LR[60]] >>= LR[10], PP[LR[8]] -= LR[10])
-                 } while (PP[LR[8]] > LR[6]);
-                 PP[LR[82]] = -LR[0]
-               } return PP[LR[82]] > -LR[0] && PP[LR[21]].push((PP[LR[60]] | PP[LR[82]] << PP[LR[8]]) & LR[11]), ZR(PP[LR[21]])
-         }(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
+                   hj(ee[Pj[16]].push(ee[Pj[8]] & Pj[11]), ee[Pj[8]] >>= Pj[3], ee[Pj[23]] -= Pj[3])
+                 } while (ee[Pj[23]] > Pj[25]);
+                 ee[Pj[25]] = -Pj[2]
+               } return ee[Pj[25]] > -Pj[2] && ee[Pj[16]].push((ee[Pj[8]] | ee[Pj[25]] << ee[Pj[23]]) & Pj[11]), pj(ee[Pj[16]])
+         }(nj[ee]) : Rj[ee]
```

#### 2475. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26578` → after: `L26494-L26503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26494-L26503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26494-L26503) · [Before (L26578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26578)

```diff
-       PP[LR[12]] = LR[0];
+       ee[Pj[12]] = Pj[2], Qe(137) + "D" in cj && function() {
+         var ee = function(...ee) {
+           for (hj(ee[Pj[12]] = Pj[2], ee[Pj[41]] = Pj[1], ee[Pj[86]] = {}, ee[Pj[4]] = Pj[1], ee[-Pj[19]] = Pj[1], ee[Pj[14]] = Pj[1], ee[Pj[23]] = ee[Pj[1]].length), ee[Pj[85]] = Pj[1]; ee[Pj[85]] < ee[Pj[23]]; ee[Pj[85]]++) {
+             for (hj(ee[Pj[86]] = {}, ee[Pj[4]] = Pj[1], ee[-Pj[19]] = Pj[2]), ee[Pj[3]] = ee[Pj[85]] + Pj[2]; ee[Pj[3]] < ee[Pj[23]]; ee[Pj[3]]++) ee[Pj[1]][ee[Pj[85]]].x !== ee[Pj[1]][ee[Pj[3]]].x || ee[Pj[1]][ee[Pj[85]]].y !== ee[Pj[1]][ee[Pj[3]]].y ? (ee[Pj[1]][ee[Pj[85]]].y = … [truncated]
+             hj(ee[Pj[4]] += ee[-Pj[19]], ee[Pj[41]] = Math.max(ee[Pj[41]], ee[Pj[4]]))
+           }
+           return ee[Pj[41]]
+         };
+         console.log(ee)
+       }();
```

#### 2476. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26584-L26585` → after: `L26509-L26510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26509-L26510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26509-L26510) · [Before (L26584-L26585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26584-L26585)

```diff
-               formatVersion: XJ.g,
-               variation: null !== (JP = PP.meta.variation) && void 0 !== JP ? JP : null
+               formatVersion: TQ.e,
+               variation: null !== (Qe = ee.meta.variation) && void 0 !== Qe ? Qe : null
```

#### 2477. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26595-L26597` → after: `L26520-L26522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26520-L26522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26520-L26522) · [Before (L26595-L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26595-L26597)

```diff
-         }(PP[LR[2]]),
-         AP = AJ(XJ[LR[62]]);
-       PP[LR[36]] = LR[20];
+         }(ee[Pj[1]]),
+         le = lQ(TQ[Pj[14]]);
+       ee[Pj[41]] = Pj[18];
```

#### 2478. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26600` → after: `L26525-L26538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26525-L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26525-L26538) · [Before (L26600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26600)

```diff
-           PP[LR[12]] = LR[2]
+           for (hj(ee[Pj[12]] = Pj[2], ee[Pj[88]] = 'U09[+8z6<myJSbi>GCf#Q:Ytxd,?%BFWlI}/1Eo~kM;N_wqgv)]2caAVK7X!hO*Zeu$L^D=3{&nH@pjsR(.`T54|rP"', ee[Pj[87]] = "" + (ee[Pj[1]] || ""), ee[Pj[4]] = ee[Pj[87]].length, ee[Pj[90]] = [], ee[Pj[14]] = Pj[1], ee[Pj[9]] = Pj[1], ee[Pj[43]] … [truncated]
+             if (ee[Pj[89]] = ee[Pj[88]].indexOf(ee[Pj[87]][ee[Pj[47]]]), ee[Pj[89]] !== -Pj[2])
+               if (ee[Pj[43]] < Pj[1]) ee[Pj[43]] = ee[Pj[89]];
+               else {
+                 hj(ee[Pj[43]] += ee[Pj[89]] * Pj[29], ee[Pj[14]] |= ee[Pj[43]] << ee[Pj[9]], ee[Pj[9]] += (ee[Pj[43]] & Pj[33]) > Pj[34] ? Pj[32] : Pj[35]);
+                 do {
+                   hj(ee[Pj[90]].push(ee[Pj[14]] & Pj[11]), ee[Pj[14]] >>= Pj[3], ee[Pj[9]] -= Pj[3])
+                 } while (ee[Pj[9]] > Pj[25]);
+                 ee[Pj[43]] = -Pj[2]
+               } return ee[Pj[43]] > -Pj[2] && ee[Pj[90]].push((ee[Pj[14]] | ee[Pj[43]] << ee[Pj[9]]) & Pj[11]), pj(ee[Pj[90]])
+         }
+ 
+         function re(...ee) {
+           return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = Ye(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
```

#### 2479. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26602` → after: `L26540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26540) · [Before (L26602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26602)

```diff
-         HR(126) in nR && GP(), PP[LR[36]] = AP[HR(LR[83])](RP)
+         ee[Pj[41]] = le[re(Pj[90])](je)
```

#### 2480. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26605-L26607` → after: `L26543-L26545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26543-L26545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26543-L26545) · [Before (L26605-L26607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26605-L26607)

```diff
-           for (TR(PP[LR[12]] = LR[0], PP[LR[0]] = 'JHfiaRN"eDLqbmZhXlsSjgkV%:Pc3>U?rozC.^TtBE6xY*vQ~@{0KAW9$)(!#MI`=Gdp18F_|O[7]n4+52}uyw&,/;<', PP[-LR[84]] = "" + (PP[LR[2]] || ""), PP[LR[4]] = PP[-LR[84]].length, PP[-LR[68]] = [], PP[LR[14]] = LR[2], PP[-LR[29]] = LR[2], PP[LR[ … [truncated]
-             if (PP[LR[5]] = PP[LR[0]].indexOf(PP[-LR[84]][PP[-LR[85]]]), PP[LR[5]] !== -LR[0])
-               if (PP[LR[6]] < LR[2]) PP[LR[6]] = PP[LR[5]];
+           for (hj(ee[Pj[12]] = Pj[2], ee[Pj[2]] = 'uvwz[<{)"8@|OLQaWjE.0Cl(iNUK?G1J;A+Yp5$2&xT:9c=%on#fFHZ7>ymdBPD}h_sS,/bk`Mq4g]r~!tR3eXIV*^6', ee[Pj[0]] = "" + (ee[Pj[1]] || ""), ee[-Pj[91]] = ee[Pj[0]].length, ee[Pj[16]] = [], ee[-Pj[44]] = Pj[1], ee[Pj[23]] = Pj[1], ee[Pj[47] … [truncated]
+             if (ee[Pj[92]] = ee[Pj[2]].indexOf(ee[Pj[0]][ee[Pj[3]]]), ee[Pj[92]] !== -Pj[2])
+               if (ee[Pj[47]] < Pj[1]) ee[Pj[47]] = ee[Pj[92]];
```

#### 2481. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26609` → after: `L26547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26547) · [Before (L26609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26609)

```diff
-                 TR(PP[LR[6]] += PP[LR[5]] * LR[40], PP[LR[14]] |= PP[LR[6]] << PP[-LR[29]], PP[-LR[29]] += (PP[LR[6]] & LR[42]) > LR[19] ? LR[43] : LR[44]);
+                 hj(ee[Pj[47]] += ee[Pj[92]] * Pj[29], ee[-Pj[44]] |= ee[Pj[47]] << ee[Pj[23]], ee[Pj[23]] += (ee[Pj[47]] & Pj[33]) > Pj[34] ? Pj[32] : Pj[35]);
```

#### 2482. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26611-L26614` → after: `L26549-L26552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26549-L26552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26549-L26552) · [Before (L26611-L26614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26611-L26614)

```diff
-                   TR(PP[-LR[68]].push(PP[LR[14]] & LR[11]), PP[LR[14]] >>= LR[10], PP[-LR[29]] -= LR[10])
-                 } while (PP[-LR[29]] > LR[6]);
-                 PP[LR[6]] = -LR[0]
-               } return PP[LR[6]] > -LR[0] && PP[-LR[68]].push((PP[LR[14]] | PP[LR[6]] << PP[-LR[29]]) & LR[11]), ZR(PP[-LR[68]])
+                   hj(ee[Pj[16]].push(ee[-Pj[44]] & Pj[11]), ee[-Pj[44]] >>= Pj[3], ee[Pj[23]] -= Pj[3])
+                 } while (ee[Pj[23]] > Pj[25]);
+                 ee[Pj[47]] = -Pj[2]
+               } return ee[Pj[47]] > -Pj[2] && ee[Pj[16]].push((ee[-Pj[44]] | ee[Pj[47]] << ee[Pj[23]]) & Pj[11]), pj(ee[Pj[16]])
```

#### 2483. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26618` → after: `L26556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26556) · [Before (L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26618)

```diff
-           return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = wP(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
+           return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = oe(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
```

#### 2484. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26622-L26637` → after: `L26560-L26562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26560-L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26560-L26562) · [Before (L26622-L26637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26622-L26637)

```diff
-           PP[LR[12]] = LR[2]
-         }
-         throw IP(LR[55]) + LR[93] in nR && gP(), TR(console[IP(LR[59])](RP), AP[IP(LR[76])](RP, {
-           [IP(131) + IP(LR[75])]: (...PP) => (IP(133) in nR && function(...PP) {
-             function JP(...PP) {
-               for (TR(PP[LR[12]] = LR[0], PP[LR[0]] = 'O,gARNsZKSMBv6pax%kCDrtUWY)zy5b/<@lw?$LQHjhqIuJ*E#]Pf`{9om~38T1i"e|n2=V:0};+4>F[G&!^Xdc_7(.', PP[LR[51]] = "" + (PP[LR[2]] || ""), PP[LR[4]] = PP[LR[51]].length, PP[-LR[86]] = [], PP[LR[60]] = LR[2], PP[LR[31]] = LR[2], PP[LR … [truncated]
-                 if (PP[LR[38]] = PP[LR[0]].indexOf(PP[LR[51]][PP[LR[88]]]), PP[LR[38]] !== -LR[0])
-                   if (PP[LR[87]] < LR[2]) PP[LR[87]] = PP[LR[38]];
-                   else {
-                     TR(PP[LR[87]] += PP[LR[38]] * LR[40], PP[LR[60]] |= PP[LR[87]] << PP[LR[31]], PP[LR[31]] += (PP[LR[87]] & LR[42]) > LR[19] ? LR[43] : LR[44]);
-                     do {
-                       TR(PP[-LR[86]].push(PP[LR[60]] & LR[11]), PP[LR[60]] >>= LR[10], PP[LR[31]] -= LR[10])
-                     } while (PP[LR[31]] > LR[6]);
-                     PP[LR[87]] = -LR[0]
-                   } return PP[LR[87]] > -LR[0] && PP[-LR[86]].push((PP[LR[60]] | PP[LR[87]] << PP[LR[31]]) & LR[11]), ZR(PP[-LR[86]])
-             }
+           function Qe(...ee) {
+             return ee[Pj[12]] = Pj[2], ee[Pj[1]][Pj[2]] * Pj[94] + (ee[Pj[1]][Pj[1]] < Pj[1] ? Pj[93] | ee[Pj[1]][Pj[1]] : ee[Pj[1]][Pj[1]])
+           }
```

#### 2485. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26640` → after: `L26581-L26592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26581-L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26581-L26592) · [Before (L26640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26640)

```diff
-               return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = JP(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
+               return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = function(...ee) {
+                 for (hj(ee[Pj[12]] = Pj[2], ee[-Pj[97]] = 'CLMiNou^D9FGS~apw0]A/6?:)T5@P`n%7<}4k&KZYV|3QbWsf>eh1q8{zg"_xJU(;.clH+dt!yE2[jB=*Xv$R,#ImOr', ee[Pj[37]] = "" + (ee[Pj[1]] || ""), ee[Pj[30]] = ee[Pj[37]].length, ee[Pj[28]] = [], ee[Pj[100]] = Pj[1], ee[Pj[101]] = Pj[1], … [truncated]
+                   if (ee[-Pj[98]] = ee[-Pj[97]].indexOf(ee[Pj[37]][ee[Pj[3]]]), ee[-Pj[98]] !== -Pj[2])
+                     if (ee[Pj[99]] < Pj[1]) ee[Pj[99]] = ee[-Pj[98]];
+                     else {
+                       hj(ee[Pj[99]] += ee[-Pj[98]] * Pj[29], ee[Pj[100]] |= ee[Pj[99]] << ee[Pj[101]], ee[Pj[101]] += (ee[Pj[99]] & Pj[33]) > Pj[34] ? Pj[32] : Pj[35]);
+                       do {
+                         hj(ee[Pj[28]].push(ee[Pj[100]] & Pj[11]), ee[Pj[100]] >>= Pj[3], ee[Pj[101]] -= Pj[3])
+                       } while (ee[Pj[101]] > Pj[25]);
+                       ee[Pj[99]] = -Pj[2]
+                     } return ee[Pj[99]] > -Pj[2] && ee[Pj[28]].push((ee[Pj[100]] | ee[Pj[99]] << ee[Pj[101]]) & Pj[11]), pj(ee[Pj[28]])
+               }(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
```

#### 2486. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26642-L26660` → after: `L26594-L26595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26594-L26595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26594-L26595) · [Before (L26642-L26660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26642-L26660)

```diff
-             PP[LR[12]] = LR[2], TR(PP[LR[36]] = RP(LR[17]) + RP(135) + RP(136) + RP(137) + RP(138), PP[-LR[91]] = RP(LR[34]) + RP(140) + RP(LR[39]) + LR[89], PP[LR[4]] = RP(142) + RP(LR[95]) + RP(LR[69]) + LR[90], PP[LR[36]].match(PP[-LR[91]] + PP[LR[4]]))
-           }(), xR = [PP, {}], DR(function(...PP) {
-             return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = function(PP) {
-               var JP, RP, AP, fP, sP, SP, GP;
-               for (TR(JP = "" + (PP || ""), RP = JP.length, AP = [], fP = LR[2], sP = LR[2], SP = -LR[0]), GP = LR[2]; GP < RP; GP++) {
-                 var lP = '4/zu@]0+|*_3=Na#2fI:}`<xKoA~X?^H%q$mFnYJZD!t"Wi&6bGjp5BlOEPd87{>yMgs)(,vhrcS;[kUQ9wReT1CV.L'.indexOf(JP[GP]);
-                 if (lP !== -LR[0])
-                   if (SP < LR[2]) SP = lP;
-                   else {
-                     TR(SP += lP * LR[40], fP |= SP << sP, sP += (SP & LR[42]) > LR[19] ? LR[43] : LR[44]);
-                     do {
-                       TR(AP.push(fP & LR[11]), fP >>= LR[10], sP -= LR[10])
-                     } while (sP > LR[6]);
-                     SP = -LR[0]
-                   }
-               }
- ... (3 more removed lines; see GitHub link above)
+             return Nj = [ee, {}], new vj(Qe(144), Qe(145) + Qe(Pj[100]), Qe(Pj[45]) + Qe(148))[Qe(Pj[111]) + Qe(150)]
+           }
```

#### 2487. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26663-L26665` → after: `L26598-L26600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26598-L26600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26598-L26600) · [Before (L26663-L26665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26663-L26665)

```diff
-       const fP = SJ(XJ[LR[62]], PP[LR[36]]),
-         SP = sP[LR[92]][JP(146)](LR[21]);
-       return SP[JP(147) + JP(LR[65]) + LR[93]](XJ[LR[62]]), sP[LR[92]].concat([SP, fP])
+       const Me = RQ(TQ[Pj[14]], ee[Pj[41]]),
+         Re = ae[Pj[102]][Qe(151)](Pj[16]);
+       return Re[Qe(152) + Qe(153) + "E"](TQ[Pj[14]]), ae[Pj[102]].concat([Re, Me])
```

#### 2488. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26668-L26671` → after: `L26603-L26606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26603-L26606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26603-L26606) · [Before (L26668-L26671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26668-L26671)

```diff
-         return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = function(...PP) {
-           for (TR(PP[LR[12]] = LR[0], PP[LR[0]] = 'MBsx4}")[6?=$u9+`<!%.z5v1~8#y_{Hw(KA:a@/Xm;YgJNSRcEDhGteqTIZOr^jF,&30inUkVQPWCfplLob|d*2>7]', PP[LR[29]] = "" + (PP[LR[2]] || ""), PP[LR[58]] = PP[LR[29]].length, PP[LR[21]] = [], PP[LR[14]] = LR[2], PP[LR[31]] = LR[2], PP[-LR[94 … [truncated]
-             if (PP[LR[5]] = PP[LR[0]].indexOf(PP[LR[29]][PP[LR[57]]]), PP[LR[5]] !== -LR[0])
-               if (PP[-LR[94]] < LR[2]) PP[-LR[94]] = PP[LR[5]];
+         return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = function(...ee) {
+           for (hj(ee[Pj[12]] = Pj[2], ee[Pj[41]] = 'GNOgATYPWiqMcfZSkQHraeDjVoJdhLtKBRCEUFnpbImX8*l?_52z9+:6|,w=41vu;^7!%y3@x).${(/&>#}0<~[`"]s', ee[Pj[103]] = "" + (ee[Pj[1]] || ""), ee[-Pj[104]] = ee[Pj[103]].length, ee[Pj[16]] = [], ee[-Pj[106]] = Pj[1], ee[Pj[9]] = Pj[1], ee[ … [truncated]
+             if (ee[-Pj[105]] = ee[Pj[41]].indexOf(ee[Pj[103]][ee[Pj[47]]]), ee[-Pj[105]] !== -Pj[2])
+               if (ee[Pj[25]] < Pj[1]) ee[Pj[25]] = ee[-Pj[105]];
```

#### 2489. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26673` → after: `L26608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26608) · [Before (L26673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26673)

```diff
-                 TR(PP[-LR[94]] += PP[LR[5]] * LR[40], PP[LR[14]] |= PP[-LR[94]] << PP[LR[31]], PP[LR[31]] += (PP[-LR[94]] & LR[42]) > LR[19] ? LR[43] : LR[44]);
+                 hj(ee[Pj[25]] += ee[-Pj[105]] * Pj[29], ee[-Pj[106]] |= ee[Pj[25]] << ee[Pj[9]], ee[Pj[9]] += (ee[Pj[25]] & Pj[33]) > Pj[34] ? Pj[32] : Pj[35]);
```

#### 2490. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26675-L26679` → after: `L26610-L26614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26610-L26614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26610-L26614) · [Before (L26675-L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26675-L26679)

```diff
-                   TR(PP[LR[21]].push(PP[LR[14]] & LR[11]), PP[LR[14]] >>= LR[10], PP[LR[31]] -= LR[10])
-                 } while (PP[LR[31]] > LR[6]);
-                 PP[-LR[94]] = -LR[0]
-               } return PP[-LR[94]] > -LR[0] && PP[LR[21]].push((PP[LR[14]] | PP[-LR[94]] << PP[LR[31]]) & LR[11]), ZR(PP[LR[21]])
-         }(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
+                   hj(ee[Pj[16]].push(ee[-Pj[106]] & Pj[11]), ee[-Pj[106]] >>= Pj[3], ee[Pj[9]] -= Pj[3])
+                 } while (ee[Pj[9]] > Pj[25]);
+                 ee[Pj[25]] = -Pj[2]
+               } return ee[Pj[25]] > -Pj[2] && ee[Pj[16]].push((ee[-Pj[106]] | ee[Pj[25]] << ee[Pj[9]]) & Pj[11]), pj(ee[Pj[16]])
+         }(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
```

#### 2491. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26681-L26698` → after: `L26616-L26618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26616-L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26616-L26618) · [Before (L26681-L26698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26681-L26698)

```diff
-       PP[LR[12]] = LR[0], HR(149) + LR[36] in nR && function(...PP) {
-         var JP;
-         TR(PP[LR[12]] = LR[2], JP = function(...PP) {
-           TR(PP[LR[12]] = LR[0], this.capacity = PP[LR[2]], this.length = LR[2], this.map = {}, this.head = LR[32], this.tail = LR[32])
-         }, JP.prototype.get = function(PP) {
-           var JP = this.map[PP];
-           return JP ? (this.remove(JP), this.insert(JP.key, JP.val), JP.val) : -LR[0]
-         }, JP.prototype.put = function(...PP) {
-           TR(PP[LR[12]] = LR[29], this.map[PP[LR[2]]] ? (this.remove(this.map[PP[LR[2]]]), this.insert(PP[LR[2]], PP[LR[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(PP[LR[2]], PP[LR[0]])) : (this.insert(PP[LR[2]], PP[LR[0]]), this.length++))
-         }, JP.prototype.remove = function(...PP) {
-           TR(PP[LR[12]] = LR[0], PP[LR[95]] = PP[LR[2]].prev, PP[-LR[96]] = PP[LR[2]].next), PP[-LR[96]] && (PP[-LR[96]].prev = PP[LR[95]]), PP[LR[95]] && (PP[LR[95]].next = PP[-LR[96]]), this.head === PP[LR[2]] && (this.head = PP[-LR[96]]), this.tail === PP[LR[2]] && (this.tail  … [truncated]
-         }, JP.prototype.insert = function(PP, JP) {
-           var RP = new List(PP, JP);
-           TR(this.tail ? (this.tail.next = RP, RP.prev = this.tail, this.tail = RP) : (this.tail = RP, this.head = RP), this.map[PP] = RP)
-         }, console.log(JP))
-       }();
- ... (2 more removed lines; see GitHub link above)
+       ee[Pj[12]] = Pj[2];
+       const je = hQ(ee[Pj[1]]);
+       if (je[mj(154) + Qe(Pj[104])]) {
```

#### 2492. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26700-L26702` → after: `L26620-L26622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26620-L26622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26620-L26622) · [Before (L26700-L26702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26700-L26702)

```diff
-           for (TR(PP[LR[12]] = LR[0], PP[-LR[97]] = 'Uuy_#>?b<ohje4OABt+W1)QEgm7c!3Rv(@;,N{a~$FzXdT"*Hsl.iILYwCP:|5D0Z]&9%x^k=26K[S`/rnp8}qJGVfM', PP[LR[29]] = "" + (PP[LR[2]] || ""), PP[LR[15]] = PP[LR[29]].length, PP[LR[9]] = [], PP[-LR[98]] = LR[2], PP[LR[8]] = LR[2], PP[LR[6] … [truncated]
-             if (PP[-LR[61]] = PP[-LR[97]].indexOf(PP[LR[29]][PP[LR[57]]]), PP[-LR[61]] !== -LR[0])
-               if (PP[LR[6]] < LR[2]) PP[LR[6]] = PP[-LR[61]];
+           for (hj(ee[Pj[12]] = Pj[2], ee[Pj[41]] = '#DFnCOqBTtdgYLjrWy`z/Jc;>!|,2?A]Q"*&s^[v~9@xX_1$EIfR0lhoau(UG=S564%3w{iM+e<}Z:bm7.pP8KkHVN)', ee[Pj[0]] = "" + (ee[Pj[1]] || ""), ee[-Pj[108]] = ee[Pj[0]].length, ee[-Pj[110]] = [], ee[Pj[77]] = Pj[1], ee[Pj[23]] = Pj[1], ee[Pj[ … [truncated]
+             if (ee[-Pj[109]] = ee[Pj[41]].indexOf(ee[Pj[0]][ee[-Pj[107]]]), ee[-Pj[109]] !== -Pj[2])
+               if (ee[Pj[97]] < Pj[1]) ee[Pj[97]] = ee[-Pj[109]];
```

#### 2493. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26704` → after: `L26624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26624) · [Before (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26704)

```diff
-                 TR(PP[LR[6]] += PP[-LR[61]] * LR[40], PP[-LR[98]] |= PP[LR[6]] << PP[LR[8]], PP[LR[8]] += (PP[LR[6]] & LR[42]) > LR[19] ? LR[43] : LR[44]);
+                 hj(ee[Pj[97]] += ee[-Pj[109]] * Pj[29], ee[Pj[77]] |= ee[Pj[97]] << ee[Pj[23]], ee[Pj[23]] += (ee[Pj[97]] & Pj[33]) > Pj[34] ? Pj[32] : Pj[35]);
```

#### 2494. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26706-L26709` → after: `L26626-L26629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26626-L26629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26626-L26629) · [Before (L26706-L26709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26706-L26709)

```diff
-                   TR(PP[LR[9]].push(PP[-LR[98]] & LR[11]), PP[-LR[98]] >>= LR[10], PP[LR[8]] -= LR[10])
-                 } while (PP[LR[8]] > LR[6]);
-                 PP[LR[6]] = -LR[0]
-               } return PP[LR[6]] > -LR[0] && PP[LR[9]].push((PP[-LR[98]] | PP[LR[6]] << PP[LR[8]]) & LR[11]), ZR(PP[LR[9]])
+                   hj(ee[-Pj[110]].push(ee[Pj[77]] & Pj[11]), ee[Pj[77]] >>= Pj[3], ee[Pj[23]] -= Pj[3])
+                 } while (ee[Pj[23]] > Pj[25]);
+                 ee[Pj[97]] = -Pj[2]
+               } return ee[Pj[97]] > -Pj[2] && ee[-Pj[110]].push((ee[Pj[77]] | ee[Pj[97]] << ee[Pj[23]]) & Pj[11]), pj(ee[-Pj[110]])
```

#### 2495. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26713` → after: `L26633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26633) · [Before (L26713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26713)

```diff
-           return PP[LR[12]] = LR[0], typeof GR[PP[LR[2]]] === LR[18] ? GR[PP[LR[2]]] = AP(lR[PP[LR[2]]]) : GR[PP[LR[2]]]
+           return ee[Pj[12]] = Pj[2], typeof Rj[ee[Pj[1]]] === Pj[17] ? Rj[ee[Pj[1]]] = le(nj[ee[Pj[1]]]) : Rj[ee[Pj[1]]]
```

#### 2496. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26715-L26732` → after: `L26635-L26674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26635-L26674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26635-L26674) · [Before (L26715-L26732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26715-L26732)

```diff
-         return function(PP) {
-           var JP, RP, AP, sP, SP;
-           const GP = null === (JP = PP.meta) || void 0 === JP ? void 0 : JP.formatVersion;
-           if (!(0, DJ.j)(GP)) throw new Error(`Unsupported recording format version: ${GP}`);
-           if (!Array.isArray(PP.initialChunks) || !Array.isArray(PP.ticks)) throw new Error("Recording is missing initialChunks or ticks");
-           for (const fP of PP.ticks)
-             if (!Array.isArray(fP.structuralEvents) || !Array.isArray(fP.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
-           const lP = {
-             ...PP.meta
-           };
-           return lP.formatVersion = XJ.g, (0, fP.J)(lP.variation) && delete lP.variation, {
-             meta: lP,
-             initialChunks: PP.initialChunks.map((PP => {
-               var JP;
-               return {
-                 chunkPos: PP.chunkPos,
- ... (2 more removed lines; see GitHub link above)
+ 
+         function Re(...ee) {
+           hj(ee[Pj[12]] = Pj[1], ee[Pj[41]] = function(...Qe) {
+             return Qe[Pj[12]] = Pj[0], ee[Pj[51]]({}, Qe[Pj[1]], Qe[Pj[2]])
+           }, ee[Pj[51]] = function(...Qe) {
+             if (hj(Qe[Pj[12]] = Pj[30], Qe[Pj[30]] = {}), Qe[Pj[1]][Qe[Pj[2]] + Qe[Pj[0]]] !== Pj[18]) return Qe[Pj[1]][Qe[Pj[2]] + Qe[Pj[0]]];
+             if (Qe[Pj[2]] === Qe[Pj[0]]) return Pj[113];
+             for (Qe[Pj[37]] = Pj[1]; Qe[Pj[37]] < Qe[Pj[2]].length; Qe[Pj[37]]++) Qe[Pj[30]][Qe[Pj[2]][Qe[Pj[37]]]] === Pj[18] && (Qe[Pj[30]][Qe[Pj[2]][Qe[Pj[37]]]] = Pj[1]), Qe[Pj[30]][Qe[Pj[0]][Qe[Pj[37]]]] === Pj[18] && (Qe[Pj[30]][Qe[Pj[0]][Qe[Pj[37]]]] = Pj[1]), hj(Qe[Pj[30] … [truncated]
+             for (Qe[-Pj[111]] in Qe[Pj[30]])
+               if (Qe[Pj[30]][Qe[-Pj[111]]] !== Pj[1]) return Qe[Pj[1]][Qe[Pj[2]] + Qe[Pj[0]]] = Pj[82], Pj[82];
+             for (Qe[-Pj[112]] = Pj[2]; Qe[-Pj[112]] < Qe[Pj[2]].length; Qe[-Pj[112]]++)
+               if (ee[Pj[51]](Qe[Pj[1]], Qe[Pj[2]].substr(Pj[1], Qe[-Pj[112]]), Qe[Pj[0]].substr(Pj[1], Qe[-Pj[112]])) && ee[Pj[51]](Qe[Pj[1]], Qe[Pj[2]].substr(Qe[-Pj[112]]), Qe[Pj[0]].substr(Qe[-Pj[112]])) || ee[Pj[51]](Qe[Pj[1]], Qe[Pj[2]].substr(Pj[1], Qe[-Pj[112]]), Qe[Pj[0]] … [truncated]
+             return Qe[Pj[1]][Qe[Pj[2]] + Qe[Pj[0]]] = Pj[82], Pj[82]
+           }, console.log(ee[Pj[41]]))
+         }
+         return Qe(Pj[95]) in cj && Re(),
+ ... (24 more added lines; see GitHub link above)
```

#### 2497. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26740-L26741` → after: `L26677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26677) · [Before (L26740-L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26740-L26741)

```diff
-           }
-         }(AJ(RP[LR[99]])[sP(152)](RP[sP(153) + sP(154)]))
+           }(lQ(je[Pj[114]])[Qe(157)](je[ae(158) + ae(159)]))
```

#### 2498. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26743` → after: `L26679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26679) · [Before (L26743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26743)

```diff
-       throw new XJ.j(RP[LR[99]])
+       throw new TQ[Pj[42]](je[Pj[114]])
```

#### 2499. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26746` → after: `L26682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26682) · [Before (L26746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26746)

```diff
-   40847: (PP, JP, RP) => {
+   40774: (ee, Qe, je) => {
```

#### 2500. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26750` → after: `L26685-L26686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26685-L26686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26685-L26686) · [Before (L26750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26750)

```diff
-       g: () => fP,
+       e: () => Me,
+       i: () => ae,
```

#### 2501. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26752-L26754` → after: `L26688-L26690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26688-L26690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26688-L26690) · [Before (L26752-L26754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26752-L26754)

```diff
-       k: () => gP,
-       o: () => jP,
-       q: () => wP,
+       l: () => ie,
+       p: () => re,
+       s: () => Ae,
```

#### 2502. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26756-L26757` → after: `L26692-L26693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26692-L26693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26692-L26693) · [Before (L26756-L26757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26756-L26757)

```diff
-       v: () => lP,
-       z: () => IP
+       x: () => oe,
+       y: () => ne
```

#### 2503. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26759` → after: `L26695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26695) · [Before (L26759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26759)

```diff
-     var AP = RP(40834);
+     var le = je(40758);
```

#### 2504. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26763` → after: `L26699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26699) · [Before (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26763)

```diff
-         super(`Unsupported recording format: header ${null!==PP&&void 0!==PP?PP:"missing"}, reading v${AP.d.join(", v")}`), this.older = void 0, this.older = (0, AP.h)(PP)
+         super(`Unsupported recording format: header ${null!==ee&&void 0!==ee?ee:"missing"}, reading v${le.e.join(", v")}`), this.older = void 0, this.older = (0, le.f)(ee)
```

#### 2505. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26771` → after: `L26707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26707) · [Before (L26771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26771)

```diff
-       gP = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading … [truncated]
+       Ke = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading … [truncated]
```

#### 2506. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26775` → after: `L26711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26711) · [Before (L26775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26775)

```diff
-   40838: (PP, JP, RP) => {
+   40767: (ee, Qe, je) => {
```

#### 2507. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26777` → after: `L26713-L26714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26713-L26714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26713-L26714) · [Before (L26777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26777)

```diff
-       b: () => gP,
+       d: () => Ke,
+       e: () => we,
```

#### 2508. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26779-L26782` → after: `L26716-L26718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26716-L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26716-L26718) · [Before (L26779-L26782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26779-L26782)

```diff
-       g: () => lP,
-       j: () => SP,
-       l: () => GP,
-       n: () => wP
+       i: () => Re,
+       k: () => ne,
+       o: () => re
```

#### 2509. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26784-L26785` → after: `L26720-L26721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26720-L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26720-L26721) · [Before (L26784-L26785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26784-L26785)

```diff
-     var AP = RP(457),
-       fP = RP(23);
+     var le = je(450),
+       Me = je(28);
```

#### 2510. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26788` → after: `L26724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26724) · [Before (L26788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26788)

```diff
-       return null === PP || void 0 === PP ? null : "string" === typeof PP ? PP : null
+       return null === ee || void 0 === ee ? null : "string" === typeof ee ? ee : null
```

#### 2511. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26800` → after: `L26736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26736) · [Before (L26800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26800)

```diff
-           BJ: RP,
+           DQ: je,
```

#### 2512. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26812` → after: `L26748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26748) · [Before (L26812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26812)

```diff
-         JP[sP.BJ] || (JP[sP.BJ] = {}), JP[sP.BJ][sP.name] = {
+         Qe[ae.DQ] || (Qe[ae.DQ] = {}), Qe[ae.DQ][ae.name] = {
```

#### 2513. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26815-L26816` → after: `L26751-L26752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26751-L26752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26751-L26752) · [Before (L26815-L26816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26815-L26816)

```diff
-           displayName: null !== (RP = sP.displayName) && void 0 !== RP ? RP : null,
-           endTick: null !== (AP = sP.endTick) && void 0 !== AP ? AP : null,
+           displayName: null !== (je = ae.displayName) && void 0 !== je ? je : null,
+           endTick: null !== (le = ae.endTick) && void 0 !== le ? le : null,
```

#### 2514. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26833` → after: `L26769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26769) · [Before (L26833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26833)

```diff
-         }(0, AP.Zc)(sP) || (RP[fP] = sP)
+         }(0, le.Gc)(ae) || (je[Me] = ae)
```

#### 2515. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26853` → after: `L26789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26789) · [Before (L26853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26853)

```diff
-           if ((0, AP.Zc)(lP)) continue;
+           if ((0, le.Gc)(Ye)) continue;
```

#### 2516. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26863` → after: `L26799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26799) · [Before (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26863)

```diff
-               endTime: void 0 !== JP.duration && null !== JP.duration ? (null !== (SP = JP.appliedAt) && void 0 !== SP ? SP : RP) + JP.duration : null
+               endTime: void 0 !== Qe.duration && null !== Qe.duration ? (null !== (Re = Qe.appliedAt) && void 0 !== Re ? Re : je) + Qe.duration : null
```

#### 2517. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26873` → after: `L26809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26809) · [Before (L26873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26873)

```diff
-         RP && (delete RP[JP], (0, AP.Zc)(RP) && delete this.tracked[PP])
+         je && (delete je[Qe], (0, le.Gc)(je) && delete this.tracked[ee])
```

#### 2518. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26877` → after: `L26813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26813) · [Before (L26877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26877)

```diff
-         0 !== PP.duration ? this.upsert(PP.BJ, PP.name, {
+         0 !== ee.duration ? this.upsert(ee.DQ, ee.name, {
```

#### 2519. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26883` → after: `L26819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26819) · [Before (L26883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26883)

```diff
-         }) : this.remove(PP.BJ, PP.name)
+         }) : this.remove(ee.DQ, ee.name)
```

#### 2520. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26913` → after: `L26849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26849) · [Before (L26913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26913)

```diff
-           }(0, AP.Zc)(GP) || (fP[SP] = GP)
+           }(0, le.Gc)(ne) || (Me[Re] = ne)
```

#### 2521. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26921-L26922` → after: `L26857-L26858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26857-L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26857-L26858) · [Before (L26921-L26922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26921-L26922)

```diff
-         fP.m.lg("EffectUpdate", {
-           BJ: PP,
+         Me.i.iK("EffectUpdate", {
+           DQ: ee,
```

#### 2522. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26931-L26932` → after: `L26867-L26868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26867-L26868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26867-L26868) · [Before (L26931-L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26931-L26932)

```diff
-         fP.m.lg("RemoveEffect", {
-           BJ: PP,
+         Me.i.iK("RemoveEffect", {
+           DQ: ee,
```

#### 2523. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26958` → after: `L26894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26894) · [Before (L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26958)

```diff
-               displayName: null !== (wP = pP.displayName) && void 0 !== wP ? wP : void 0,
+               displayName: null !== (re = Ne.displayName) && void 0 !== re ? re : void 0,
```

#### 2524. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26970` → after: `L26906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26906) · [Before (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26970)

```diff
-   40823: (PP, JP, RP) => {
+   40747: (ee, Qe, je) => {
```

#### 2525. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26972-L26973` → after: `L26908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26908) · [Before (L26972-L26973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26972-L26973)

```diff
-       e: () => IP,
-       f: () => wP,
+       d: () => oe,
```

#### 2526. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26975-L26976` → after: `L26910-L26912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26910-L26912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26910-L26912) · [Before (L26975-L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26975-L26976)

```diff
-       j: () => GP,
-       l: () => gP
+       k: () => ie,
+       m: () => ne,
+       o: () => Ke
```

#### 2527. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26978-L26980` → after: `L26914-L26916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26914-L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26914-L26916) · [Before (L26978-L26980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26978-L26980)

```diff
-     var AP = RP(37075),
-       fP = RP(40826),
-       sP = RP(862);
+     var le = je(37071),
+       Me = je(40749),
+       ae = je(824);
```

#### 2528. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26984` → after: `L26920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26920) · [Before (L26984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L26984)

```diff
-         [AP.e]: AP.c
+         [le.g]: le.e
```

#### 2529. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27019` → after: `L26955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26955) · [Before (L27019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27019)

```diff
-           suggestedName: (0, AP.o)(),
+           suggestedName: (0, le.q)(),
```

#### 2530. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27030` → after: `L26966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26966) · [Before (L27030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27030)

```diff
-         type: AP.e
+         type: le.g
```

#### 2531. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27035` → after: `L26971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26971) · [Before (L27035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27035)

```diff
-       return (0, AP.l)((0, fP.g)(PP))
+       return (0, le.m)((0, Me.d)(ee))
```

#### 2532. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27038` → after: `L26974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26974) · [Before (L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27038)

```diff
-   40146: (PP, JP, RP) => {
+   40142: (ee, Qe, je) => {
```

#### 2533. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27042-L27049` → after: `L26978-L26985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26978-L26985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26978-L26985) · [Before (L27042-L27049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27042-L27049)

```diff
-     var AP = RP(6356),
-       fP = RP(40155),
-       sP = RP(1020),
-       SP = RP(5724),
-       GP = RP(4997),
-       lP = RP(5014),
-       wP = RP(4989),
-       IP = RP(5030);
+     var le = je(6353),
+       Me = je(40151),
+       ae = je(976),
+       Re = je(5695),
+       ne = je(4978),
+       Ye = je(4993),
+       re = je(4973),
+       oe = je(5008);
```

#### 2534. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27052-L27053` → after: `L26988-L26989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26988-L26989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26988-L26989) · [Before (L27052-L27053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27052-L27053)

```diff
-       wP.shaderPackPage.prefetchHint() && (0, fP.e)() && (0, SP.i)((() => {
-         (0, AP.e)() || (0, GP.b)() || (0, IP.shaderPackPresetTestUndecided)() || (0, IP.shaderPackPresetTestLeftHere)() || (0, sP.e)() || ((0, lP.b)(!0), wP.shaderPackPage.loadAhead().finally((() => {
+       re.shaderPackPage.prefetchHint() && (0, Me.e)() && (0, Re.g)((() => {
+         (0, le.e)() || (0, ne.d)() || (0, oe.shaderPackPresetTestUndecided)() || (0, oe.shaderPackPresetTestLeftHere)() || (0, ae.h)() || ((0, Ye.b)(!0), re.shaderPackPage.loadAhead().finally((() => {
```

#### 2535. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27059` → after: `L26995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26995) · [Before (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27059)

```diff
-   40164: (PP, JP, RP) => {
+   40153: (ee, Qe, je) => {
```

#### 2536. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27061` → after: `L26997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26997) · [Before (L27061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27061)

```diff
-       c: () => gP
+       d: () => Ke
```

#### 2537. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27063-L27068` → after: `L26999-L27004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26999-L27004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L26999-L27004) · [Before (L27063-L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27063-L27068)

```diff
-     var AP = RP(16),
-       fP = RP(115),
-       sP = RP(36),
-       SP = RP(5724),
-       GP = RP(5014),
-       lP = RP(5023);
+     var le = je(20),
+       Me = je(117),
+       ae = je(42),
+       Re = je(5695),
+       ne = je(4993),
+       Ye = je(5e3);
```

#### 2538. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27077` → after: `L27013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27013) · [Before (L27077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27077)

```diff
-       (0, GP.i)(PP) && !(0, GP.f)(PP) && (JP = sP.h.getItem(wP), gP = Date.now(), "number" !== typeof JP || gP < JP || gP - JP >= IP) && (0, SP.i)((() => {
+       (0, ne.l)(ee) && !(0, ne.h)(ee) && (Qe = ae.i.getItem(re), Ke = Date.now(), "number" !== typeof Qe || Ke < Qe || Ke - Qe >= oe) && (0, Re.g)((() => {
```

#### 2539. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27079-L27080` → after: `L27015-L27016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27015-L27016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27015-L27016) · [Before (L27079-L27080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27079-L27080)

```diff
-           if ("landingPage" !== AP.e.get("gameState")) return;
-           const PP = await (0, lP.c)();
+           if ("landingPage" !== le.d.get("gameState")) return;
+           const ee = await (0, Ye.h)();
```

#### 2540. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27082` → after: `L27018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27018) · [Before (L27082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27082)

```diff
-           sP.h.setItem(wP, Date.now());
+           ae.i.setItem(re, Date.now());
```

#### 2541. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27085-L27086` → after: `L27021-L27022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27021-L27022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27021-L27022) · [Before (L27085-L27086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27085-L27086)

```diff
-           } = await Promise.all([RP.e(101), RP.e(164), RP.e(162), RP.e(160)]).then((() => RP(57175)));
-           await JP(PP, PP.listing) || sP.h.removeItem(wP)
+           } = await Promise.all([je.e(101), je.e(164), je.e(162), je.e(160)]).then((() => je(56901)));
+           await Qe(ee, ee.listing) || ae.i.removeItem(re)
```

#### 2542. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27093` → after: `L27029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27029) · [Before (L27093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27093)

```diff
-   11339: (PP, JP, RP) => {
+   11346: (ee, Qe, je) => {
```

#### 2543. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27095-L27096` → after: `L27031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27031) · [Before (L27095-L27096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27095-L27096)

```diff
-       b: () => wP,
-       f: () => sP,
+       d: () => re,
```

#### 2544. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27099` → after: `L27034-L27035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27034-L27035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27034-L27035) · [Before (L27099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27099)

```diff
-       l: () => lP
+       n: () => Re,
+       o: () => Ye
```

#### 2545. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27105` → after: `L27041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27041) · [Before (L27105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27105)

```diff
-       return `${JP}\n${null!==PP&&void 0!==PP?PP:""}`
+       return `${Qe}\n${null!==ee&&void 0!==ee?ee:""}`
```

#### 2546. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27131` → after: `L27067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27067) · [Before (L27131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27131)

```diff
-   40183: (PP, JP, RP) => {
+   40181: (ee, Qe, je) => {
```

#### 2547. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27133-L27134` → after: `L27069-L27070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27069-L27070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27069-L27070) · [Before (L27133-L27134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27133-L27134)

```diff
-       d: () => sP,
-       h: () => SP
+       b: () => ae,
+       f: () => Re
```

#### 2548. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27159` → after: `L27095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27095) · [Before (L27159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27159)

```diff
-   40194: (PP, JP, RP) => {
+   40191: (ee, Qe, je) => {
```

#### 2549. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27161` → after: `L27097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27097) · [Before (L27161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27161)

```diff
-       c: () => lP
+       b: () => Ye
```

#### 2550. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27163-L27167` → after: `L27099-L27103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27099-L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27099-L27103) · [Before (L27163-L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27163-L27167)

```diff
-     var AP = RP(445),
-       fP = RP(16),
-       sP = RP(40203),
-       SP = RP(1993),
-       GP = RP(2378);
+     var le = je(439),
+       Me = je(20),
+       ae = je(40200),
+       Re = je(1974),
+       ne = je(2342);
```

#### 2551. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27171` → after: `L27107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27107) · [Before (L27171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27171)

```diff
-       if (!fP.e.get("isKeydownEnabled") || PP.repeat) return;
+       if (!Me.d.get("isKeydownEnabled") || ee.repeat) return;
```

#### 2552. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27173-L27174` → after: `L27109-L27110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27109-L27110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27109-L27110) · [Before (L27173-L27174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27173-L27174)

```diff
-       "Escape" === PP.key ? (0, SP.h)(PP) : null !== (RP = GP.s.OpenSettings) && void 0 !== RP && RP.includes(IP) ? (0, SP.E)(PP, AP.r.SETTINGS) : null !== (lP = GP.s.OpenCharacterCustomization) && void 0 !== lP && lP.includes(IP) ? (0, sP.d)() || (0, SP.E)(PP, AP.r.CUSTOMISATION … [truncated]
-         showDebugOverlay: !fP.e.get("showDebugOverlay")
+       "Escape" === ee.key ? (0, Re.i)(ee) : null !== (je = ne.r.OpenSettings) && void 0 !== je && je.includes(oe) ? (0, Re.T)(ee, le.r.SETTINGS) : null !== (Ye = ne.r.OpenCharacterCustomization) && void 0 !== Ye && Ye.includes(oe) ? (0, ae.d)() || (0, Re.T)(ee, le.r.CUSTOMISATION … [truncated]
+         showDebugOverlay: !Me.d.get("showDebugOverlay")
```

#### 2553. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27178` → after: `L27114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27114) · [Before (L27178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27178)

```diff
-   40155: (PP, JP, RP) => {
+   40151: (ee, Qe, je) => {
```

#### 2554. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27180` → after: `L27116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27116) · [Before (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27180)

```diff
-       d: () => SP,
+       b: () => Re,
```

#### 2555. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27187` → after: `L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27123) · [Before (L27187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27187)

```diff
-       return !0 !== (null === PP || void 0 === PP ? void 0 : PP.saveData) && !/2g$/.test(null !== (JP = null === PP || void 0 === PP ? void 0 : PP.effectiveType) && void 0 !== JP ? JP : "")
+       return !0 !== (null === ee || void 0 === ee ? void 0 : ee.saveData) && !/2g$/.test(null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.effectiveType) && void 0 !== Qe ? Qe : "")
```

#### 2556. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27199` → after: `L27135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27135) · [Before (L27199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27199)

```diff
-   8546: (PP, JP, RP) => {
+   8509: (ee, Qe, je) => {
```

#### 2557. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27201-L27202` → after: `L27137-L27138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27137-L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27137-L27138) · [Before (L27201-L27202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27201-L27202)

```diff
-       e: () => gP,
-       g: () => yP
+       c: () => Ke,
+       d: () => we
```

#### 2558. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27204-L27210` → after: `L27140-L27146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27140-L27146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27140-L27146) · [Before (L27204-L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27204-L27210)

```diff
-     var AP = RP(8554),
-       fP = RP(36),
-       sP = RP(832),
-       SP = RP(1471),
-       GP = RP(2279),
-       lP = RP(8550),
-       wP = RP(2240);
+     var le = je(8521),
+       Me = je(42),
+       ae = je(799),
+       Re = je(1441),
+       ne = je(2235),
+       Ye = je(8515),
+       re = je(2206);
```

#### 2559. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27217` → after: `L27153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27153) · [Before (L27217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27217)

```diff
-         return 403 === PP.status && JP === AP.d ? "ipv6Refused" : "other"
+         return 403 === ee.status && Qe === le.e ? "ipv6Refused" : "other"
```

#### 2560. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27227` → after: `L27163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27163) · [Before (L27227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27227)

```diff
-         return (0, AP.j)(PP) && this.holdsAlias() ? (0, AP.e)(PP) : PP
+         return (0, le.m)(ee) && this.holdsAlias() ? (0, le.g)(ee) : ee
```

#### 2561. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27233` → after: `L27169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27169) · [Before (L27233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27233)

```diff
-         return (0, AP.i)(fP) ? await this.afterAliasJoinFailed(fP, JP, RP) : void 0 !== JP.gameServerUnreachable && this.checksJoinsTo(fP) && this.settle(await this.check(fP)) ? "reroute" : null
+         return (0, le.l)(Me) ? await this.afterAliasJoinFailed(Me, Qe, je) : void 0 !== Qe.gameServerUnreachable && this.checksJoinsTo(Me) && this.settle(await this.check(Me)) ? "reroute" : null
```

#### 2562. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27252` → after: `L27188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27188) · [Before (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27252)

```diff
-         this.deps.enabled && this.deps.xg("game_server_route", "cf_retry_joined", PP)
+         this.deps.enabled && this.deps.cK("game_server_route", "cf_retry_joined", ee)
```

#### 2563. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27256` → after: `L27192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27192) · [Before (L27256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27256)

```diff
-         if (null === PP) return void this.deps.xg("game_server_route", "cf_retry_failed:matchmake", 0);
+         if (null === ee) return void this.deps.cK("game_server_route", "cf_retry_failed:matchmake", 0);
```

#### 2564. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27260` → after: `L27196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27196) · [Before (L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27260)

```diff
-         void 0 === JP ? this.deps.xg("game_server_route", "cf_retry_failed:other", 0) : "refused" === JP.at ? this.deps.xg("game_server_route", "cf_retry_failed:refused", JP.code) : this.deps.xg("game_server_route", `cf_retry_failed:${JP.at}`, JP.code)
+         void 0 === Qe ? this.deps.cK("game_server_route", "cf_retry_failed:other", 0) : "refused" === Qe.at ? this.deps.cK("game_server_route", "cf_retry_failed:refused", Qe.code) : this.deps.cK("game_server_route", `cf_retry_failed:${Qe.at}`, Qe.code)
```

#### 2565. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27267-L27268` → after: `L27203-L27204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27203-L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27203-L27204) · [Before (L27267-L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27267-L27268)

```diff
-         const fP = (0, AP.i)(new URL(PP).hostname);
-         this.deps.xg("game_server_route", fP ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+         const Me = (0, le.l)(new URL(ee).hostname);
+         this.deps.cK("game_server_route", Me ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 2566. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27278` → after: `L27214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27214) · [Before (L27278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27278)

```diff
-         this.deps.enabled && (this.reportArm(), this.deps.xg("game_server_route", "cf_join_left", PP))
+         this.deps.enabled && (this.reportArm(), this.deps.cK("game_server_route", "cf_join_left", ee))
```

#### 2567. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27284-L27286` → after: `L27220-L27222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27220-L27222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27220-L27222) · [Before (L27284-L27286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27284-L27286)

```diff
-           RP = (0, AP.i)(JP);
-         if (RP) this.reportArm(), this.deps.xg("game_server_route", "cf_join", 0);
-         else if (!(0, AP.j)(JP) || this.deps.random() >= .01) return;
+           je = (0, le.l)(Qe);
+         if (je) this.reportArm(), this.deps.cK("game_server_route", "cf_join", 0);
+         else if (!(0, le.m)(Qe) || this.deps.random() >= .01) return;
```

#### 2568. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27289` → after: `L27225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27225) · [Before (L27289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27289)

```diff
-           await this.reportRtt(fP, "direct", "direct_failed"), await this.reportRtt((0, AP.e)(fP), "cf", "cf_failed")
+           await this.reportRtt(Me, "direct", "direct_failed"), await this.reportRtt((0, le.g)(Me), "cf", "cf_failed")
```

#### 2569. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27298` → after: `L27234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27234) · [Before (L27298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27298)

```diff
-         if ("refused" === fP.at) return this.reportArm(), this.deps.xg("game_server_route", "cf_join_refused", fP.code), null;
+         if ("refused" === Me.at) return this.reportArm(), this.deps.cK("game_server_route", "cf_join_refused", Me.code), null;
```

#### 2570. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27300` → after: `L27236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27236) · [Before (L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27300)

```diff
-         if (this.reportArm(sP), this.deps.xg("game_server_route", `cf_join_failed:${fP.at}`, fP.code), null !== RP && this.deps.xg("game_server_route", "cf_failed_since_route", RP), this.aliasFailedAt = this.deps.now(), void 0 === AP) return null;
+         if (this.reportArm(ae), this.deps.cK("game_server_route", `cf_join_failed:${Me.at}`, Me.code), null !== je && this.deps.cK("game_server_route", "cf_failed_since_route", je), this.aliasFailedAt = this.deps.now(), void 0 === le) return null;
```

#### 2571. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27316` → after: `L27252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27252) · [Before (L27316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27316)

```diff
-         this.armReported || this.deps.now() >= IP || (this.armReported = !0, this.deps.xg("game_server_route", "holdout" === (null !== PP && void 0 !== PP ? PP : this.recoveryArm()) ? "alias_recovery_holdout" : "alias_recovery_on", 0))
+         this.armReported || this.deps.now() >= oe || (this.armReported = !0, this.deps.cK("game_server_route", "holdout" === (null !== ee && void 0 !== ee ? ee : this.recoveryArm()) ? "alias_recovery_holdout" : "alias_recovery_on", 0))
```

#### 2572. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27319` → after: `L27255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27255) · [Before (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27319)

```diff
-         return (0, AP.j)(PP) && "direct" !== this.heldRoute()
+         return (0, le.m)(ee) && "direct" !== this.heldRoute()
```

#### 2573. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27326` → after: `L27262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27262) · [Before (L27326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27326)

```diff
-         return this.deps.xg("game_server_route", JP, RP), "blocked" === JP && (this.store({
+         return this.deps.cK("game_server_route", Qe, je), "blocked" === Qe && (this.store({
```

#### 2574. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27332` → after: `L27268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27268) · [Before (L27332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27332)

```diff
-         const JP = this.probeHost((0, AP.e)(PP));
+         const Qe = this.probeHost((0, le.g)(ee));
```

#### 2575. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27354` → after: `L27290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27290) · [Before (L27354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27354)

```diff
-         "ours" === (null === AP || void 0 === AP ? void 0 : AP.answer) ? this.deps.xg("game_server_rtt", JP, AP.ms): this.deps.xg("game_server_rtt", RP, 0)
+         "ours" === (null === le || void 0 === le ? void 0 : le.answer) ? this.deps.cK("game_server_rtt", Qe, le.ms): this.deps.cK("game_server_rtt", je, 0)
```

#### 2576. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27357` → after: `L27293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27293) · [Before (L27357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27357)

```diff
-         return this.deps.probe(`https://${PP}/version`, 8e3)
+         return this.deps.probe(`https://${ee}/version`, 8e3)
```

#### 2577. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27386-L27387` → after: `L27322-L27323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27322-L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27322-L27323) · [Before (L27386-L27387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27386-L27387)

```diff
-         const sP = null !== (JP = null !== (RP = null !== (AP = PP.recoveryArm) && void 0 !== AP ? AP : null === (fP = this.stored()) || void 0 === fP ? void 0 : fP.recoveryArm) && void 0 !== RP ? RP : this.pageArm) && void 0 !== JP ? JP : void 0;
-         this.deps.storage.setItem(jP, void 0 === sP ? PP : {
+         const ae = null !== (Qe = null !== (je = null !== (le = ee.recoveryArm) && void 0 !== le ? le : null === (Me = this.stored()) || void 0 === Me ? void 0 : Me.recoveryArm) && void 0 !== je ? je : this.pageArm) && void 0 !== Qe ? Qe : void 0;
+         this.deps.storage.setItem(ie, void 0 === ae ? ee : {
```

#### 2578. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27393` → after: `L27329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27329) · [Before (L27393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27393)

```diff
-       storage: fP.h,
+       storage: Me.i,
```

#### 2579. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27396` → after: `L27332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27332) · [Before (L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27396)

```diff
-           AP = await (0, SP.o)(PP, {
+           le = await (0, Re.r)(ee, {
```

#### 2580. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27405` → after: `L27341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27341) · [Before (L27405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27405)

```diff
-         return null !== AP && void 0 !== AP ? AP : {
+         return null !== le && void 0 !== le ? le : {
```

#### 2581. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27410` → after: `L27346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27346) · [Before (L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27410)

```diff
-       xg: wP.O,
+       cK: re.I,
```

#### 2582. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27417-L27418` → after: `L27353-L27354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27353-L27354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27353-L27354) · [Before (L27417-L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27417-L27418)

```diff
-       sleep: GP.b,
-       seatLegs: lP.f
+       sleep: ne.e,
+       seatLegs: Ye.j
```

#### 2583. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27421` → after: `L27357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27357) · [Before (L27421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27421)

```diff
-   6888: (PP, JP, RP) => {
+   6876: (ee, Qe, je) => {
```

#### 2584. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27423` → after: `L27359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27359) · [Before (L27423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27423)

```diff
-       return `#${[0,1,2].map((JP=>Math.round(Math.min(255,Math.max(0,PP[JP]))).toString(16).padStart(2,"0"))).join("")}`
+       return `#${[0,1,2].map((Qe=>Math.round(Math.min(255,Math.max(0,ee[Qe]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 2585. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27431` → after: `L27367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27367) · [Before (L27431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27431)

```diff
-       f: () => AP
+       g: () => le
```

#### 2586. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27434` → after: `L27370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27370) · [Before (L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27434)

```diff
-   11336: (PP, JP, RP) => {
+   11343: (ee, Qe, je) => {
```

#### 2587. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27437` → after: `L27373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27373) · [Before (L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27437)

```diff
-       f: () => IP
+       h: () => oe
```

#### 2588. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27439-L27443` → after: `L27375-L27379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27375-L27379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27375-L27379) · [Before (L27439-L27443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27439-L27443)

```diff
-     var AP = RP(756),
-       fP = RP(2216),
-       sP = RP(5402),
-       SP = RP(5846),
-       GP = RP(2152);
+     var le = je(713),
+       Me = je(2174),
+       ae = je(5386),
+       Re = je(5816),
+       ne = je(2114);
```

#### 2589. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27447` → after: `L27383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27383) · [Before (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27447)

```diff
-       return !0 !== PP.NR && !(0, GP.e)(PP.error)
+       return !0 !== ee.sj && !(0, ne.e)(ee.error)
```

#### 2590. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27462-L27463` → after: `L27398-L27399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27398-L27399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27398-L27399) · [Before (L27462-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27462-L27463)

```diff
-       if (IP instanceof sP.k && "default" !== IP.packSource) {
-         const PP = (0, SP.g)("js", "game" === IP.packSource ? "game" : "page", (0, SP.h)(IP));
+       if (oe instanceof ae.t && "default" !== oe.packSource) {
+         const ee = (0, Re.f)("js", "game" === oe.packSource ? "game" : "page", (0, Re.g)(oe));
```

#### 2591. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27468` → after: `L27404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27404) · [Before (L27468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27468)

```diff
-   40167: (PP, JP, RP) => {
+   40162: (ee, Qe, je) => {
```

#### 2592. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27471` → after: `L27407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27407) · [Before (L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27471)

```diff
-       e: () => CP
+       f: () => Oe
```

#### 2593. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27473` → after: `L27409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27409) · [Before (L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27473)

```diff
-     var AP = RP(766),
+     var le = je(735),
```

#### 2594. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27475-L27502` → after: `L27411-L27438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27411-L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27411-L27438) · [Before (L27475-L27502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27475-L27502)

```diff
-       sP = RP(756),
-       SP = RP(8554),
-       GP = RP(1481),
-       lP = RP(433),
-       wP = RP(40188),
-       IP = RP(23),
-       gP = RP(1471),
-       jP = RP(2240),
-       vP = RP(2052),
-       yP = RP(2268),
-       zP = RP(5215),
-       pP = RP(1630),
-       xP = RP(1637),
-       LP = RP(1843),
-       HP = RP(1453),
-       ZP = RP(40169),
- ... (12 more removed lines; see GitHub link above)
+       ae = je(713),
+       Re = je(8521),
+       ne = je(1465),
+       Ye = je(430),
+       re = je(40186),
+       oe = je(28),
+       Ke = je(1441),
+       ie = je(2206),
+       Ae = je(2033),
+       we = je(2220),
+       fe = je(5211),
+       Ne = je(1616),
+       Pe = je(1624),
+       me = je(1837),
+       pe = je(1426),
+       ce = je(40171),
+ ... (12 more added lines; see GitHub link above)
```

#### 2595. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27525` → after: `L27461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27461) · [Before (L27525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27525)

```diff
-       NP = new Set([...nP.e, "seat_timeout"]);
+       Je = new Set([...ve.c, "seat_timeout"]);
```

#### 2596. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27533` → after: `L27469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27469) · [Before (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27533)

```diff
-         NR: fP,
+         sj: Me,
```

#### 2597. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27540` → after: `L27476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27476) · [Before (L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27540)

```diff
-       return !0 === fP || !0 === SP || !0 === GP ? null : RP === sP.p.REQUEST_TO_MATCHMAKING ? (0, XP.f)(IP) && !JP.updateRejoin && !0 !== AP.serverWaitEnded ? "matchmake" : null : RP !== sP.p.CONNECT_TO_GAME_SERVER || void 0 === wP ? null : "refused" === wP.at ? wP.code === WP.b … [truncated]
+       return !0 === Me || !0 === Re || !0 === ne ? null : je === ae.p.REQUEST_TO_MATCHMAKING ? (0, Ue.h)(oe) && !Qe.updateRejoin && !0 !== le.serverWaitEnded ? "matchmake" : null : je !== ae.p.CONNECT_TO_GAME_SERVER || void 0 === re ? null : "refused" === re.at ? re.code === Be.e … [truncated]
```

#### 2598. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27543` → after: `L27479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27479) · [Before (L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27543)

```diff
-       readFlag: () => (0, rP.m)(mP.d, {
+       readFlag: () => (0, Te.n)(ze.c, {
```

#### 2599. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27548-L27550` → after: `L27484-L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27484-L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27484-L27486) · [Before (L27548-L27550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27548-L27550)

```diff
-       route: nP.g,
-       reportFailure: OP.f,
-       reportOutcome: jP.z,
+       route: ve.d,
+       reportFailure: Le.h,
+       reportOutcome: ie.t,
```

#### 2600. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27575` → after: `L27511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27511) · [Before (L27575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27575)

```diff
-       console.log(`Joining again after a ${SP} failure`);
+       console.log(`Joining again after a ${Re} failure`);
```

#### 2601. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27577` → after: `L27513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27513) · [Before (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27577)

```diff
-       return RP.aborted ? lP.isError() ? sP : lP : lP.isError() && !(0, OP.d)(lP.asError().debugResult) ? lP : (fP.reportOutcome(lP.isError() ? oP[SP].failed : oP[SP].ok, fP.now() - GP), lP.isError() && function(PP, JP) {
+       return je.aborted ? Ye.isError() ? ae : Ye : Ye.isError() && !(0, Le.d)(Ye.asError().debugResult) ? Ye : (Me.reportOutcome(Ye.isError() ? qe[Re].failed : qe[Re].ok, Me.now() - ne), Ye.isError() && function(ee, Qe) {
```

#### 2602. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27582` → after: `L27518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27518) · [Before (L27582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27582)

```diff
-       }(lP, JP) ? sP : lP)
+       }(Ye, Qe) ? ae : Ye)
```

#### 2603. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27595` → after: `L27531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27531) · [Before (L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27595)

```diff
-             (0, hP.d)()
+             (0, Ge.e)()
```

#### 2604. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27605` → after: `L27541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27541) · [Before (L27605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27605)

```diff
-           if ((0, AP.J)(wP)) {
+           if ((0, le.F)(re)) {
```

#### 2605. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27607-L27609` → after: `L27543-L27545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27543-L27545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27543-L27545) · [Before (L27607-L27609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27607-L27609)

```diff
-             const PP = RP instanceof fP.e || ZP ? null : (0, aP.l)((0, aP.f)(RP, lP));
-             let JP = await (null !== PP && void 0 !== PP ? PP : XP(!1, ZP)),
-               AP = null === PP ? JP : null;
+             const ee = je instanceof Me.d || ce ? null : (0, Fe.o)((0, Fe.g)(je, Ye));
+             let Qe = await (null !== ee && void 0 !== ee ? ee : Ue(!1, ce)),
+               le = null === ee ? Qe : null;
```

#### 2606. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27614` → after: `L27550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27550) · [Before (L27614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27614)

```diff
-             const sP = await (0, iP.n)(JP, (PP => XP(!1, !1, !0, PP)), rP);
+             const ae = await (0, te.o)(Qe, (ee => Ue(!1, !1, !0, ee)), Te);
```

#### 2607. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27622` → after: `L27558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27558) · [Before (L27622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27622)

```diff
-             mP = SP.getValue(), nP.g.afterMatchmade(mP.endpoint)
+             ze = Re.getValue(), ve.d.afterMatchmade(ze.endpoint)
```

#### 2608. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27624` → after: `L27560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27560) · [Before (L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27624)

```diff
-             zP.e.skipPlayWait(), KP(RP, lP, vP, LP, (0, hP.d)());
+             fe.e.skipPlayWait(), be(je, Ye, Ae, me, (0, Ge.e)());
```

#### 2609. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27630` → after: `L27566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27566) · [Before (L27630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27630)

```diff
-               lobbyName: RP instanceof fP.e ? RP.getLobbyName() : RP
+               lobbyName: je instanceof Me.d ? je.getLobbyName() : je
```

#### 2610. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27634` → after: `L27570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27570) · [Before (L27634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27634)

```diff
-           console.log(`Connecting to ${mP.gameNameWithVariation} in lobby ${mP.lobbyName} on game server ${mP.endpoint}`), IP.m.lg("matchmakeAndPlayStepCompleted", {
+           console.log(`Connecting to ${ze.gameNameWithVariation} in lobby ${ze.lobbyName} on game server ${ze.endpoint}`), oe.i.iK("matchmakeAndPlayStepCompleted", {
```

#### 2611. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27637` → after: `L27573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27573) · [Before (L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27637)

```diff
-           }), (0, jP.n)((0, AP.J)(wP) ? WP : null), YP.loadStartMarked || (yP.c.markGameLoadStart((0, DP.h)()), YP.loadStartMarked = !0), (0, xP.r)({
+           }), (0, ie.l)((0, le.F)(re) ? Be : null), ge.loadStartMarked || (we.e.markGameLoadStart((0, Se.f)()), ge.loadStartMarked = !0), (0, Pe.t)({
```

#### 2612. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27641` → after: `L27577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27577) · [Before (L27641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27641)

```diff
-           }), IP.m.lg("loadingScreenState", "loadingPage:loadingGame");
+           }), oe.i.iK("loadingScreenState", "loadingPage:loadingGame");
```

#### 2613. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27644` → after: `L27580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27580) · [Before (L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27644)

```diff
-               const AP = await (0, iP.n)(await PP(!1, !1), (JP => PP(!0, JP)), RP);
+               const le = await (0, te.o)(await ee(!1, !1), (Qe => ee(!0, Qe)), je);
```

#### 2614. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27653` → after: `L27589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27589) · [Before (L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27653)

```diff
-                 (0, xP.r)({
+                 (0, Pe.t)({
```

#### 2615. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27662` → after: `L27598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27598) · [Before (L27662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27662)

```diff
-           }, NP = !(0, AP.J)(wP), cP = JP => PP({
+           }, Je = !(0, le.F)(re), We = Qe => ee({
```

#### 2616. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27668` → after: `L27604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27604) · [Before (L27668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27668)

```diff
-           }, JP), FP = () => (0, SP.i)(new URL(mP.endpoint).hostname), kP = FP() ? performance.now() : null, qP = NP ? {
+           }, Qe), Ce = () => (0, Re.l)(new URL(ze.endpoint).hostname), ye = Ce() ? performance.now() : null, Ie = Je ? {
```

#### 2617. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27678` → after: `L27614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27614) · [Before (L27678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27678)

```diff
-             const lP = nP.g.checkStalledJoin(PP, fP.signal, (() => SP)).then((PP => {
+             const Ye = ve.d.checkStalledJoin(ee, Me.signal, (() => Re)).then((ee => {
```

#### 2618. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27692` → after: `L27628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27628) · [Before (L27692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27692)

```diff
-           let BP = null !== kP && void 0 !== kP ? kP : qP.blockedAt,
+           let de = null !== ye && void 0 !== ye ? ye : Ie.blockedAt,
```

#### 2619. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27698-L27699` → after: `L27634-L27635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27634-L27635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27634-L27635) · [Before (L27698-L27699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27698-L27699)

```diff
-           if (!UP.isError() || NP || LP.aborted || bP || null !== qP.blockedAt || qP.failureChecked || (EP = await nP.g.afterJoinFailed(mP.endpoint, UP.asError().debugResult, tP())), UP.isError() && !NP && ("reroute" === EP || !LP.aborted && (VP || null !== qP.blockedAt))) {
-             if (bP || (BP ??= performance.now(), IP.m.lg("gameServerRouteSwitched")), LP.aborted) return eP(BP), dP();
+           if (!xe.isError() || Je || me.aborted || Ve || null !== Ie.blockedAt || Ie.failureChecked || (Ze = await ve.d.afterJoinFailed(ze.endpoint, xe.asError().debugResult, Ee())), xe.isError() && !Je && ("reroute" === Ze || !me.aborted && (ue || null !== Ie.blockedAt))) {
+             if (Ve || (de ??= performance.now(), oe.i.iK("gameServerRouteSwitched")), me.aborted) return He(de), se();
```

#### 2620. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27704` → after: `L27640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27640) · [Before (L27704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27704)

```diff
-             UP = await cP(LP), EP = null, !UP.isError() || LP.aborted || bP && !FP() || (EP = await nP.g.afterJoinFailed(mP.endpoint, UP.asError().debugResult, tP()))
+             xe = await We(me), Ze = null, !xe.isError() || me.aborted || Ve && !Ce() || (Ze = await ve.d.afterJoinFailed(ze.endpoint, xe.asError().debugResult, Ee()))
```

#### 2621. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27706-L27707` → after: `L27642-L27643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27642-L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27642-L27643) · [Before (L27706-L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27706-L27707)

```diff
-           if (UP.isError() && "retry" === EP && !LP.aborted && nP.g.takeAutoRetry()) {
-             if (!await nP.g.waitToRetry(LP)) return dP();
+           if (xe.isError() && "retry" === Ze && !me.aborted && ve.d.takeAutoRetry()) {
+             if (!await ve.d.waitToRetry(me)) return se();
```

#### 2622. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27711` → after: `L27647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27647) · [Before (L27711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27711)

```diff
-             if (PP.isError()) return nP.g.afterAutoRetryFailed(null), UP.asError().forward();
+             if (ee.isError()) return ve.d.afterAutoRetryFailed(null), xe.asError().forward();
```

#### 2623. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27714` → after: `L27650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27650) · [Before (L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27714)

```diff
-               await nP.g.afterJoinFailed(mP.endpoint, PP, null), nP.g.afterAutoRetryFailed(PP)
+               await ve.d.afterJoinFailed(ze.endpoint, ee, null), ve.d.afterAutoRetryFailed(ee)
```

#### 2624. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27717` → after: `L27653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27653) · [Before (L27717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27717)

```diff
-               nP.g.afterAutoRetryJoined(null !== (uP = tP()) && void 0 !== uP ? uP : 0)
+               ve.d.afterAutoRetryJoined(null !== (De = Ee()) && void 0 !== De ? De : 0)
```

#### 2625. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27720` → after: `L27656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27656) · [Before (L27720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27720)

```diff
-           return UP.isError() ? (!0 === UP.asError().debugResult.NR && LP.aborted && eP(BP), UP.asError().forward()) : (nP.g.afterJoined(mP.endpoint), IP.m.lg("joinedGame", {
+           return xe.isError() ? (!0 === xe.asError().debugResult.sj && me.aborted && He(de), xe.asError().forward()) : (ve.d.afterJoined(ze.endpoint), oe.i.iK("joinedGame", {
```

#### 2626. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27723` → after: `L27659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27659) · [Before (L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27723)

```diff
-           }), (0, pP.H)(), (0, TP.f)(), GP.e.value({
+           }), (0, Ne.L)(), (0, he.e)(), ne.c.value({
```

#### 2627. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27734-L27735` → after: `L27670-L27671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27670-L27671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27670-L27671) · [Before (L27734-L27735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27734-L27735)

```diff
-           serverWait: new iP.b(GP, (PP => {
-             IP.m.lg("waitingForServer", PP)
+           serverWait: new te.d(ne, (ee => {
+             oe.i.iK("waitingForServer", ee)
```

#### 2628. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27742-L27743` → after: `L27678-L27679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27678-L27679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27678-L27679) · [Before (L27742-L27743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27742-L27743)

```diff
-           direct: !(0, AP.J)(SP),
-           quickPlay: (0, AP.J)(sP),
+           direct: !(0, le.F)(Re),
+           quickPlay: (0, le.F)(ae),
```

#### 2629. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27745` → after: `L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27681) · [Before (L27745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27745)

```diff
-           review: (0, xP.l)(),
+           review: (0, Pe.n)(),
```

#### 2630. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27752` → after: `L27688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27688) · [Before (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27752)

```diff
-       null !== PP && nP.g.afterAliasJoinLeft(performance.now() - PP)
+       null !== ee && ve.d.afterAliasJoinLeft(performance.now() - ee)
```

#### 2631. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27756` → after: `L27692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27692) · [Before (L27756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27756)

```diff
-       return GP.e.errorWithCode("Left the game while it loaded", sP.p.REQUEST_TO_MATCHMAKING, {
+       return ne.c.errorWithCode("Left the game while it loaded", ae.p.REQUEST_TO_MATCHMAKING, {
```

#### 2632. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27758` → after: `L27694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27694) · [Before (L27758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27758)

```diff
-         NR: !0
+         sj: !0
```

#### 2633. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27764-L27765` → after: `L27700-L27701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27700-L27701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27700-L27701) · [Before (L27764-L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27764-L27765)

```diff
-       !(0, AP.J)(SP) && (0, hP.i)() && LP.e.getLobbyKnownPlayers(RP, JP, SP).then((PP => {
-         !0 !== (null === fP || void 0 === fP ? void 0 : fP.aborted) && (0, hP.k)(PP.knownPlayers, sP)
+       !(0, le.F)(Re) && (0, Ge.j)() && me.b.getLobbyKnownPlayers(je, Qe, Re).then((ee => {
+         !0 !== (null === Me || void 0 === Me ? void 0 : Me.aborted) && (0, Ge.n)(ee.knownPlayers, ae)
```

#### 2634. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27767` → after: `L27703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27703) · [Before (L27767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27767)

```diff
-         console.warn("Couldn't read the lobby's friends and network players", PP), !0 !== (null === fP || void 0 === fP ? void 0 : fP.aborted) && (0, hP.k)([], sP)
+         console.warn("Couldn't read the lobby's friends and network players", ee), !0 !== (null === Me || void 0 === Me ? void 0 : Me.aborted) && (0, Ge.n)([], ae)
```

#### 2635. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27772` → after: `L27708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27708) · [Before (L27772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27772)

```diff
-       return PP instanceof fP.e ? PP.getLobbyName() : PP
+       return ee instanceof Me.d ? ee.getLobbyName() : ee
```

#### 2636. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27784` → after: `L27720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27720) · [Before (L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27784)

```diff
-       (0, vP.i)();
+       (0, Ae.k)();
```

#### 2637. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27786` → after: `L27722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27722) · [Before (L27786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27786)

```diff
-       return (0, YP.d)(async function(PP, JP, RP, SP) {
+       return (0, ge.b)(async function(ee, Qe, je, Re) {
```

#### 2638. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27791` → after: `L27727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27727) · [Before (L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27791)

```diff
-         if (!(0, AP.J)(PP) && !(PP instanceof fP.e) && PP.length > lP.V) return console.error("Invalid lobby ID:", PP), GP.e.errorWithCode("This lobby link's name is too long. Ask for a new link.", sP.p.REQUEST_TO_MATCHMAKING, {
+         if (!(0, le.F)(ee) && !(ee instanceof Me.d) && ee.length > Ye.R) return console.error("Invalid lobby ID:", ee), ne.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", ae.p.REQUEST_TO_MATCHMAKING, {
```

#### 2639. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27794` → after: `L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27730) · [Before (L27794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27794)

```diff
-         let yP = (0, hP.d)(IP);
+         let we = (0, Ge.e)(oe);
```

#### 2640. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27796` → after: `L27732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27732) · [Before (L27796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27796)

```diff
-           (0, hP.g)(yP) && (0, hP.d)(gP)
+           (0, Ge.i)(we) && (0, Ge.e)(Ke)
```

#### 2641. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27799-L27800` → after: `L27735-L27736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27735-L27736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27735-L27736) · [Before (L27799-L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27799-L27800)

```diff
-         return await LP.e.matchmakePlayer(RP, PP, JP, (0, ZP.e)(), vP, (0, xP.l)()).then((fP => {
-           if (!1 === fP.succeeded) return zP(), (0, iP.c)(fP.failReason, fP.retryAfterMs);
+         return await me.b.matchmakePlayer(je, ee, Qe, (0, ce.e)(), Ae, (0, Pe.n)()).then((Me => {
+           if (!1 === Me.succeeded) return fe(), (0, te.g)(Me.failReason, Me.retryAfterMs);
```

#### 2642. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27806` → after: `L27742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27742) · [Before (L27806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27806)

```diff
-           if (void 0 !== fP.knownPlayers || (0, AP.J)(vP)) {
+           if (void 0 !== Me.knownPlayers || (0, le.F)(Ae)) {
```

#### 2643. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27808` → after: `L27744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27744) · [Before (L27808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27808)

```diff
-             (0, hP.k)(null !== (pP = fP.knownPlayers) && void 0 !== pP ? pP : [], yP)
+             (0, Ge.n)(null !== (Ne = Me.knownPlayers) && void 0 !== Ne ? Ne : [], we)
```

#### 2644. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27810` → after: `L27746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27746) · [Before (L27810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27810)

```diff
-             ((0, lP.Ab)(vP) !== (0, lP.Ab)(IP) || !(0, lP.K)(IP) && (0, wP.b)(gP) !== (0, wP.b)(JP)) && !0 !== (null === SP || void 0 === SP ? void 0 : SP.aborted) && (0, hP.g)(yP) ? (yP = (0, hP.d)(), KP(IP, gP, RP, SP, yP)) : !jP && !0 !== (null === SP || void 0 === SP ? void 0 … [truncated]
+             ((0, Ye.tb)(Ae) !== (0, Ye.tb)(oe) || !(0, Ye.D)(oe) && (0, re.c)(Ke) !== (0, re.c)(Qe)) && !0 !== (null === Re || void 0 === Re ? void 0 : Re.aborted) && (0, Ge.i)(we) ? (we = (0, Ge.e)(), be(oe, Ke, je, Re, we)) : !ie && !0 !== (null === Re || void 0 === Re ? void 0 … [truncated]
```

#### 2645. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27812-L27813` → after: `L27748-L27749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27748-L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27748-L27749) · [Before (L27812-L27813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27812-L27813)

```diff
-           const xP = MP(nP.g.hostFor(sP));
-           return xP.isError() ? (zP(), xP.asError().forward()) : GP.e.value({
+           const Pe = Xe(ve.d.hostFor(ae));
+           return Pe.isError() ? (fe(), Pe.asError().forward()) : ne.c.value({
```

#### 2646. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27818` → after: `L27754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27754) · [Before (L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27818)

```diff
-         })).catch((PP => (console.error("Bad response from the matchmaking server:", PP), zP(), (0, iP.g)(PP))))
+         })).catch((ee => (console.error("Bad response from the matchmaking server:", ee), fe(), (0, te.k)(ee))))
```

#### 2647. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27828` → after: `L27764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27764) · [Before (L27828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27828)

```diff
-       return JP.isError() ? GP.e.errorWithCode(JP.asError().message, sP.p.CONNECT_TO_GAME_SERVER, {
+       return Qe.isError() ? ne.c.errorWithCode(Qe.asError().message, ae.p.CONNECT_TO_GAME_SERVER, {
```

#### 2648. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27830` → after: `L27766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27766) · [Before (L27830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27830)

```diff
-       }) : GP.e.value(JP.getValue())
+       }) : ne.c.value(Qe.getValue())
```

#### 2649. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27833` → after: `L27769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27769) · [Before (L27833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27833)

```diff
-       (0, xP.m)("/")
+       (0, Pe.o)("/")
```

#### 2650. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27836` → after: `L27772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27772) · [Before (L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27836)

```diff
-   11347: (PP, JP, RP) => {
+   11355: (ee, Qe, je) => {
```

#### 2651. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27838-L27839` → after: `L27774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27774) · [Before (L27838-L27839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27838-L27839)

```diff
-       b: () => jP,
-       c: () => lP,
+       d: () => ie,
```

#### 2652. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27841-L27842` → after: `L27776-L27778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27776-L27778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27776-L27778) · [Before (L27841-L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27841-L27842)

```diff
-       j: () => gP,
-       n: () => vP
+       k: () => re,
+       l: () => Ke,
+       o: () => Ae
```

#### 2653. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27844-L27846` → after: `L27780-L27782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27780-L27782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27780-L27782) · [Before (L27844-L27846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27844-L27846)

```diff
-     var AP = RP(756),
-       fP = RP(1481),
-       sP = RP(2211);
+     var le = je(713),
+       Me = je(1465),
+       ae = je(2166);
```

#### 2654. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27850` → after: `L27786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27786) · [Before (L27850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27850)

```diff
-       return PP.code !== AP.p.REQUEST_TO_MATCHMAKING || !0 === PP.debugResult.NR ? null : void 0 !== PP.debugResult.error ? (0, sP.f)(PP.debugResult.error) ? "unreachable" : null : PP.message === AP.t || PP.message === AP.n ? "noServer" : null
+       return ee.code !== le.p.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.sj ? null : void 0 !== ee.debugResult.error ? (0, ae.h)(ee.debugResult.error) ? "unreachable" : null : ee.message === le.s || ee.message === le.n ? "noServer" : null
```

#### 2655. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27854` → after: `L27790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27790) · [Before (L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27854)

```diff
-       return fP.e.errorWithCode(PP, AP.p.REQUEST_TO_MATCHMAKING, {
+       return Me.c.errorWithCode(ee, le.p.REQUEST_TO_MATCHMAKING, {
```

#### 2656. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27863` → after: `L27799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27799) · [Before (L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27863)

```diff
-       return fP.e.errorWithCode(String(PP), AP.p.REQUEST_TO_MATCHMAKING, {
+       return Me.c.errorWithCode(String(ee), le.p.REQUEST_TO_MATCHMAKING, {
```

#### 2657. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27920` → after: `L27856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27856) · [Before (L27920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27920)

```diff
-         const jP = await RP.waitToAskAgain(null !== wP && void 0 !== wP ? wP : SP, null === gP ? null : null !== (lP = AP.askedAt) && void 0 !== lP ? lP : AP.at);
+         const ie = await je.waitToAskAgain(null !== re && void 0 !== re ? re : Re, null === Ke ? null : null !== (Ye = le.askedAt) && void 0 !== Ye ? Ye : le.at);
```

#### 2658. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27925` → after: `L27861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27861) · [Before (L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27925)

```diff
-             result: fP.e.errorWithCode(PP.message, PP.code, {
+             result: Me.c.errorWithCode(ee.message, ee.code, {
```

#### 2659. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27937` → after: `L27873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27873) · [Before (L27937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27937)

```diff
-   11114: (PP, JP, RP) => {
+   11097: (ee, Qe, je) => {
```

#### 2660. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27939` → after: `L27875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27875) · [Before (L27939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27939)

```diff
-       c: () => SP
+       b: () => Re
```

#### 2661. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27941-L27943` → after: `L27877-L27879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27877-L27879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27877-L27879) · [Before (L27941-L27943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27941-L27943)

```diff
-     var AP = RP(11119),
-       fP = RP(766),
-       sP = RP(832);
+     var le = je(11099),
+       Me = je(735),
+       ae = je(799);
```

#### 2662. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27947` → after: `L27883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27883) · [Before (L27947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27947)

```diff
-       if ((0, fP.J)(PP)) return !0;
+       if ((0, Me.F)(ee)) return !0;
```

#### 2663. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27953` → after: `L27889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27889) · [Before (L27953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27953)

```diff
-             if ((0, AP.i)(JP.items[PP], SP)) return !1
+             if ((0, le.k)(Qe.items[ee], Re)) return !1
```

#### 2664. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27958` → after: `L27894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27894) · [Before (L27958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27958)

```diff
-   39556: (PP, JP, RP) => {
+   39493: (ee, Qe, je) => {
```

#### 2665. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27960` → after: `L27896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27896) · [Before (L27960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27960)

```diff
-       b: () => DP,
+       c: () => Se,
```

#### 2666. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27962-L27963` → after: `L27898-L27899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27898-L27899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27898-L27899) · [Before (L27962-L27963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27962-L27963)

```diff
-       f: () => WP,
-       h: () => mP
+       h: () => Be,
+       j: () => ze
```

#### 2667. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27965-L27982` → after: `L27901-L27918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27901-L27918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27901-L27918) · [Before (L27965-L27982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27965-L27982)

```diff
-     var AP = RP(39559),
-       fP = RP(9042),
-       sP = RP(9134),
-       SP = RP(39566),
-       GP = RP(39570),
-       lP = RP(39575),
-       wP = RP(9485),
-       IP = RP(9619),
-       gP = RP(39580),
-       jP = RP(9816),
-       vP = RP(8883),
-       yP = RP(10064),
-       zP = RP(39582),
-       pP = RP(39589),
-       xP = RP(10091),
-       LP = RP(39594),
- ... (2 more removed lines; see GitHub link above)
+     var le = je(39497),
+       Me = je(8970),
+       ae = je(9058),
+       Re = je(39500),
+       ne = je(39502),
+       Ye = je(39509),
+       re = je(9418),
+       oe = je(9553),
+       Ke = je(39512),
+       ie = je(9791),
+       Ae = je(8828),
+       we = je(10038),
+       fe = je(39515),
+       Ne = je(39520),
+       Pe = je(10059),
+       me = je(39524),
+ ... (2 more added lines; see GitHub link above)
```

#### 2668. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27984-L27987` → after: `L27920-L27923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27920-L27923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27920-L27923) · [Before (L27984-L27987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27984-L27987)

```diff
-         redTeam: sP.d,
-         blueTeam: pP.e,
-         greenTeam: HP.d,
-         yellowTeam: xP.g,
+         redTeam: ae.g,
+         blueTeam: Ne.c,
+         greenTeam: pe.g,
+         yellowTeam: Pe.f,
```

#### 2669. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27990-L27997` → after: `L27926-L27933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27926-L27933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27926-L27933) · [Before (L27990-L27997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L27990-L27997)

```diff
-         pinkTeam: IP.f,
-         grayTeam: gP.f,
-         blackTeam: zP.e,
-         orangeTeam: LP.g,
-         lilacTeam: SP.f,
-         purpleTeam: jP.g,
-         magentaTeam: GP.f,
-         brownTeam: AP.e,
+         pinkTeam: oe.g,
+         grayTeam: Ke.e,
+         blackTeam: fe.h,
+         orangeTeam: me.f,
+         lilacTeam: Re.c,
+         purpleTeam: ie.e,
+         magentaTeam: ne.e,
+         brownTeam: le.g,
```

#### 2670. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28000` → after: `L27936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27936) · [Before (L28000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28000)

```diff
-         lightBlueTeam: yP.f
+         lightBlueTeam: we.c
```

#### 2671. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28005` → after: `L27941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27941) · [Before (L28005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28005)

```diff
-       return `team-${PP.iconName}`
+       return `team-${ee.iconName}`
```

#### 2672. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28010` → after: `L27946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27946) · [Before (L28010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28010)

```diff
-         JP = ZP.M[OP];
+         Qe = ce.K[Le];
```

#### 2673. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28034` → after: `L27970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27970) · [Before (L28034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28034)

```diff
-       return "string" === typeof PP && aP && null !== (JP = hP.get(PP.toLowerCase())) && void 0 !== JP ? JP : null
+       return "string" === typeof ee && Fe && null !== (Qe = Ge.get(ee.toLowerCase())) && void 0 !== Qe ? Qe : null
```

#### 2674. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28043` → after: `L27979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27979) · [Before (L28043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28043)

```diff
-   40327: (PP, JP, RP) => {
+   40322: (ee, Qe, je) => {
```

#### 2675. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28054-L28055` → after: `L27990-L27991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27990-L27991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27990-L27991) · [Before (L28054-L28055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28054-L28055)

```diff
-       b: () => AP,
-       e: () => fP
+       e: () => le,
+       h: () => Me
```

#### 2676. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28058` → after: `L27994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27994) · [Before (L28058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28058)

```diff
-   40771: (PP, JP, RP) => {
+   40695: (ee, Qe, je) => {
```

#### 2677. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28065-L28066` → after: `L27999-L28003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27999-L28003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L27999-L28003) · [Before (L28065-L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28065-L28066)

```diff
-       c: () => lP,
-       e: () => WP,
+       K: () => Ce,
+       O: () => qe,
+       P: () => ye,
+       d: () => Ye,
+       h: () => Be,
```

#### 2678. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28068-L28069` → after: `L28005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28005) · [Before (L28068-L28069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28068-L28069)

```diff
-       k: () => XP,
-       o: () => YP,
+       m: () => Ue,
```

#### 2679. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28071-L28073` → after: `L28007-L28009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28007-L28009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28007-L28009) · [Before (L28071-L28073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28071-L28073)

```diff
-       s: () => rP,
-       v: () => OP,
-       x: () => aP
+       u: () => Se,
+       y: () => Te,
+       z: () => Le
```

#### 2680. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28075` → after: `L28011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28011) · [Before (L28075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28075)

```diff
-     var AP = RP(36);
+     var le = je(42);
```

#### 2681. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28110` → after: `L28046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28046) · [Before (L28110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28110)

```diff
-         const PP = AP.h.getItem(wP);
+         const ee = le.i.getItem(re);
```

#### 2682. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28117` → after: `L28053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28053) · [Before (L28117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28117)

```diff
-           ..."object" === typeof PP && null !== PP ? PP : {}
+           ..."object" === typeof ee && null !== ee ? ee : {}
```

#### 2683. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28128` → after: `L28064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28064) · [Before (L28128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28128)

```diff
-       }, AP.h.setItem(wP, jP))
+       }, le.i.setItem(re, ie))
```

#### 2684. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28132` → after: `L28068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28068) · [Before (L28132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28132)

```diff
-       return "docsOverview" === PP ? sP : "aiHelperOverview" === PP ? SP : vP ? fP[vP] : []
+       return "docsOverview" === ee ? ae : "aiHelperOverview" === ee ? Re : Ae ? Me[Ae] : []
```

#### 2685. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28146` → after: `L28082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28082) · [Before (L28146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28146)

```diff
-           return pP ? pP.name === PP : "welcome" === PP
+           return Ne ? Ne.name === ee : "welcome" === ee
```

#### 2686. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28155` → after: `L28091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28091) · [Before (L28155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28155)

```diff
-       return null !== (JP = DP(PP).find((JP => aP(PP, JP)))) && void 0 !== JP ? JP : null
+       return null !== (Qe = Se(ee).find((Qe => Fe(ee, Qe)))) && void 0 !== Qe ? Qe : null
```

#### 2687. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28207` → after: `L28143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28143) · [Before (L28207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28207)

```diff
-       const RP = JP ? PP : vP === PP ? null : vP;
+       const je = Qe ? ee : Ae === ee ? null : Ae;
```

#### 2688. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28221` → after: `L28157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28157) · [Before (L28221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28221)

```diff
-   40458: (PP, JP, RP) => {
+   40422: (ee, Qe, je) => {
```

#### 2689. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28223-L28226` → after: `L28159-L28162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28159-L28162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28159-L28162) · [Before (L28223-L28226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28223-L28226)

```diff
-       c: () => IP,
-       f: () => jP,
-       h: () => xP,
-       k: () => wP
+       e: () => oe,
+       i: () => ie,
+       m: () => Pe,
+       q: () => re
```

#### 2690. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28228-L28233` → after: `L28164-L28169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28164-L28169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28164-L28169) · [Before (L28228-L28233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28228-L28233)

```diff
-     var AP = RP(16),
-       fP = RP(3827),
-       sP = RP(3833),
-       SP = RP(3838),
-       GP = RP(4003),
-       lP = RP(23);
+     var le = je(20),
+       Me = je(3845),
+       ae = je(3852),
+       Re = je(3861),
+       ne = je(4005),
+       Ye = je(28);
```

#### 2691. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28236` → after: `L28172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28172) · [Before (L28236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28236)

```diff
-       return (!(0, SP.e)() || 0 === PP && 0 === JP) && (0, sP.y)(fP.f.Joystick, 0, PP, JP, 0)
+       return (!(0, Re.c)() || 0 === ee && 0 === Qe) && (0, ae.z)(Me.h.Joystick, 0, ee, Qe, 0)
```

#### 2692. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28327` → after: `L28263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28263) · [Before (L28327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28327)

```diff
-         if (!JP) return void this.write(fP.f.TouchZone, PP, 0, 0, 0);
+         if (!Qe) return void this.write(Me.h.TouchZone, ee, 0, 0, 0);
```

#### 2693. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28332` → after: `L28268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28268) · [Before (L28332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28332)

```diff
-         this.write(fP.f.TouchZone, PP, sP.x - this.canvasLeft, sP.y - this.canvasTop, zP(RP.width, RP.height));
+         this.write(Me.h.TouchZone, ee, ae.x - this.canvasLeft, ae.y - this.canvasTop, fe(je.width, je.height));
```

#### 2694. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28334` → after: `L28270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28270) · [Before (L28334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28334)

```diff
-         this.write(fP.f.TouchZone, 256 | PP, 0, 0, SP ? zP(SP.width, SP.height) : 0)
+         this.write(Me.h.TouchZone, 256 | ee, 0, 0, Re ? fe(Re.width, Re.height) : 0)
```

#### 2695. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28338` → after: `L28274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28274) · [Before (L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28338)

```diff
-           RP = AP.e.get("worldPanelHud");
+           je = le.d.get("worldPanelHud");
```

#### 2696. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28346-L28347` → after: `L28282-L28283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28282-L28283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28282-L28283) · [Before (L28346-L28347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28346-L28347)

```diff
-     }(sP.y);
-     (0, lP.o)(GP.f, (() => {
+     }(ae.z);
+     (0, Ye.k)(ne.e, (() => {
```

#### 2697. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28351` → after: `L28287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28287) · [Before (L28351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28351)

```diff
-   39476: (PP, JP, RP) => {
+   39413: (ee, Qe, je) => {
```

#### 2698. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28353-L28354` → after: `L28289-L28290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28289-L28290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28289-L28290) · [Before (L28353-L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28353-L28354)

```diff
-       e: () => LP,
-       i: () => gP,
+       c: () => me,
+       g: () => Ke,
```

#### 2699. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28356-L28357` → after: `L28292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28292) · [Before (L28356-L28357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28356-L28357)

```diff
-       k: () => vP,
-       l: () => jP,
+       n: () => Ae,
```

#### 2700. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28359-L28361` → after: `L28294-L28297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28294-L28297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28294-L28297) · [Before (L28359-L28361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28359-L28361)

```diff
-       p: () => pP,
-       q: () => xP,
-       s: () => yP
+       r: () => pe,
+       s: () => Ne,
+       t: () => Pe,
+       u: () => we
```

#### 2701. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28409` → after: `L28345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28345) · [Before (L28409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28409)

```diff
-       return !(sP + SP.length > 0 && (GP || PP - wP < 1e3 / Math.min(sP > 0 ? AP : 1 / 0, ...SP.map((PP => PP.fps))) - fP)) && (wP = PP, !0)
+       return !(ae + Re.length > 0 && (ne || ee - re < 1e3 / Math.min(ae > 0 ? le : 1 / 0, ...Re.map((ee => ee.fps))) - Me)) && (re = ee, !0)
```

#### 2702. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28429` → after: `L28365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28365) · [Before (L28429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28429)

```diff
-   39837: (PP, JP, RP) => {
+   39811: (ee, Qe, je) => {
```

#### 2703. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28434` → after: `L28370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28370) · [Before (L28434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28434)

```diff
-       e: () => fP,
+       d: () => Me,
```

#### 2704. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28436-L28440` → after: `L28372-L28376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28372-L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28372-L28376) · [Before (L28436-L28440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28436-L28440)

```diff
-       k: () => IP,
-       m: () => GP,
-       p: () => SP,
-       r: () => wP,
-       t: () => AP,
+       j: () => oe,
+       l: () => ne,
+       o: () => Re,
+       q: () => re,
+       s: () => le,
```

#### 2705. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28456-L28457` → after: `L28392-L28393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28392-L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28392-L28393) · [Before (L28456-L28457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28456-L28457)

```diff
-         title: `wasmUnsupported:${PP}Title`,
-         help: `wasmUnsupported:${PP}Help${JP?"App":""}`,
+         title: `wasmUnsupported:${ee}Title`,
+         help: `wasmUnsupported:${ee}Help${Qe?"App":""}`,
```

#### 2706. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28476` → after: `L28412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28412) · [Before (L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28476)

```diff
-         help: JP ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${PP}StillHelp`
+         help: Qe ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
```

#### 2707. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28483` → after: `L28419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28419) · [Before (L28483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28483)

```diff
-         title: `wasmUnsupported:${PP}Title`,
+         title: `wasmUnsupported:${ee}Title`,
```

#### 2708. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28532` → after: `L28468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28468) · [Before (L28532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28532)

```diff
-   40490: (PP, JP, RP) => {
+   40455: (ee, Qe, je) => {
```

#### 2709. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28534` → after: `L28470-L28471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28470-L28471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28470-L28471) · [Before (L28534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28534)

```diff
-       d: () => jP,
+       b: () => ie,
+       f: () => oe,
```

#### 2710. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28536-L28538` → after: `L28473-L28474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28473-L28474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28473-L28474) · [Before (L28536-L28538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28536-L28538)

```diff
-       j: () => gP,
-       l: () => wP,
-       m: () => lP
+       h: () => re,
+       l: () => Ye
```

#### 2711. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28540-L28543` → after: `L28476-L28479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28476-L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28476-L28479) · [Before (L28540-L28543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28540-L28543)

```diff
-     var AP = RP(795),
-       fP = RP(4154),
-       sP = RP(1918);
-     const SP = AP.p.filter((PP => !sP.h.includes(PP)));
+     var le = je(767),
+       Me = je(4140),
+       ae = je(1902);
+     const Re = le.v.filter((ee => !ae.j.includes(ee)));
```

#### 2712. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28546` → after: `L28482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28482) · [Before (L28546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28546)

```diff
-       return SP.includes(PP) && "string" === typeof JP && (0, fP.d)(PP, JP)
+       return Re.includes(ee) && "string" === typeof Qe && (0, Me.g)(ee, Qe)
```

#### 2713. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28577` → after: `L28513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28513) · [Before (L28577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28577)

```diff
-   40778: (PP, JP, RP) => {
+   40704: (ee, Qe, je) => {
```

#### 2714. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28579` → after: `L28515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28515) · [Before (L28579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28579)

```diff
-       return null === PP || null === JP ? PP === JP : PP[0] === JP[0] && PP[1] === JP[1] && PP[2] === JP[2]
+       return null === ee || null === Qe ? ee === Qe : ee[0] === Qe[0] && ee[1] === Qe[1] && ee[2] === Qe[2]
```

#### 2715. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28586-L28587` → after: `L28522-L28523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28522-L28523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28522-L28523) · [Before (L28586-L28587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28586-L28587)

```diff
-       d: () => fP,
-       e: () => AP
+       b: () => Me,
+       d: () => le
```

#### 2716. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28590` → after: `L28526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28526) · [Before (L28590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28590)

```diff
-   8554: (PP, JP, RP) => {
+   8521: (ee, Qe, je) => {
```

#### 2717. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28595-L28596` → after: `L28531-L28532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28531-L28532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28531-L28532) · [Before (L28595-L28596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28595-L28596)

```diff
-       i: () => SP,
-       j: () => GP
+       l: () => Re,
+       m: () => ne
```

#### 2718. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28601` → after: `L28537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28537) · [Before (L28601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28601)

```diff
-       return `${AP}${PP}`
+       return `${le}${ee}`
```

#### 2719. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28617` → after: `L28553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28553) · [Before (L28617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28617)

```diff
-   40188: (PP, JP, RP) => {
+   40186: (ee, Qe, je) => {
```

#### 2720. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28619` → after: `L28555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28555) · [Before (L28619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28619)

```diff
-       b: () => fP
+       c: () => Me
```

#### 2721. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28621` → after: `L28557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28557) · [Before (L28621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28621)

```diff
-     var AP = RP(143);
+     var le = je(145);
```

#### 2722. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28625` → after: `L28561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28561) · [Before (L28625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28625)

```diff
-       return null !== (JP = null === (RP = (0, AP.n)(PP)) || void 0 === RP ? void 0 : RP.defaultListedVariation) && void 0 !== JP ? JP : PP
+       return null !== (Qe = null === (je = (0, le.i)(ee)) || void 0 === je ? void 0 : je.defaultListedVariation) && void 0 !== Qe ? Qe : ee
```

#### 2723. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28628` → after: `L28564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28564) · [Before (L28628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28628)

```diff
-   40704: (PP, JP, RP) => {
+   40630: (ee, Qe, je) => {
```

#### 2724. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28630-L28631` → after: `L28566-L28567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28566-L28567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28566-L28567) · [Before (L28630-L28631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28630-L28631)

```diff
-       b: () => lP,
-       e: () => GP
+       c: () => Ye,
+       d: () => ne
```

#### 2725. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28733` → after: `L28669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28669) · [Before (L28733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28733)

```diff
-   40716: (PP, JP, RP) => {
+   40639: (ee, Qe, je) => {
```

#### 2726. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28737-L28738` → after: `L28673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28673) · [Before (L28737-L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28737-L28738)

```diff
-       g: () => SP,
-       i: () => sP,
+       f: () => Re,
```

#### 2727. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28741-L28743` → after: `L28676-L28679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28676-L28679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28676-L28679) · [Before (L28741-L28743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28741-L28743)

```diff
-       q: () => yP,
-       s: () => vP,
-       u: () => jP
+       p: () => oe,
+       t: () => we,
+       w: () => Ae,
+       z: () => ie
```

#### 2728. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28745` → after: `L28681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28681) · [Before (L28745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28745)

```diff
-     var AP = RP(795);
+     var le = je(767);
```

#### 2729. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28753` → after: `L28689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28689) · [Before (L28753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28753)

```diff
-       return PP === AP.f || PP === AP.i
+       return ee === le.i || ee === le.k
```

#### 2730. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28757` → after: `L28693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28693) · [Before (L28757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28757)

```diff
-       return PP === AP.f && JP === AP.i || PP === AP.i && JP === AP.f
+       return ee === le.i && Qe === le.k || ee === le.k && Qe === le.i
```

#### 2731. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28761-L28763` → after: `L28697-L28699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28697-L28699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28697-L28699) · [Before (L28761-L28763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28761-L28763)

```diff
-       const JP = AP.i in PP,
-         RP = AP.f in PP;
-       return JP && RP ? null : JP ? AP.i : RP ? AP.f : null
+       const Qe = le.k in ee,
+         je = le.i in ee;
+       return Qe && je ? null : Qe ? le.k : je ? le.i : null
```

#### 2732. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28767-L28768` → after: `L28703-L28704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28703-L28704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28703-L28704) · [Before (L28767-L28768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28767-L28768)

```diff
-       const AP = `${JP}/`;
-       return PP.filter((PP => PP.startsWith(AP))).map((PP => [PP, `${RP}/${PP.slice(AP.length)}`]))
+       const le = `${Qe}/`;
+       return ee.filter((ee => ee.startsWith(le))).map((ee => [ee, `${je}/${ee.slice(le.length)}`]))
```

#### 2733. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28779` → after: `L28715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28715) · [Before (L28779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28779)

```diff
-       return `${gP}${PP}`
+       return `${Ke}${ee}`
```

#### 2734. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28783` → after: `L28719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28719) · [Before (L28783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28783)

```diff
-       return `/node_modules/@plugins/${PP}/${JP}`
+       return `/node_modules/@plugins/${ee}/${Qe}`
```

#### 2735. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28791` → after: `L28727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28727) · [Before (L28791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28791)

```diff
-       }(JP) ? JP : null
+       }(Qe) ? Qe : null
```

#### 2736. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28794` → after: `L28730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28730) · [Before (L28794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28794)

```diff
-   40718: (PP, JP, RP) => {
+   40641: (ee, Qe, je) => {
```

#### 2737. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28796-L28797` → after: `L28732-L28734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28732-L28734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28732-L28734) · [Before (L28796-L28797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28796-L28797)

```diff
-       e: () => GP,
-       i: () => fP,
+       b: () => ne,
+       c: () => Me,
+       f: () => Re,
```

#### 2738. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28799-L28800` → after: `L28736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28736) · [Before (L28799-L28800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28799-L28800)

```diff
-       m: () => lP,
-       p: () => sP
+       m: () => ae
```

#### 2739. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28802` → after: `L28738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28738) · [Before (L28802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28802)

```diff
-     var AP = RP(3859);
+     var le = je(3881);
```

#### 2740. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28808` → after: `L28744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28744) · [Before (L28808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28808)

```diff
-       return PP.endsWith(".bloxdschem") && (0, AP.r)(PP.slice(0, -11) + ".ts") && PP.length <= 64
+       return ee.endsWith(".bloxdschem") && (0, le.s)(ee.slice(0, -11) + ".ts") && ee.length <= 64
```

#### 2741. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28815` → after: `L28751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28751) · [Before (L28815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28815)

```diff
-   6917: (PP, JP, RP) => {
+   6896: (ee, Qe, je) => {
```

#### 2742. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28817` → after: `L28753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28753) · [Before (L28817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28817)

```diff
-       c: () => fP,
+       e: () => Me,
```

#### 2743. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28819-L28821` → after: `L28755-L28757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28755-L28757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28755-L28757) · [Before (L28819-L28821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28819-L28821)

```diff
-       h: () => sP,
-       i: () => lP,
-       l: () => SP
+       j: () => ae,
+       k: () => Ye,
+       n: () => Re
```

#### 2744. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28965` → after: `L28901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28901) · [Before (L28965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28965)

```diff
-       return "string" !== typeof PP ? PP : Object.hasOwn(sP, PP) ? sP[PP] : null
+       return "string" !== typeof ee ? ee : Object.hasOwn(ae, ee) ? ae[ee] : null
```

#### 2745. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28997-L28999` → after: `L28933-L28935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28933-L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28933-L28935) · [Before (L28997-L28999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L28997-L28999)

```diff
-   40309: () => {},
-   11166: () => {},
-   12442: PP => {
+   40306: () => {},
+   11159: () => {},
+   12412: ee => {
```

#### 2746. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29002` → after: `L28938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28938) · [Before (L29002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L29002)

```diff
-   20464: PP => {
+   20436: ee => {
```

#### 2747. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29005` → after: `L28941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28941) · [Before (L29005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L29005)

```diff
-   22379: PP => {
+   22390: ee => {
```

#### 2748. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29008` → after: `L28944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28944) · [Before (L29008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L29008)

```diff
-   22384: PP => {
+   22396: ee => {
```

#### 2749. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29011` → after: `L28947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28947) · [Before (L29011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L29011)

```diff
-   22391: PP => {
+   22399: ee => {
```

#### 2750. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29014` → after: `L28950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28950) · [Before (L29014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L29014)

```diff
-   22398: PP => {
+   22401: ee => {
```

#### 2751. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29017` → after: `L28953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/115.js#L28953) · [Before (L29017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/115.js#L29017)

```diff
-   22405: PP => {
+   22407: ee => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (i61msn.7a9e44af → pj3onf.6e808522)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L4)

```diff
-   6825: (PP, JP, RP) => {
+   6819: (ee, Qe, je) => {
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L6-L7)

```diff
-       e: () => ZP,
-       h: () => xP
+       d: () => ce,
+       g: () => Pe
```

#### 3. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L9-L16` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L9-L16) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L9-L16)

```diff
-     var AP = RP(1627),
-       fP = RP(23);
-     var sP = RP(457);
-     var SP = RP(766);
-     var GP = RP(3827),
-       lP = RP(6833),
-       wP = RP(6859),
-       IP = RP(6872);
+     var le = je(1611),
+       Me = je(28);
+     var ae = je(450);
+     var Re = je(735);
+     var ne = je(3845),
+       Ye = je(6823),
+       re = je(6842),
+       oe = je(6856);
```

#### 4. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L27)

```diff
-         if (!SP) throw console.error(`No QTE implementation registered for type: ${JP}`), new Error(`No QTE implementation registered for type: ${JP}`);
+         if (!Re) throw console.error(`No QTE implementation registered for type: ${Qe}`), new Error(`No QTE implementation registered for type: ${Qe}`);
```

#### 5. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L33)

```diff
-         this.mouseSub = fP.m.subscribe("QTEMouseState", (PP => {
+         this.mouseSub = Me.i.subscribe("QTEMouseState", (ee => {
```

#### 6. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L38-L40` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L38-L40) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L38-L40)

```diff
-         })), this.stopInputActions = (0, wP.g)((PP => {
-           this.isCompleted || !jP.has(PP.action) && !(0, wP.f)(PP) || this.implementation.handleMouseInput(PP.down)
-         })), this.tickSub = fP.m.subscribe("noaTick", (PP => {
+         })), this.stopInputActions = (0, re.i)((ee => {
+           this.isCompleted || !ie.has(ee.action) && !(0, re.g)(ee) || this.implementation.handleMouseInput(ee.down)
+         })), this.tickSub = Me.i.subscribe("noaTick", (ee => {
```

#### 7. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L44-L45` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L44-L45) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L44-L45)

```diff
-         })), this.stopShellTicks = (0, lP.u)((() => {
-           this.isCompleted || this.implementation.handleTick(GP.n / 1e3)
+         })), this.stopShellTicks = (0, Ye.B)((() => {
+           this.isCompleted || this.implementation.handleTick(ne.v / 1e3)
```

#### 8. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L50)

```diff
-         this.mouseSub && (fP.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (PP = this.stopInputActions) || void 0 === PP || PP.call(this), this.stopInputActions = null, null === (JP = this.stopShellTicks) || void 0 === JP || JP.call(this), this.stopShellTicks = nu … [truncated]
+         this.mouseSub && (Me.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ee = this.stopInputActions) || void 0 === ee || ee.call(this), this.stopInputActions = null, null === (Qe = this.stopShellTicks) || void 0 === Qe || Qe.call(this), this.stopShellTicks = nu … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L62)

```diff
-     const yP = new AP.c,
+     const we = new le.b,
```

#### 10. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L69)

```diff
-           this.resolveRequest = JP, this.tearDownNotification = RP, this.progress = 0, this.af = void 0, this.Yf = void 0, this.Wf = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           this.resolveRequest = Qe, this.tearDownNotification = je, this.progress = 0, this.zM = void 0, this.LM = void 0, this.TM = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
```

#### 11. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L71)

```diff
-           this.af = null !== (AP = GP.af) && void 0 !== AP ? AP : .075, this.Yf = null !== (fP = GP.Yf) && void 0 !== fP ? fP : 1, this.progress = null !== (sP = GP.hf) && void 0 !== sP ? sP : 30, this.Wf = null !== (SP = GP.Wf) && void 0 !== SP && SP, this.parameters = GP
+           this.zM = null !== (le = ne.zM) && void 0 !== le ? le : .075, this.LM = null !== (Me = ne.LM) && void 0 !== Me ? Me : 1, this.progress = null !== (ae = ne.BM) && void 0 !== ae ? ae : 30, this.TM = null !== (Re = ne.TM) && void 0 !== Re && Re, this.parameters = ne
```

#### 12. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L74)

```diff
-           PP && !this.isCompleted && (this.clickCount++, this.progress += this.Yf, this.progress >= 100 && this.complete(!0))
+           ee && !this.isCompleted && (this.clickCount++, this.progress += this.LM, this.progress >= 100 && this.complete(!0))
```

#### 13. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L78)

```diff
-             if (this.progress -= this.af, this.Wf && this.progress <= 0) this.complete(!1);
+             if (this.progress -= this.zM, this.TM && this.progress <= 0) this.complete(!1);
```

#### 14. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L103)

```diff
-           this.resolveRequest = JP, this.tearDownNotification = RP, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = PP, this.timeWindowMs = null !== (AP = this.parameters.rf) && void … [truncated]
+           this.resolveRequest = Qe, this.tearDownNotification = je, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ee, this.timeWindowMs = null !== (le = this.parameters.JM) && void … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L124)

```diff
-               rf: this.timeWindowMs
+               JM: this.timeWindowMs
```

#### 16. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L140-L141` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L140-L141) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L140-L141)

```diff
-             kf: sP.b.clamp(fP.kf, .05, 1)
-           }, this.progress = null !== (AP = fP.hf) && void 0 !== AP ? AP : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+             IM: ae.c.clamp(Me.IM, .05, 1)
+           }, this.progress = null !== (le = Me.BM) && void 0 !== le ? le : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 17. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L152)

```diff
-           this.moverPosition += PP * this.parameters.qf * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+           this.moverPosition += ee * this.parameters.HM * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
```

#### 18. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L158)

```diff
-           const PP = sP.b.clamp(1 - .7 * this.parameters.ef, 0, 1.4);
+           const ee = ae.c.clamp(1 - .7 * this.parameters.sM, 0, 1.4);
```

#### 19. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L162-L163` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L162-L163) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L162-L163)

```diff
-           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.df : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = sP.b.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
-           const PP = this.parameters.kf / 2,
+           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.bM : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ae.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
+           const ee = this.parameters.IM / 2,
```

#### 20. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L169)

```diff
-           const PP = this.parameters.kf / 2;
+           const ee = this.parameters.IM / 2;
```

#### 21. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L173)

```diff
-           this.isMoverInCatchZone() ? this.progress += this.parameters.Kf * PP : this.progress -= this.parameters.Bf * PP, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Wf && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
+           this.isMoverInCatchZone() ? this.progress += this.parameters.dM * ee : this.progress -= this.parameters.kM * ee, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.TM && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L184) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L184)

```diff
-               kf: this.parameters.kf,
+               IM: this.parameters.IM,
```

#### 23. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L199)

```diff
-           this.resolveRequest = JP, this.tearDownNotification = RP, this.startTime = void 0, this.speed = void 0, this.Cf = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           this.resolveRequest = Qe, this.tearDownNotification = je, this.startTime = void 0, this.speed = void 0, this.XM = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
```

#### 24. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L203-L205` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L203-L205) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L203-L205)

```diff
-             speed: null !== (AP = wP.speed) && void 0 !== AP ? AP : .5,
-             Cf: sP.b.clamp(wP.Cf, .05, 1),
-             label: null !== (fP = wP.label) && void 0 !== fP ? fP : [{
+             speed: null !== (le = re.speed) && void 0 !== le ? le : .5,
+             XM: ae.c.clamp(re.XM, .05, 1),
+             label: null !== (Me = re.label) && void 0 !== Me ? Me : [{
```

#### 25. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L208-L211` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L208-L211) · [Before (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L208-L211)

```diff
-             icon: null !== (SP = wP.icon) && void 0 !== SP ? SP : null,
-             scale: null !== (GP = wP.scale) && void 0 !== GP ? GP : 1,
-             rotation: null !== (lP = wP.rotation) && void 0 !== lP ? lP : 0
-           }, this.speed = this.parameters.speed, this.Cf = this.parameters.Cf, this.startTime = Date.now()
+             icon: null !== (Re = re.icon) && void 0 !== Re ? Re : null,
+             scale: null !== (ne = re.scale) && void 0 !== ne ? ne : 1,
+             rotation: null !== (Ye = re.rotation) && void 0 !== Ye ? Ye : 0
+           }, this.speed = this.parameters.speed, this.XM = this.parameters.XM, this.startTime = Date.now()
```

#### 26. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L216)

```diff
-             const PP = Math.abs(this.markerPosition - .5) <= this.Cf / 2;
+             const ee = Math.abs(this.markerPosition - .5) <= this.XM / 2;
```

#### 27. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L225)

```diff
-           this.markerPosition = PP <= .5 ? 2 * PP : 2 - 2 * PP
+           this.markerPosition = ee <= .5 ? 2 * ee : 2 - 2 * ee
```

#### 28. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L251-L252` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L251-L252) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L251-L252)

```diff
-           if (JP <= this.parameters.bf && JP >= -this.parameters.bf) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Uf) return void this.complete(!0)
+           if (Qe <= this.parameters.uM && Qe >= -this.parameters.uM) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.EM) return void this.complete(!0)
```

#### 29. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L257)

```diff
-           this.misses++, this.lastClickResult = !1, !(0, SP.J)(this.parameters.Vf) && this.misses > this.parameters.Vf ? this.complete(!1) : this.shrinkStartTime = Date.now()
+           this.misses++, this.lastClickResult = !1, !(0, Re.F)(this.parameters.ZM) && this.misses > this.parameters.ZM ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 30. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L261)

```diff
-           this.getOuterCircleProgress() < -this.parameters.bf && this.handleMiss()
+           this.getOuterCircleProgress() < -this.parameters.uM && this.handleMiss()
```

#### 31. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L264)

```diff
-           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.tf
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.VM
```

#### 32. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L276)

```diff
-               Uf: this.parameters.Uf,
+               EM: this.parameters.EM,
```

#### 33. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L290)

```diff
-       (0, IP.f)(GP.q.Qte, pP ? GP.q.Qte : 0), pP ? fP.m.lg("qteStateUpdated", pP.getState()) : fP.m.lg("qteStateUpdated", {
+       (0, oe.i)(ne.B.Qte, Ne ? ne.B.Qte : 0), Ne ? Me.i.iK("qteStateUpdated", Ne.getState()) : Me.i.iK("qteStateUpdated", {
```

#### 34. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L324)

```diff
-         if (pP || yP.ig()) return void(yP.ig() && pP && (pP = null, LP()));
+         if (Ne || we.LK()) return void(we.LK() && Ne && (Ne = null, me()));
```

#### 35. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L357)

```diff
-   6833: (PP, JP, RP) => {
+   6823: (ee, Qe, je) => {
```

#### 36. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L359` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L359-L360) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L359)

```diff
-       C: () => WP,
+       B: () => ge,
+       E: () => te,
```

#### 37. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L361-L366` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L362-L366) · [Before (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L361-L366)

```diff
-       H: () => SP,
-       L: () => GP,
-       M: () => aP,
-       b: () => hP,
-       c: () => ZP,
-       g: () => OP,
+       J: () => me,
+       N: () => Re,
+       Q: () => ne,
+       T: () => Fe,
+       d: () => Ge,
```

#### 38. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L368-L373` → after: `L368-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L368-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L368-L373) · [Before (L368-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L368-L373)

```diff
-       i: () => xP,
-       k: () => DP,
-       n: () => HP,
-       r: () => nP,
-       u: () => YP,
-       y: () => iP
+       l: () => Le,
+       p: () => ze,
+       q: () => Pe,
+       t: () => Se,
+       v: () => pe,
+       x: () => ve
```

#### 39. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L375)

```diff
-     var AP = RP(6837);
+     var le = je(6827);
```

#### 40. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L384)

```diff
-       sP = null !== PP && void 0 !== PP ? PP : fP
+       ae = null !== ee && void 0 !== ee ? ee : Me
```

#### 41. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L476)

```diff
-       const sP = (0, AP.k)(JP),
+       const ae = (0, le.h)(Qe),
```

#### 42. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L508)

```diff
-   6859: (PP, JP, RP) => {
+   6842: (ee, Qe, je) => {
```

#### 43. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L510-L512` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L510-L512) · [Before (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L510-L512)

```diff
-       e: () => lP,
-       f: () => sP,
-       g: () => GP
+       d: () => Ye,
+       g: () => ae,
+       i: () => ne
```

#### 44. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L514-L515` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L514-L515) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L514-L515)

```diff
-     var AP = RP(3827),
-       fP = RP(6864);
+     var le = je(3845),
+       Me = je(6849);
```

#### 45. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L522)

```diff
-       return "mid-fire" === JP && 0 !== (RP & AP.b.AltLeftClick)
+       return "mid-fire" === Qe && 0 !== (je & le.c.AltLeftClick)
```

#### 46. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L538` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L538) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L538)

```diff
-           down: 0 !== (RP & AP.b.Down),
+           down: 0 !== (je & le.c.Down),
```

#### 47. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L545)

```diff
-   6864: (PP, JP, RP) => {
+   6849: (ee, Qe, je) => {
```

#### 48. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L549)

```diff
-       e: () => SP,
+       g: () => Re,
```

#### 49. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L551) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L551)

```diff
-       j: () => GP
+       l: () => ne
```

#### 50. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L825) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L825)

```diff
-   6872: (PP, JP, RP) => {
+   6856: (ee, Qe, je) => {
```

#### 51. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L827-L829` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L827-L829) · [Before (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L827-L829)

```diff
-       b: () => GP,
-       c: () => SP,
-       f: () => wP
+       d: () => ne,
+       g: () => Re,
+       i: () => re
```

#### 52. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L831-L832` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L831-L832) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L831-L832)

```diff
-     var AP = RP(3827),
-       fP = RP(3833);
+     var le = je(3845),
+       Me = je(3852);
```

#### 53. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L843) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L843)

```diff
-           fP !== JP && (JP = fP, PP(AP.f.UiCapture, AP.q.Keyboard, 0, 0, fP ? AP.q.Keyboard : 0))
+           Me !== Qe && (Qe = Me, ee(le.h.UiCapture, le.B.Keyboard, 0, 0, Me ? le.B.Keyboard : 0))
```

#### 54. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L867)

```diff
-       lP.set(AP, (null !== (RP = lP.get(AP)) && void 0 !== RP ? RP : 0) & ~PP | JP & PP);
+       Ye.set(le, (null !== (je = Ye.get(le)) && void 0 !== je ? je : 0) & ~ee | Qe & ee);
```

#### 55. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/116.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/116.js#L870)

```diff
-       return (0, fP.G)(PP, sP & PP)
+       return (0, Me.E)(ee, ae & ee)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (i61msn.7a9e44af → pj3onf.6e808522)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (3941 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L1)

```diff
- /*! For license information please see i61msn.117.815e383b.chunk.js.LICENSE.txt */
+ /*! For license information please see pj3onf.117.6e9268d4.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L5-L107` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L5) · [Before (L5-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L5-L107)

```diff
-   43329: (PP, JP, RP) => {
-     var AP = {
-       "./bedwars/bedwarsClient": 43332,
-       "./bridgeBattle/bridgeBattleClient": 43419,
-       "./buildAFactory2/buildAFactory2Client": 42414,
-       "./carDash/carDashClient": 43426,
-       "./classic/classicClient": 43433,
-       "./classic/smp2/smp2Client": 43437,
-       "./clutch/clutchClient": 43455,
-       "./containmentBreach/containmentBreachClient": 43459,
-       "./cooking/cookingClient": 43592,
-       "./defusal/defusalClient": 43601,
-       "./frontline/frontlineClient": 43609,
-       "./goalRush/goalRushClient": 43632,
-       "./greenville/greenvilleClient": 43637,
-       "./hideseek/hideseekClient": 43677,
- ... (87 more removed lines; see GitHub link above)
+   43784: () => {
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L110` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L8) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L110)

```diff
-   43852: (PP, JP, RP) => {
+   43803: (ee, Qe, je) => {
```

#### 4. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L123` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L21) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L123)

```diff
-       zP = RP(11651).b,
+       fe = je(11651).d,
```

#### 5. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L138` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L36) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L138)

```diff
-         var jP = 0 === wP ? RP : 1 === wP ? AP : fP;
+         var ie = 0 === re ? je : 1 === re ? le : Me;
```

#### 6. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L148-L149` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L46-L47) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L148-L149)

```diff
-           var ZP = pP > 0 ? (IP[wP] - SP[wP]) / pP : (gP[wP] - sP[wP]) / pP,
-             nP = pP > 0 ? (gP[wP] - lP - sP[wP]) / pP : (IP[wP] + lP - SP[wP]) / pP;
+           var ce = Ne > 0 ? (oe[re] - Re[re]) / Ne : (Ke[re] - ae[re]) / Ne,
+             ve = Ne > 0 ? (Ke[re] - Ye - ae[re]) / Ne : (oe[re] + Ye - Re[re]) / Ne;
```

#### 7. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L176-L177` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L74-L75) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L176-L177)

```diff
-         var ZP = vP ? xP + 1 - zP : zP - xP;
-         ZP < 0 && (ZP = 0), lP[jP] = HP < 1 / 0 ? HP * ZP : 1 / 0
+         var ce = Ae ? Pe + 1 - fe : fe - Pe;
+         ce < 0 && (ce = 0), Ye[ie] = pe < 1 / 0 ? pe * ce : 1 / 0
```

#### 8. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L258-L259` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L156-L157) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L258-L259)

```diff
-           var eP = WP ? zP : 1;
-           if (cP > 0 ? gP[DP] = Math.round(gP[DP] * eP) / eP : wP[DP] = Math.round(wP[DP] * eP) / eP, JP(ZP, DP, cP, FP)) return ZP;
+           var He = Be ? fe : 1;
+           if (We > 0 ? Ke[Se] = Math.round(Ke[Se] * He) / He : re[Se] = Math.round(re[Se] * He) / He, Qe(ce, Se, We, Ce)) return ce;
```

#### 9. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L288` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L186) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L288)

```diff
-   43917: (PP, JP, RP) => {
+   43854: (ee, Qe, je) => {
```

#### 10. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L290-L292` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L188-L190) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L290-L292)

```diff
-       c: () => lP,
-       d: () => sP,
-       e: () => fP
+       e: () => Ye,
+       i: () => ae,
+       j: () => Me
```

#### 11. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L301` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L199) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L301)

```diff
-       const JP = (null !== PP && void 0 !== PP ? PP : "").match(/-?\d+(?:\.\d+)?/g);
+       const Qe = (null !== ee && void 0 !== ee ? ee : "").match(/-?\d+(?:\.\d+)?/g);
```

#### 12. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L306` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L204) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L306)

```diff
-       return PP === JP ? String(PP) : `${PP}-${JP}`
+       return ee === Qe ? String(ee) : `${ee}-${Qe}`
```

#### 13. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L320` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L218) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L320)

```diff
-             const PP = `${lP} ${wP} ${fP}`,
+             const ee = `${Ye} ${re} ${Me}`,
```

#### 14. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L334` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L232) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L334)

```diff
-       return fP.push(...sP.values()), fP.sort(((PP, JP) => PP.z0 - JP.z0 || PP.x0 - JP.x0)).map((PP => `x${SP(PP.x0,PP.x1)} z${SP(PP.z0,PP.z1)} ${PP.name}`))
+       return Me.push(...ae.values()), Me.sort(((ee, Qe) => ee.z0 - Qe.z0 || ee.x0 - Qe.x0)).map((ee => `x${Re(ee.x0,ee.x1)} z${Re(ee.z0,ee.z1)} ${ee.name}`))
```

#### 15. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L341-L342` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L239-L240) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L341-L342)

```diff
-         IP = [`The chunk from ${PP.join(" ")} to ${lP.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-       null !== fP && IP.push(`The player's feet are at ${fP.map(Math.floor).join(" ")}, ${wP?"in this chunk":"outside this chunk"}.`);
+         oe = [`The chunk from ${ee.join(" ")} to ${Ye.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+       null !== Me && oe.push(`The player's feet are at ${Me.map(Math.floor).join(" ")}, ${re?"in this chunk":"outside this chunk"}.`);
```

#### 16. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L347` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L245) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L347)

```diff
-         (null === sP || void 0 === sP ? void 0 : sP.boxes) === fP ? sP.to = AP : gP.push({
+         (null === ae || void 0 === ae ? void 0 : ae.boxes) === Me ? ae.to = le : Ke.push({
```

#### 17. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L357` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L255) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L357)

```diff
-         const PP = `y${SP(AP.from,AP.to)}: ${AP.boxes}`;
+         const ee = `y${Re(le.from,le.to)}: ${le.boxes}`;
```

#### 18. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L359` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L257) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L359)

```diff
-           IP.push(`Cut short: the layers from y${AP.from} up aren't shown, as there are too many blocks.`);
+           oe.push(`Cut short: the layers from y${le.from} up aren't shown, as there are too many blocks.`);
```

#### 19. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L367` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L265) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L367)

```diff
-   43926: (PP, JP, RP) => {
+   43857: (ee, Qe, je) => {
```

#### 20. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L370` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L268) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L370)

```diff
-       e: () => fP
+       h: () => Me
```

#### 21. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L375` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L273) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L375)

```diff
-   11286: (PP, JP, RP) => {
+   11284: (ee, Qe, je) => {
```

#### 22. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L377` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L275) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L377)

```diff
-       c: () => fP
+       d: () => Me
```

#### 23. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L379` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L277) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L379)

```diff
-     var AP = RP(71);
+     var le = je(69);
```

#### 24. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L388` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L286) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L388)

```diff
-   43321: (PP, JP, RP) => {
+   43270: (ee, Qe, je) => {
```

#### 25. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L392-L395` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L290-L293) · [Before (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L392-L395)

```diff
-     var AP = RP(2179),
-       fP = RP(1658),
-       sP = RP(71),
-       SP = RP(1337),
+     var le = je(2132),
+       Me = je(1638),
+       ae = je(69),
+       Re = je(1315),
```

#### 26. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L397-L398` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L295-L296) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L397-L398)

```diff
-       lP = RP(1784),
-       wP = RP(115);
+       Ye = je(1768),
+       re = je(117);
```

#### 27. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L403` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L301) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L403)

```diff
-       return "webm" === PP ? IP : gP
+       return "webm" === ee ? oe : Ke
```

#### 28. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L415` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L313) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L415)

```diff
-     var zP = RP(1536);
+     var fe = je(1515);
```

#### 29. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L484` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L382) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L484)

```diff
-             children: `Your device does not support exporting. Try recording with an external software like ${PP}.`
+             children: `Your device does not support exporting. Try recording with an external software like ${ee}.`
```

#### 30. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L487` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L385) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L487)

```diff
-             children: (0, zP.jsx)(lP.J, {
+             children: (0, fe.jsx)(Ye.T, {
```

#### 31. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L559` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L457) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L559)

```diff
-           children: [(0, zP.jsx)(lP.j, {
+           children: [(0, fe.jsx)(Ye.t, {
```

#### 32. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L569` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L467) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L569)

```diff
-           }), (0, zP.jsx)(lP.J, {
+           }), (0, fe.jsx)(Ye.T, {
```

#### 33. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L579-L583` → after: `L477-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L477-L481) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L579-L583)

```diff
-     var ZP = RP(37075),
-       nP = RP(11319),
-       DP = RP(6921),
-       TP = RP(40862),
-       hP = RP(40867);
+     var ce = je(37071),
+       ve = je(11323),
+       Se = je(6908),
+       he = je(40792),
+       Ge = je(40797);
```

#### 34. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L588` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L486) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L588)

```diff
-         const PP = (0, hP.b)();
+         const ee = (0, Ge.e)();
```

#### 35. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L622` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L520) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L622)

```diff
-     var WP = RP(43148);
+     var Be = je(43091);
```

#### 36. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L630` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L528) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L630)

```diff
-       if ((0, WP.b)() || mP) return;
+       if ((0, Be.d)() || ze) return;
```

#### 37. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L635` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L533) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L635)

```diff
-         subtitle: nP.d.appCantSave.text,
+         subtitle: ve.e.appCantSave.text,
```

#### 38. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L677` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L575) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L677)

```diff
-       const IP = null !== (JP = null === (RP = sP.startFailure) || void 0 === RP ? void 0 : RP.call(sP)) && void 0 !== JP ? JP : null;
+       const oe = null !== (Qe = null === (je = ae.startFailure) || void 0 === je ? void 0 : je.call(ae)) && void 0 !== Qe ? Qe : null;
```

#### 39. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L683` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L581) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L683)

```diff
-           return !(0, WP.b)() && ((0, WP.e)(!0), PP.holdInput(!0), !0)
+           return !(0, Be.d)() && ((0, Be.e)(!0), ee.holdInput(!0), !0)
```

#### 40. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L687` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L585) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L687)

```diff
-         gP = await iP(SP.includeUi, (() => sP.canvas()), sP.Ep)
+         Ke = await te(Re.includeUi, (() => ae.canvas()), ae.QP)
```

#### 41. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L700` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L598) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L700)

```diff
-         yP = sP.playbackSpeed(), sP.closeViewer(), sP.setPlaybackSpeed(1), sP.pause(), sP.seekToTick(null !== GP && void 0 !== GP ? GP : 0);
+         we = ae.playbackSpeed(), ae.closeViewer(), ae.setPlaybackSpeed(1), ae.pause(), ae.seekToTick(null !== ne && void 0 !== ne ? ne : 0);
```

#### 42. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L708` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L606) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L708)

```diff
-           return null !== RP && void 0 !== RP ? RP : null
+           return null !== je && void 0 !== je ? je : null
```

#### 43. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L715` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L613) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L715)

```diff
-           if (!JP) throw new Error(`No MediaRecorder mime type available for ${PP}`);
+           if (!Qe) throw new Error(`No MediaRecorder mime type available for ${ee}`);
```

#### 44. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L758` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L656) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L758)

```diff
-         const IP = null !== (hP = null === (rP = sP.playbackFailure) || void 0 === rP ? void 0 : rP.call(sP)) && void 0 !== hP ? hP : null;
+         const oe = null !== (Ge = null === (Te = ae.playbackFailure) || void 0 === Te ? void 0 : Te.call(ae)) && void 0 !== Ge ? Ge : null;
```

#### 45. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L761` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L659) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L761)

```diff
-           subtitle: `${IP} Nothing was saved.`
+           subtitle: `${oe} Nothing was saved.`
```

#### 46. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L766` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L664) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L766)

```diff
-         zP.size > 0 ? (0, AP.e)(zP, function(PP, JP) {
+         fe.size > 0 ? (0, le.c)(fe, function(ee, Qe) {
```

#### 47. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L770-L771` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L668-L669) · [Before (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L770-L771)

```diff
-           if (PP) return `${PP.replace(/\.bloxdreplay$/i,"")}.${RP}`;
-           return `bloxd-replay-${Date.now()}.${RP}`
+           if (ee) return `${ee.replace(/\.bloxdreplay$/i,"")}.${je}`;
+           return `bloxd-replay-${Date.now()}.${je}`
```

#### 48. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L804` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L702) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L804)

```diff
-   6919: (PP, JP, RP) => {
+   6899: (ee, Qe, je) => {
```

#### 49. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L806-L807` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L704-L705) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L806-L807)

```diff
-       c: () => IP,
-       f: () => gP
+       b: () => oe,
+       c: () => Ke
```

#### 50. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L809-L810` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/117.js#L707-L708) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/117.js#L809-L810)

```diff
-     var AP = RP(6921),
-       fP = RP(16);
+     var le = je(6908),
+       Me = je(20);
```
