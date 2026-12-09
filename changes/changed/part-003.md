# Changed — Bundle Modifications Report (Part 003 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `3 / 168` (**410** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (4948 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 816. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6911-L6919` → after: `L6572-L6580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6572-L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6572-L6580) · [Before (L6911-L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6911-L6919)

```diff
-         const RP = (0, yJ.d)().client.inventoryPrediction.record(null);
-         return (0, rP.sendColyMessage)(FP.xg, {
-           HG: 0,
-           LG: OP().copy([], PP),
-           ZG: TJ(),
-           nG: !1,
-           DG: !1,
-           TG: JP,
-           dS: RP
+         const je = (0, wQ.e)().client.inventoryPrediction.record(null);
+         return (0, Te.sendColyMessage)(Ce.Gg, {
+           rn: 0,
+           Yn: Le().copy([], ee),
+           Kn: hQ(),
+           wn: !1,
+           fn: !1,
+           Nn: Qe,
+           BR: je
```

#### 817. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6924` → after: `L6585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6585) · [Before (L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6924)

```diff
-         const JP = RP.getBlockBreakDrop(zP, fP, null !== (LP = null === (HP = RP.getInvenHeldItem(zP)) || void 0 === HP ? void 0 : HP.name) && void 0 !== LP ? LP : null);
+         const Qe = je.getBlockBreakDrop(fe, Me, null !== (me = null === (pe = je.getInvenHeldItem(fe)) || void 0 === pe ? void 0 : pe.name) && void 0 !== me ? me : null);
```

#### 818. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6927` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6588) · [Before (L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6927)

```diff
-       RP.Vp(PP[0], PP[1], PP[2], pP), (0, LJ.g)(PP[0], PP[1], PP[2]), RP.client.triggerGameCallback("onPlayerChangeBlock", (0, yJ.h)().gM, PP[0], PP[1], PP[2], (0, AP.d)(fP), "Air")
+       je.eP(ee[0], ee[1], ee[2], Ne), (0, mQ.e)(ee[0], ee[1], ee[2]), je.client.triggerGameCallback("onPlayerChangeBlock", (0, wQ.i)().TE, ee[0], ee[1], ee[2], (0, le.i)(Me), "Air")
```

#### 819. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6930` → after: `L6591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6591) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6930)

```diff
-     const hJ = ["length", 0, 2, "d", "c", 5, 1, 44, "a", 3, 16, 179, 116];
+     const GQ = ["length", 0, 1, 2, 3, "a", "e", "d", 8, 16, 9, "LPuygo", 512, 256, 66, "012345", void 0, 15, "c", 91, 120, 221, 4, 229, 198, 5, 6, 243, 1023, 63, 128, 12, 162, 255, 214, 219, 158, 32, 24, 7, 18, 10, 19, 64, 65535, 232, 157, 60, "=", ";", "b"];
```

#### 820. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6939-L6940` → after: `L6600-L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6600-L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6600-L6601) · [Before (L6939-L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6939-L6940)

```diff
-       const RP = (0, oP.h)((0, zP.e)(PP, JP));
-       NP.d.play(RP, 1)
+       const je = (0, qe.f)((0, fe.d)(ee, Qe));
+       Je.e.play(je, 1)
```

#### 821. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6942-L6943` → after: `L6603-L6651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6603-L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6603-L6651) · [Before (L6942-L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6942-L6943)

```diff
-     "ilEgkX" in aJ && function(...PP) {
-       PP[hJ[0]] = hJ[1]
+     "OkXFeY" + GQ[6] in FQ && function(...ee) {
+       ee[GQ[0]] = GQ[1];
+       const Qe = require("big-integer");
+       gQ(ee[GQ[5]] = class {
+         static randomPrime(...ee) {
+           ee[GQ[0]] = GQ[2];
+           const je = Qe.one.shiftLeft(ee[GQ[1]] - GQ[2]),
+             le = Qe.one.shiftLeft(ee[GQ[1]]).prev();
+           for (;;) {
+             let ee = Qe.randBetween(je, le);
+             if (ee.isProbablePrime(GQ[13])) return ee
+           }
+         }
+         static generate(...ee) {
+           ee[GQ[0]] = GQ[2];
+           const je = Qe(65537);
+ ... (33 more added lines; see GitHub link above)
```

#### 822. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6945-L6955` → after: `L6653-L6690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6653-L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6653-L6690) · [Before (L6945-L6955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6945-L6955)

```diff
-       PP[hJ[0]] = hJ[1], "NsQ6vV" in aJ && function(...PP) {
-         PP[hJ[0]] = hJ[1];
-         const JP = require("big-integer");
-         YJ(PP[hJ[11]] = class {
-           static randomPrime(...PP) {
-             PP[hJ[0]] = hJ[6];
-             const RP = JP.one.shiftLeft(PP[hJ[1]] - hJ[6]),
-               AP = JP.one.shiftLeft(PP[hJ[1]]).prev();
-             for (;;) {
-               let PP = JP.randBetween(RP, AP);
-               if (PP.isProbablePrime(256)) return PP
+       ee[GQ[0]] = GQ[1], "QNvOl8I" in FQ && function(...ee) {
+         gQ(ee[GQ[0]] = GQ[1], ee[-GQ[45]] = function(...ee) {
+           function Qe(...ee) {
+             return ee[GQ[0]] = GQ[2], ne(ae(oe(ee[GQ[1]])))
+           }
+ 
+           function je(...ee) {
+             return ee[GQ[0]] = GQ[3], ne(Re(oe(ee[GQ[1]]), oe(ee[GQ[2]])))
+           }
+ 
+           function le(...ee) {
+             return ee[GQ[0]] = GQ[3], Ye(Re(oe(ee[GQ[1]]), oe(ee[GQ[2]])))
+           }
+ 
+           function Me(...ee) {
+             return ee[GQ[0]] = GQ[4], re(Re(oe(ee[GQ[1]]), oe(ee[GQ[2]])), ee[GQ[3]])
+ ... (22 more added lines; see GitHub link above)
```

#### 823. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6958-L6969` → after: `L6695-L6701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6695-L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6695-L6701) · [Before (L6958-L6969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6958-L6969)

```diff
-           static generate(...PP) {
-             PP[hJ[0]] = hJ[6];
-             const RP = JP(65537);
-             let AP, fP;
-             PP[hJ[8]] = void 0;
-             do {
-               YJ(AP = this.randomPrime(PP[hJ[1]] / hJ[2]), fP = this.randomPrime(PP[hJ[1]] / hJ[2]), PP[hJ[8]] = JP.lcm(AP.prev(), fP.prev()))
-             } while (JP.gcd(RP, PP[hJ[8]]).notEquals(hJ[6]) || AP.minus(fP).abs().shiftRight(PP[hJ[1]] / hJ[2] - 100).isZero());
-             return {
-               e: RP,
-               n: AP.multiply(fP),
-               d: RP.modInv(PP[hJ[8]])
+ 
+           function Ye(...Qe) {
+             Qe[GQ[0]] = GQ[2];
+             try {
+               ee[GQ[18]]
+             } catch (je) {
+               ee[GQ[18]] = ""
```

#### 824. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6972-L6973` → after: `L6707-L6717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6707-L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6707-L6717) · [Before (L6972-L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6972-L6973)

```diff
-           static encrypt(...PP) {
-             return PP[hJ[0]] = hJ[9], JP(PP[hJ[1]]).modPow(PP[hJ[2]], PP[hJ[6]])
+ 
+           function re(...ee) {
+             var Qe, je, le, Me;
+             for (gQ(ee[GQ[0]] = GQ[3], ee[GQ[5]] = ee[GQ[2]].length, ee[-GQ[27]] = Array()), ee[GQ[22]] = Array(Math.ceil(ee[GQ[1]].length / GQ[3])), Qe = GQ[1]; Qe < ee[GQ[22]].length; Qe++) ee[GQ[22]][Qe] = ee[GQ[1]].charCodeAt(Qe * GQ[3]) << GQ[8] | ee[GQ[1]].charCodeAt(Qe * G … [truncated]
+             for (; ee[GQ[22]].length > GQ[1];) {
+               for (gQ(Me = Array(), le = GQ[1]), Qe = GQ[1]; Qe < ee[GQ[22]].length; Qe++) gQ(le = (le << GQ[9]) + ee[GQ[22]][Qe], je = Math.floor(le / ee[GQ[5]]), le -= je * ee[GQ[5]]), (Me.length > GQ[1] || je > GQ[1]) && (Me[Me.length] = je);
+               gQ(ee[-GQ[27]][ee[-GQ[27]].length] = le, ee[GQ[22]] = Me)
+             }
+             for (ee[GQ[7]] = "", Qe = ee[-GQ[27]].length - GQ[2]; Qe >= GQ[1]; Qe--) ee[GQ[7]] += ee[GQ[2]].charAt(ee[-GQ[27]][Qe]);
+             for (ee[GQ[26]] = Math.ceil(ee[GQ[1]].length * GQ[8] / (Math.log(ee[GQ[2]].length) / Math.log(GQ[3]))), Qe = ee[GQ[7]].length; Qe < ee[GQ[26]]; Qe++) ee[GQ[7]] = ee[GQ[2]][GQ[1]] + ee[GQ[7]];
+             return ee[GQ[7]]
```

#### 825. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6975-L6976` → after: `L6719-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6719-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6719-L6729) · [Before (L6975-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6975-L6976)

```diff
-           static decrypt(...PP) {
-             return PP[hJ[0]] = hJ[9], JP(PP[hJ[1]]).modPow(PP[hJ[6]], PP[hJ[2]])
+ 
+           function oe(...ee) {
+             var Qe, je;
+             for (gQ(ee[GQ[0]] = GQ[2], ee[GQ[5]] = "", ee[GQ[3]] = -GQ[2]); ++ee[GQ[3]] < ee[GQ[1]].length;) gQ(Qe = ee[GQ[1]].charCodeAt(ee[GQ[3]]), je = ee[GQ[3]] + GQ[2] < ee[GQ[1]].length ? ee[GQ[1]].charCodeAt(ee[GQ[3]] + GQ[2]) : GQ[1]), 55296 <= Qe && Qe <= 56319 && 56320  … [truncated]
+             return ee[GQ[5]]
+           }
+ 
+           function Ke(...ee) {
+             for (gQ(ee[GQ[0]] = GQ[2], ee[GQ[2]] = Array(ee[GQ[1]].length >> GQ[3])), ee[GQ[35]] = GQ[1]; ee[GQ[35]] < ee[GQ[2]].length; ee[GQ[35]]++) ee[GQ[2]][ee[GQ[35]]] = GQ[1];
+             for (ee[GQ[35]] = GQ[1]; ee[GQ[35]] < ee[GQ[1]].length * GQ[8]; ee[GQ[35]] += GQ[8]) ee[GQ[2]][ee[GQ[35]] >> GQ[25]] |= (ee[GQ[1]].charCodeAt(ee[GQ[35]] / GQ[8]) & GQ[33]) << GQ[38] - ee[GQ[35]] % GQ[37];
+             return ee[GQ[2]]
```

#### 826. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6978-L6981` → after: `L6731-L6734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6731-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6731-L6734) · [Before (L6978-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6978-L6981)

```diff
-           static encode(...PP) {
-             PP[hJ[0]] = hJ[6];
-             const RP = PP[hJ[1]].split("").map((PP => PP.charCodeAt())).join("");
-             return JP(RP)
+ 
+           function ie(...ee) {
+             for (gQ(ee[GQ[0]] = GQ[2], ee[GQ[2]] = ""), ee[-GQ[36]] = GQ[1]; ee[-GQ[36]] < ee[GQ[1]].length * GQ[37]; ee[-GQ[36]] += GQ[8]) ee[GQ[2]] += String.fromCharCode(ee[GQ[1]][ee[-GQ[36]] >> GQ[25]] >>> GQ[38] - ee[-GQ[36]] % GQ[37] & GQ[33]);
+             return ee[GQ[2]]
```

#### 827. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6983-L6989` → after: `L6736-L6773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6736-L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6736-L6773) · [Before (L6983-L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6983-L6989)

```diff
-           static decode(...PP) {
-             PP[hJ[0]] = hJ[6];
-             const JP = PP[hJ[1]].toString();
-             PP[-hJ[10]] = "";
-             for (let RP = hJ[1]; RP < JP.length; RP += hJ[2]) {
-               let AP = Number(JP.substr(RP, hJ[2]));
-               AP <= 30 ? (PP[-hJ[10]] += String.fromCharCode(Number(JP.substr(RP, hJ[9]))), RP++) : PP[-hJ[10]] += String.fromCharCode(AP)
+ 
+           function Ae(...ee) {
+             return ee[GQ[0]] = GQ[3], ee[GQ[1]] >>> ee[GQ[2]] | ee[GQ[1]] << GQ[37] - ee[GQ[2]]
+           }
+ 
+           function we(...ee) {
+             return ee[GQ[0]] = GQ[3], ee[GQ[1]] >>> ee[GQ[2]]
+           }
+ 
+           function fe(...ee) {
+             return ee[GQ[0]] = GQ[4], ee[GQ[1]] & ee[GQ[2]] ^ ~ee[GQ[1]] & ee[GQ[3]]
+           }
+ 
+           function Ne(...ee) {
+             return ee[GQ[0]] = GQ[4], ee[GQ[1]] & ee[GQ[2]] ^ ee[GQ[1]] & ee[GQ[3]] ^ ee[GQ[2]] & ee[GQ[3]]
+           }
+ ... (22 more added lines; see GitHub link above)
```

#### 828. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6991-L7003` → after: `L6775-L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6775-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6775-L6800) · [Before (L6991-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L6991-L7003)

```diff
-             return PP[-hJ[10]]
-           }
-         }, module.exports = PP[hJ[11]])
-       }(), YJ(PP[-hJ[12]] = hJ[1], TJ = (...JP) => (JP[hJ[0]] = hJ[1], "rW0_Q1C" in aJ && function(...PP) {
-         YJ(PP[hJ[0]] = hJ[1], PP[hJ[8]] = function(PP) {
-           var JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP = PP.length;
-           if (gP < hJ[2]) return hJ[1];
-           if (YJ(JP = Math.max(...PP), RP = Math.min(...PP)), JP === RP) return hJ[1];
-           for (YJ(AP = Array(gP - hJ[6]).fill(Number.MAX_SAFE_INTEGER), fP = Array(gP - hJ[6]).fill(Number.MIN_SAFE_INTEGER), sP = Math.ceil((JP - RP) / (gP - hJ[6])), SP = hJ[1]), GP = hJ[1]; GP < gP; GP++) PP[GP] !== RP && PP[GP] !== JP && YJ(SP = Math.floor((PP[GP] - RP) / sP) … [truncated]
-           for (YJ(lP = Number.MIN_SAFE_INTEGER, wP = RP), IP = hJ[1]; IP < gP - hJ[6]; IP++) AP[IP] === Number.MAX_SAFE_INTEGER && fP[IP] === Number.MIN_SAFE_INTEGER || YJ(lP = Math.max(lP, AP[IP] - wP), wP = fP[IP]);
-           return lP = Math.max(lP, JP - wP)
-         }, console.log(PP[hJ[8]]))
-       }(), PP[-hJ[12]]++, PP[-hJ[12]] === hJ[5] ? (PP[-hJ[12]] = hJ[1], "es") : cP.e))
+             return Qe[GQ[5]]
+           }
+ 
+           function Se(...ee) {
+             return gQ(ee[GQ[0]] = GQ[3], ee[GQ[5]] = (ee[GQ[1]] & GQ[44]) + (ee[GQ[2]] & GQ[44]), ee[GQ[4]] = (ee[GQ[1]] >> GQ[9]) + (ee[GQ[2]] >> GQ[9]) + (ee[GQ[5]] >> GQ[9])), ee[GQ[4]] << GQ[9] | ee[GQ[5]] & GQ[44]
+           }
+           return gQ(ee[GQ[0]] = GQ[1], ee[GQ[14]] = GQ[1], ee[GQ[18]] = ""), ee[GQ[3]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, … [truncated]
+             hex: Qe,
+             b64: le,
+             any: Me,
+             hex_hmac: je,
+             b64_hmac: le,
+             any_hmac: Me
+           }
+         }(), console.log(ee[-GQ[45]]))
+       }(), gQ(ee[GQ[5]] = GQ[1], hQ = (...Qe) => {
+ ... (10 more added lines; see GitHub link above)
```

#### 829. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7010` → after: `L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6807) · [Before (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7010)

```diff
-         AR: GP = !1,
+         ij: ne = !1,
```

#### 830. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7018-L7019` → after: `L6815-L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6815-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6815-L6816) · [Before (L7018-L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7018-L7019)

```diff
-       } = pP.d;
-       if (JP ??= String(PP.pY.cPP([])), PP.pY.add([RP[0], RP[1], RP[2]], vP, vP, null, null, void 0 !== wP, !1, JP), PP.pY.oV(JP, "autoRemoveMesh"), PP.pY.oV(JP, "itemState", {
+       } = Ne.h;
+       if (Qe ??= String(ee.qL.yee([])), ee.qL.add([je[0], je[1], je[2]], Ae, Ae, null, null, void 0 !== re, !1, Qe), ee.qL.KV(Qe, "autoRemoveMesh"), ee.qL.KV(Qe, "itemState", {
```

#### 831. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7023-L7025` → after: `L6820-L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6820-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6820-L6822) · [Before (L7023-L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7023-L7025)

```diff
-           attributes: (0, xP.i)(jP, SP),
-           AR: GP,
-           creationTime: null !== IP && void 0 !== IP ? IP : Date.now(),
+           attributes: (0, Pe.j)(ie, Re),
+           ij: ne,
+           creationTime: null !== oe && void 0 !== oe ? oe : Date.now(),
```

#### 832. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7028` → after: `L6825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6825) · [Before (L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7028)

```diff
-         const RP = PP.pY.R7(JP);
+         const je = ee.qL.k_(Qe);
```

#### 833. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7030` → after: `L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6827) · [Before (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7030)

```diff
-       } else PP.pY.oV(JP, "smoothToServerPos", {
+       } else ee.qL.KV(Qe, "smoothToServerPos", {
```

#### 834. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7038-L7039` → after: `L6835-L6836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6835-L6836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6835-L6836) · [Before (L7038-L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7038-L7039)

```diff
-       const fP = null === (RP = PP.pY.getState(JP, "autoRotate")) || void 0 === RP ? void 0 : RP.heading,
-         sP = null === (AP = PP.pY.tfP(JP)) || void 0 === AP ? void 0 : AP.offset;
+       const Me = null === (je = ee.qL.getState(Qe, "autoRotate")) || void 0 === je ? void 0 : je.heading,
+         ae = null === (le = ee.qL.WMe(Qe)) || void 0 === le ? void 0 : le.offset;
```

#### 835. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7052` → after: `L6849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6849) · [Before (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7052)

```diff
-       } = PP.pY.getState(JP, "itemState"), wP = (0, qP.c)() * lP, IP = SP.droppedMeshTypeScale * wP;
+       } = ee.qL.getState(Qe, "itemState"), re = (0, Ie.e)() * Ye, oe = Re.droppedMeshTypeScale * re;
```

#### 836. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7054` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6851) · [Before (L7054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7054)

```diff
-       PP.pY.oV(JP, "hidingMeshManager", {
+       ee.qL.KV(Qe, "hidingMeshManager", {
```

#### 837. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7060` → after: `L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6857) · [Before (L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7060)

```diff
-             const GP = PP.og.aU;
+             const ne = ee.CK.XE;
```

#### 838. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7062` → after: `L6859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6859) · [Before (L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7062)

```diff
-             GP.setEntityId(AP, JP), GP.setScale(AP, IP, IP, IP), GP.lD(AP, !0);
+             ne.setEntityId(le, Qe), ne.setScale(le, oe, oe, oe), ne.sG(le, !0);
```

#### 839. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7064` → after: `L6861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6861) · [Before (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7064)

```diff
-               pY: lP
+               qL: Ye
```

#### 840. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7066-L7070` → after: `L6863-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6863-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6863-L6867) · [Before (L7066-L7070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7066-L7070)

```diff
-             lP.oV(JP, lP.names.mesh, {
-               WU: AP,
-               ISP: GP.hSP(AP, 0),
-               offset: OP().cj(0, null !== (sP = null === RP || void 0 === RP ? void 0 : RP.yOffset) && void 0 !== sP ? sP : SP.droppedMeshOffset * wP + .05 * Math.random(), 0)
-             }), lP.oV(JP, "autoRotate"), RP && (lP.getState(JP, "autoRotate").heading = RP.heading)
+             Ye.KV(Qe, Ye.names.mesh, {
+               uE: le,
+               QRe: ne.wRe(le, 0),
+               offset: Le().ei(0, null !== (ae = null === je || void 0 === je ? void 0 : je.yOffset) && void 0 !== ae ? ae : Re.droppedMeshOffset * re + .05 * Math.random(), 0)
+             }), Ye.KV(Qe, "autoRotate"), je && (Ye.getState(Qe, "autoRotate").heading = je.heading)
```

#### 841. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7076` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6873) · [Before (L7076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7076)

```diff
-             pY: RP
+             qL: je
```

#### 842. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7081-L7082` → after: `L6878-L6879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6878-L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6878-L6879) · [Before (L7081-L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7081-L7082)

```diff
-         shadowSize: pP.d.droppedBlockSize,
-         canSee: !1 !== (null === (fP = PP.bp[PP.gM]) || void 0 === fP || null === (sP = fP[JP]) || void 0 === sP ? void 0 : sP.canSee),
+         shadowSize: Ne.h.droppedBlockSize,
+         canSee: !1 !== (null === (Me = ee.DN[ee.TE]) || void 0 === Me || null === (ae = Me[Qe]) || void 0 === ae ? void 0 : ae.canSee),
```

#### 843. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7088` → after: `L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6885) · [Before (L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7088)

```diff
-       (0, yJ.h)().xy && (PP.VV("aShaderPackItem", 4), PP.sE.aShaderPackItem = pJ.Vector4.FromArray(JP))
+       (0, wQ.i)().Uw && (ee.VV("aShaderPackItem", 4), ee.eZ.aShaderPackItem = NQ.Vector4.FromArray(Qe))
```

#### 844. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7100` → after: `L6897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6897) · [Before (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7100)

```diff
-         ...iP.d,
+         ...te.b,
```

#### 845. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7111-L7114` → after: `L6908-L6911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6908-L6911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6908-L6911) · [Before (L7111-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7111-L7114)

```diff
-       const fP = (0, yJ.h)();
-       RP && (JP.sideOrientation = SJ.d.ClockWiseSideOrientation);
-       const sP = fP.og.aU,
-         SP = fP.xy ? {
+       const Me = (0, wQ.i)();
+       je && (Qe.sideOrientation = RQ.e.ClockWiseSideOrientation);
+       const ae = Me.CK.XE,
+         Re = Me.Uw ? {
```

#### 846. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7125` → after: `L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6922) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7125)

```diff
-       }), sP.setPickableForType(PP, !1), fP.og.yV(JP), PP
+       }), ae.setPickableForType(ee, !1), Me.CK.YV(Qe), ee
```

#### 847. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7135` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6932) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7135)

```diff
-       const sP = (0, HJ.g)(JP, RP),
+       const ae = (0, pQ.i)(Qe, je),
```

#### 848. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7139` → after: `L6936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6936) · [Before (L7139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7139)

```diff
-       return fP && (SP.color = (0, RJ.q)(sP.positions.length / 3, RJ.b)), (0, GJ.o)((0, yJ.h)().og, PP, {
+       return Me && (Re.color = (0, jQ.o)(ae.positions.length / 3, jQ.c)), (0, nQ.q)((0, wQ.i)().CK, ee, {
```

#### 849. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7147` → after: `L6944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6944) · [Before (L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7147)

```diff
-       }, (() => new pJ.Vector4(0, 1 - YP.d, 1, YP.d)));
+       }, (() => new NQ.Vector4(0, 1 - ge.e, 1, ge.e)));
```

#### 850. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7150` → after: `L6947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6947) · [Before (L7150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7150)

```diff
-       return !PP || "object" !== typeof PP || Array.isArray(PP) ? null : "animTextures" in PP ? PP : null
+       return !ee || "object" !== typeof ee || Array.isArray(ee) ? null : "animTextures" in ee ? ee : null
```

#### 851. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7155-L7158` → after: `L6952-L6955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6952-L6955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6952-L6955) · [Before (L7155-L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7155-L7158)

```diff
-       const AP = `cuboidBlock|${RP.name}|${JP.key}|${(0,AJ.i)(PP)}`;
-       if ((0, yJ.h)().og.aU.hasType(AP)) return AP;
-       const fP = qJ(AP, JP, dJ, (0, HJ.o)(JP, eJ));
-       return fP.material = RP, (0, CP.e)(fP), fP.lD(!1), fP.sp = !1, BJ.set(AP, fP), FJ(AP, fP, PP, kJ)
+       const le = `cuboidBlock|${je.name}|${Qe.key}|${(0,lQ.e)(ee)}`;
+       if ((0, wQ.i)().CK.XE.hasType(le)) return le;
+       const Me = IQ(le, Qe, sQ, (0, pQ.r)(Qe, HQ));
+       return Me.material = je, (0, Oe.h)(Me), Me.sG(!1), Me.AN = !1, dQ.set(le, Me), CQ(le, Me, ee, yQ)
```

#### 852. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7163-L7166` → after: `L6960-L6963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6960-L6963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6960-L6963) · [Before (L7163-L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7163-L7166)

```diff
-       if (PP.og.jz || !(0, YP.k)()) return !0;
-       const JP = aP.d.getBlockAtlasMaterial(PP.og.YM(), !1, !1),
-         RP = BJ.get(QJ(!1, HJ.c, JP));
-       return !(RP && !(0, lJ.f)(RP)) || function(PP) {
+       if (ee.CK.hf || !(0, ge.k)()) return !0;
+       const Qe = Fe.e.getBlockAtlasMaterial(ee.CK.yE(), !1, !1),
+         je = dQ.get(kQ(!1, pQ.b, Qe));
+       return !(je && !(0, YQ.h)(je)) || function(ee) {
```

#### 853. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7168-L7169` → after: `L6965-L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6965-L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6965-L6966) · [Before (L7168-L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7168-L7169)

```diff
-         if (!JP || PP.qm()) return !1;
-         const RP = new((0, fJ.c)().SubMesh)(0, 0, 0, 0, 0, PP, void 0, !1, !1),
+         if (!Qe || ee.mq()) return !1;
+         const je = new((0, MQ.e)().SubMesh)(0, 0, 0, 0, 0, ee, void 0, !1, !1),
```

#### 854. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7183-L7184` → after: `L6980-L6981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6980-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L6980-L6981) · [Before (L7183-L7184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7183-L7184)

```diff
-         PP.once("cg", (() => {
-           const AP = PP.og.YM().onAfterRenderObservable;
+         ee.once("IK", (() => {
+           const le = ee.CK.yE().onAfterRenderObservable;
```

#### 855. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7204` → after: `L7001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7001) · [Before (L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7204)

```diff
-       return Array.isArray(PP) ? pJ.Cy.FromArray(PP) : new pJ.Cy(PP, PP, PP)
+       return Array.isArray(ee) ? NQ.Qf.FromArray(ee) : new NQ.Qf(ee, ee, ee)
```

#### 856. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7209-L7210` → after: `L7006-L7007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7006-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7006-L7007) · [Before (L7209-L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7209-L7210)

```diff
-         this.bakeInScaling = void 0, this.name = void 0, this.Rp = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
-         const GP = (0, yJ.d)().Hg.metadatas[PP];
+         this.bakeInScaling = void 0, this.name = void 0, this.KN = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
+         const ne = (0, wQ.e)().SK.metadatas[ee];
```

#### 857. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7212` → after: `L7009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7009) · [Before (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7212)

```diff
-         this.bakeInScaling = 1, this.name = PP, this.Rp = JP, this.weight = null !== (RP = GP.weight) && void 0 !== RP ? RP : 1, this.heldItemScale = null !== (AP = GP.heldItemScale) && void 0 !== AP ? AP : 1, this.stackable = null === (fP = GP.stackable) || void 0 === fP || fP,  … [truncated]
+         this.bakeInScaling = 1, this.name = ee, this.KN = Qe, this.weight = null !== (je = ne.weight) && void 0 !== je ? je : 1, this.heldItemScale = null !== (le = ne.heldItemScale) && void 0 !== le ? le : 1, this.stackable = null === (Me = ne.stackable) || void 0 === Me || Me,  … [truncated]
```

#### 858. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7215` → after: `L7012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7012) · [Before (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7215)

```diff
-         }, this.modelSource = hP.c.getModel(this.modelDefault.name, BP.h.ITEM), this.displayName = PP
+         }, this.modelSource = Ge.d.getModel(this.modelDefault.name, de.h.ITEM), this.displayName = ee
```

#### 859. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7238` → after: `L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7035) · [Before (L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7238)

```diff
-         return (0, AJ.i)(PP.flippedWinding)
+         return (0, lQ.e)(ee.flippedWinding)
```

#### 860. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7242-L7244` → after: `L7039-L7041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7039-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7039-L7041) · [Before (L7242-L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7242-L7244)

```diff
-           const sP = `item|${PP}|${JP}|${RP.uniqueId}`;
-           RP.material || console.error(`${PP} thin base has no material`);
-           const SP = RP.clone(`${PP}ThinBase|${JP}`, null);
+           const ae = `item|${ee}|${Qe}|${je.uniqueId}`;
+           je.material || console.error(`${ee} thin base has no material`);
+           const Re = je.clone(`${ee}ThinBase|${Qe}`, null);
```

#### 861. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7251` → after: `L7048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7048) · [Before (L7251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7251)

```diff
-         const AP = (0, yJ.h)().og.aU,
+         const le = (0, wQ.i)().CK.XE,
```

#### 862. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7253-L7254` → after: `L7050-L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7050-L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7050-L7051) · [Before (L7253-L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7253-L7254)

```diff
-         if (AP.set(fP, "aLightLevels", wJ.d), AP.set(fP, "aOpacity", 1), (0, yJ.h)().xy) {
-           const RP = PP.held ? sJ.b.held : PP.dropped ? sJ.b.dropped : 0;
+         if (le.set(Me, "aLightLevels", rQ.b), le.set(Me, "aOpacity", 1), (0, wQ.i)().Uw) {
+           const je = ee.held ? aQ.c.held : ee.dropped ? aQ.c.dropped : 0;
```

#### 863. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7263` → after: `L7060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7060) · [Before (L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7263)

```diff
-         return [(0, sJ.k)(this.pM() | PP, (0, WP.d)(JP)), ...this.shaderPackLocalFrame()]
+         return [(0, aQ.k)(this.qE() | ee, (0, Be.e)(Qe)), ...this.shaderPackLocalFrame()]
```

#### 864. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7266-L7267` → after: `L7063-L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7063-L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7063-L7064) · [Before (L7266-L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7266-L7267)

```diff
-         const PP = AP.f[this.name];
-         if (null === PP || void 0 === PP || !PP.blockModelItem) return [eP.c / this.bakeInScaling, 0, 0];
+         const ee = le.l[this.name];
+         if (null === ee || void 0 === ee || !ee.blockModelItem) return [He.e / this.bakeInScaling, 0, 0];
```

#### 865. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7273-L7274` → after: `L7070-L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7070-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7070-L7071) · [Before (L7273-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7273-L7274)

```diff
-         } = (0, eP.j)((0, eP.n)(PP));
-         return [JP / this.bakeInScaling, RP, (0, sJ.j)(fP, sP)]
+         } = (0, He.k)((0, He.r)(ee));
+         return [Qe / this.bakeInScaling, je, (0, aQ.i)(Me, ae)]
```

#### 866. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7277` → after: `L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7074) · [Before (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7277)

```diff
-         (0, yJ.h)().xy && (PP.sE.aShaderPackItem = pJ.Vector4.FromArray(this.shaderPackItem(JP, RP)))
+         (0, wQ.i)().Uw && (ee.eZ.aShaderPackItem = NQ.Vector4.FromArray(this.shaderPackItem(Qe, je)))
```

#### 867. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7286` → after: `L7083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7083) · [Before (L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7286)

```diff
-         const JP = AP.f[this.name],
+         const Qe = le.l[this.name],
```

#### 868. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7288` → after: `L7085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7085) · [Before (L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7288)

```diff
-         return RP && JP.blockModelItem ? RP * this.bakeInScaling / (0, eP.g)(JP) : 0
+         return je && Qe.blockModelItem ? je * this.bakeInScaling / (0, He.i)(Qe) : 0
```

#### 869. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7295-L7297` → after: `L7092-L7094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7092-L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7092-L7094) · [Before (L7295-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7295-L7297)

```diff
-         const sP = (0, yJ.h)().og.aU,
-           SP = null !== (AP = XP.m[JP]) && void 0 !== AP ? AP : XP.m.None;
-         sP.set(PP, "aEnchantmentColour", SP.r, SP.g, SP.b), sP.set(PP, "aEnchantmentSpeed", null !== (fP = HP.vb[JP]) && void 0 !== fP ? fP : HP.vb.None)
+         const ae = (0, wQ.i)().CK.XE,
+           Re = null !== (le = Ue.o[Qe]) && void 0 !== le ? le : Ue.o.None;
+         ae.set(ee, "aEnchantmentColour", Re.r, Re.g, Re.b), ae.set(ee, "aEnchantmentSpeed", null !== (Me = pe.tb[Qe]) && void 0 !== Me ? Me : pe.tb.None)
```

#### 870. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7305` → after: `L7102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7102) · [Before (L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7305)

```diff
-           RP.sE.aEnchantmentColour = null !== (AP = XP.m[PP]) && void 0 !== AP ? AP : XP.m.None, RP.sE.aEnchantmentSpeed = null !== (fP = HP.vb[PP]) && void 0 !== fP ? fP : HP.vb.None, this._markForShaderPack(RP, ZJ, PP)
+           je.eZ.aEnchantmentColour = null !== (le = Ue.o[ee]) && void 0 !== le ? le : Ue.o.None, je.eZ.aEnchantmentSpeed = null !== (Me = pe.tb[ee]) && void 0 !== Me ? Me : pe.tb.None, this._markForShaderPack(je, cQ, ee)
```

#### 871. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7315-L7316` → after: `L7112-L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7112-L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7112-L7113) · [Before (L7315-L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7315-L7316)

```diff
-           const RP = (0, GJ.q)((0, yJ.h)().og, `${this.name}AbstractMeshParent${this._meshCounter++}`);
-           return RP.rg = bJ(PP), this._attachNewMeshInstanceToParent(RP, JP), RP
+           const je = (0, nQ.s)((0, wQ.i)().CK, `${this.name}AbstractMeshParent${this._meshCounter++}`);
+           return je.JK = VQ(ee), this._attachNewMeshInstanceToParent(je, Qe), je
```

#### 872. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7319-L7320` → after: `L7116-L7117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7116-L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7116-L7117) · [Before (L7319-L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7319-L7320)

```diff
-           const RP = (0, GJ.q)((0, yJ.h)().og, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
-           return RP.rg = bJ(PP), this._sourceMeshLoadFailed || this._meshParents.push({
+           const je = (0, nQ.s)((0, wQ.i)().CK, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
+           return je.JK = VQ(ee), this._sourceMeshLoadFailed || this._meshParents.push({
```

#### 873. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7327` → after: `L7124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7124) · [Before (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7327)

```diff
-         PP.VV("aEnchantmentColour", 3), PP.VV("aEnchantmentSpeed", 1), PP.sE.aEnchantmentColour = (0, XP.f)(0, 0, 0), PP.sE.aEnchantmentSpeed = 0, (0, CP.e)(PP), (0, MP.d)(PP), rJ(PP, this.shaderPackItem(0, void 0))
+         ee.VV("aEnchantmentColour", 3), ee.VV("aEnchantmentSpeed", 1), ee.eZ.aEnchantmentColour = (0, Ue.k)(0, 0, 0), ee.eZ.aEnchantmentSpeed = 0, (0, Oe.h)(ee), (0, Xe.e)(ee), TQ(ee, this.shaderPackItem(0, void 0))
```

#### 874. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7335` → after: `L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7132) · [Before (L7335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7335)

```diff
-           const fP = AP === BP.l.BASE64;
+           const Me = le === de.n.BASE64;
```

#### 875. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7337` → after: `L7134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7134) · [Before (L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7337)

```diff
-             source: fP ? RP : "",
+             source: Me ? je : "",
```

#### 876. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7351` → after: `L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7148) · [Before (L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7351)

```diff
-             return PP && hP.c.getModelOverride(PP.name) ? JP(hP.c.getModel(PP.name, PP.type, !0)) : null
+             return ee && Ge.d.getModelOverride(ee.name) ? Qe(Ge.d.getModel(ee.name, ee.type, !0)) : null
```

#### 877. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7360` → after: `L7157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7157) · [Before (L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7360)

```diff
-         } = this.modelGlbLoad(JP), sP = (await (0, dP.d)(RP, PP, AP, fP)).meshes.filter((PP => PP.getTotalVertices() > 0));
+         } = this.modelGlbLoad(Qe), ae = (await (0, se.e)(je, ee, le, Me)).meshes.filter((ee => ee.getTotalVertices() > 0));
```

#### 878. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7364-L7365` → after: `L7161-L7162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7161-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7161-L7162) · [Before (L7364-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7364-L7365)

```diff
-         const SP = (0, GJ.m)(sP, !JP, !1);
-         return SP.name = `${this.name}GlbModel`, SP.sp = !1, (0, RJ.i)(SP, this.bakeInScaling), SP
+         const Re = (0, nQ.n)(ae, !Qe, !1);
+         return Re.name = `${this.name}GlbModel`, Re.AN = !1, (0, jQ.j)(Re, this.bakeInScaling), Re
```

#### 879. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7370` → after: `L7167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7167) · [Before (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7370)

```diff
-         this.loadModel(this.Rp, !!JP).then((PP => {
+         this.loadModel(this.KN, !!Qe).then((ee => {
```

#### 880. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7373-L7376` → after: `L7170-L7173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7170-L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7170-L7173) · [Before (L7373-L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7373-L7376)

```diff
-             for (const JP of PP.material.xAP) JP.name = `${this.name}ItemMat`;
-           (0, JJ.d)(PP.material, (PP => {
-             (0, IJ.N)((0, IJ.eb)(PP)), (0, uP.b)(PP, (() => {
-               (0, IJ.s)((0, IJ.eb)(PP), tP.e)
+             for (const Qe of ee.material.ole) Qe.name = `${this.name}ItemMat`;
+           (0, QQ.e)(ee.material, (ee => {
+             (0, oQ.J)((0, oQ.fb)(ee)), (0, De.c)(ee, (() => {
+               (0, oQ.p)((0, oQ.fb)(ee), Ee.f)
```

#### 881. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7378` → after: `L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7175) · [Before (L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7378)

```diff
-           })), PP.lD(!1), this._registerSourceMeshBuffers(PP), (0, JJ.d)(PP.material, uP.f), this._sourceMesh = PP;
+           })), ee.sG(!1), this._registerSourceMeshBuffers(ee), (0, QQ.e)(ee.material, De.f), this._sourceMesh = ee;
```

#### 882. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7383` → after: `L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7180) · [Before (L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7383)

```diff
-             of this._meshParents) JP.qm() || this._attachNewMeshInstanceToParent(JP, AP);
+             of this._meshParents) Qe.mq() || this._attachNewMeshInstanceToParent(Qe, le);
```

#### 883. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7404-L7406` → after: `L7201-L7203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7201-L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7201-L7203) · [Before (L7404-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7404-L7406)

```diff
-           og: AP
-         } = (0, yJ.h)();
-         AP.Gp(RP, !1), (0, gJ.t)(RP, 0, 0, 0), null === JP || void 0 === JP || JP(PP, RP)
+           CK: le
+         } = (0, wQ.i)();
+         le.fN(je, !1), (0, KQ.o)(je, 0, 0, 0), null === Qe || void 0 === Qe || Qe(ee, je)
```

#### 884. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7411-L7412` → after: `L7208-L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7208-L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7208-L7209) · [Before (L7411-L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7411-L7412)

```diff
-             const RP = (0, yJ.d)(),
-               AP = RP.Hg.metadatas;
+             const je = (0, wQ.e)(),
+               le = je.SK.metadatas;
```

#### 885. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7415` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7212) · [Before (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7415)

```diff
-               for (const JP in (0, ZP.fb)(nP.t)) {
+               for (const Qe in (0, ce.$)(ve.t)) {
```

#### 886. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7425` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7222) · [Before (L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7425)

```diff
-             return null !== (JP = EJ.byRoot.get(PP)) && void 0 !== JP ? JP : uJ
+             return null !== (Qe = ZQ.byRoot.get(ee)) && void 0 !== Qe ? Qe : DQ
```

#### 887. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7437` → after: `L7234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7234) · [Before (L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7437)

```diff
-         const RP = (0, yJ.d)().Hg.metadatas[PP];
+         const je = (0, wQ.e)().SK.metadatas[ee];
```

#### 888. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7442` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7239) · [Before (L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7442)

```diff
-         return null !== (PP = (0, yJ.h)().Hg.wRP(this.id)) && void 0 !== PP ? PP : 0
+         return null !== (ee = (0, wQ.i)().SK.rje(this.id)) && void 0 !== ee ? ee : 0
```

#### 889. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7447-L7448` → after: `L7244-L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7244-L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7244-L7245) · [Before (L7447-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7447-L7448)

```diff
-         super(PP, JP), this.cuboidShape = HJ.c, this.harvestLevel = void 0, this.meshMaterial = void 0, this._sourceMeshGrowing = void 0, this.transTex = void 0, this.texturePerSide = void 0, this.model = void 0, this._shareThinBase = null, this._heldSourceMesh = null;
-         const RP = AP.f[PP];
+         super(ee, Qe), this.cuboidShape = pQ.b, this.harvestLevel = void 0, this.meshMaterial = void 0, this._sourceMeshGrowing = void 0, this.transTex = void 0, this.texturePerSide = void 0, this.model = void 0, this._shareThinBase = null, this._heldSourceMesh = null;
+         const je = le.l[ee];
```

#### 890. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7464` → after: `L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7261) · [Before (L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7464)

```diff
-         if (this.usesBlockAtlasMaterial()) AP = aP.d.getBlockAtlasMaterial(PP, this.transTex, null !== (fP = this.unlitStandaloneMesh) && void 0 !== fP && fP);
+         if (this.usesBlockAtlasMaterial()) le = Fe.e.getBlockAtlasMaterial(ee, this.transTex, null !== (Me = this.unlitStandaloneMesh) && void 0 !== Me && Me);
```

#### 891. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7467-L7469` → after: `L7264-L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7264-L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7264-L7266) · [Before (L7467-L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7467-L7469)

```diff
-           AP = (0, PJ.d)({
-             name: `${JP}BlockMaterial`,
-             Rp: PP,
+           le = (0, eQ.c)({
+             name: `${Qe}BlockMaterial`,
+             KN: ee,
```

#### 892. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7475` → after: `L7272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7272) · [Before (L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7475)

```diff
-                 transparencyMode: IJ.q.alphaTest,
+                 transparencyMode: oQ.o.alphaTest,
```

#### 893. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7481` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7278) · [Before (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7481)

```diff
-               (0, UP.e)(PP, !0), (0, IJ.N)(PP)
+               (0, xe.c)(ee, !0), (0, oQ.J)(ee)
```

#### 894. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7501` → after: `L7298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7298) · [Before (L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7501)

```diff
-         return this._needsHeldBase(PP) ? `${JP}|held` : JP
+         return this._needsHeldBase(ee) ? `${Qe}|held` : Qe
```

#### 895. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7522` → after: `L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7319) · [Before (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7522)

```diff
-           fP = (0, yJ.h)().og.aU;
+           Me = (0, wQ.i)().CK.XE;
```

#### 896. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7526` → after: `L7323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7323) · [Before (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7526)

```diff
-         const JP = PP ? EP : VP,
+         const Qe = ee ? Ze : ue,
```

#### 897. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7533` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7330) · [Before (L7533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7533)

```diff
-           return JP.map((PP => AP.v[(0, DP.m)(RP[fP[PP]])]))
+           return Qe.map((ee => le.y[(0, Se.l)(je[Me[ee]])]))
```

#### 898. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7535` → after: `L7332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7332) · [Before (L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7535)

```diff
-         const sP = "string" === typeof RP ? RP : KJ(RP);
+         const ae = "string" === typeof je ? je : bQ(je);
```

#### 899. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7537` → after: `L7334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7334) · [Before (L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7537)

```diff
-           const PP = AP.v[(0, DP.m)(sP)];
+           const ee = le.y[(0, Se.l)(ae)];
```

#### 900. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7553-L7555` → after: `L7350-L7352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7350-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7350-L7352) · [Before (L7553-L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7553-L7555)

```diff
-             og: fP
-           } = (0, yJ.h)();
-         fP.Gp(AP, !1);
+             CK: Me
+           } = (0, wQ.i)();
+         Me.fN(le, !1);
```

#### 901. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7557` → after: `L7354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7354) · [Before (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7557)

```diff
-         return (0, gJ.t)(AP, 0, 0, 0), AP.rg.set(sP.x, sP.y, sP.z), AP.sE.aLightLevels === (null === (PP = this._sourceMesh.sE) || void 0 === PP ? void 0 : PP.aLightLevels) && (AP.sE.aLightLevels = (0, wJ.m)()), null === RP || void 0 === RP || RP(AP, AP), AP
+         return (0, KQ.o)(le, 0, 0, 0), le.JK.set(ae.x, ae.y, ae.z), le.eZ.aLightLevels === (null === (ee = this._sourceMesh.eZ) || void 0 === ee ? void 0 : ee.aLightLevels) && (le.eZ.aLightLevels = (0, rQ.m)()), null === je || void 0 === je || je(le, le), le
```

#### 902. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7563` → after: `L7360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7360) · [Before (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7563)

```diff
-           const JP = (0, yJ.h)().og.YM();
+           const Qe = (0, wQ.i)().CK.yE();
```

#### 903. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7565` → after: `L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7362) · [Before (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7565)

```diff
-             materialOverride: aP.d.getBlockAtlasMaterialForGrowing(JP, this.transTex, null !== (PP = this.unlitStandaloneMesh) && void 0 !== PP && PP)
+             materialOverride: Fe.e.getBlockAtlasMaterialForGrowing(Qe, this.transTex, null !== (ee = this.unlitStandaloneMesh) && void 0 !== ee && ee)
```

#### 904. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7570-L7572` → after: `L7367-L7369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7367-L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7367-L7369) · [Before (L7570-L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7570-L7572)

```diff
-             og: RP
-           } = (0, yJ.h)();
-         return RP.Gp(JP, !1), (0, gJ.t)(JP, 0, 0, 0), JP
+             CK: je
+           } = (0, wQ.i)();
+         return je.fN(Qe, !1), (0, KQ.o)(Qe, 0, 0, 0), Qe
```

#### 905. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7580` → after: `L7377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7377) · [Before (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7580)

```diff
-         } = null !== PP && void 0 !== PP ? PP : {}, sP = [], SP = (0, YP.k)(), GP = this._perFaceAtlasIdx(RP);
+         } = null !== ee && void 0 !== ee ? ee : {}, ae = [], Re = (0, ge.k)(), ne = this._perFaceAtlasIdx(je);
```

#### 906. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7584-L7585` → after: `L7381-L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7381-L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7381-L7382) · [Before (L7584-L7585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7584-L7585)

```diff
-               JP = (0, YP.h)(PP, 0, SP),
-               RP = (0, YP.h)(PP, 1, SP);
+               Qe = (0, ge.i)(ee, 0, Re),
+               je = (0, ge.i)(ee, 1, Re);
```

#### 907. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7589-L7591` → after: `L7386-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7386-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7386-L7388) · [Before (L7589-L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7589-L7591)

```diff
-         const lP = GP ? (0, HJ.o)(AP, GP) : void 0,
-           wP = qJ(`${this.name}${RP?"Held":""}Block`, AP, sP, lP, fP);
-         return wP.material = null !== JP && void 0 !== JP ? JP : this.meshMaterial, JP || ((0, CP.e)(wP), (0, MP.d)(wP), rJ(wP, this.shaderPackItem(0, void 0))), wP.lD(!1), wP.sp = !1, wP
+         const Ye = ne ? (0, pQ.r)(le, ne) : void 0,
+           re = IQ(`${this.name}${je?"Held":""}Block`, le, ae, Ye, Me);
+         return re.material = null !== Qe && void 0 !== Qe ? Qe : this.meshMaterial, Qe || ((0, Oe.h)(re), (0, Xe.e)(re), TQ(re, this.shaderPackItem(0, void 0))), re.sG(!1), re.AN = !1, re
```

#### 908. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7601` → after: `L7398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7398) · [Before (L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7601)

```diff
-         super(PP, JP), this.type = "StairsBlock", this.cuboidShape = HJ.e
+         super(ee, Qe), this.type = "StairsBlock", this.cuboidShape = pQ.g
```

#### 909. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7607-L7609` → after: `L7404-L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7404-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7404-L7406) · [Before (L7607-L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7607-L7609)

```diff
-         super(PP, JP), this.droppedMeshTypeScale = .8 * pP.d.droppedBlockSize, this.droppedMeshOffset = 1.3 * pP.d.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (RP = this.heldItemScale) && void 0 !== RP ? RP : 1);
-         const fP = AP.f[PP];
-         fP.blockModelItem && (console.assert(void 0 !== fP.blockModel, `If blockModelItem is true blockModel must be defined: Failed for ${PP}`), this.modelDefault = {
+         super(ee, Qe), this.droppedMeshTypeScale = .8 * Ne.h.droppedBlockSize, this.droppedMeshOffset = 1.3 * Ne.h.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (je = this.heldItemScale) && void 0 !== je ? je : 1);
+         const Me = le.l[ee];
+         Me.blockModelItem && (console.assert(void 0 !== Me.blockModel, `If blockModelItem is true blockModel must be defined: Failed for ${ee}`), this.modelDefault = {
```

#### 910. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7612` → after: `L7409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7409) · [Before (L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7612)

```diff
-         }, this.modelSource = hP.c.getModel(this.modelDefault.name, BP.h.BLOCK)), this.type = "TwoDBlock"
+         }, this.modelSource = Ge.d.getModel(this.modelDefault.name, de.h.BLOCK)), this.type = "TwoDBlock"
```

#### 911. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7618` → after: `L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7415) · [Before (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7618)

```diff
-         super(PP, JP), this.droppedMeshTypeScale = .8 * pP.d.droppedBlockSize, this.droppedMeshOffset = 1.3 * pP.d.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (RP = this.heldItemScale) && void 0 !== RP ? RP : 1), this.type = "TwoDItem"
+         super(ee, Qe), this.droppedMeshTypeScale = .8 * Ne.h.droppedBlockSize, this.droppedMeshOffset = 1.3 * Ne.h.droppedBlockSize, this.bakeInScaling = 1 / 4 * (null !== (je = this.heldItemScale) && void 0 !== je ? je : 1), this.type = "TwoDItem"
```

#### 912. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7623` → after: `L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7420) · [Before (L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7623)

```diff
-         super(PP, JP), this.armourReduction = void 0, this.type = "TwoDArmour", this.armourReduction = nP.p[PP].armourReduction
+         super(ee, Qe), this.armourReduction = void 0, this.type = "TwoDArmour", this.armourReduction = ve.m[ee].armourReduction
```

#### 913. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7628` → after: `L7425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7425) · [Before (L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7628)

```diff
-       (0, qP.j)(), yJ.i.itemsClient = lR, yJ.i.blocksClient = wR, yJ.i.nonBlocksClient = IR
+       (0, Ie.i)(), wQ.k.itemsClient = Yj, wQ.k.blocksClient = rj, wQ.k.nonBlocksClient = oj
```

#### 914. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7637-L7642` → after: `L7434-L7439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7434-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7434-L7439) · [Before (L7637-L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7637-L7642)

```diff
-             super(PP, JP), this.gunType = void 0, this.fireRate = void 0, this.fireRateWithHeldTouch = void 0, this.equipDelay = void 0, this.shotPelletCount = void 0, this.msPerRound = void 0, this.cadenceMs = void 0, this.reloadTime = void 0, this.clipSize = void 0, this.reload … [truncated]
-             const lP = nP.p[PP];
-             this.gunType = lP.gunType, this.scopeType = lP.scopeType, this.fireRate = lP.fireRate, this.fireRateWithHeldTouch = lP.fireRateWithHeldTouch, this.equipDelay = lP.equipDelay, this.damage = lP.damage, this.shotPelletCount = lP.shotPelletCount, this.msPerRound = lP.msPe … [truncated]
-             const wP = (0, PJ.d)({
-                 name: `${PP}BulletMeshMaterial`,
-                 Rp: JP,
+             super(ee, Qe), this.gunType = void 0, this.fireRate = void 0, this.fireRateWithHeldTouch = void 0, this.equipDelay = void 0, this.shotPelletCount = void 0, this.msPerRound = void 0, this.cadenceMs = void 0, this.reloadTime = void 0, this.clipSize = void 0, this.reload … [truncated]
+             const Ye = ve.m[ee];
+             this.gunType = Ye.gunType, this.scopeType = Ye.scopeType, this.fireRate = Ye.fireRate, this.fireRateWithHeldTouch = Ye.fireRateWithHeldTouch, this.equipDelay = Ye.equipDelay, this.damage = Ye.damage, this.shotPelletCount = Ye.shotPelletCount, this.msPerRound = Ye.msPe … [truncated]
+             const re = (0, eQ.c)({
+                 name: `${ee}BulletMeshMaterial`,
+                 KN: Qe,
```

#### 915. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7651-L7653` → after: `L7448-L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7448-L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7448-L7450) · [Before (L7651-L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7651-L7653)

```diff
-                 og: IP
-               } = (0, yJ.h)();
-             this.bulletCasingMesh = (0, GJ.o)(IP, `${this.name}BulletCasingMesh`, (0, vJ.c)({
+                 CK: oe
+               } = (0, wQ.i)();
+             this.bulletCasingMesh = (0, nQ.q)(oe, `${this.name}BulletCasingMesh`, (0, AQ.d)({
```

#### 916. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7657-L7660` → after: `L7454-L7457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7454-L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7454-L7457) · [Before (L7657-L7660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7657-L7660)

```diff
-             })), this.bulletCasingMesh.material = wP, this.bulletCasingMesh.sp = !1;
-             const gP = (0, PJ.d)({
-               name: `${PP}BulletHitBillboard`,
-               Rp: JP,
+             })), this.bulletCasingMesh.material = re, this.bulletCasingMesh.AN = !1;
+             const Ke = (0, eQ.c)({
+               name: `${ee}BulletHitBillboard`,
+               KN: Qe,
```

#### 917. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7667` → after: `L7464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7464) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7667)

```diff
-             this.bulletHitBillboardPlane = (0, GJ.o)(IP, `${this.name}BulletHitBillboardPlane`, (0, vJ.h)({
+             this.bulletHitBillboardPlane = (0, nQ.q)(oe, `${this.name}BulletHitBillboardPlane`, (0, AQ.k)({
```

#### 918. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7670-L7673` → after: `L7467-L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7467-L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7467-L7470) · [Before (L7670-L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7670-L7673)

```diff
-             })), this.bulletHitBillboardPlane.sp = !1, this.bulletHitBillboardPlane.material = gP;
-             const jP = (0, PJ.d)({
-               name: `${PP}BulletMeshMaterial`,
-               Rp: JP,
+             })), this.bulletHitBillboardPlane.AN = !1, this.bulletHitBillboardPlane.material = Ke;
+             const ie = (0, eQ.c)({
+               name: `${ee}BulletMeshMaterial`,
+               KN: Qe,
```

#### 919. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7682` → after: `L7479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7479) · [Before (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7682)

```diff
-             this.movingBulletMesh = (0, GJ.o)(IP, `${this.name}MovingBulletMesh`, (0, vJ.c)({
+             this.movingBulletMesh = (0, nQ.q)(oe, `${this.name}MovingBulletMesh`, (0, AQ.d)({
```

#### 920. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7686` → after: `L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7483) · [Before (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7686)

```diff
-             })), this.movingBulletMesh.material = jP, this.movingBulletMesh.sp = !1, this.bakeInScaling = .19 * this.heldItemScale, this.droppedMeshTypeScale = .1, this.droppedMeshOffset = .5
+             })), this.movingBulletMesh.material = ie, this.movingBulletMesh.AN = !1, this.bakeInScaling = .19 * this.heldItemScale, this.droppedMeshTypeScale = .1, this.droppedMeshOffset = .5
```

#### 921. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7705` → after: `L7502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7502) · [Before (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7705)

```diff
-             super(PP, JP), this.harvests = void 0, this.multiplier = void 0, this.level = void 0, this.type = "TwoDTool", this.harvests = nP.p[PP].harvests, this.multiplier = nP.p[PP].multiplier, this.level = nP.p[PP].level
+             super(ee, Qe), this.harvests = void 0, this.multiplier = void 0, this.level = void 0, this.type = "TwoDTool", this.harvests = ve.m[ee].harvests, this.multiplier = ve.m[ee].multiplier, this.level = ve.m[ee].level
```

#### 922. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7712-L7713` → after: `L7509-L7510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7509-L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7509-L7510) · [Before (L7712-L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7712-L7713)

```diff
-             super(PP, JP), this._armourTint = void 0, this.type = "GrayscaleTwoDArmour", this._armourTint = null !== (RP = (0, TP.f)(PP)) && void 0 !== RP ? RP : [255, 255, 255];
-             const AP = `Wood ${(0,HP.Kb)(PP)}`;
+             super(ee, Qe), this._armourTint = void 0, this.type = "GrayscaleTwoDArmour", this._armourTint = null !== (je = (0, he.h)(ee)) && void 0 !== je ? je : [255, 255, 255];
+             const le = `Wood ${(0,pe.Jb)(ee)}`;
```

#### 923. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7715-L7716` → after: `L7512-L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7512-L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7512-L7513) · [Before (L7715-L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7715-L7716)

```diff
-               type: BP.l.HTTP,
-               url: this.isCustom ? `${QP.clientSideServerUrls.staticUrl}/models/${(0,HP.ec)((0,zJ.c)().gameNameWithVariation)}/${AP}.glb` : `${QP.clientSideServerUrls.staticUrl}/models/${AP}.glb`
+               type: de.n.HTTP,
+               url: this.isCustom ? `${ke.clientSideServerUrls.staticUrl}/models/${(0,pe.dc)((0,fQ.d)().gameNameWithVariation)}/${le}.glb` : `${ke.clientSideServerUrls.staticUrl}/models/${le}.glb`
```

#### 924. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7722` → after: `L7519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7519) · [Before (L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7722)

```diff
-               Rp: JP
+               KN: Qe
```

#### 925. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7726-L7727` → after: `L7523-L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7523-L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7523-L7524) · [Before (L7726-L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7726-L7727)

```diff
-             } = iP.d;
-             return (0, PJ.d)({
+             } = te.b;
+             return (0, eQ.c)({
```

#### 926. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7729` → after: `L7526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7526) · [Before (L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7729)

```diff
-               Rp: JP,
+               KN: Qe,
```

#### 927. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7733` → after: `L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7530) · [Before (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7733)

```diff
-                   url: nJ[(0, HP.Kb)(PP)],
+                   url: vQ[(0, pe.Jb)(ee)],
```

#### 928. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7736` → after: `L7533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7533) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7736)

```diff
-                   samplingMode: jJ.d.nearestNearestMipLinear,
+                   samplingMode: iQ.h.nearestNearestMipLinear,
```

#### 929. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7738-L7739` → after: `L7535-L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7535-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7535-L7536) · [Before (L7738-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7738-L7739)

```diff
-                     wrapU: jJ.b.clamp,
-                     wrapV: jJ.b.clamp
+                     wrapU: iQ.c.clamp,
+                     wrapV: iQ.c.clamp
```

#### 930. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7747` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7544) · [Before (L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7747)

```diff
-                 (0, IJ.s)(PP, bP.c, {
+                 (0, oQ.p)(ee, Ve.e, {
```

#### 931. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7754` → after: `L7551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7551) · [Before (L7754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7754)

```diff
-             super._registerSourceMeshBuffers(PP), PP.VV("aArmourTint", 4), PP.VV("aAtlasIdx1", 1), PP.sE.aArmourTint = (0, XP.j)(...this._armourTint, 0), PP.sE.aAtlasIdx1 = 0
+             super._registerSourceMeshBuffers(ee), ee.VV("aArmourTint", 4), ee.VV("aAtlasIdx1", 1), ee.eZ.aArmourTint = (0, Ue.m)(...this._armourTint, 0), ee.eZ.aAtlasIdx1 = 0
```

#### 932. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7765` → after: `L7562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7562) · [Before (L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7765)

```diff
-             const AP = (0, yJ.h)().og.aU,
+             const le = (0, wQ.i)().CK.XE,
```

#### 933. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7786` → after: `L7583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7583) · [Before (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7786)

```diff
-       if (PP in AP.f) {
+       if (ee in le.l) {
```

#### 934. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7788-L7789` → after: `L7585-L7586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7585-L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7585-L7586) · [Before (L7788-L7789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7788-L7789)

```diff
-         const fP = null === (SP = AP.f[PP].model) || void 0 === SP ? void 0 : SP.split("|")[0];
-         sP = AP.f[PP].model || AP.f[PP].twoDBlockItem ? gR[fP] ? new gR[fP](PP, RP) : new fR(PP, RP) : new JR(PP, RP), wR[PP] = sP, wR[JP] = sP
+         const Me = null === (Re = le.l[ee].model) || void 0 === Re ? void 0 : Re.split("|")[0];
+         ae = le.l[ee].model || le.l[ee].twoDBlockItem ? Kj[Me] ? new Kj[Me](ee, je) : new Mj(ee, je) : new Qj(ee, je), rj[ee] = ae, rj[Qe] = ae
```

#### 935. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7794` → after: `L7591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7591) · [Before (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7794)

```diff
-   42084: (PP, JP, RP) => {
+   42014: (ee, Qe, je) => {
```

#### 936. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7798` → after: `L7595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7595) · [Before (L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7798)

```diff
-       f: () => xP
+       h: () => Pe
```

#### 937. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7800-L7804` → after: `L7597-L7601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7597-L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7597-L7601) · [Before (L7800-L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7800-L7804)

```diff
-     var AP = RP(40965),
-       fP = RP(41252),
-       sP = RP(41827),
-       SP = RP(41397),
-       GP = RP(41074);
+     var le = je(40907),
+       Me = je(41208),
+       ae = je(41784),
+       Re = je(41346),
+       ne = je(41029);
```

#### 938. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7807` → after: `L7604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7604) · [Before (L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7807)

```diff
-         this.modelUrl = PP, this.container = JP, this.adoptedNodes = RP, this.Rp = AP
+         this.modelUrl = ee, this.container = Qe, this.adoptedNodes = je, this.KN = le
```

#### 939. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7812` → after: `L7609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7609) · [Before (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7812)

```diff
-         if (!fP) throw new Error(`Could not find root node in model: ${AP}`);
+         if (!Me) throw new Error(`Could not find root node in model: ${le}`);
```

#### 940. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7814` → after: `L7611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7611) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7814)

```diff
-         fP.rg.set(-fP.rg.x, fP.rg.y, fP.rg.z), gP(fP, sP);
+         Me.JK.set(-Me.JK.x, Me.JK.y, Me.JK.z), Ke(Me, ae);
```

#### 941. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7824` → after: `L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7621) · [Before (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7824)

```diff
-         return sP.rg.set(-sP.rg.x, sP.rg.y, sP.rg.z), {
+         return ae.JK.set(-ae.JK.x, ae.JK.y, ae.JK.z), {
```

#### 942. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7835` → after: `L7632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7632) · [Before (L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7835)

```diff
-         if (0 === AP.length) return void console.warn(`Mesh "${RP}" not found in model: ${this.modelUrl}`);
+         if (0 === le.length) return void console.warn(`Mesh "${je}" not found in model: ${this.modelUrl}`);
```

#### 943. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7837` → after: `L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7634) · [Before (L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7837)

```diff
-         if (!fP) throw new Error(`Could not merge the meshes named ${RP} in model: ${this.modelUrl}`);
+         if (!Me) throw new Error(`Could not merge the meshes named ${je} in model: ${this.modelUrl}`);
```

#### 944. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7851` → after: `L7648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7648) · [Before (L7851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7851)

```diff
-             const PP = jP(RP, sP, this.Rp),
+             const ee = ie(je, ae, this.KN),
```

#### 945. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7856` → after: `L7653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7653) · [Before (L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7856)

```diff
-         else console.warn(`Node "${RP}" not found in model: ${this.modelUrl}`)
+         else console.warn(`Node "${je}" not found in model: ${this.modelUrl}`)
```

#### 946. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7866` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7663) · [Before (L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7866)

```diff
-             const PP = "string" === typeof GP ? GP : GP.nodeName;
+             const ee = "string" === typeof ne ? ne : ne.nodeName;
```

#### 947. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7872` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7669) · [Before (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7872)

```diff
-         if (0 === wP.length) return void console.warn(`No descendant meshes under "${AP}" to merge in model: ${this.modelUrl}`);
+         if (0 === re.length) return void console.warn(`No descendant meshes under "${le}" to merge in model: ${this.modelUrl}`);
```

#### 948. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7886` → after: `L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7683) · [Before (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7886)

```diff
-         if (!zP) return void console.warn(`Merge failed for "${AP}" in model: ${this.modelUrl}`);
+         if (!fe) return void console.warn(`Merge failed for "${le}" in model: ${this.modelUrl}`);
```

#### 949. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7892-L7893` → after: `L7689-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7689-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7689-L7690) · [Before (L7892-L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7892-L7893)

```diff
-           of jP) null === vP || vP.qm() || (vP.computeWorldMatrix(!0), yP(GP, vP), IP(GP, pP.multiply(vP.getWorldMatrix().clone().invert())));
-         zP.name = fP, (0, GP.z)(zP, (() => {
+           of ie) null === Ae || Ae.mq() || (Ae.computeWorldMatrix(!0), we(ne, Ae), oe(ne, Ne.multiply(Ae.getWorldMatrix().clone().invert())));
+         fe.name = Me, (0, ne.v)(fe, (() => {
```

#### 950. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7902` → after: `L7699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7699) · [Before (L7902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7902)

```diff
-         return null !== (JP = null !== (RP = this.container.transformNodes.find((JP => JP.name === PP))) && void 0 !== RP ? RP : this.container.meshes.find((JP => JP.name === PP))) && void 0 !== JP ? JP : null
+         return null !== (Qe = null !== (je = this.container.transformNodes.find((Qe => Qe.name === ee))) && void 0 !== je ? je : this.container.meshes.find((Qe => Qe.name === ee))) && void 0 !== Qe ? Qe : null
```

#### 951. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7911` → after: `L7708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7708) · [Before (L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7911)

```diff
-         for (const JP of [...PP]) JP.qm() || this.adoptedNodes.has(JP) || JP.dispose()
+         for (const Qe of [...ee]) Qe.mq() || this.adoptedNodes.has(Qe) || Qe.dispose()
```

#### 952. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7920` → after: `L7717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7717) · [Before (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7920)

```diff
-       const RP = new AP.Cy,
+       const je = new le.Qf,
```

#### 953. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7922-L7923` → after: `L7719-L7720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7719-L7720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7719-L7720) · [Before (L7922-L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7922-L7923)

```diff
-         sP = new AP.Cy;
-       JP.decompose(sP, fP, RP), PP.position = RP, PP.rotationQuaternion = fP, PP.rg = sP
+         ae = new le.Qf;
+       Qe.decompose(ae, Me, je), ee.position = je, ee.rotationQuaternion = Me, ee.JK = ae
```

#### 954. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7928` → after: `L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7725) · [Before (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7928)

```diff
-       JP.position = PP.position.clone(), RP ? JP.rotationQuaternion = new AP.Quaternion(RP.x, RP.y, RP.z, RP.w) : JP.rotation = PP.rotation.clone(), JP.rg = PP.rg.clone()
+       Qe.position = ee.position.clone(), je ? Qe.rotationQuaternion = new le.Quaternion(je.x, je.y, je.z, je.w) : Qe.rotation = ee.rotation.clone(), Qe.JK = ee.JK.clone()
```

#### 955. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7932` → after: `L7729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7729) · [Before (L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7932)

```diff
-       return (0, fP.f)(JP) ? (0, sP.q)(JP.og, PP) : new((0, SP.c)().TransformNode)(PP, RP)
+       return (0, Me.h)(Qe) ? (0, ae.s)(Qe.CK, ee) : new((0, Re.e)().TransformNode)(ee, je)
```

#### 956. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7936` → after: `L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7733) · [Before (L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7936)

```diff
-       return (0, fP.f)(PP[0]) ? (0, sP.m)(PP, !1) : (0, GP.B)(PP)
+       return (0, Me.h)(ee[0]) ? (0, ae.n)(ee, !1) : (0, ne.w)(ee)
```

#### 957. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7944` → after: `L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7741) · [Before (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7944)

```diff
-       return ["Mesh", "LiteMesh"].includes(PP.getClassName()) && PP.getTotalVertices() > 0 ? PP : null
+       return ["Mesh", "LiteMesh"].includes(ee.getClassName()) && ee.getTotalVertices() > 0 ? ee : null
```

#### 958. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7964` → after: `L7761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7761) · [Before (L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7964)

```diff
-   41847: (PP, JP, RP) => {
+   41802: (ee, Qe, je) => {
```

#### 959. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7966-L7969` → after: `L7763-L7765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7763-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7763-L7765) · [Before (L7966-L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7966-L7969)

```diff
-       b: () => DP,
-       c: () => rP,
-       d: () => iP,
-       g: () => XP,
+       C: () => Le,
+       F: () => Ge,
+       e: () => Se,
```

#### 960. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7974-L7975` → after: `L7769-L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7769-L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7769-L7772) · [Before (L7974-L7975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7974-L7975)

```diff
-       s: () => OP,
-       u: () => hP
+       r: () => ye,
+       u: () => ge,
+       x: () => Je,
+       y: () => We
```

#### 961. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7977` → after: `L7774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7774) · [Before (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7977)

```diff
-     var AP = RP(3587),
+     var le = je(3600),
```

#### 962. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7979-L7983` → after: `L7776-L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7776-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7776-L7780) · [Before (L7979-L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7979-L7983)

```diff
-       sP = RP(898),
-       SP = RP(795),
-       GP = RP(2356),
-       lP = RP(5319),
-       wP = RP(467),
+       ae = je(862),
+       Re = je(767),
+       ne = je(2311),
+       Ye = je(5312),
+       re = je(458),
```

#### 963. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7985-L7990` → after: `L7782-L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7782-L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7782-L7787) · [Before (L7985-L7990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7985-L7990)

```diff
-       gP = RP(3016),
-       jP = RP(41791),
-       vP = RP(41139),
-       yP = RP(40965),
-       zP = RP(766),
-       pP = RP(41856);
+       Ke = je(2981),
+       ie = je(41745),
+       Ae = je(41099),
+       we = je(40907),
+       fe = je(735),
+       Ne = je(41804);
```

#### 964. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7994` → after: `L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7791) · [Before (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7994)

```diff
-       ZP = (0, lP.g)("square_particle"),
+       ce = (0, Ye.f)("square_particle"),
```

#### 965. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7998-L8000` → after: `L7795-L7797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7795-L7797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7795-L7797) · [Before (L7998-L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L7998-L8000)

```diff
-         this.pSystem = void 0, this.startedSystem = !1, this.mj = void 0, this.boxWidth = .8, this.currentRampColoursBlockId = void 0, this.mj = PP;
-         const JP = PP.og.QV("breakingParticles", 430);
-         this.pSystem = JP, JP.texture = (0, vP.n)(PP.og.YM(), ZP), JP.blendMode = AP.g.Standard, this.pSystem.addColorGradient(1, (0, jP.j)(255, 255, 255, nP), (0, jP.j)(255, 255, 255, 1)), this.pSystem.useRampGradients = !0, this.pSystem.addColorRemapGradient(0, nP, 1), this.pSy … [truncated]
+         this.pSystem = void 0, this.startedSystem = !1, this.xi = void 0, this.boxWidth = .8, this.currentRampColoursBlockId = void 0, this.xi = ee;
+         const Qe = ee.CK.JV("breakingParticles", 430);
+         this.pSystem = Qe, Qe.texture = (0, Ae.t)(ee.CK.yE(), ce), Qe.blendMode = le.e.Standard, this.pSystem.addColorGradient(1, (0, ie.m)(255, 255, 255, ve), (0, ie.m)(255, 255, 255, 1)), this.pSystem.useRampGradients = !0, this.pSystem.addColorRemapGradient(0, ve, 1), this.pSy … [truncated]
```

#### 966. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8003-L8004` → after: `L7800-L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7800-L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7800-L7801) · [Before (L8003-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8003-L8004)

```diff
-         if (!PP || null === this.mj.GfP) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
-         const JP = this.mj.GfP,
+         if (!ee || null === this.xi.Vle) return void(this.startedSystem && (this.pSystem.stop(), this.startedSystem = !1));
+         const Qe = this.xi.Vle,
```

#### 967. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8008-L8009` → after: `L7805-L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7805-L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7805-L7806) · [Before (L8008-L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8008-L8009)

```diff
-           } = (0, pP.e)(JP.position, fP.f[JP.BJP].Tp, 0, this.boxWidth);
-         (0, jP.n)(this.pSystem, RP, AP), this.updateParticleSystemColour();
+           } = (0, Ne.b)(Qe.position, Me.l[Qe.kQe].BN, 0, this.boxWidth);
+         (0, ie.p)(this.pSystem, je, le), this.updateParticleSystemColour();
```

#### 968. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8012` → after: `L7809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7809) · [Before (L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8012)

```diff
-         sP.x = this.mj.GfP.normal[0] + 1, sP.y = this.mj.GfP.normal[1] + 1, sP.z = this.mj.GfP.normal[2] + 1, SP.x = this.mj.GfP.normal[0] - 1, SP.y = this.mj.GfP.normal[1] - 1, SP.z = this.mj.GfP.normal[2] - 1, 0 !== this.mj.GfP.normal[0] ? (sP.x = this.mj.GfP.normal[0], SP.x =  … [truncated]
+         ae.x = this.xi.Vle.normal[0] + 1, ae.y = this.xi.Vle.normal[1] + 1, ae.z = this.xi.Vle.normal[2] + 1, Re.x = this.xi.Vle.normal[0] - 1, Re.y = this.xi.Vle.normal[1] - 1, Re.z = this.xi.Vle.normal[2] - 1, 0 !== this.xi.Vle.normal[0] ? (ae.x = this.xi.Vle.normal[0], Re.x =  … [truncated]
```

#### 969. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8015` → after: `L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7812) · [Before (L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8015)

```diff
-         const PP = this.mj.JH(this.mj.GfP.position);
+         const ee = this.xi.Dp(this.xi.Vle.position);
```

#### 970. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8017` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7814) · [Before (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8017)

```diff
-         const JP = DP.getUniqueColoursForParticleSystem(this.mj.GfP.position);
+         const Qe = Se.getUniqueColoursForParticleSystem(this.xi.Vle.position);
```

#### 971. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8027` → after: `L7824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7824) · [Before (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8027)

```diff
-         PP.addRampGradient(0, (0, jP.d)(AP));
+         ee.addRampGradient(0, (0, ie.g)(le));
```

#### 972. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8031` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7828) · [Before (L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8031)

```diff
-           PP.addRampGradient(sP / JP.length - 1e-4, (0, jP.d)(RP)), PP.addRampGradient(sP / JP.length, (0, jP.d)(AP))
+           ee.addRampGradient(ae / Qe.length - 1e-4, (0, ie.g)(je)), ee.addRampGradient(ae / Qe.length, (0, ie.g)(le))
```

#### 973. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8034` → after: `L7831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7831) · [Before (L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8034)

```diff
-         PP.addRampGradient(1, (0, jP.d)(fP))
+         ee.addRampGradient(1, (0, ie.g)(Me))
```

#### 974. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8037-L8039` → after: `L7834-L7836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7834-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7834-L7836) · [Before (L8037-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8037-L8039)

```diff
-         const JP = (0, gP.h)().JH(PP);
-         if (0 !== JP) return lP.c.getAverageColours((0, gP.d)().getMetaInfo(JP).rootName);
-         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(PP)}`).stack)
+         const Qe = (0, Ke.i)().Dp(ee);
+         if (0 !== Qe) return Ye.d.getAverageColours((0, Ke.e)().getMetaInfo(Qe).rootName);
+         console.error(new Error(`getPosColourForParticleSystem called on air block ${JSON.stringify(ee)}`).stack)
```

#### 975. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8042` → after: `L7839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7839) · [Before (L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8042)

```diff
-     const TP = (0, lP.g)("generic_2");
+     const he = (0, Ye.f)("generic_2");
```

#### 976. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8044` → after: `L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7841) · [Before (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8044)

```diff
-     const aP = (0, lP.g)("critical_hit");
+     const Fe = (0, Ye.f)("critical_hit");
```

#### 977. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8048-L8053` → after: `L7845-L7850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7845-L7850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7845-L7850) · [Before (L8048-L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8048-L8053)

```diff
-       const JP = PP.og.QV("sprintParticles", 50);
-       JP.texture = (0, vP.n)(PP.og.YM(), TP), JP.blendMode = AP.g.Standard, JP.addColorGradient(0, (0, jP.j)(213, 237, 255, 1), (0, jP.j)(109, 170, 238, 1)), JP.addColorGradient(.2, (0, jP.j)(213, 237, 255, 1), (0, jP.j)(109, 170, 238, 1)), JP.addColorGradient(1, (0, jP.j)(213, 2 … [truncated]
-       JP.minLifeTime = .2, JP.maxLifeTime = .4, JP.minEmitPower = 30, JP.maxEmitPower = 50, JP.emitRate = 5, JP.gravity = new yP.Cy(0, -100, 0), JP.minSize = .15, JP.maxSize = .3, JP.addVelocityGradient(0, .075, .15), JP.addVelocityGradient(1, .075, .15), (0, jP.s)(PP, JP), JP.cr … [truncated]
-       const RP = PP.og.QV("xs", 50);
-       RP.texture = (0, vP.n)(PP.og.YM(), aP), RP.blendMode = AP.g.Standard, RP.addColorGradient(0, (0, jP.j)(255, 167, 0, 1), (0, jP.j)(255, 103, 0, 1)), RP.addColorGradient(.2, (0, jP.j)(255, 167, 0, 1), (0, jP.j)(255, 103, 0, 1)), RP.addColorGradient(1, (0, jP.j)(255, 167, 0, 0 … [truncated]
-       RP.minLifeTime = .15, RP.maxLifeTime = .3, RP.minEmitPower = 30, RP.maxEmitPower = 50, RP.emitRate = 5, RP.gravity = new yP.Cy(0, -100, 0), RP.minSize = .15, RP.maxSize = .3, RP.addVelocityGradient(0, .075, .15), RP.addVelocityGradient(1, .075, .15), (0, jP.s)(PP, RP), RP.c … [truncated]
+       const Qe = ee.CK.JV("sprintParticles", 50);
+       Qe.texture = (0, Ae.t)(ee.CK.yE(), he), Qe.blendMode = le.e.Standard, Qe.addColorGradient(0, (0, ie.m)(213, 237, 255, 1), (0, ie.m)(109, 170, 238, 1)), Qe.addColorGradient(.2, (0, ie.m)(213, 237, 255, 1), (0, ie.m)(109, 170, 238, 1)), Qe.addColorGradient(1, (0, ie.m)(213, 2 … [truncated]
+       Qe.minLifeTime = .2, Qe.maxLifeTime = .4, Qe.minEmitPower = 30, Qe.maxEmitPower = 50, Qe.emitRate = 5, Qe.gravity = new we.Qf(0, -100, 0), Qe.minSize = .15, Qe.maxSize = .3, Qe.addVelocityGradient(0, .075, .15), Qe.addVelocityGradient(1, .075, .15), (0, ie.w)(ee, Qe), Qe.cr … [truncated]
+       const je = ee.CK.JV("wa", 50);
+       je.texture = (0, Ae.t)(ee.CK.yE(), Fe), je.blendMode = le.e.Standard, je.addColorGradient(0, (0, ie.m)(255, 167, 0, 1), (0, ie.m)(255, 103, 0, 1)), je.addColorGradient(.2, (0, ie.m)(255, 167, 0, 1), (0, ie.m)(255, 103, 0, 1)), je.addColorGradient(1, (0, ie.m)(255, 167, 0, 0 … [truncated]
+       je.minLifeTime = .15, je.maxLifeTime = .3, je.minEmitPower = 30, je.maxEmitPower = 50, je.emitRate = 5, je.gravity = new we.Qf(0, -100, 0), je.minSize = .15, je.maxSize = .3, je.addVelocityGradient(0, .075, .15), je.addVelocityGradient(1, .075, .15), (0, ie.w)(ee, je), je.c … [truncated]
```

#### 978. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8075` → after: `L7872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7872) · [Before (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8075)

```diff
-         blendMode: AP.g.Standard
+         blendMode: le.e.Standard
```

#### 979. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8112` → after: `L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7909) · [Before (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8112)

```diff
-         blendMode: AP.g.Standard
+         blendMode: le.e.Standard
```

#### 980. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8149` → after: `L7946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7946) · [Before (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8149)

```diff
-         blendMode: AP.g.Standard
+         blendMode: le.e.Standard
```

#### 981. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8154` → after: `L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7951) · [Before (L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8154)

```diff
-         this.pSystem = PP, this.maxLifetimeSecs = JP, this.stopTimeout = null, this.started = !1, this.stopAt = 0, this.Yy = !1, PP.manualEmitCount = 0
+         this.pSystem = ee, this.maxLifetimeSecs = Qe, this.stopTimeout = null, this.started = !1, this.stopAt = 0, this.sw = !1, ee.manualEmitCount = 0
```

#### 982. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8157` → after: `L7954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7954) · [Before (L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8157)

```diff
-         this.Yy || (this.pSystem.manualEmitCount = PP, this.started || (this.pSystem.start(), this.started = !0), this.stopAt = performance.now() + 1e3 * this.maxLifetimeSecs, null === this.stopTimeout && this.scheduleStop(1e3 * this.maxLifetimeSecs))
+         this.sw || (this.pSystem.manualEmitCount = ee, this.started || (this.pSystem.start(), this.started = !0), this.stopAt = performance.now() + 1e3 * this.maxLifetimeSecs, null === this.stopTimeout && this.scheduleStop(1e3 * this.maxLifetimeSecs))
```

#### 983. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8160` → after: `L7957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7957) · [Before (L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8160)

```diff
-         this.Yy = !0, null !== this.stopTimeout && (clearTimeout(this.stopTimeout), this.stopTimeout = null), this.pSystem.dispose()
+         this.sw = !0, null !== this.stopTimeout && (clearTimeout(this.stopTimeout), this.stopTimeout = null), this.pSystem.dispose()
```

#### 984. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8172` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7969) · [Before (L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8172)

```diff
-       (0, jP.s)(PP, JP.pSystem), (0, jP.q)(JP.pSystem, RP), JP.emitAmount(AP)
+       (0, ie.w)(ee, Qe.pSystem), (0, ie.s)(Qe.pSystem, je), Qe.emitAmount(le)
```

#### 985. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8174` → after: `L7971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7971) · [Before (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8174)

```diff
-     const oP = (0, fP.h)("Fat Brown Mushroom");
+     const qe = (0, Me.p)("Fat Brown Mushroom");
```

#### 986. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8178` → after: `L7975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7975) · [Before (L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8178)

```diff
-       cP(PP, JP === oP ? SP.d.BounceBrownMushroom : SP.d.BounceRedMushroom, RP)
+       We(ee, Qe === qe ? Re.f.BounceBrownMushroom : Re.f.BounceRedMushroom, je)
```

#### 987. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8182` → after: `L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7979) · [Before (L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8182)

```diff
-       const AP = JP === SP.d.Bunnyhop || JP === SP.d.JumpPad;
+       const le = Qe === Re.f.Bunnyhop || Qe === Re.f.JumpPad;
```

#### 988. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8184-L8185` → after: `L7981-L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7981-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7981-L7982) · [Before (L8184-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8184-L8185)

```diff
-       JP === SP.d.Bunnyhop ? (fP = [213, 237, 255], GP = [109, 170, 238]) : JP === SP.d.BounceRedMushroom ? (fP = [196, 63, 63], GP = [148, 53, 53]) : JP === SP.d.BounceBrownMushroom ? (fP = [186, 132, 91], GP = [153, 107, 72]) : JP === SP.d.BunnyhopBounce ? (fP = [217, 170, 2],  … [truncated]
-       const lP = PP.pY.YH(PP.gM);
+       Qe === Re.f.Bunnyhop ? (Me = [213, 237, 255], ne = [109, 170, 238]) : Qe === Re.f.BounceRedMushroom ? (Me = [196, 63, 63], ne = [148, 53, 53]) : Qe === Re.f.BounceBrownMushroom ? (Me = [186, 132, 91], ne = [153, 107, 72]) : Qe === Re.f.BunnyhopBounce ? (Me = [217, 170, 2],  … [truncated]
+       const Ye = ee.qL.nG(ee.TE);
```

#### 989. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8188` → after: `L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7985) · [Before (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8188)

```diff
-         const PP = 1 === RP[1] ? sP.d.nx - .4 : 0;
+         const ee = 1 === je[1] ? ae.h.hP - .4 : 0;
```

#### 990. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8196` → after: `L7993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L7993) · [Before (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8196)

```diff
-       const gP = AP ? WP : mP;
+       const Ke = le ? Be : ze;
```

#### 991. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8217` → after: `L8014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8014) · [Before (L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8217)

```diff
-         this.mj = PP, this.cfg = RP, this.pool = [], this.currentIndex = 0;
+         this.xi = ee, this.cfg = je, this.pool = [], this.currentIndex = 0;
```

#### 992. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8228` → after: `L8025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8025) · [Before (L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8228)

```diff
-         const yP = this.mj.camera.YH();
+         const we = this.xi.camera.nG();
```

#### 993. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8230` → after: `L8027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8027) · [Before (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8230)

```diff
-         const zP = null !== (RP = JP.hideDist) && void 0 !== RP ? RP : this.cfg.hideDist;
+         const fe = null !== (je = Qe.hideDist) && void 0 !== je ? je : this.cfg.hideDist;
```

#### 994. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8235` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8032) · [Before (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8235)

```diff
-         (0, jP.n)(ZP, LP, HP), ZP.minEmitPower = null !== (AP = JP.minEmitPower) && void 0 !== AP ? AP : ZP.minEmitPower, ZP.maxEmitPower = null !== (fP = JP.maxEmitPower) && void 0 !== fP ? fP : ZP.maxEmitPower, ZP.minSize = null !== (sP = JP.minSize) && void 0 !== sP ? sP : ZP. … [truncated]
+         (0, ie.p)(ce, me, pe), ce.minEmitPower = null !== (le = Qe.minEmitPower) && void 0 !== le ? le : ce.minEmitPower, ce.maxEmitPower = null !== (Me = Qe.maxEmitPower) && void 0 !== Me ? Me : ce.maxEmitPower, ce.minSize = null !== (ae = Qe.minSize) && void 0 !== ae ? ae : ce. … [truncated]
```

#### 995. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8239-L8241` → after: `L8036-L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8036-L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8036-L8038) · [Before (L8239-L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8239-L8241)

```diff
-           RP = this.mj.og.QV(`particlePool_${PP}`, 50),
-           AP = JP.texture.includes("/") ? JP.texture : (0, lP.g)(JP.texture);
-         RP.texture = (0, vP.n)(this.mj.og.YM(), AP), RP.blendMode = JP.blendMode, RP.minLifeTime = JP.minLifeTime, RP.maxLifeTime = JP.maxLifeTime, RP.minEmitPower = JP.minEmitPower, RP.maxEmitPower = JP.maxEmitPower, RP.minSize = JP.minSize, RP.maxSize = JP.maxSize, RP.gravity = … [truncated]
+           je = this.xi.CK.JV(`particlePool_${ee}`, 50),
+           le = Qe.texture.includes("/") ? Qe.texture : (0, Ye.f)(Qe.texture);
+         je.texture = (0, Ae.t)(this.xi.CK.yE(), le), je.blendMode = Qe.blendMode, je.minLifeTime = Qe.minLifeTime, je.maxLifeTime = Qe.maxLifeTime, je.minEmitPower = Qe.minEmitPower, je.maxEmitPower = Qe.maxEmitPower, je.minSize = Qe.minSize, je.maxSize = Qe.maxSize, je.gravity = … [truncated]
```

#### 996. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8243` → after: `L8040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8040) · [Before (L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8243)

```diff
-         this.applyColorGradients(RP, JP.colorGradients), (0, jP.s)(this.mj, RP), RP.createBoxEmitter(new yP.Cy(Math.min(JP.dir1[0], JP.dir2[0]), Math.min(JP.dir1[1], JP.dir2[1]), Math.min(JP.dir1[2], JP.dir2[2])), new yP.Cy(Math.max(JP.dir1[0], JP.dir2[0]), Math.max(JP.dir1[1], J … [truncated]
+         this.applyColorGradients(je, Qe.colorGradients), (0, ie.w)(this.xi, je), je.createBoxEmitter(new we.Qf(Math.min(Qe.dir1[0], Qe.dir2[0]), Math.min(Qe.dir1[1], Qe.dir2[1]), Math.min(Qe.dir1[2], Qe.dir2[2])), new we.Qf(Math.max(Qe.dir1[0], Qe.dir2[0]), Math.max(Qe.dir1[1], Q … [truncated]
```

#### 997. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8253` → after: `L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8050) · [Before (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8253)

```diff
-             const JP = (0, jP.j)(sP.color[0], sP.color[1], sP.color[2], 1);
+             const Qe = (0, ie.m)(ae.color[0], ae.color[1], ae.color[2], 1);
```

#### 998. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8257-L8258` → after: `L8054-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8054-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8054-L8055) · [Before (L8257-L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8257-L8258)

```diff
-             const JP = (0, jP.j)(sP.minColor[0], sP.minColor[1], sP.minColor[2], null !== (AP = sP.minColor[3]) && void 0 !== AP ? AP : 1),
-               RP = (0, jP.j)(sP.maxColor[0], sP.maxColor[1], sP.maxColor[2], null !== (fP = sP.maxColor[3]) && void 0 !== fP ? fP : 1);
+             const Qe = (0, ie.m)(ae.minColor[0], ae.minColor[1], ae.minColor[2], null !== (le = ae.minColor[3]) && void 0 !== le ? le : 1),
+               je = (0, ie.m)(ae.maxColor[0], ae.maxColor[1], ae.maxColor[2], null !== (Me = ae.maxColor[3]) && void 0 !== Me ? Me : 1);
```

#### 999. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8265` → after: `L8062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8062) · [Before (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8265)

```diff
-       if (!(0, zP.J)(JP.hideDist)) {
+       if (!(0, fe.F)(Qe.hideDist)) {
```

#### 1000. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8268` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8065) · [Before (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8268)

```diff
-         const AP = PP.pY.YH(PP.gM),
+         const le = ee.qL.nG(ee.TE),
```

#### 1001. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8275` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8072) · [Before (L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8275)

```diff
-   41732: (PP, JP, RP) => {
+   41659: (ee, Qe, je) => {
```

#### 1002. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8277` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8074) · [Before (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8277)

```diff
-       d: () => pP
+       e: () => Ne
```

#### 1003. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8279-L8290` → after: `L8076-L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8076-L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8076-L8087) · [Before (L8279-L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8279-L8290)

```diff
-     var AP = RP(41131),
-       fP = RP(41755),
-       sP = RP(41777),
-       SP = RP(41229),
-       GP = RP(41763),
-       lP = RP(41785),
-       wP = RP(5319),
-       IP = RP(41742),
-       gP = RP(41736),
-       jP = RP(41207),
-       vP = RP(41117),
-       yP = RP(3016);
+     var le = je(41087),
+       Me = je(41687),
+       ae = je(41717),
+       Re = je(41183),
+       ne = je(41696),
+       Ye = je(41725),
+       re = je(5312),
+       oe = je(41677),
+       Ke = je(41668),
+       ie = je(41170),
+       Ae = je(41080),
+       we = je(2981);
```

#### 1004. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8301-L8302` → after: `L8098-L8099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8098-L8099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8098-L8099) · [Before (L8301-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8301-L8302)

```diff
-           ambientLevel: gP.d.ambient,
-           diffuseLevel: gP.d.diffuse
+           ambientLevel: Ke.b.ambient,
+           diffuseLevel: Ke.b.diffuse
```

#### 1005. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8323` → after: `L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8120) · [Before (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8323)

```diff
-           alpha: IP.n
+           alpha: oe.h
```

#### 1006. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8340-L8342` → after: `L8137-L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8137-L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8137-L8139) · [Before (L8340-L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8340-L8342)

```diff
-         } = (0, vP.d)({
-           name: `${nP}${gP}`,
-           Rp: JP,
+         } = (0, Ae.c)({
+           name: `${ve}${Ke}`,
+           KN: Qe,
```

#### 1007. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8345-L8347` → after: `L8142-L8144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8142-L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8142-L8144) · [Before (L8345-L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8345-L8347)

```diff
-         zP && (0, AP.N)(DP);
-         const hP = wP.c.getBlockAtlasArr().map((PP => (0, fP.g)(PP, JP, RP)));
-         if ((0, vP.p)(TP, {
+         fe && (0, le.J)(Se);
+         const Ge = re.d.getBlockAtlasArr().map((ee => (0, Me.g)(ee, Qe, je)));
+         if ((0, Ae.m)(he, {
```

#### 1008. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8349` → after: `L8146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8146) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8349)

```diff
-               transparencyMode: AP.q.alphaTest,
+               transparencyMode: le.o.alphaTest,
```

#### 1009. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8363` → after: `L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8160) · [Before (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8363)

```diff
-               transparencyMode: AP.q.alphaBlend
+               transparencyMode: le.o.alphaBlend
```

#### 1010. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8365` → after: `L8162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8162) · [Before (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8365)

```diff
-           }), pP && (0, SP.b)(DP, (0, yP.h)().og), xP && (0, jP.e)(DP, !0), hP.length > 0) {
+           }), Ne && (0, Re.b)(Se, (0, we.i)().CK), Pe && (0, ie.c)(Se, !0), Ge.length > 0) {
```

#### 1011. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8367-L8369` → after: `L8164-L8166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8164-L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8164-L8166) · [Before (L8367-L8369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8367-L8369)

```diff
-             urls: wP.c.getBlockAtlasArr(),
-             pixels: wP.c.getBlockAtlasPixels(),
-             layerWidth: wP.c.getBlockAtlasWidth()
+             urls: re.d.getBlockAtlasArr(),
+             pixels: re.d.getBlockAtlasPixels(),
+             layerWidth: re.d.getBlockAtlasWidth()
```

#### 1012. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8371` → after: `L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8168) · [Before (L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8371)

```diff
-           (0, AP.s)(DP, GP.h, (0, sP.h)(PP, hP, void 0, this.Lz(), !1))
+           (0, le.p)(Se, ne.g, (0, ae.i)(ee, Ge, void 0, this.zf(), !1))
```

#### 1013. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8373` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8170) · [Before (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8373)

```diff
-         return (0, vP.h)(TP), PP[nP] = TP, TP
+         return (0, Ae.e)(he), ee[ve] = he, he
```

#### 1014. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8382` → after: `L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8179) · [Before (L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8382)

```diff
-     (0, lP.g)(zP);
+     (0, Ye.j)(fe);
```

#### 1015. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8385` → after: `L8182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8182) · [Before (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8385)

```diff
-   42018: (PP, JP, RP) => {
+   41939: (ee, Qe, je) => {
```

#### 1016. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8387-L8388` → after: `L8184-L8185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8184-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8184-L8185) · [Before (L8387-L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8387-L8388)

```diff
-       d: () => FP,
-       f: () => qP
+       c: () => Ce,
+       e: () => Ie
```

#### 1017. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8390` → after: `L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8187) · [Before (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8390)

```diff
-     var AP = RP(41484);
+     var le = je(41425);
```

#### 1018. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8411` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8208) · [Before (L8411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8411)

```diff
-     var SP = RP(41022);
+     var Re = je(40962);
```

#### 1019. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8439-L8440` → after: `L8236-L8237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8236-L8237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8236-L8237) · [Before (L8439-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8439-L8440)

```diff
-             AP = Number.isNaN(AP) ? PP : AP, JP += this.childWeights[fP], RP += this.childWeights[fP] * PP
-           } return JP > 0 ? RP / JP : Number.isNaN(AP) ? 0 : AP
+             le = Number.isNaN(le) ? ee : le, Qe += this.childWeights[Me], je += this.childWeights[Me] * ee
+           } return Qe > 0 ? je / Qe : Number.isNaN(le) ? 0 : le
```

#### 1020. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8452` → after: `L8249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8249) · [Before (L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8452)

```diff
-         AP = RP > 0 ? AP / RP : 1 / fP;
+         le = je > 0 ? le / je : 1 / Me;
```

#### 1021. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8467` → after: `L8264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8264) · [Before (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8467)

```diff
-           const PP = this.gaitPhase + this.restGap() * (0, SP.o)(8 * RP, JP);
+           const ee = this.gaitPhase + this.restGap() * (0, Re.r)(8 * je, Qe);
```

#### 1022. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8484` → after: `L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8281) · [Before (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8484)

```diff
-         SP !== (null !== (AP = null === (fP = this.current) || void 0 === fP ? void 0 : fP.state) && void 0 !== AP ? AP : null) && (this.current = null === SP ? null : this.enter(SP, sP)), this.updateWeights(JP, RP)
+         Re !== (null !== (le = null === (Me = this.current) || void 0 === Me ? void 0 : Me.state) && void 0 !== le ? le : null) && (this.current = null === Re ? null : this.enter(Re, ae)), this.updateWeights(Qe, je)
```

#### 1023. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8499` → after: `L8296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8296) · [Before (L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8499)

```diff
-           const PP = this.instances.reduce(((PP, JP) => JP !== AP && (PP === AP || JP.weight < PP.weight) ? JP : PP));
+           const ee = this.instances.reduce(((ee, Qe) => Qe !== le && (ee === le || Qe.weight < ee.weight) ? Qe : ee));
```

#### 1024. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8514` → after: `L8311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8311) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8514)

```diff
-         for (const gP of this.instances) gP.weight = gP === AP ? SP : gP.weight * wP, (gP === AP || gP.weight > GP) && (this.instances[IP++] = gP);
+         for (const Ke of this.instances) Ke.weight = Ke === le ? Re : Ke.weight * re, (Ke === le || Ke.weight > ne) && (this.instances[oe++] = Ke);
```

#### 1025. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8521` → after: `L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8318) · [Before (L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8521)

```diff
-         this.inputs = new Float64Array(AP.m.Count), this.states = [], this.sleptSeconds = 0
+         this.inputs = new Float64Array(le.g.Count), this.states = [], this.sleptSeconds = 0
```

#### 1026. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8524` → after: `L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8321) · [Before (L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8524)

```diff
-         for (let RP = 0; RP < AP.m.Count; RP++) this.inputs[RP] = PP[RP];
+         for (let je = 0; je < le.g.Count; je++) this.inputs[je] = ee[je];
```

#### 1027. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8569-L8570` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8366-L8367) · [Before (L8569-L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8569-L8570)

```diff
-     var pP = RP(41440),
-       xP = RP(41487);
+     var Ne = je(41384),
+       Pe = je(41433);
```

#### 1028. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8588` → after: `L8385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8385) · [Before (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8588)

```diff
-         return null !== (JP = this.indexByLowerName.get(PP.toLowerCase())) && void 0 !== JP ? JP : -1
+         return null !== (Qe = this.indexByLowerName.get(ee.toLowerCase())) && void 0 !== Qe ? Qe : -1
```

#### 1029. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8591-L8592` → after: `L8388-L8389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8388-L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8388-L8389) · [Before (L8591-L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8591-L8592)

```diff
-     var ZP = RP(41453),
-       nP = RP(41460);
+     var ce = je(41396),
+       ve = je(41405);
```

#### 1030. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8597` → after: `L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8394) · [Before (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8597)

```diff
-         this.name = PP, this.clip = JP, this.pool = RP, this.mode = fP, this.mask = sP, this.fadeInSeconds = SP, this.fadeOutSeconds = GP, this.speed = lP, this.elapsed = void 0, this.weight = 0, this.stopping = !1, this.heldInputs = new Float64Array(AP.e.length), this.elapsed =  … [truncated]
+         this.name = ee, this.clip = Qe, this.pool = je, this.mode = Me, this.mask = ae, this.fadeInSeconds = Re, this.fadeOutSeconds = ne, this.speed = Ye, this.elapsed = void 0, this.weight = 0, this.stopping = !1, this.heldInputs = new Float64Array(le.d.length), this.elapsed =  … [truncated]
```

#### 1031. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8605` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8402) · [Before (L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8605)

```diff
-         return PP === nP.g.Once && (RP > 0 ? this.elapsed >= AP : this.elapsed > AP)
+         return ee === ve.j.Once && (je > 0 ? this.elapsed >= le : this.elapsed > le)
```

#### 1032. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8636` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8433) · [Before (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8636)

```diff
-           RP.elapsed < JP.startDelaySeconds || (RP.weight = RP.fadeInSeconds > 0 ? Math.min(1, RP.weight + PP / RP.fadeInSeconds) : 1, JP.loop === nP.g.Once && RP.weight >= 1 && RP.elapsed >= JP.startDelaySeconds + JP.lengthSeconds - RP.fadeOutSeconds * RP.speed && (RP.stopping = … [truncated]
+           je.elapsed < Qe.startDelaySeconds || (je.weight = je.fadeInSeconds > 0 ? Math.min(1, je.weight + ee / je.fadeInSeconds) : 1, Qe.loop === ve.j.Once && je.weight >= 1 && je.elapsed >= Qe.startDelaySeconds + Qe.lengthSeconds - je.fadeOutSeconds * je.speed && (je.stopping = … [truncated]
```

#### 1033. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8648-L8651` → after: `L8445-L8448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8445-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8445-L8448) · [Before (L8648-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8648-L8651)

```diff
-     var hP = RP(41471),
-       aP = RP(41495),
-       YP = RP(41043),
-       iP = RP(41469);
+     var Ge = je(41412),
+       Fe = je(41439),
+       ge = je(40985),
+       te = je(41408);
```

#### 1034. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8658-L8659` → after: `L8455-L8456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8455-L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8455-L8456) · [Before (L8658-L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8658-L8659)

```diff
-         this.pose = new YP.f(RP), this.accumulator = new YP.c(RP), this.inputs = new Float64Array(AP.m.Count + JP.filters.length), this.layers = JP.layers.map(((JP, RP) => new wP(JP, PP.layerMasks[RP]))), this.runtimes = JP.pools.map((PP => ({
-           queries: new Float64Array(iP.d.Count),
+         this.pose = new ge.e(je), this.accumulator = new ge.c(je), this.inputs = new Float64Array(le.g.Count + Qe.filters.length), this.layers = Qe.layers.map(((Qe, je) => new re(Qe, ee.layerMasks[je]))), this.runtimes = Qe.pools.map((ee => ({
+           queries: new Float64Array(te.e.Count),
```

#### 1035. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8663` → after: `L8460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8460) · [Before (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8663)

```diff
-           return null !== (RP = PP.variables.slots.get(JP.name)) && void 0 !== RP ? RP : -1
+           return null !== (je = ee.variables.slots.get(Qe.name)) && void 0 !== je ? je : -1
```

#### 1036. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8667` → after: `L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8464) · [Before (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8667)

```diff
-             const sP = AP.e.indexOf(JP.variables[fP].input);
+             const ae = le.d.indexOf(Qe.variables[Me].input);
```

#### 1037. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8679` → after: `L8476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8476) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8679)

```diff
-         this.inputs[PP] = Number.isFinite(JP) ? JP : 0
+         this.inputs[ee] = Number.isFinite(Qe) ? Qe : 0
```

#### 1038. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8697` → after: `L8494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8494) · [Before (L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8697)

```diff
-         for (let JP = 0; JP < AP.e.length; JP++) PP.heldInputs[JP] = this.inputs[AP.e[JP]];
+         for (let Qe = 0; Qe < le.d.length; Qe++) ee.heldInputs[Qe] = this.inputs[le.d[Qe]];
```

#### 1039. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8706` → after: `L8503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8503) · [Before (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8706)

```diff
-           GP = (0, hP.k)(this.rigged.binding.pools, PP);
+           ne = (0, Ge.f)(this.rigged.binding.pools, ee);
```

#### 1040. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8711` → after: `L8508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8508) · [Before (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8711)

```diff
-         } = GP, IP = XP(RP, 0, 1), gP = (IP > 0 || 0 === SP ? lP.startDelaySeconds + IP * lP.lengthSeconds : 0) + XP(fP, 0, rP) * SP, jP = new DP(WP + lP.id, lP, wP, ZP.e.Add, null, sP, sP, SP, gP);
+         } = ne, oe = Ue(je, 0, 1), Ke = (oe > 0 || 0 === Re ? Ye.startDelaySeconds + oe * Ye.lengthSeconds : 0) + Ue(Me, 0, Te) * Re, ie = new Se(Be + Ye.id, Ye, re, ce.h.Add, null, ae, ae, Re, Ke);
```

#### 1041. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8715` → after: `L8512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8512) · [Before (L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8715)

```diff
-         const JP = (0, hP.k)(this.rigged.binding.pools, PP);
+         const Qe = (0, Ge.f)(this.rigged.binding.pools, ee);
```

#### 1042. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8719` → after: `L8516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8516) · [Before (L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8719)

```diff
-         const JP = (0, hP.k)(this.rigged.binding.pools, PP);
+         const Qe = (0, Ge.f)(this.rigged.binding.pools, ee);
```

#### 1043. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8730` → after: `L8527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8527) · [Before (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8730)

```diff
-         const RP = Math.max(0, Number.isFinite(PP) ? PP : 0);
+         const je = Math.max(0, Number.isFinite(ee) ? ee : 0);
```

#### 1044. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8737` → after: `L8534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8534) · [Before (L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8737)

```diff
-         const sP = this.travelBacklog * (0, SP.o)(20, RP);
+         const ae = this.travelBacklog * (0, Re.r)(20, je);
```

#### 1045. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8745` → after: `L8542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8542) · [Before (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8745)

```diff
-               for (let RP = 0; RP < PP.length; RP++) JP[AP.m.Count + RP] = (0, AP.n)(PP[RP], JP)
+               for (let je = 0; je < ee.length; je++) Qe[le.g.Count + je] = (0, le.k)(ee[je], Qe)
```

#### 1046. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8763-L8764` → after: `L8560-L8561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8560-L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8560-L8561) · [Before (L8763-L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8763-L8764)

```diff
-               const fP = (0, AP.n)(PP[RP], JP);
-               if (Math.abs(JP[AP.m.Count + RP] - fP) > 1e-6 * Math.max(1, Math.abs(fP))) return !1
+               const Me = (0, le.k)(ee[je], Qe);
+               if (Math.abs(Qe[le.g.Count + je] - Me) > 1e-6 * Math.max(1, Math.abs(Me))) return !1
```

#### 1047. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8777-L8778` → after: `L8574-L8575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8574-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8574-L8575) · [Before (L8777-L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8777-L8778)

```diff
-             GP = (0, AP.n)(sP, this.inputs),
-             lP = AP.m.Count + fP,
+             ne = (0, le.k)(ae, this.inputs),
+             Ye = le.g.Count + Me,
```

#### 1048. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8781` → after: `L8578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8578) · [Before (L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8781)

```diff
-           this.inputs[lP] = JP ? GP : wP + (GP - wP) * (0, SP.o)(IP, PP)
+           this.inputs[Ye] = Qe ? ne : re + (ne - re) * (0, Re.r)(oe, ee)
```

#### 1049. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8789` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8586) · [Before (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8789)

```diff
-           (0, AP.r)(fP, this.inputs, this.ageSeconds, PP, this.travelled);
+           (0, le.m)(Me, this.inputs, this.ageSeconds, ee, this.travelled);
```

#### 1050. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8818` → after: `L8615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8615) · [Before (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8818)

```diff
-         lP && this.accumulator.applyTo(this.pose, PP.weight, sP.mode === ZP.e.Override), this.accumulator.clear()
+         Ye && this.accumulator.applyTo(this.pose, ee.weight, ae.mode === ce.h.Override), this.accumulator.clear()
```

#### 1051. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8831` → after: `L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8628) · [Before (L8831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8831)

```diff
-           AP.strideBlocks > 0 ? vP = PP.gaitPhase * sP.lengthSeconds : (PP.elapsed[wP] = jP ? OP(sP, PP.elapsed[wP], RP * lP, IP) : PP.elapsed[wP] + RP * lP, vP = (0, aP.e)(sP, PP.elapsed[wP])), PP.childTimes[wP] = vP, jP && !Number.isNaN(vP) && this.sampleClip(sP, IP, vP, gP, JP … [truncated]
+           le.strideBlocks > 0 ? Ae = ee.gaitPhase * ae.lengthSeconds : (ee.elapsed[re] = ie ? Le(ae, ee.elapsed[re], je * Ye, oe) : ee.elapsed[re] + je * Ye, Ae = (0, Fe.f)(ae, ee.elapsed[re])), ee.childTimes[re] = Ae, ie && !Number.isNaN(Ae) && this.sampleClip(ae, oe, Ae, Ke, Qe … [truncated]
```

#### 1052. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8843` → after: `L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8640) · [Before (L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8843)

```diff
-               fP = (0, aP.e)(AP.clip, AP.elapsed);
+               Me = (0, Fe.f)(le.clip, le.elapsed);
```

#### 1053. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8851` → after: `L8648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8648) · [Before (L8851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8851)

```diff
-           this.accumulator.applyTo(this.pose, 1, PP.mode === ZP.e.Override, !0), this.accumulator.clear()
+           this.accumulator.applyTo(this.pose, 1, ee.mode === ce.h.Override, !0), this.accumulator.clear()
```

#### 1054. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8855-L8856` → after: `L8652-L8653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8652-L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8652-L8653) · [Before (L8855-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8855-L8856)

```diff
-         JP.queries[iP.d.AnimTime] = RP;
-         const sP = AP * Math.max(0, (0, aP.d)(PP.blendWeight, JP));
+         Qe.queries[te.e.AnimTime] = je;
+         const ae = le * Math.max(0, (0, Fe.c)(ee.blendWeight, Qe));
```

#### 1055. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8859` → after: `L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8656) · [Before (L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8859)

```diff
-           lP = PP.loop === nP.g.Loop,
+           Ye = ee.loop === ve.j.Loop,
```

#### 1056. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8887` → after: `L8684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8684) · [Before (L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8887)

```diff
-         return RP < 0 ? PP.constant : RP < AP.m.Count ? JP[RP] : this.inputs[RP]
+         return je < 0 ? ee.constant : je < le.g.Count ? Qe[je] : this.inputs[je]
```

#### 1057. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8901` → after: `L8698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8698) · [Before (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8901)

```diff
-           inputs: [...[...AP.i].map((PP => {
+           inputs: [...[...le.e].map((ee => {
```

#### 1058. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8910-L8911` → after: `L8707-L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8707-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8707-L8708) · [Before (L8910-L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8910-L8911)

```diff
-             raw: (0, AP.n)(PP, this.inputs),
-             value: this.inputs[AP.m.Count + JP]
+             raw: (0, le.k)(ee, this.inputs),
+             value: this.inputs[le.g.Count + Qe]
```

#### 1059. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8941-L8942` → after: `L8738-L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8738-L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8738-L8739) · [Before (L8941-L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8941-L8942)

```diff
-       const fP = AP.queries[iP.d.DeltaTime];
-       AP.queries[iP.d.AnimTime] = JP, AP.queries[iP.d.DeltaTime] = RP;
+       const Me = le.queries[te.e.DeltaTime];
+       le.queries[te.e.AnimTime] = Qe, le.queries[te.e.DeltaTime] = je;
```

#### 1060. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8944` → after: `L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8741) · [Before (L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8944)

```diff
-       return AP.queries[iP.d.DeltaTime] = fP, sP
+       return le.queries[te.e.DeltaTime] = Me, ae
```

#### 1061. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8950` → after: `L8747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8747) · [Before (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8950)

```diff
-       return Number.isNaN(PP) ? AP : Math.min(RP, Math.max(JP, PP))
+       return Number.isNaN(ee) ? le : Math.min(je, Math.max(Qe, ee))
```

#### 1062. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8952-L8953` → after: `L8749-L8750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8749-L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8749-L8750) · [Before (L8952-L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8952-L8953)

```diff
-     var oP = RP(41447),
-       NP = RP(5427);
+     var qe = je(41392),
+       Je = je(5406);
```

#### 1063. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8959` → after: `L8756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8756) · [Before (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8959)

```diff
-         (RP.severity === nP.c.Error ? console.error : console.warn)(`Animation for ${PP}: ${RP.source}: ${RP.message}`)
+         (je.severity === ve.d.Error ? console.error : console.warn)(`Animation for ${ee}: ${je.source}: ${je.message}`)
```

#### 1064. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8964` → after: `L8761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8761) · [Before (L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8964)

```diff
-           this.bindings = new Map, this.pack = null, this.drawnWithPlayerRig = () => !1, this.rigged = new WeakMap, this.U_ = 0
+           this.bindings = new Map, this.pack = null, this.drawnWithPlayerRig = () => !1, this.rigged = new WeakMap, this.L_ = 0
```

#### 1065. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8967` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8764) · [Before (L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8967)

```diff
-           return this.U_
+           return this.L_
```

#### 1066. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8970` → after: `L8767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8767) · [Before (L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8970)

```diff
-           this.U_++
+           this.L_++
```

#### 1067. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L8993` → after: `L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8790) · [Before (L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L8993)

```diff
-           return [RP, AP].some((RP => null !== RP && new xP.b(RP, new HP(PP, JP)).animatesAnyBone))
+           return [je, le].some((je => null !== je && new Pe.d(je, new pe(ee, Qe)).animatesAnyBone))
```

#### 1068. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9003` → after: `L8800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8800) · [Before (L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9003)

```diff
-             for (const PP of null === fP ? [] : (0, xP.g)(fP)) AP.add(PP);
+             for (const ee of null === Me ? [] : (0, Pe.i)(Me)) le.add(ee);
```

#### 1069. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9019` → after: `L8816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8816) · [Before (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9019)

```diff
-               AP = Array.from(fP, (PP => null !== PP && void 0 !== PP ? PP : "")), eP.set(RP, AP)
+               le = Array.from(Me, (ee => null !== ee && void 0 !== ee ? ee : "")), He.set(je, le)
```

#### 1070. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9036` → after: `L8833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8833) · [Before (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9036)

```diff
-             fP = new xP.b(JP, new HP(PP, RP));
+             Me = new Pe.d(Qe, new pe(ee, je));
```

#### 1071. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9038` → after: `L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8835) · [Before (L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9038)

```diff
-             kP(sP ? `${PP} (texture pack)` : PP, fP.diagnostics), sP && !fP.animatesAnyBone && console.error(`Animation for ${PP} (texture pack): its clips move none of the model's bones (Root alone, the whole model, doesn't count), so it plays its own animation`), AP.set(RP, fP)
+             ye(ae ? `${ee} (texture pack)` : ee, Me.diagnostics), ae && !Me.animatesAnyBone && console.error(`Animation for ${ee} (texture pack): its clips move none of the model's bones (Root alone, the whole model, doesn't count), so it plays its own animation`), le.set(je, Me)
```

#### 1072. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9047-L9049` → after: `L8844-L8846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8844-L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8844-L8846) · [Before (L9047-L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9047-L9049)

```diff
-           const JP = (0, pP.c)(),
-             RP = oP.h.has(PP) || this.drawnWithPlayerRig(PP),
-             AP = (0, oP.o)(JP, RP ? FP : PP, []);
+           const Qe = (0, Ne.e)(),
+             je = qe.c.has(ee) || this.drawnWithPlayerRig(ee),
+             le = (0, qe.k)(Qe, je ? Ce : ee, []);
```

#### 1073. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9053-L9054` → after: `L8850-L8851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8850-L8851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8850-L8851) · [Before (L9053-L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9053-L9054)

```diff
-             const RP = (0, oP.r)(this.getPack(), JP, PP);
-             kP(`${PP} (texture pack)`, RP.diagnostics), fP = RP.binding
+             const je = (0, qe.n)(this.getPack(), Qe, ee);
+             ye(`${ee} (texture pack)`, je.diagnostics), Me = je.binding
```

#### 1074. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9062` → after: `L8859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8859) · [Before (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9062)

```diff
-           null === this.pack && (this.pack = (0, oP.w)(null !== null ? null : (0, NP.e)(), "texturePack"), kP("the texture pack", this.pack.diagnostics));
+           null === this.pack && (this.pack = (0, qe.u)(null !== null ? null : (0, Je.d)(), "texturePack"), ye("the texture pack", this.pack.diagnostics));
```

#### 1075. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9068` → after: `L8865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8865) · [Before (L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9068)

```diff
-   41431: (PP, JP, RP) => {
+   41378: (ee, Qe, je) => {
```

#### 1076. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9073` → after: `L8870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8870) · [Before (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9073)

```diff
-       j: () => sP,
+       h: () => ae,
```

#### 1077. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9075` → after: `L8872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8872) · [Before (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9075)

```diff
-       p: () => GP
+       o: () => ne
```

#### 1078. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9077-L9078` → after: `L8874-L8875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8874-L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8874-L8875) · [Before (L9077-L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9077-L9078)

```diff
-     var AP = RP(41440),
-       fP = RP(41493);
+     var le = je(41384),
+       Me = je(41435);
```

#### 1079. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9083-L9084` → after: `L8880-L8881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8880-L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8880-L8881) · [Before (L9083-L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9083-L9084)

```diff
-       } = (0, AP.c)(), sP = RP.find(PP);
-       return null === sP ? (console.warn(`Cosmetic clip ${PP} is not a built-in clip`), null) : new fP.d(sP, RP.variables.createValues(), JP)
+       } = (0, le.e)(), ae = je.find(ee);
+       return null === ae ? (console.warn(`Cosmetic clip ${ee} is not a built-in clip`), null) : new Me.c(ae, je.variables.createValues(), Qe)
```

#### 1080. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9091` → after: `L8888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8888) · [Before (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9091)

```diff
-         scale: PP.rg.clone()
+         scale: ee.JK.clone()
```

#### 1081. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9105` → after: `L8902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8902) · [Before (L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9105)

```diff
-         GP.rotationQuaternion.set(RP[PP], RP[PP + 1], RP[PP + 2], RP[PP + 3]), GP.position.set(AP[SP], AP[SP + 1], AP[SP + 2]), GP.rg.set(fP[SP], fP[SP + 1], fP[SP + 2])
+         ne.rotationQuaternion.set(je[ee], je[ee + 1], je[ee + 2], je[ee + 3]), ne.position.set(le[Re], le[Re + 1], le[Re + 2]), ne.JK.set(Me[Re], Me[Re + 1], Me[Re + 2])
```

#### 1082. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9128` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8925) · [Before (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9128)

```diff
-           return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
+           return null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : null
```

#### 1083. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9168` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8965) · [Before (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9168)

```diff
-   42057: (PP, JP, RP) => {
+   41984: (ee, Qe, je) => {
```

#### 1084. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9170` → after: `L8967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8967) · [Before (L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9170)

```diff
-       e: () => lP
+       b: () => Ye
```

#### 1085. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9172-L9173` → after: `L8969-L8970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8969-L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8969-L8970) · [Before (L9172-L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9172-L9173)

```diff
-     var AP = RP(40965),
-       fP = RP(40959);
+     var le = je(40907),
+       Me = je(40899);
```

#### 1086. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9176` → after: `L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8973) · [Before (L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9176)

```diff
-       GP = new AP.Cy;
+       ne = new le.Qf;
```

#### 1087. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9180` → after: `L8977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8977) · [Before (L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9180)

```diff
-       const wP = PP.pY.getState(JP, "animator");
+       const re = ee.qL.getState(Qe, "animator");
```

#### 1088. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9184` → after: `L8981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8981) · [Before (L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9184)

```diff
-         WU: gP
+         uE: Ke
```

#### 1089. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9187` → after: `L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8984) · [Before (L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9187)

```diff
-       const jP = null !== (lP = wP.getDrawnNode(sP)) && void 0 !== lP ? lP : wP.getDrawnNode(SP);
+       const ie = null !== (Ye = re.getDrawnNode(ae)) && void 0 !== Ye ? Ye : re.getDrawnNode(Re);
```

#### 1090. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9190` → after: `L8987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8987) · [Before (L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9190)

```diff
-       null !== vP && (AP.Cy.TransformNormalFromFloatsToRef(jP.currentPosX, jP.currentPosY, jP.currentPosZ, IP.getNodeWorldMatrix(gP, vP), GP), RP[0] += GP.x, RP[1] += GP.y, RP[2] += GP.z)
+       null !== Ae && (le.Qf.TransformNormalFromFloatsToRef(ie.currentPosX, ie.currentPosY, ie.currentPosZ, oe.getNodeWorldMatrix(Ke, Ae), ne), je[0] += ne.x, je[1] += ne.y, je[2] += ne.z)
```

#### 1091. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9193` → after: `L8990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8990) · [Before (L9193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9193)

```diff
-   42072: (PP, JP, RP) => {
+   41998: (ee, Qe, je) => {
```

#### 1092. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9195` → after: `L8992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8992) · [Before (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9195)

```diff
-       b: () => HP
+       d: () => pe
```

#### 1093. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9197-L9199` → after: `L8994-L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8994-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8994-L8996) · [Before (L9197-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9197-L9199)

```diff
-     var AP = RP(40965),
-       fP = RP(41493),
-       sP = RP(41440),
+     var le = je(40907),
+       Me = je(41435),
+       ae = je(41384),
```

#### 1094. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9201-L9203` → after: `L8998-L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R8998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L8998-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L8998-L9000) · [Before (L9201-L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9201-L9203)

```diff
-       GP = RP(2951),
-       lP = RP(41055),
-       wP = RP(41431);
+       ne = je(2913),
+       Ye = je(40997),
+       re = je(41378);
```

#### 1095. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9217` → after: `L9014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9014) · [Before (L9217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9217)

```diff
-       zP = new AP.Cy;
+       fe = new le.Qf;
```

#### 1096. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9223` → after: `L9020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9020) · [Before (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9223)

```diff
-           WU: AP,
+           uE: le,
```

#### 1097. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9227` → after: `L9024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9024) · [Before (L9227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9227)

```diff
-           const fP = RP.getNamedNodeOrNull(AP, null !== (JP = null === SP || void 0 === SP ? void 0 : SP[PP]) && void 0 !== JP ? JP : PP);
+           const Me = je.getNamedNodeOrNull(le, null !== (Qe = null === Re || void 0 === Re ? void 0 : Re[ee]) && void 0 !== Qe ? Qe : ee);
```

#### 1098. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9230` → after: `L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9027) · [Before (L9230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9230)

```diff
-         this.pose = new fP.d(PP, (0, sP.c)().pool.variables.createValues(), (PP => {
+         this.pose = new Me.c(ee, (0, ae.e)().pool.variables.createValues(), (ee => {
```

#### 1099. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9247` → after: `L9044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9044) · [Before (L9247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9247)

```diff
-           (null !== RP.scale || null !== RP.rotation && !sP) && console.warn(`${PP.id} scales or turns ${JP}, which a walk moves only by position`), this.isArm[fP] = AP ? 1 : 0, this.isSwing[fP] = sP ? 1 : 0, this.writesPosition[fP] = null !== RP.position ? 1 : 0, GP(JP).toEulerA … [truncated]
+           (null !== je.scale || null !== je.rotation && !ae) && console.warn(`${ee.id} scales or turns ${Qe}, which a walk moves only by position`), this.isArm[Me] = le ? 1 : 0, this.isSwing[Me] = ae ? 1 : 0, this.writesPosition[Me] = null !== je.position ? 1 : 0, ne(Qe).toEulerA … [truncated]
```

#### 1100. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9303` → after: `L9100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9100) · [Before (L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9303)

```diff
-           if (null === sP.WU) continue;
+           if (null === ae.uE) continue;
```

#### 1101. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9305` → after: `L9102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9102) · [Before (L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9305)

```diff
-           void 0 === JP && (JP = this.typePose(PP, sP), this.attachmentPoses.set(sP, JP)), null === (fP = JP) || void 0 === fP || fP.write(PP, sP.WU, RP * JP.lengthSeconds, AP)
+           void 0 === Qe && (Qe = this.typePose(ee, ae), this.attachmentPoses.set(ae, Qe)), null === (Me = Qe) || void 0 === Me || Me.write(ee, ae.uE, je * Qe.lengthSeconds, le)
```

#### 1102. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9309` → after: `L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9106) · [Before (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9309)

```diff
-         const RP = (0, SP.b)(this.attachmentClips, JP.modelGlb);
+         const je = (0, Re.c)(this.attachmentClips, Qe.modelGlb);
```

#### 1103. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9311-L9313` → after: `L9108-L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9108-L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9108-L9110) · [Before (L9311-L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9311-L9313)

```diff
-         if (void 0 !== JP.animation) return console.warn(`${JP.modelGlb} plays its own clip, which walk clip ${RP} would fight`), null;
-         const AP = `${(0,lP.l)(JP.modelGlb,JP.texture)}|${JP.modelNode}`,
-           fP = `${RP}|${AP}`;
+         if (void 0 !== Qe.animation) return console.warn(`${Qe.modelGlb} plays its own clip, which walk clip ${je} would fight`), null;
+         const le = `${(0,Ye.j)(Qe.modelGlb,Qe.texture)}|${Qe.modelNode}`,
+           Me = `${je}|${le}`;
```

#### 1104. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9315` → after: `L9112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9112) · [Before (L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9315)

```diff
-         return void 0 === sP && (sP = wP.d.fromRests(PP, AP, RP, (0, wP.l)(PP, JP.WU)), this.typePoses.set(fP, sP)), sP
+         return void 0 === ae && (ae = re.c.fromRests(ee, le, je, (0, re.l)(ee, Qe.uE)), this.typePoses.set(Me, ae)), ae
```

#### 1105. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9325` → after: `L9122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9122) · [Before (L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9325)

```diff
-         const fP = null === (RP = (0, GP.j)("walk", PP)) || void 0 === RP ? void 0 : RP.walk;
+         const Me = null === (je = (0, ne.m)("walk", ee)) || void 0 === je ? void 0 : je.walk;
```

#### 1106. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9327` → after: `L9124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9124) · [Before (L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9327)

```diff
-           const RP = (0, sP.c)().pool.find(fP.clip);
+           const je = (0, ae.e)().pool.find(Me.clip);
```

#### 1107. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9329-L9330` → after: `L9126-L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9126-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9126-L9127) · [Before (L9329-L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9329-L9330)

```diff
-           if (null === RP) console.warn(`Walk ${PP}'s clip ${fP.clip} is not a built-in clip`);
-           else JP = new xP(RP, null !== (AP = fP.attachmentClips) && void 0 !== AP ? AP : {})
+           if (null === je) console.warn(`Walk ${ee}'s clip ${Me.clip} is not a built-in clip`);
+           else Qe = new Pe(je, null !== (le = Me.attachmentClips) && void 0 !== le ? le : {})
```

#### 1108. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9337` → after: `L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9134) · [Before (L9337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9337)

```diff
-   41699: (PP, JP, RP) => {
+   41629: (ee, Qe, je) => {
```

#### 1109. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9339-L9341` → after: `L9136-L9138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9136-L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9136-L9138) · [Before (L9339-L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9339-L9341)

```diff
-       b: () => AP,
-       c: () => fP,
-       f: () => sP,
+       d: () => le,
+       h: () => Me,
+       i: () => ae,
```

#### 1110. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9360` → after: `L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9157) · [Before (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9360)

```diff
-   41787: (PP, JP, RP) => {
+   41732: (ee, Qe, je) => {
```

#### 1111. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9362-L9363` → after: `L9159-L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9159-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9159-L9160) · [Before (L9362-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9362-L9363)

```diff
-       d: () => sP,
-       h: () => GP,
+       e: () => ae,
+       i: () => ne,
```

#### 1112. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9366-L9367` → after: `L9163-L9164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9163-L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9163-L9164) · [Before (L9366-L9367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9366-L9367)

```diff
-     var AP = RP(5319),
-       fP = RP(41732);
+     var le = je(5312),
+       Me = je(41659);
```

#### 1113. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9371` → after: `L9168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9168) · [Before (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9371)

```diff
-       return AP.c.getImagesPerAtlas().length > 1 && fP.d.Lz()
+       return le.d.getImagesPerAtlas().length > 1 && Me.e.zf()
```

#### 1114. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9376` → after: `L9173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9173) · [Before (L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9376)

```diff
-       return RP ? fP : (PP + fP) / AP.c.getImagesPerAtlas()[0]
+       return je ? Me : (ee + Me) / le.d.getImagesPerAtlas()[0]
```

#### 1115. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9379` → after: `L9176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9176) · [Before (L9379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9379)

```diff
-   41803: (PP, JP, RP) => {
+   41765: (ee, Qe, je) => {
```

#### 1116. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9381-L9383` → after: `L9178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9178) · [Before (L9381-L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9381-L9383)

```diff
-       c: () => XP,
-       j: () => NP,
-       g: () => oP,
+       e: () => Ue,
```

#### 1117. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9385` → after: `L9180-L9182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9180-L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9180-L9182) · [Before (L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9385)

```diff
-       n: () => cP
+       i: () => qe,
+       n: () => ke,
+       r: () => We
```

#### 1118. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9387-L9388` → after: `L9184-L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9184-L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9184-L9185) · [Before (L9387-L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9387-L9388)

```diff
-     var AP = RP(40965),
-       fP = RP(6095),
+     var le = je(40907),
+       Me = je(6075),
```

#### 1119. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9390-L9401` → after: `L9187-L9198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9187-L9198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9187-L9198) · [Before (L9390-L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9390-L9401)

```diff
-       SP = RP(766),
-       GP = RP(41079),
-       lP = RP(41148),
-       wP = RP(41827),
-       IP = RP(41131),
-       gP = RP(41761),
-       jP = RP(41822),
-       vP = RP(5370),
-       yP = RP(41808),
-       zP = RP(41074),
-       pP = RP(5319),
-       xP = RP(5324);
+       Re = je(735),
+       ne = je(41032),
+       Ye = je(41113),
+       re = je(41784),
+       oe = je(41087),
+       Ke = je(41692),
+       ie = je(41780),
+       Ae = je(5354),
+       we = je(41770),
+       fe = je(41029),
+       Ne = je(5312),
+       Pe = je(5315);
```

#### 1120. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9419` → after: `L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9216) · [Before (L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9419)

```diff
-               const AP = [...null !== (JP = PP.extensionsUsed) && void 0 !== JP ? JP : [], ...null !== (RP = PP.extensionsRequired) && void 0 !== RP ? RP : []];
+               const le = [...null !== (Qe = ee.extensionsUsed) && void 0 !== Qe ? Qe : [], ...null !== (je = ee.extensionsRequired) && void 0 !== je ? je : []];
```

#### 1121. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9422-L9423` → after: `L9219-L9220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9219-L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9219-L9220) · [Before (L9422-L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9422-L9423)

```diff
-           const vP = null !== (JP = gP.materials) && void 0 !== JP ? JP : [],
-             yP = null !== (RP = gP.meshes) && void 0 !== RP ? RP : [];
+           const Ae = null !== (Qe = Ke.materials) && void 0 !== Qe ? Qe : [],
+             we = null !== (je = Ke.meshes) && void 0 !== je ? je : [];
```

#### 1122. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9425` → after: `L9222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9222) · [Before (L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9425)

```diff
-           const zP = null !== (AP = yP[0].primitives) && void 0 !== AP ? AP : [];
+           const fe = null !== (le = we[0].primitives) && void 0 !== le ? le : [];
```

#### 1123. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9429` → after: `L9226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9226) · [Before (L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9429)

```diff
-               const RP = null !== (JP = PP.nodes) && void 0 !== JP ? JP : [];
+               const je = null !== (Qe = ee.nodes) && void 0 !== Qe ? Qe : [];
```

#### 1124. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9433` → after: `L9230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9230) · [Before (L9433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9433)

```diff
-             xP = null !== (fP = pP.pbrMetallicRoughness) && void 0 !== fP ? fP : {},
+             Pe = null !== (Me = Ne.pbrMetallicRoughness) && void 0 !== Me ? Me : {},
```

#### 1125. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9437` → after: `L9234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9234) · [Before (L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9437)

```diff
-           return JSON.stringify([LP, HP, null !== (sP = xP.baseColorFactor) && void 0 !== sP ? sP : [1, 1, 1, 1], null !== (SP = pP.emissiveFactor) && void 0 !== SP ? SP : [0, 0, 0], null !== (GP = pP.doubleSided) && void 0 !== GP && GP, null !== (lP = pP.alphaMode) && void 0 !== … [truncated]
+           return JSON.stringify([me, pe, null !== (ae = Pe.baseColorFactor) && void 0 !== ae ? ae : [1, 1, 1, 1], null !== (Re = Ne.emissiveFactor) && void 0 !== Re ? Re : [0, 0, 0], null !== (ne = Ne.doubleSided) && void 0 !== ne && ne, null !== (Ye = Ne.alphaMode) && void 0 !== … [truncated]
```

#### 1126. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9466` → after: `L9263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9263) · [Before (L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9466)

```diff
-         if ("extensions" === JP && Object.keys(null !== RP && void 0 !== RP ? RP : {}).some((PP => !TP.has(PP))) || aP(RP)) return !0
+         if ("extensions" === Qe && Object.keys(null !== je && void 0 !== je ? je : {}).some((ee => !he.has(ee))) || Fe(je)) return !0
```

#### 1127. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9478` → after: `L9275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9275) · [Before (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9478)

```diff
-       const zP = null !== (SP = yP.byteOffset) && void 0 !== SP ? SP : 0,
+       const fe = null !== (Re = we.byteOffset) && void 0 !== Re ? Re : 0,
```

#### 1128. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9484` → after: `L9281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9281) · [Before (L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9484)

```diff
-       return [(HP = JP.subarray(zP, zP + pP), `${iP(HP,2166136261).toString(16)}-${iP(HP,1867293075).toString(16)}-${HP.length}`), vP.mimeType, null !== (GP = RP.texCoord) && void 0 !== GP ? GP : 0, null !== (lP = xP.wrapS) && void 0 !== lP ? lP : nP, null !== (wP = xP.wrapT) &&  … [truncated]
+       return [(pe = Qe.subarray(fe, fe + Ne), `${te(pe,2166136261).toString(16)}-${te(pe,1867293075).toString(16)}-${pe.length}`), Ae.mimeType, null !== (ne = je.texCoord) && void 0 !== ne ? ne : 0, null !== (Ye = Pe.wrapS) && void 0 !== Ye ? Ye : ve, null !== (re = Pe.wrapT) &&  … [truncated]
```

#### 1129. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9492-L9495` → after: `L9289-L9292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9289-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9289-L9292) · [Before (L9492-L9495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9492-L9495)

```diff
-     var WP = RP(41816),
-       mP = RP(41174),
-       OP = RP(41117),
-       rP = RP(3016);
+     var Be = je(41772),
+       ze = je(41137),
+       Le = je(41080),
+       Te = je(2981);
```

#### 1130. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9500` → after: `L9297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9297) · [Before (L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9500)

```diff
-       return XP * (null !== (JP = PP.modelScale) && void 0 !== JP ? JP : 1)
+       return Ue * (null !== (Qe = ee.modelScale) && void 0 !== Qe ? Qe : 1)
```

#### 1131. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9509` → after: `L9306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9306) · [Before (L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9509)

```diff
-       } = null !== (JP = PP.customModelInfo) && void 0 !== JP ? JP : {}, lP = null !== (RP = null === (AP = PP.model) || void 0 === AP ? void 0 : AP.split("|")) && void 0 !== RP ? RP : [], wP = lP.includes("rotatable") && fP.g.includes(lP[0]), IP = wP || "CustomModel" === lP[0];
+       } = null !== (Qe = ee.customModelInfo) && void 0 !== Qe ? Qe : {}, Ye = null !== (je = null === (le = ee.model) || void 0 === le ? void 0 : le.split("|")) && void 0 !== je ? je : [], re = Ye.includes("rotatable") && Me.g.includes(Ye[0]), oe = re || "CustomModel" === Ye[0];
```

#### 1132. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9512-L9514` → after: `L9309-L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9309-L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9309-L9311) · [Before (L9512-L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9512-L9514)

```diff
-         yOffset: IP ? sP : 0,
-         yRotation: wP ? SP : 0,
-         xRotation: wP ? GP : 0
+         yOffset: oe ? ae : 0,
+         yRotation: re ? Re : 0,
+         xRotation: re ? ne : 0
```

#### 1133. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9519-L9520` → after: `L9316-L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9316-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9316-L9317) · [Before (L9519-L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9519-L9520)

```diff
-       const JP = sP.f[PP.meta.rootName];
-       return (0, SP.J)(PP.blockModel) || PP.blockModel === JP.blockModel ? JP : PP
+       const Qe = ae.l[ee.meta.rootName];
+       return (0, Re.F)(ee.blockModel) || ee.blockModel === Qe.blockModel ? Qe : ee
```

#### 1134. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9547-L9548` → after: `L9344-L9345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9344-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9344-L9345) · [Before (L9547-L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9547-L9548)

```diff
-         emissiveColor: null !== (JP = null === (RP = PP.emissiveColor) || void 0 === RP ? void 0 : RP.join(",")) && void 0 !== JP ? JP : "",
-         textureAnimation: PP.textureAnimation ? `${PP.textureAnimation.frames}x${PP.textureAnimation.animationInterval}` : ""
+         emissiveColor: null !== (Qe = null === (je = ee.emissiveColor) || void 0 === je ? void 0 : je.join(",")) && void 0 !== Qe ? Qe : "",
+         textureAnimation: ee.textureAnimation ? `${ee.textureAnimation.frames}x${ee.textureAnimation.animationInterval}` : ""
```

#### 1135. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9559` → after: `L9356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9356) · [Before (L9559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9559)

```diff
-       if (pP.c.getModelOverride(JP)) return null;
+       if (Ne.d.getModelOverride(Qe)) return null;
```

#### 1136. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9563` → after: `L9360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9360) · [Before (L9563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9563)

```diff
-         const RP = (0, vP.i)(pP.c.getModel(PP, xP.h.BLOCK).url);
+         const je = (0, Ae.h)(Ne.d.getModel(ee, Pe.h.BLOCK).url);
```

#### 1137. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9566` → after: `L9363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9363) · [Before (L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9566)

```diff
-           AP = hP((0, vP.c)(RP.base64))
+           le = Ge((0, Ae.d)(je.base64))
```

#### 1138. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9572` → after: `L9369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9369) · [Before (L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9572)

```diff
-       return null === AP ? null : `${AP}|${dP(RP)}`
+       return null === le ? null : `${le}|${se(je)}`
```

#### 1139. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9576` → after: `L9373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9373) · [Before (L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9576)

```diff
-       if ((0, yP.c)(PP), !JP.blockModel) throw new Error(`"${JP.name}" has a GLB model type ("${JP.model}") but no blockModel`);
+       if ((0, we.e)(ee), !Qe.blockModel) throw new Error(`"${Qe.name}" has a GLB model type ("${Qe.model}") but no blockModel`);
```

#### 1140. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9614-L9617` → after: `L9411-L9414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9411-L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9411-L9414) · [Before (L9614-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9614-L9617)

```diff
-           await pP.c.requiredAssetsAreGenerated();
-           const yP = pP.c.getModelOverride(sP) ? void 0 : vP.textureAnimation,
-             LP = pP.c.getModel(sP, xP.h.BLOCK).url,
-             HP = () => pP.c.getModelOverride(sP) ? {
+           await Ne.d.requiredAssetsAreGenerated();
+           const we = Ne.d.getModelOverride(ae) ? void 0 : Ae.textureAnimation,
+             me = Ne.d.getModel(ae, Pe.h.BLOCK).url,
+             pe = () => Ne.d.getModelOverride(ae) ? {
```

#### 1141. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9620` → after: `L9417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9417) · [Before (L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9620)

```diff
-                 rootUrl: pP.c.getModel(sP, xP.h.BLOCK, !0).url
+                 rootUrl: Ne.d.getModel(ae, Pe.h.BLOCK, !0).url
```

#### 1142. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9624` → after: `L9421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9421) · [Before (L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9624)

```diff
-           const nP = await (0, mP.h)("", PP, LP, HP, (async JP => {
+           const ve = await (0, ze.k)("", ee, me, pe, (async Qe => {
```

#### 1143. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9638-L9640` → after: `L9435-L9437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9435-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9435-L9437) · [Before (L9638-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9638-L9640)

```diff
-                 } = (0, OP.d)({
-                   name: `${sP}BlockModelMeshMat`,
-                   Rp: PP,
+                 } = (0, Le.c)({
+                   name: `${ae}BlockModelMeshMat`,
+                   KN: ee,
```

#### 1144. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9642` → after: `L9439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9439) · [Before (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9642)

```diff
-                     ...(0, WP.c)(JP, fP, CP, !!vP.unlit),
+                     ...(0, Be.d)(Qe, Me, Oe, !!Ae.unlit),
```

#### 1145. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9649` → after: `L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9446) · [Before (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9649)

```diff
-                     fillMode: 0 === AP.primitive.mode ? GP.d.PointListDrawMode : GP.d.TriangleFillMode
+                     fillMode: 0 === le.primitive.mode ? ne.e.PointListDrawMode : ne.e.TriangleFillMode
```

#### 1146. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9652` → after: `L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9449) · [Before (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9652)

```diff
-                     (0, IP.s)(PP, gP.e, (0, gP.j)(yP.frames, yP.animationInterval))
+                     (0, oe.p)(ee, Ke.b, (0, Ke.f)(we.frames, we.animationInterval))
```

#### 1147. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9659` → after: `L9456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9456) · [Before (L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9659)

```diff
-             const jP = (await Promise.allSettled([JP.decodeGeometries(), wP && (0, lP.x)(wP)])).find((PP => "rejected" === PP.status));
+             const ie = (await Promise.allSettled([Qe.decodeGeometries(), re && (0, Ye.v)(re)])).find((ee => "rejected" === ee.status));
```

#### 1148. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9669` → after: `L9466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9466) · [Before (L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9669)

```diff
-           if (!ZP) throw new Error(`"${sP}" imported no renderable mesh`);
+           if (!ce) throw new Error(`"${ae}" imported no renderable mesh`);
```

#### 1149. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9673` → after: `L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9470) · [Before (L9673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9673)

```diff
-           } = ZP, hP = null !== (fP = ZP.material) && void 0 !== fP ? fP : await RP, aP = (0, zP.u)(nP, DP);
+           } = ce, Ge = null !== (Me = ce.material) && void 0 !== Me ? Me : await je, Fe = (0, fe.r)(ve, Se);
```

#### 1150. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9676` → after: `L9473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9473) · [Before (L9676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9676)

```diff
-           (0, jP.h)(aP, nP.worldMatrix(DP, !0, SP.scale), !0);
+           (0, ie.f)(Fe, ve.worldMatrix(Se, !0, Re.scale), !0);
```

#### 1151. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9685` → after: `L9482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9482) · [Before (L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9685)

```diff
-           YP.isIdentity() || (0, jP.h)(aP, YP.m, !0);
+           ge.isIdentity() || (0, ie.f)(Fe, ge.m, !0);
```

#### 1152. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9687-L9689` → after: `L9484-L9486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9484-L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9484-L9486) · [Before (L9687-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9687-L9689)

```diff
-           vP.unlit || TP || (aP.named.color = (0, zP.q)(aP.positions.length / 3, zP.b, aP.named.color));
-           const iP = (0, wP.o)((0, rP.h)().og, `${sP}blockGlbMesh`, aP);
-           return iP.sideOrientation = GP.d.ClockWiseSideOrientation, iP.rotationQuaternion = DP.part ? null : AP.Quaternion.Identity(), iP.hasVertexAlpha = !DP.primitive.draco && (0, WP.d)(DP.primitive), iP.material = hP, iP.sp = !1, iP
+           Ae.unlit || he || (Fe.named.color = (0, fe.o)(Fe.positions.length / 3, fe.c, Fe.named.color));
+           const te = (0, re.q)((0, Te.i)().CK, `${ae}blockGlbMesh`, Fe);
+           return te.sideOrientation = ne.e.ClockWiseSideOrientation, te.rotationQuaternion = Se.part ? null : le.Quaternion.Identity(), te.hasVertexAlpha = !Se.primitive.draco && (0, Be.h)(Se.primitive), te.material = Ge, te.AN = !1, te
```

#### 1153. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9708` → after: `L9505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9505) · [Before (L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9708)

```diff
-   41808: (PP, JP, RP) => {
+   41770: (ee, Qe, je) => {
```

#### 1154. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9710` → after: `L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9507) · [Before (L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9710)

```diff
-       c: () => AP
+       e: () => le
```

#### 1155. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9715` → after: `L9512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9512) · [Before (L9715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9715)

```diff
-   41856: (PP, JP, RP) => {
+   41804: (ee, Qe, je) => {
```

#### 1156. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9717` → after: `L9514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9514) · [Before (L9717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9717)

```diff
-       e: () => fP
+       b: () => Me
```

#### 1157. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9719` → after: `L9516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9516) · [Before (L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9719)

```diff
-     var AP = RP(41301);
+     var le = je(41251);
```

#### 1158. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9724` → after: `L9521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9521) · [Before (L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9724)

```diff
-         GP = (0, AP.d)(JP);
+         ne = (0, le.i)(Qe);
```

#### 1159. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9736` → after: `L9533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9533) · [Before (L9736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9736)

```diff
-   42004: (PP, JP, RP) => {
+   41921: (ee, Qe, je) => {
```

#### 1160. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9738-L9740` → after: `L9535-L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9535-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9535-L9537) · [Before (L9738-L9740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9738-L9740)

```diff
-       e: () => wP,
-       i: () => lP,
-       l: () => IP
+       c: () => re,
+       f: () => Ye,
+       i: () => oe
```

#### 1161. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9742-L9745` → after: `L9539-L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9539-L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9539-L9542) · [Before (L9742-L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9742-L9745)

```diff
-     var AP = RP(41301),
-       fP = RP(41255),
-       sP = RP(41074),
-       SP = RP(41995);
+     var le = je(41251),
+       Me = je(41212),
+       ae = je(41029),
+       Re = je(41918);
```

#### 1162. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9749-L9754` → after: `L9546-L9551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9546-L9551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9546-L9551) · [Before (L9749-L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9749-L9754)

```diff
-       const SP = PP.og.GjP[RP];
-       SP.lD(!0);
-       const lP = PP.Hg.E_(PP.JH(JP)),
-         wP = (0, AP.d)(lP),
-         IP = JP.map(((JP, RP) => JP + (wP[RP] + wP[RP + 3]) / 2 - PP.tj[RP]));
-       SP.rg.set(wP[3] - wP[0], wP[4] - wP[1], wP[5] - wP[2]);
+       const Re = ee.CK.JKe[je];
+       Re.sG(!0);
+       const Ye = ee.SK.U_(ee.Dp(Qe)),
+         re = (0, le.i)(Ye),
+         oe = Qe.map(((Qe, je) => Qe + (re[je] + re[je + 3]) / 2 - ee.oA[je]));
+       Re.JK.set(re[3] - re[0], re[4] - re[1], re[5] - re[2]);
```

#### 1163. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9762-L9764` → after: `L9559-L9561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9559-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9559-L9561) · [Before (L9762-L9764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9762-L9764)

```diff
-             sP = AP ? SP.rg.y : fP ? SP.rg.z : SP.rg.x,
-             GP = AP ? SP.rg.z : fP ? SP.rg.x : SP.rg.y;
-           return .5 + (PP - .5) * (JP % 2 === 0 ? sP : GP)
+             ae = le ? Re.JK.y : Me ? Re.JK.z : Re.JK.x,
+             ne = le ? Re.JK.z : Me ? Re.JK.x : Re.JK.y;
+           return .5 + (ee - .5) * (Qe % 2 === 0 ? ae : ne)
```

#### 1164. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9766` → after: `L9563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9563) · [Before (L9766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9766)

```diff
-       return (0, sP.z)(SP, (() => {
+       return (0, ae.v)(Re, (() => {
```

#### 1165. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9768` → after: `L9565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9565) · [Before (L9768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9768)

```diff
-       })), (0, fP.t)(SP, IP[0], IP[1], IP[2]), SP
+       })), (0, Me.o)(Re, oe[0], oe[1], oe[2]), Re
```

#### 1166. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9775-L9777` → after: `L9572-L9574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9572-L9574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9572-L9574) · [Before (L9775-L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9775-L9777)

```diff
-       const AP = SP.j,
-         fP = SP.x / JP,
-         sP = SP.x / RP,
+       const le = Re.l,
+         Me = Re.A / Qe,
+         ae = Re.A / je,
```

#### 1167. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9784` → after: `L9581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9581) · [Before (L9784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9784)

```diff
-   40959: (PP, JP, RP) => {
+   40899: (ee, Qe, je) => {
```

#### 1168. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9792-L9797` → after: `L9589-L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9589-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9589-L9594) · [Before (L9792-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9792-L9797)

```diff
-     var AP = RP(457),
-       fP = RP(2356),
-       sP = RP(41029),
-       SP = RP(41050),
-       GP = RP(40965),
-       lP = RP(41022);
+     var le = je(450),
+       Me = je(2311),
+       ae = je(40971),
+       Re = je(40992),
+       ne = je(40907),
+       Ye = je(40962);
```

#### 1169. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9864` → after: `L9661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9661) · [Before (L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9864)

```diff
-           } = IP, jP = gP.currentAnimationType, yP = null !== jP && jP !== sP.i.Movement;
+           } = oe, ie = Ke.currentAnimationType, we = null !== ie && ie !== ae.f.Movement;
```

#### 1170. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9888` → after: `L9685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9685) · [Before (L9888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9888)

```diff
-         nP || (0, lP.i)(SP[0] + vP, SP[1] + pP, SP[2] + HP, PP.eulerTrig, xP);
+         ve || (0, Ye.l)(Re[0] + Ae, Re[1] + Ne, Re[2] + pe, ee.eulerTrig, Pe);
```

#### 1171. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9895` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9692) · [Before (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9895)

```diff
-             LP[0] = -jP[0], LP[1] = -jP[1], LP[2] = -jP[2], LP[3] = jP[3], PP.takeoverRotation.set([JP.x, JP.y, JP.z, JP.w]), (0, lP.f)(LP, PP.takeoverRotation, PP.takeoverRotation), PP.takeoverPosition.set([sP.currentPosX, sP.currentPosY, sP.currentPosZ]);
+             me[0] = -ie[0], me[1] = -ie[1], me[2] = -ie[2], me[3] = ie[3], ee.takeoverRotation.set([Qe.x, Qe.y, Qe.z, Qe.w]), (0, Ye.i)(me, ee.takeoverRotation, ee.takeoverRotation), ee.takeoverPosition.set([ae.currentPosX, ae.currentPosY, ae.currentPosZ]);
```

#### 1172. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9899` → after: `L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9696) · [Before (L9899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9899)

```diff
-           if (PP.takeover += (1 - PP.takeover) * (0, lP.o)(12, fP), PP.takeover > .999) PP.takeover = 1;
+           if (ee.takeover += (1 - ee.takeover) * (0, Ye.r)(12, Me), ee.takeover > .999) ee.takeover = 1;
```

#### 1173. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9922` → after: `L9719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9719) · [Before (L9922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9922)

```diff
-           (0, lP.f)(jP, xP, xP);
+           (0, Ye.i)(ie, Pe, Pe);
```

#### 1174. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9939` → after: `L9736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9736) · [Before (L9939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9939)

```diff
-         return (AP[0] !== JP.baseRotX || AP[1] !== JP.baseRotY || AP[2] !== JP.baseRotZ) && (AP[0] = JP.baseRotX, AP[1] = JP.baseRotY, AP[2] = JP.baseRotZ, GP.Quaternion.RotationYawPitchRollToRef(JP.baseRotY, JP.baseRotX, JP.baseRotZ, HP), RP[0] = HP.x, RP[1] = HP.y, RP[2] = HP.z … [truncated]
+         return (le[0] !== Qe.baseRotX || le[1] !== Qe.baseRotY || le[2] !== Qe.baseRotZ) && (le[0] = Qe.baseRotX, le[1] = Qe.baseRotY, le[2] = Qe.baseRotZ, ne.Quaternion.RotationYawPitchRollToRef(Qe.baseRotY, Qe.baseRotX, Qe.baseRotZ, pe), je[0] = pe.x, je[1] = pe.y, je[2] = pe.z … [truncated]
```

#### 1175. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9964-L9965` → after: `L9761-L9762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9761-L9762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9761-L9762) · [Before (L9964-L9965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9964-L9965)

```diff
-         const [SP, GP, lP] = AP.b.eulerYXZFromQuaternion(sP.thinNode.rotationQuat);
-         sP.currentRotX = AP.b.computeShortestRotation(sP.baseRotX, SP), sP.currentRotY = AP.b.computeShortestRotation(sP.baseRotY, GP), sP.currentRotZ = AP.b.computeShortestRotation(sP.baseRotZ, lP), fP ? (PP.heldForClip = !0, sP.rotX = sP.currentRotX, sP.rotY = sP.currentRotY, s … [truncated]
+         const [Re, ne, Ye] = le.c.eulerYXZFromQuaternion(ae.thinNode.rotationQuat);
+         ae.currentRotX = le.c.computeShortestRotation(ae.baseRotX, Re), ae.currentRotY = le.c.computeShortestRotation(ae.baseRotY, ne), ae.currentRotZ = le.c.computeShortestRotation(ae.baseRotZ, Ye), Me ? (ee.heldForClip = !0, ae.rotX = ae.currentRotX, ae.rotY = ae.currentRotY, a … [truncated]
```

#### 1176. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9986` → after: `L9783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9783) · [Before (L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9986)

```diff
-     var hP = RP(41031);
+     var Ge = je(40978);
```

#### 1177. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9990` → after: `L9787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9787) · [Before (L9990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9990)

```diff
-       const sP = PP.og.aU,
+       const ae = ee.CK.XE,
```

#### 1178. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9992` → after: `L9789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9789) · [Before (L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9992)

```diff
-           gM: SP
+           TE: Re
```

#### 1179. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9994` → after: `L9791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9791) · [Before (L9994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9994)

```diff
-       return sP.has(RP) && sP.getCulledForEntity(RP, JP) && JP !== SP && (null === (AP = PP.pY.qsP(JP)) || void 0 === AP ? void 0 : AP.Hy) !== SP && (null === (fP = PP.pY.qsP(SP)) || void 0 === fP ? void 0 : fP.Hy) !== JP
+       return ae.has(je) && ae.getCulledForEntity(je, Qe) && Qe !== Re && (null === (le = ee.qL.Bae(Qe)) || void 0 === le ? void 0 : le.Jw) !== Re && (null === (Me = ee.qL.Bae(Re)) || void 0 === Me ? void 0 : Me.Jw) !== Qe
```

#### 1180. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L9998` → after: `L9795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9795) · [Before (L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L9998)

```diff
-         this.rV = void 0, this.mj = void 0, this.thinInstMgr = void 0, this.WU = null, this.ISP = null, this.paused = !1, this.pausedDt = 0, this.idle = !1, this.manualRotationEpoch = 0, this.rigPose = null, this.rigFrame = 0, this.writeRigNodePosition = PP => {
+         this.oV = void 0, this.xi = void 0, this.thinInstMgr = void 0, this.uE = null, this.QRe = null, this.paused = !1, this.pausedDt = 0, this.idle = !1, this.manualRotationEpoch = 0, this.rigPose = null, this.rigFrame = 0, this.writeRigNodePosition = ee => {
```

#### 1181. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10008` → after: `L9805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9805) · [Before (L10008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10008)

```diff
-           DP: fP
+           te: Me
```

#### 1182. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10010` → after: `L9807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9807) · [Before (L10010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10010)

```diff
-         fP && this.updateNodeAnimations(fP, JP, sP.e.Start)
+         Me && this.updateNodeAnimations(Me, Qe, ae.d.Start)
```

#### 1183. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10017` → after: `L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9814) · [Before (L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10017)

```diff
-           DP: AP
+           te: le
```

#### 1184. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10019` → after: `L9816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9816) · [Before (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10019)

```diff
-         JP.reset(), AP && this.updateNodeAnimations(AP, PP, sP.e.Stop)
+         Qe.reset(), le && this.updateNodeAnimations(le, ee, ae.d.Stop)
```

#### 1185. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10032` → after: `L9829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9829) · [Before (L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10032)

```diff
-         (null === (JP = this.rigPose) || void 0 === JP ? void 0 : JP.controller) !== PP && (null === (RP = this.rigPose) || void 0 === RP || RP.releaseAll(this.thinInstMgr, this.WU), this.rigPose = null === PP ? null : new nP(PP, ((PP, JP) => this.getRigNodeTransform(PP, JP)), (( … [truncated]
+         (null === (Qe = this.rigPose) || void 0 === Qe ? void 0 : Qe.controller) !== ee && (null === (je = this.rigPose) || void 0 === je || je.releaseAll(this.thinInstMgr, this.uE), this.rigPose = null === ee ? null : new ve(ee, ((ee, Qe) => this.getRigNodeTransform(ee, Qe)), (( … [truncated]
```

#### 1186. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10038` → after: `L9835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9835) · [Before (L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10038)

```diff
-         return null !== (PP = null === (JP = this.rigPose) || void 0 === JP ? void 0 : JP.controller) && void 0 !== PP ? PP : null
+         return null !== (ee = null === (Qe = this.rigPose) || void 0 === Qe ? void 0 : Qe.controller) && void 0 !== ee ? ee : null
```

#### 1187. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10042` → after: `L9839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9839) · [Before (L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10042)

```diff
-         return null !== (JP = this.nodeTransforms[this.getAliasedNodeName(PP)]) && void 0 !== JP ? JP : null
+         return null !== (Qe = this.nodeTransforms[this.getAliasedNodeName(ee)]) && void 0 !== Qe ? Qe : null
```

#### 1188. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10046-L10047` → after: `L9843-L9844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9843-L9844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9843-L9844) · [Before (L10046-L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10046-L10047)

```diff
-           if (this.thinInstMgr.getNamedNodeOrNull(this.WU, oP) !== JP) return null;
-           const PP = `${oP}#${JP}`;
+           if (this.thinInstMgr.getNamedNodeOrNull(this.uE, qe) !== Qe) return null;
+           const ee = `${qe}#${Qe}`;
```

#### 1189. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10050-L10051` → after: `L9847-L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9847-L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9847-L9848) · [Before (L10050-L10051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10050-L10051)

```diff
-         const RP = this.getOrCreateTransformIfNodeExists(JP === NP ? oP : PP);
-         return (null === RP || void 0 === RP ? void 0 : RP.thinNodeIndex) === JP ? RP : null
+         const je = this.getOrCreateTransformIfNodeExists(Qe === Je ? qe : ee);
+         return (null === je || void 0 === je ? void 0 : je.thinNodeIndex) === Qe ? je : null
```

#### 1190. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10054` → after: `L9851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9851) · [Before (L10054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10054)

```diff
-         if (this.thinInstMgr.has(this.WU))
+         if (this.thinInstMgr.has(this.uE))
```

#### 1191. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10066` → after: `L9863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9863) · [Before (L10066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10066)

```diff
-             RP || this.thinInstMgr.setNodePosition(this.WU, JP, AP, fP, sP), this.thinInstMgr.setNodeRotationEuler(this.WU, JP, SP, GP, lP), vP(PP, this.thinInstMgr, this.WU)
+             je || this.thinInstMgr.setNodePosition(this.uE, Qe, le, Me, ae), this.thinInstMgr.setNodeRotationEuler(this.uE, Qe, Re, ne, Ye), Ae(ee, this.thinInstMgr, this.uE)
```

#### 1192. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10083` → after: `L9880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9880) · [Before (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10083)

```diff
-         null !== fP && void 0 !== fP && fP.scaleBase ? (fP.scaleBase = [JP, RP, AP], jP(fP, this.thinInstMgr, this.WU)) : this.thinInstMgr.setNodeScale(this.WU, PP, JP, RP, AP)
+         null !== Me && void 0 !== Me && Me.scaleBase ? (Me.scaleBase = [Qe, je, le], ie(Me, this.thinInstMgr, this.uE)) : this.thinInstMgr.setNodeScale(this.uE, ee, Qe, je, le)
```

#### 1193. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10088` → after: `L9885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9885) · [Before (L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10088)

```diff
-           if (!this.ISP.gSP) return;
+           if (!this.QRe.jRe) return;
```

#### 1194. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10092-L10093` → after: `L9889-L9890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9889-L9890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9889-L9890) · [Before (L10092-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10092-L10093)

```diff
-         if (!this.ISP.gSP) return;
-         const AP = fP.b.lerpWeight(OP * (PP + this.pausedDt)),
+         if (!this.QRe.jRe) return;
+         const le = Me.c.lerpWeight(Le * (ee + this.pausedDt)),
```

#### 1195. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10096` → after: `L9893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9893) · [Before (L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10096)

```diff
-         null !== sP && (this.rigFrame++, SP = sP.apply((PP + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.WU, this.writeRigNodePosition, JP)), this.paused = !1, this.pausedDt = 0;
+         null !== ae && (this.rigFrame++, Re = ae.apply((ee + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.uE, this.writeRigNodePosition, Qe)), this.paused = !1, this.pausedDt = 0;
```

#### 1196. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10100` → after: `L9897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9897) · [Before (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10100)

```diff
-           if (!fP.thinNode.gSP) {
+           if (!Me.thinNode.jRe) {
```

#### 1197. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10107` → after: `L9904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9904) · [Before (L10107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10107)

```diff
-           null !== PP && 0 !== PP.rotation.length ? this.renderNodeAnimatedRotation(fP, AP) : fP.isRotDirty && this.flushNodeRotation(fP, AP), null !== PP && 0 !== PP.position.length ? this.renderNodeAnimatedPosition(fP, AP) : fP.isPosDirty && this.flushNodePosition(fP, AP), null … [truncated]
+           null !== ee && 0 !== ee.rotation.length ? this.renderNodeAnimatedRotation(Me, le) : Me.isRotDirty && this.flushNodeRotation(Me, le), null !== ee && 0 !== ee.position.length ? this.renderNodeAnimatedPosition(Me, le) : Me.isPosDirty && this.flushNodePosition(Me, le), null … [truncated]
```

#### 1198. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10121` → after: `L9918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9918) · [Before (L10121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10121)

```diff
-           if (AP.cg(PP), !AP.hasCurrentAnimationFinished()) {
+           if (le.IK(ee), !le.hasCurrentAnimationFinished()) {
```

#### 1199. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10126` → after: `L9923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9923) · [Before (L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10126)

```diff
-           fP.nP !== sP.n.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(fP, RP), this.stopAnimation(RP)) : (AP.rewindPastLoops(), this.rewindNodeAnimationTimelines(fP, RP), JP = !0)
+           Me.ge !== ae.j.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(Me, je), this.stopAnimation(je)) : (le.rewindPastLoops(), this.rewindNodeAnimationTimelines(Me, je), Qe = !0)
```

#### 1200. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10132` → after: `L9929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9929) · [Before (L10132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10132)

```diff
-           DP: RP
+           te: je
```

#### 1201. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10142` → after: `L9939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9939) · [Before (L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10142)

```diff
-           DP: RP
+           te: je
```

#### 1202. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10164` → after: `L9961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9961) · [Before (L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10164)

```diff
-               PP[0] = JP[0], PP[1] = JP[1], PP[2] = JP[2], jP(fP, this.thinInstMgr, this.WU)
+               ee[0] = Qe[0], ee[1] = Qe[1], ee[2] = Qe[2], ie(Me, this.thinInstMgr, this.uE)
```

#### 1203. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10170` → after: `L9967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9967) · [Before (L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10170)

```diff
-           RP = JP ? oP : this.getAliasedNodeName(PP);
+           je = Qe ? qe : this.getAliasedNodeName(ee);
```

#### 1204. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10174` → after: `L9971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9971) · [Before (L10174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10174)

```diff
-         const fP = JP ? NP : this.thinInstMgr.getNamedNodeOrNull(this.WU, RP);
+         const Me = Qe ? Je : this.thinInstMgr.getNamedNodeOrNull(this.uE, je);
```

#### 1205. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10186` → after: `L9983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9983) · [Before (L10186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10186)

```diff
-             return [SP, null === AP ? null : null !== (JP = null === GP || void 0 === GP || null === (RP = GP.DP) || void 0 === RP ? void 0 : RP[AP]) && void 0 !== JP ? JP : null]
+             return [Re, null === le ? null : null !== (Qe = null === ne || void 0 === ne || null === (je = ne.te) || void 0 === je ? void 0 : je[le]) && void 0 !== Qe ? Qe : null]
```

#### 1206. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10188` → after: `L9985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9985) · [Before (L10188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10188)

```diff
-           SP = this.thinInstMgr.hSP(this.WU, JP),
+           Re = this.thinInstMgr.wRe(this.uE, Qe),
```

#### 1207. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10194` → after: `L9991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R9991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L9991) · [Before (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10194)

```diff
-           restRotation: this.thinInstMgr.getRestRotation(this.WU, JP),
+           restRotation: this.thinInstMgr.getRestRotation(this.uE, Qe),
```

#### 1208. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10230` → after: `L10027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10027) · [Before (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10230)

```diff
-         return null !== (JP = null === (RP = this.nodeNameAliases) || void 0 === RP ? void 0 : RP[PP]) && void 0 !== JP ? JP : PP
+         return null !== (Qe = null === (je = this.nodeNameAliases) || void 0 === je ? void 0 : je[ee]) && void 0 !== Qe ? Qe : ee
```

#### 1209. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10236` → after: `L10033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10033) · [Before (L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10236)

```diff
-           null !== SP && (SP.animationByType[JP] = RP === sP.e.Start && null !== (AP = PP[fP]) && void 0 !== AP ? AP : null, this.updateCurrentNodeAnimation(SP), SP.currentAnimationType === JP && (SP.rotAnimationIndex = 0, SP.posAnimationIndex = 0, SP.scaleAnimationIndex = 0))
+           null !== Re && (Re.animationByType[Qe] = je === ae.d.Start && null !== (le = ee[Me]) && void 0 !== le ? le : null, this.updateCurrentNodeAnimation(Re), Re.currentAnimationType === Qe && (Re.rotAnimationIndex = 0, Re.posAnimationIndex = 0, Re.scaleAnimationIndex = 0))
```

#### 1210. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10277` → after: `L10074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10074) · [Before (L10277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10277)

```diff
-             wP = SP.iP,
+             re = Re.Ue,
```

#### 1211. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10279-L10281` → after: `L10076-L10078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10076-L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10076-L10078) · [Before (L10279-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10279-L10281)

```diff
-             gP = SP.YP;
-           switch (SP.aP) {
-             case sP.k.Linear: {
+             Ke = Re.Te;
+           switch (Re.Le) {
+             case ae.h.Linear: {
```

#### 1212. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10291` → after: `L10088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10088) · [Before (L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10291)

```diff
-             case sP.k.CatmullRomSpline: {
+             case ae.h.CatmullRomSpline: {
```

#### 1213. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10305-L10307` → after: `L10102-L10104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10102-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10102-L10104) · [Before (L10305-L10307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10305-L10307)

```diff
-                   mP: SP,
-                   OP: GP
-                 } = wP[sP], IP = Number.isFinite(SP) ? SP : 0, gP = Number.isFinite(GP) ? GP : 0;
+                   Je: Re,
+                   Ce: ne
+                 } = re[ae], oe = Number.isFinite(Re) ? Re : 0, Ke = Number.isFinite(ne) ? ne : 0;
```

#### 1214. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10313-L10314` → after: `L10110-L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10110-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10110-L10111) · [Before (L10313-L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10313-L10314)

```diff
-               const PP = SP.aP;
-               throw new Error(`Unimplemented lerp mode: ${PP}`)
+               const ee = Re.Le;
+               throw new Error(`Unimplemented lerp mode: ${ee}`)
```

#### 1215. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10337-L10339` → after: `L10134-L10136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10134-L10136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10134-L10136) · [Before (L10337-L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10337-L10339)

```diff
-         const SP = null !== JP ? AP.b.computeShortestRotation(PP.currentRotX, JP) : 0,
-           GP = null !== RP ? AP.b.computeShortestRotation(PP.currentRotY, RP) : 0,
-           lP = null !== fP ? AP.b.computeShortestRotation(PP.currentRotZ, fP) : 0,
+         const Re = null !== Qe ? le.c.computeShortestRotation(ee.currentRotX, Qe) : 0,
+           ne = null !== je ? le.c.computeShortestRotation(ee.currentRotY, je) : 0,
+           Ye = null !== Me ? le.c.computeShortestRotation(ee.currentRotZ, Me) : 0,
```

#### 1216. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10362` → after: `L10159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10159) · [Before (L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10362)

```diff
-         this.thinInstMgr.setNodeRotationEuler(this.WU, JP, RP + sP, AP + SP, fP + GP)
+         this.thinInstMgr.setNodeRotationEuler(this.uE, Qe, je + ae, le + Re, Me + ne)
```

#### 1217. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10369` → after: `L10166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10166) · [Before (L10369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10369)

```diff
-         this.thinInstMgr.setNodePosition(this.WU, PP.thinNodeIndex, JP, RP, AP)
+         this.thinInstMgr.setNodePosition(this.uE, ee.thinNodeIndex, Qe, je, le)
```

#### 1218. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10373-L10375` → after: `L10170-L10172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10170-L10172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10170-L10172) · [Before (L10373-L10375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10373-L10375)

```diff
-           mj: JP,
-           rV: RP
-         } = this, AP = void 0 === JP || void 0 === RP ? void 0 : JP.pY.tfP(RP);
+           xi: Qe,
+           oV: je
+         } = this, le = void 0 === Qe || void 0 === je ? void 0 : Qe.qL.WMe(je);
```

#### 1219. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10377` → after: `L10174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10174) · [Before (L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10377)

```diff
-         const fP = JP.pY.FPP(RP).sJP,
+         const Me = Qe.qL.Iee(je).oQe,
```

#### 1220. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10390` → after: `L10187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10187) · [Before (L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10390)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.pP = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.ce = 1
```

#### 1221. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10393` → after: `L10190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10190) · [Before (L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10393)

```diff
-         this.currentAnimationScript = PP, this.elapsedAnimationTimeMs = JP * PP.ZP, this.elapsedAnimationTimeFraction = JP, this.pP = RP
+         this.currentAnimationScript = ee, this.elapsedAnimationTimeMs = Qe * ee.Fe, this.elapsedAnimationTimeFraction = Qe, this.ce = je
```

#### 1222. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10396` → after: `L10193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10193) · [Before (L10396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10396)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.pP = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.ce = 1
```

#### 1223. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10405` → after: `L10202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10202) · [Before (L10405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10405)

```diff
-         this.pP = PP
+         this.ce = ee
```

#### 1224. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10410-L10411` → after: `L10207-L10208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10207-L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10207-L10208) · [Before (L10410-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10410-L10411)

```diff
-           ZP: JP,
-           nP: RP
+           Fe: Qe,
+           ge: je
```

#### 1225. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L10413` → after: `L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R10210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/100.js#L10210) · [Before (L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/100.js#L10413)

```diff
-         this.elapsedAnimationTimeMs += PP * this.pP, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / JP, this.elapsedAnimationTimeFraction >= 1 && RP !== sP.n.LoopOnLastFrame && (this.elapsedAnimationTimeMs = JP, this.elapsedAnimationTimeFraction = 1)
+         this.elapsedAnimationTimeMs += ee * this.ce, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / Qe, this.elapsedAnimationTimeFraction >= 1 && je !== ae.j.LoopOnLastFrame && (this.elapsedAnimationTimeMs = Qe, this.elapsedAnimationTimeFraction = 1)
```
