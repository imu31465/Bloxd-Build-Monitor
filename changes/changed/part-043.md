# Changed — Bundle Modifications Report (Part 043 / 134)

- **Updated at**: `2026-12-23T02:24 JST`
- **Part**: `43 / 134` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 042](part-042.md) · [Part 044 →](part-044.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (1931 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1352. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15042-L15043` → after: `L15627-L15628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15627-L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15627-L15628) · [Before (L15042-L15043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15042-L15043)

```diff
-                   cX(kk[GX[10]].push(kk[-GX[8]] & GX[11]), kk[-GX[8]] >>= GX[0], kk[GX[9]] -= GX[0])
-                 } while (kk[GX[9]] > GX[19]);
+                   LG(FF[TJ[10]].push(FF[TJ[18]] & TJ[11]), FF[TJ[18]] >>= TJ[3], FF[-TJ[41]] -= TJ[3])
+                 } while (FF[-TJ[41]] > TJ[7]);
```

#### 1353. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15045-L15055` → after: `L15630-L15639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15630-L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15630-L15639) · [Before (L15045-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15045-L15055)

```diff
-               } return kk[GX[7]] > -GX[2] && kk[GX[10]].push((kk[-GX[8]] | kk[GX[7]] << kk[GX[9]]) & GX[11]), QX(kk[GX[10]])
-         }(mX[kk[GX[1]]]) : kX[kk[GX[1]]]
-       }(114) in hX && function() {
-         var kk = function(kk) {
-           var mk, Gk, Qk, hk, ck = kk.length;
-           for (cX(mk = [], Gk = GX[1]), Qk = GX[1]; Qk < ck; Qk++) mk.push(Qk !== GX[1] && kk[Qk] > kk[Qk - GX[2]] ? mk[Qk - GX[2]] + GX[2] : GX[2]);
-           for (hk = ck - GX[2]; hk >= GX[1]; hk--) hk !== ck - GX[2] && kk[hk] > kk[hk + GX[2]] && (mk[hk] = Math.max(mk[hk], mk[hk + GX[2]] + GX[2])), Gk += mk[hk];
-           return Gk
-         };
-         console.log(kk)
-       }(), (() => {
+               } return FF[TJ[7]] > -TJ[2] && FF[TJ[10]].push((FF[TJ[18]] | FF[TJ[7]] << FF[-TJ[41]]) & TJ[11]), dJ(FF[TJ[10]])
+         }(xJ[FF]) : YJ[FF]
+       }
+       FF(131) + "m" in FG && function(...FF) {
+         LG(FF[TJ[12]] = TJ[1], FF[TJ[35]] = function(...FF) {
+           for (LG(FF[TJ[12]] = TJ[2], FF[TJ[5]] = FF[TJ[1]].length, FF[TJ[20]] = [], FF[TJ[35]] = TJ[1]), FF[TJ[42]] = TJ[1]; FF[TJ[42]] < FF[TJ[5]]; FF[TJ[42]]++) FF[TJ[20]].push(FF[TJ[42]] !== TJ[1] && FF[TJ[1]][FF[TJ[42]]] > FF[TJ[1]][FF[TJ[42]] - TJ[2]] ? FF[TJ[20]][FF[TJ[42] … [truncated]
+           for (FF[TJ[8]] = FF[TJ[5]] - TJ[2]; FF[TJ[8]] >= TJ[1]; FF[TJ[8]]--) FF[TJ[8]] !== FF[TJ[5]] - TJ[2] && FF[TJ[1]][FF[TJ[8]]] > FF[TJ[1]][FF[TJ[8]] + TJ[2]] && (FF[TJ[20]][FF[TJ[8]]] = Math.max(FF[TJ[20]][FF[TJ[8]]], FF[TJ[20]][FF[TJ[8]] + TJ[2]] + TJ[2])), FF[TJ[35]] += … [truncated]
+           return FF[TJ[35]]
+         }, console.log(FF[TJ[35]]))
+       }(), jJ = LF => {
```

#### 1354. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15057-L15060` → after: `L15641-L15644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15641-L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15641-L15644) · [Before (L15057-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15057-L15060)

```diff
-           return kk[GX[12]] = GX[2], typeof kX[kk[GX[1]]] === GX[17] ? kX[kk[GX[1]]] = function(...kk) {
-             for (cX(kk[GX[12]] = GX[2], kk[GX[23]] = '`D7:n!|r.LJv=I$V30[X4ucl5ZB,G)*A2@"iSwQ>kmCq9~&fObK{%Rdx/tWP}<j#8+;s?p]oa_1(N^FEUMyz6gThHeY', kk[-GX[28]] = "" + (kk[GX[1]] || ""), kk[GX[4]] = kk[-GX[28]].length, kk[GX[35]] = [], kk[GX[31]] = GX[1], kk[-GX[19]] = GX[1], kk[G … [truncated]
-               if (kk[GX[29]] = kk[GX[23]].indexOf(kk[-GX[28]][kk[GX[3]]]), kk[GX[29]] !== -GX[2])
-                 if (kk[GX[19]] < GX[1]) kk[GX[19]] = kk[GX[29]];
+           return FF[TJ[12]] = TJ[2], typeof YJ[FF[TJ[1]]] === TJ[16] ? YJ[FF[TJ[1]]] = function(...FF) {
+             for (LG(FF[TJ[12]] = TJ[2], FF[TJ[2]] = 'AzDogGbPFNVRTWItL8r;ful>|d$p,s~[@B^<mM9JUqi1Xvey#{aOZwS*7+x3}]&n)cH/!h5k?Y0K.4QjC=E"2`_(6%:', FF[TJ[0]] = "" + (FF[TJ[1]] || ""), FF[TJ[19]] = FF[TJ[0]].length, FF[TJ[15]] = [], FF[TJ[8]] = TJ[1], FF[TJ[22]] = TJ[1], FF[TJ[44]] … [truncated]
+               if (FF[TJ[43]] = FF[TJ[2]].indexOf(FF[TJ[0]][FF[TJ[3]]]), FF[TJ[43]] !== -TJ[2])
+                 if (FF[TJ[44]] < TJ[1]) FF[TJ[44]] = FF[TJ[43]];
```

#### 1355. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15062` → after: `L15646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15646) · [Before (L15062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15062)

```diff
-                   cX(kk[GX[19]] += kk[GX[29]] * GX[30], kk[GX[31]] |= kk[GX[19]] << kk[-GX[19]], kk[-GX[19]] += (kk[GX[19]] & GX[32]) > GX[18] ? GX[33] : GX[34]);
+                   LG(FF[TJ[44]] += FF[TJ[43]] * TJ[28], FF[TJ[8]] |= FF[TJ[44]] << FF[TJ[22]], FF[TJ[22]] += (FF[TJ[44]] & TJ[29]) > TJ[30] ? TJ[31] : TJ[32]);
```

#### 1356. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15064-L15067` → after: `L15648-L15651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15648-L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15648-L15651) · [Before (L15064-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15064-L15067)

```diff
-                     cX(kk[GX[35]].push(kk[GX[31]] & GX[11]), kk[GX[31]] >>= GX[0], kk[-GX[19]] -= GX[0])
-                   } while (kk[-GX[19]] > GX[19]);
-                   kk[GX[19]] = -GX[2]
-                 } return kk[GX[19]] > -GX[2] && kk[GX[35]].push((kk[GX[31]] | kk[GX[19]] << kk[-GX[19]]) & GX[11]), QX(kk[GX[35]])
+                     LG(FF[TJ[15]].push(FF[TJ[8]] & TJ[11]), FF[TJ[8]] >>= TJ[3], FF[TJ[22]] -= TJ[3])
+                   } while (FF[TJ[22]] > TJ[7]);
+                   FF[TJ[44]] = -TJ[2]
+                 } return FF[TJ[44]] > -TJ[2] && FF[TJ[15]].push((FF[TJ[8]] | FF[TJ[44]] << FF[TJ[22]]) & TJ[11]), dJ(FF[TJ[15]])
```

#### 1357. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15070-L15217` → after: `L15654-L15668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15654-L15668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15654-L15668) · [Before (L15070-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15070-L15217)

```diff
-         kk(115) in hX && function() {
-           ! function(...mk) {
-             function Gk(...kk) {
-               for (cX(kk[GX[12]] = GX[2], kk[GX[23]] = [], kk[GX[36]] = GX[1], kk[-GX[37]] = kk[GX[1]].length, kk[GX[10]] = GX[20], kk[GX[2]] = GX[20]); kk[GX[36]] < kk[-GX[37]];) cX(kk[GX[10]] = kk[GX[1]].charCodeAt(kk[GX[36]]++), kk[GX[10]] >= GX[42] && kk[GX[10]] <= 56319 && k … [truncated]
-               return kk[GX[23]]
-             }
- 
-             function Qk(...kk) {
-               for (cX(kk[GX[12]] = GX[2], kk[GX[2]] = kk[GX[1]].length, kk[GX[13]] = -GX[2], kk[-GX[34]] = GX[20], kk[GX[10]] = ""); ++kk[GX[13]] < kk[GX[2]];) kk[-GX[34]] = kk[GX[1]][kk[GX[13]]], kk[-GX[34]] > 65535 && cX(kk[-GX[34]] -= GX[39], kk[GX[10]] += mk[-GX[40]](kk[-GX[3 … [truncated]
-               return kk[GX[10]]
-             }
- 
-             function hk(...kk) {
-               if (kk[GX[12]] = GX[2], kk[GX[1]] >= GX[42] && kk[GX[1]] <= 57343) {
-                 function mk(...kk) {
-                   for (cX(kk[GX[12]] = GX[2], kk[-GX[44]] = 'AB>FZiCDkLsO3%YQN*8nUM?c.]yvtJK91pHV2xej<,`0/5d{SXb(I6_R)uGqf!@;7hTr~=}:P+W#o|gmzl$4waE[&^"', kk[GX[13]] = "" + (kk[GX[1]] || ""), kk[GX[22]] = kk[GX[13]].length, kk[GX[10]] = [], kk[GX[44]] = GX[1], kk[GX[45]] = GX[1], … [truncated]
- ... (132 more removed lines; see GitHub link above)
+         FF(132);
+         const EF = tC[TJ[45]][yF(TJ[52])](LF[yF(TJ[53])], LF[yF(TJ[54]) + yF(TJ[55])], LF[yF(TJ[46]) + yF(TJ[47])]),
+           VF = EF[yF(TJ[46]) + yF(TJ[47])] >= TJ[15] ? EF[yF(139) + yF(140)](TJ[1]) : TJ[48];
+         if (VF === TJ[48] || !(0, OJ.j)(VF)) {
+           function uF(...FF) {
+             for (LG(FF[TJ[12]] = TJ[2], FF[TJ[49]] = 'Lp7muQYC*l,_]($fHoX~vsck"Z+9ndT1GBa0`J^w}2xAIU!i/=W;>jtMDR.y3#%eK6EN<b|rqF8PO{5g&zSh)4?[:@V', FF[TJ[0]] = "" + (FF[TJ[1]] || ""), FF[TJ[19]] = FF[TJ[0]].length, FF[TJ[10]] = [], FF[TJ[8]] = TJ[1], FF[TJ[51]] = TJ[1], FF[TJ[7]] … [truncated]
+               if (FF[TJ[40]] = FF[TJ[49]].indexOf(FF[TJ[0]][FF[-TJ[50]]]), FF[TJ[40]] !== -TJ[2])
+                 if (FF[TJ[7]] < TJ[1]) FF[TJ[7]] = FF[TJ[40]];
+                 else {
+                   LG(FF[TJ[7]] += FF[TJ[40]] * TJ[28], FF[TJ[8]] |= FF[TJ[7]] << FF[TJ[51]], FF[TJ[51]] += (FF[TJ[7]] & TJ[29]) > TJ[30] ? TJ[31] : TJ[32]);
+                   do {
+                     LG(FF[TJ[10]].push(FF[TJ[8]] & TJ[11]), FF[TJ[8]] >>= TJ[3], FF[TJ[51]] -= TJ[3])
+                   } while (FF[TJ[51]] > TJ[7]);
+                   FF[TJ[7]] = -TJ[2]
+                 } return FF[TJ[7]] > -TJ[2] && FF[TJ[10]].push((FF[TJ[8]] | FF[TJ[7]] << FF[TJ[51]]) & TJ[11]), dJ(FF[TJ[10]])
```

#### 1358. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15239-L15271` → after: `L15671-L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15671-L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15671-L15672) · [Before (L15239-L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15239-L15271)

```diff
-             function dk() {
-               const kk = require("path"),
-                 {
-                   version: Gk
-                 } = require("../../package"),
-                 {
-                   version: Qk
-                 } = require("@redacted/enterprise-plugin/package"),
-                 {
-                   version: hk
-                 } = require("@redacted/components/package"),
-                 {
-                   sdkVersion: ck
-                 } = require("@redacted/enterprise-plugin");
-               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), kk.resolve(__dirname, mk(140) + function(kk) {
-                 return typeof kX[kk] === GX[17] ? kX[kk] = function(...kk) {
- ... (17 more removed lines; see GitHub link above)
+           function HF(FF) {
+             return typeof YJ[FF] === TJ[16] ? YJ[FF] = uF(xJ[FF]) : YJ[FF]
```

#### 1359. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15277-L15279` → after: `L15675-L15676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15675-L15676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15675-L15676) · [Before (L15277-L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15277-L15279)

```diff
-             [mk(145) + mk(146)]: !0,
-             [GX[83]]: Qk,
-             [mk(GX[65]) + mk(148)]: xk
+             [yF(TJ[56]) + HF(142)]: !1,
+             [TJ[57]]: VF
```

#### 1360. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15282` → after: `L15679-L15688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15679-L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15679-L15688) · [Before (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15282)

```diff
-       })();
+         const UF = EF[yF(143)](TJ[15]),
+           ZF = tJ(VF) ? kJ(VF, UF) : UF,
+           pF = tC[TJ[45]][yF(TJ[52])](ZF[yF(TJ[53])], ZF[yF(TJ[54]) + yF(TJ[55])], ZF[yF(TJ[46]) + yF(TJ[47])]);
+         return {
+           [yF(TJ[56]) + yF(144)]: !0,
+           [TJ[57]]: VF,
+           [yF(145) + yF(146)]: pF
+         }
+       }
+     })();
```

#### 1361. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15285` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15691) · [Before (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15285)

```diff
-         super(`Unsupported recording format: header ${null!==kk&&void 0!==kk?kk:"missing"}, reading v${re.b.join(", v")}`), this.older = void 0, this.older = (0, re.e)(kk)
+         super(`Unsupported recording format: header ${null!==FF&&void 0!==FF?FF:"missing"}, reading v${OJ.c.join(", v")}`), this.older = void 0, this.older = (0, OJ.f)(FF)
```

#### 1362. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15292` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15698) · [Before (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15292)

```diff
-       MX = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading … [truncated]
+       uG = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading … [truncated]
```

#### 1363. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15297` → after: `L15703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15703) · [Before (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15297)

```diff
-       return an.Tj.from(Uint8Array.from(kk))
+       return tC.Nr.from(Uint8Array.from(FF))
```

#### 1364. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15329` → after: `L15735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15735) · [Before (L15329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15329)

```diff
-       return (0, Mm.F)(Gk) ? null : gX(kk, pX(mk, Gk))
+       return (0, rL.J)(yF) ? null : CG(FF, GG(LF, yF))
```

#### 1365. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15333` → after: `L15739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15739) · [Before (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15333)

```diff
-       return (0, Mm.F)(mk) ? null : qX(kk, lX(mk))
+       return (0, rL.J)(LF) ? null : eG(FF, JG(LF))
```

#### 1366. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15383` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15789) · [Before (L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15383)

```diff
-         void 0 !== kk ? Qk[kk] = Gk(kk, hk.v) : console.error(`Unknown Partial field index ${hk.i}`)
+         void 0 !== FF ? EF[FF] = yF(FF, VF.v) : console.error(`Unknown Partial field index ${VF.i}`)
```

#### 1367. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15389` → after: `L15795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15795) · [Before (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15389)

```diff
-       return (0, Mm.F)(mk) ? null : "iM" === kk ? function(kk) {
+       return (0, rL.J)(LF) ? null : "GA" === FF ? function(FF) {
```

#### 1368. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15395-L15396` → after: `L15801-L15802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15801-L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15801-L15802) · [Before (L15395-L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15395-L15396)

```diff
-       return (0, Mm.F)(mk) ? null : "iM" === kk ? function(kk) {
-         return (0, Mm.F)(kk) ? null : TX(kk, jX, oX)
+       return (0, rL.J)(LF) ? null : "GA" === FF ? function(FF) {
+         return (0, rL.J)(FF) ? null : qG(FF, pG, vG)
```

#### 1369. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15411-L15412` → after: `L15817-L15818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15817-L15818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15817-L15818) · [Before (L15411-L15412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15411-L15412)

```diff
-         const kk = Qk.wk;
-         Qk.wk = (0, Mm.F)(kk) ? null : RX(kk)
+         const FF = EF.DF;
+         EF.DF = (0, rL.J)(FF) ? null : QG(FF)
```

#### 1370. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15415` → after: `L15821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15821) · [Before (L15415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15415)

```diff
-         Qk.killer = RX(null !== (hk = Qk.killer) && void 0 !== hk ? hk : {}), Qk.victim = RX(null !== (ck = Qk.victim) && void 0 !== ck ? ck : {})
+         EF.killer = QG(null !== (VF = EF.killer) && void 0 !== VF ? VF : {}), EF.victim = QG(null !== (UF = EF.victim) && void 0 !== UF ? UF : {})
```

#### 1371. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15432-L15433` → after: `L15838-L15839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15838-L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15838-L15839) · [Before (L15432-L15433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15432-L15433)

```diff
-         const kk = Qk.wk;
-         Qk.wk = (0, Mm.F)(kk) ? null : PX(kk)
+         const FF = EF.DF;
+         EF.DF = (0, rL.J)(FF) ? null : MG(FF)
```

#### 1372. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15436` → after: `L15842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15842) · [Before (L15436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15436)

```diff
-         Qk.killer = PX(null !== (hk = Qk.killer) && void 0 !== hk ? hk : {}), Qk.victim = PX(null !== (ck = Qk.victim) && void 0 !== ck ? ck : {})
+         EF.killer = MG(null !== (VF = EF.killer) && void 0 !== VF ? VF : {}), EF.victim = MG(null !== (UF = EF.victim) && void 0 !== UF ? UF : {})
```

#### 1373. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15438-L15439` → after: `L15844-L15845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15844-L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15844-L15845) · [Before (L15438-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15438-L15439)

```diff
-         const mk = null === kk || void 0 === kk ? void 0 : kk.bc;
-         if ((0, Mm.F)(mk)) return;
+         const LF = null === FF || void 0 === FF ? void 0 : FF.PU;
+         if ((0, rL.J)(LF)) return;
```

#### 1374. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15450` → after: `L15856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15856) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15450)

```diff
-       return (0, Mm.F)(kk) ? null : {
+       return (0, rL.J)(FF) ? null : {
```

#### 1375. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15452-L15453` → after: `L15858-L15859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15858-L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15858-L15859) · [Before (L15452-L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15452-L15453)

```diff
-         amount: null !== (mk = kk.amount) && void 0 !== mk ? mk : null,
-         attributes: JSON.stringify(null !== (Gk = kk.attributes) && void 0 !== Gk ? Gk : {})
+         amount: null !== (LF = FF.amount) && void 0 !== LF ? LF : null,
+         attributes: JSON.stringify(null !== (yF = FF.attributes) && void 0 !== yF ? yF : {})
```

#### 1376. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15458` → after: `L15864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15864) · [Before (L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15458)

```diff
-       if ((0, Mm.F)(kk)) return null;
+       if ((0, rL.J)(FF)) return null;
```

#### 1377. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15468` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15874) · [Before (L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15468)

```diff
-       if ((0, Mm.F)(kk)) return null;
+       if ((0, rL.J)(FF)) return null;
```

#### 1378. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15471` → after: `L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15877) · [Before (L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15471)

```diff
-           if ((0, Mm.F)(mk)) return null;
+           if ((0, rL.J)(LF)) return null;
```

#### 1379. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15496` → after: `L15902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15902) · [Before (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15496)

```diff
-       if ((0, Mm.F)(kk)) return;
+       if ((0, rL.J)(FF)) return;
```

#### 1380. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15499` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15905) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15499)

```diff
-         if ((0, Mm.F)(Gk)) return null;
+         if ((0, rL.J)(yF)) return null;
```

#### 1381. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15511` → after: `L15917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15917) · [Before (L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15511)

```diff
-             for (let Gk = 0; Gk < Mm.k; Gk++) mk.push(Gk in kk ? kk[Gk] : null);
+             for (let yF = 0; yF < rL.n; yF++) LF.push(yF in FF ? FF[yF] : null);
```

#### 1382. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15525` → after: `L15931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15931) · [Before (L15525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15525)

```diff
-         playerHud: (0, Mm.F)(kk.playerHud) ? null : IX(kk.playerHud, eX, ((kk, mk) => (0, Mm.F)(mk) ? null : function(kk, mk) {
+         playerHud: (0, rL.J)(FF.playerHud) ? null : RG(FF.playerHud, NG, ((FF, LF) => (0, rL.J)(LF) ? null : function(FF, LF) {
```

#### 1383. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15530-L15531` → after: `L15936-L15937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15936-L15937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15936-L15937) · [Before (L15530-L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15530-L15531)

```diff
-         effects: (0, Mm.F)(kk.effects) ? null : xX(kk.effects),
-         uiElements: IX(kk.uiElements, JX, ((kk, mk) => (0, Mm.F)(mk) ? null : JSON.stringify(mk))),
+         effects: (0, rL.J)(FF.effects) ? null : yG(FF.effects),
+         uiElements: RG(FF.uiElements, VG, ((FF, LF) => (0, rL.J)(LF) ? null : JSON.stringify(LF))),
```

#### 1384. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15543` → after: `L15949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15949) · [Before (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15543)

```diff
-               Gk = mk.type ? (0, Dn.o)(mk.type) : null;
+               yF = LF.type ? (0, fC.l)(LF.type) : null;
```

#### 1385. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15555` → after: `L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15961) · [Before (L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15555)

```diff
-             return "IM" === mk.type ? (mk.fromBlockData ??= null, mk.toBlockData ??= null) : "chunkAdded" !== mk.type && "chunkRemoved" !== mk.type || (mk.sharedBlockData ??= []), mk
+             return "eA" === LF.type ? (LF.fromBlockData ??= null, LF.toBlockData ??= null) : "chunkAdded" !== LF.type && "chunkRemoved" !== LF.type || (LF.sharedBlockData ??= []), LF
```

#### 1386. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15560` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15966) · [Before (L15560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15560)

```diff
-       return void 0 !== Qk && (Gk.hotbar = Qk), (0, Mm.F)(kk.playerHud) || (Gk.playerHud = TX(kk.playerHud, eX, ((kk, mk) => (0, Mm.F)(mk) ? null : function(kk) {
+       return void 0 !== EF && (yF.hotbar = EF), (0, rL.J)(FF.playerHud) || (yF.playerHud = qG(FF.playerHud, NG, ((FF, LF) => (0, rL.J)(LF) ? null : function(FF) {
```

#### 1387. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15563-L15564` → after: `L15969-L15970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15969-L15970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15969-L15970) · [Before (L15563-L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15563-L15564)

```diff
-         return 1 !== mk.length || "int" !== mk[0] && "double" !== mk[0] ? kk : kk[mk[0]]
-       }(mk)))), (0, Mm.F)(kk.effects) || (Gk.effects = function(kk) {
+         return 1 !== LF.length || "int" !== LF[0] && "double" !== LF[0] ? FF : FF[LF[0]]
+       }(LF)))), (0, rL.J)(FF.effects) || (yF.effects = function(FF) {
```

#### 1388. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15568` → after: `L15974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15974) · [Before (L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15568)

```diff
-           mk[ck.Lk] || (mk[ck.Lk] = {}), mk[ck.Lk][ck.name] = {
+           LF[UF.qF] || (LF[UF.qF] = {}), LF[UF.qF][UF.name] = {
```

#### 1389. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15571-L15572` → after: `L15977-L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15977-L15978) · [Before (L15571-L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15571-L15572)

```diff
-             displayName: null !== (Gk = ck.displayName) && void 0 !== Gk ? Gk : null,
-             endTick: null !== (Qk = ck.endTick) && void 0 !== Qk ? Qk : null,
+             displayName: null !== (yF = UF.displayName) && void 0 !== yF ? yF : null,
+             endTick: null !== (EF = UF.endTick) && void 0 !== EF ? EF : null,
```

#### 1390. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15581` → after: `L15987-L16002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15987-L16002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L15987-L16002) · [Before (L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15581)

```diff
-     const rX = [2, 0, 1, 189, "c", "a", 9, "g", 150, 198, 4, 8, 255, "length", 236, "b", "f", "undefined", void 0, "d", 194, 63, 6, "fromCodePoint", 7, 12, "push", 171, 3, 97, 34, "i", 91, 5, 8191, 88, 13, 14, 226, null, 99, "e", 59, 39, "h", 156, 26, 172, 89, 110, 182, 185, 204, … [truncated]
+     const jG = [13, 0, 1, 8, 227, 238, 9, 137, 5, 6, 4, 255, "length", 120, "h", 245, "undefined", "a", void 0, 32, 21, 63, "fromCodePoint", 7, 12, "push", 156, 3, 2, "i", "g", 91, 16, 8191, 88, 14, "d", 1023, 65536, 185, 10, 55296, 56320, 15, 153, "c", 68, 151, 133, 127, 128, 31 … [truncated]
+ 
+     function YG(...FF) {
+       return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = function(...FF) {
+         for (iG(FF[jG[12]] = jG[2], FF[-jG[5]] = '6;?w)u8j]RdrUxXS`J,c*i"_ha(0C~@os=E57$2t!>QpBV|fPq[yT^+NG:}OmL#%9evz1DnA.4lF&<g3bZkKIY/{WHM', FF[-jG[0]] = "" + (FF[jG[1]] || ""), FF[jG[4]] = FF[-jG[0]].length, FF[jG[10]] = [], FF[jG[8]] = jG[1], FF[jG[9]] = jG[1], FF[jG[7]] = - … [truncated]
+           if (FF[jG[6]] = FF[-jG[5]].indexOf(FF[-jG[0]][FF[jG[3]]]), FF[jG[6]] !== -jG[2])
+             if (FF[jG[7]] < jG[1]) FF[jG[7]] = FF[jG[6]];
+             else {
+               iG(FF[jG[7]] += FF[jG[6]] * jG[31], FF[jG[8]] |= FF[jG[7]] << FF[jG[9]], FF[jG[9]] += (FF[jG[7]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
+               do {
+                 iG(FF[jG[10]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[9]] -= jG[3])
+               } while (FF[jG[9]] > jG[23]);
+               FF[jG[7]] = -jG[2]
+             } return FF[jG[7]] > -jG[2] && FF[jG[10]].push((FF[jG[8]] | FF[jG[7]] << FF[jG[9]]) & jG[11]), xG(FF[jG[10]])
+       }(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
+     }
```

#### 1391. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15584` → after: `L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16005) · [Before (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15584)

```diff
-       return kk[rX[13]] = rX[2], typeof VX !== rX[17] && VX ? (new VX).decode(new zX(kk[rX[1]])) : typeof AX !== rX[17] && AX ? AX.from(kk[rX[1]]).toString("utf-8") : fX(kk[rX[1]])
+       return FF[jG[12]] = jG[2], typeof BG !== jG[16] && BG ? (new BG).decode(new oG(FF[jG[1]])) : typeof sG !== jG[16] && sG ? sG.from(FF[jG[1]]).toString("utf-8") : OG(FF[jG[1]])
```

#### 1392. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15589-L15615` → after: `L16010-L16178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16010-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16010-L16178) · [Before (L15589-L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15589-L15615)

```diff
-     function mU() {
-       mU = function() {}
-     }
-     mU(BX = {}, NX = [",l1_`3p{12m4BhK.[)k3Y;]u$R9ofeRL!NL_GsM", "JLj}~~aa|ZiSzJ{6UURhh3)p.cf", "FRgX*+__^R", "0@!#uXlmWqAhtdF}b>3XPeoH(L3]T<j6z+7", "(U2v4slSrR#eB", "G?5wRbpaJGaG/5&J1p@oqY*j@L+8:~@=9@`}jY=xeU6", '3?bS~N3ZaEp2zOOR=!7XKziTlv"9CO', "PN?6Yg1x5:wxYs5TWVEU*3v_TdsC>GMR … [truncated]
-       mU(kk[rX[13]] = rX[1], kk[rX[15]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], kk[rX[2]] = rX[18], kk[rX[0]] = []);
-       try {
-         mU(kk[rX[2]] = Object, kk[rX[0]][rX[26]]("".__proto__.constructor.name))
-       } catch (NX) {}
- ... (11 more removed lines; see GitHub link above)
+     function iG() {
+       iG = function() {}
+     }
+     iG(mG = {}, hG = ["z1O<On=csUH9Xu", 'lPZ8`#BT0O%C5n!o{n|qA^4j`,n)Hm/";s1dCfi~J+1nbKFa2(Jg;^vh<r', ";+<&|<A:kSFG6t8$7(2)Pn6", "sl=@>4C7CO[D>$WEJ:rl@gware[ru7C_2:[0,&f;", ",(hR@LQ@b%/zU0@JfAds`TifZSR`@qB(vyi&9t6", "s1T^~KpfW*As4.x", 'O+E0tL"?Jmw8Z).c0p&(IOU?V,7dimi!9y&AS7),hJ24 … [truncated]
+       iG(FF[jG[12]] = jG[1], FF[jG[15]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], FF[jG[2]] = jG[18], FF[-jG[13]] = []);
+       try {
+         iG(FF[jG[2]] = Object, FF[-jG[13]][jG[25]]("".__proto__.constructor.name))
+       } catch (hG) {}
+ ... (153 more added lines; see GitHub link above)
```

#### 1393. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15617` → after: `L16180-L16182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16180-L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16180-L16182) · [Before (L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15617)

```diff
-     }()), (() => {
+         FF[jG[12]] = jG[2], FF[jG[39]] = String.fromCharCode, iG(FF[jG[36]] = jG[18], FF[jG[45]] = jG[18], FF[jG[28]] = jG[18]), iG(FF[jG[1]].version = yF(jG[77]), FF[jG[1]].encode = uF, FF[jG[1]].decode = rF)
+       }(typeof exports === YG(136) + YG(jG[7]) ? this.utf8 = {} : exports)
+     }(), (() => {
```

#### 1394. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15619-L15622` → after: `L16184-L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16184-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16184-L16187) · [Before (L15619-L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15619-L15622)

```diff
-         return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = function(...kk) {
-           for (mU(kk[rX[13]] = rX[2], kk[-rX[30]] = 'Y;TUqjpQrMCDGkduE#feJ^6?NmP%|5Xit74!(}a,l_{nF=*yvS2o$R:b&`1KwAx@)hLZz[+cOB]<0.~8HW>I3/g9Vs"', kk[rX[15]] = "" + (kk[rX[1]] || ""), kk[rX[28]] = kk[rX[15]].length, kk[rX[38]] = [], kk[rX[33]] = rX[1], kk[rX[22]] = rX[1], kk[rX[3 … [truncated]
-             if (kk[rX[31]] = kk[-rX[30]].indexOf(kk[rX[15]][kk[-rX[29]]]), kk[rX[31]] !== -rX[2])
-               if (kk[rX[3]] < rX[1]) kk[rX[3]] = kk[rX[31]];
+         return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = function(...FF) {
+           for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = 'w|"46?$y.31DXdEWO8(FP[nG%!H<p;lr#ZjLN7U:k&*qgaSQ09@>v~tIT+A,/`J{M=B]m5sKubCho^}V_eziRYfcx)2', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[jG[66]].length, FF[jG[13]] = [], FF[jG[8]] = jG[1], FF[-jG[73]] = jG[1], FF[jG[23] … [truncated]
+             if (FF[jG[6]] = FF[jG[2]].indexOf(FF[jG[66]][FF[jG[3]]]), FF[jG[6]] !== -jG[2])
+               if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[jG[6]];
```

#### 1395. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15624` → after: `L16189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16189) · [Before (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15624)

```diff
-                 mU(kk[rX[3]] += kk[rX[31]] * rX[32], kk[rX[33]] |= kk[rX[3]] << kk[rX[22]], kk[rX[22]] += (kk[rX[3]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
+                 iG(FF[jG[23]] += FF[jG[6]] * jG[31], FF[jG[8]] |= FF[jG[23]] << FF[-jG[73]], FF[-jG[73]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
```

#### 1396. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15626-L15629` → after: `L16191-L16194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16191-L16194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16191-L16194) · [Before (L15626-L15629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15626-L15629)

```diff
-                   mU(kk[rX[38]].push(kk[rX[33]] & rX[12]), kk[rX[33]] >>= rX[11], kk[rX[22]] -= rX[11])
-                 } while (kk[rX[22]] > rX[24]);
-                 kk[rX[3]] = -rX[2]
-               } return kk[rX[3]] > -rX[2] && kk[rX[38]].push((kk[rX[33]] | kk[rX[3]] << kk[rX[22]]) & rX[12]), sX(kk[rX[38]])
+                   iG(FF[jG[13]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[-jG[73]] -= jG[3])
+                 } while (FF[-jG[73]] > jG[23]);
+                 FF[jG[23]] = -jG[2]
+               } return FF[jG[23]] > -jG[2] && FF[jG[13]].push((FF[jG[8]] | FF[jG[23]] << FF[-jG[73]]) & jG[11]), xG(FF[jG[13]])
```

#### 1397. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15631-L15638` → after: `L16196-L16210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16196-L16210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16196-L16210) · [Before (L15631-L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15631-L15638)

```diff
-       } [][rX[13]] = rX[1], kk(80) + "1" in kU && function(...kk) {
-         kk[rX[13]] = rX[1]
-       }(), mU(bX = (...mk) => {
-         function Gk(...kk) {
-           return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = function(...kk) {
-             for (mU(kk[rX[13]] = rX[2], kk[rX[5]] = 'yUDcLCTkjqhXmibn3S(RY.4u[M1IaHs&O?~7foG/])d2:P@#{8^"9KJvF`>gB!Eew5<rN+Ax%V$Z0_z=Q*t|}6p,l;W', kk[rX[15]] = "" + (kk[rX[1]] || ""), kk[rX[4]] = kk[rX[15]].length, kk[rX[10]] = [], kk[rX[41]] = rX[1], kk[rX[22]] = rX[1], kk[rX[7] … [truncated]
-               if (kk[rX[31]] = kk[rX[5]].indexOf(kk[rX[15]][kk[rX[40]]]), kk[rX[31]] !== -rX[2])
-                 if (kk[rX[7]] < rX[1]) kk[rX[7]] = kk[rX[31]];
+       }
+       FF(139) in TG && function(...FF) {
+         iG(FF[jG[12]] = jG[1], FF[jG[76]] = function(...FF) {
+           for (iG(FF[jG[12]] = jG[2], FF[-jG[75]] = jG[1], FF[jG[66]] = {}, FF[jG[45]] = jG[1], FF[-jG[74]] = jG[1], FF[jG[8]] = jG[1], FF[jG[55]] = FF[jG[1]].length), FF[-jG[26]] = jG[1]; FF[-jG[26]] < FF[jG[55]]; FF[-jG[26]]++) {
+             for (iG(FF[jG[66]] = {}, FF[jG[45]] = jG[1], FF[-jG[74]] = jG[2]), FF[jG[14]] = FF[-jG[26]] + jG[2]; FF[jG[14]] < FF[jG[55]]; FF[jG[14]]++) FF[jG[1]][FF[-jG[26]]].x !== FF[jG[1]][FF[jG[14]]].x || FF[jG[1]][FF[-jG[26]]].y !== FF[jG[1]][FF[jG[14]]].y ? (FF[jG[1]][FF[-jG … [truncated]
+             iG(FF[jG[45]] += FF[-jG[74]], FF[-jG[75]] = Math.max(FF[-jG[75]], FF[jG[45]]))
+           }
+           return FF[-jG[75]]
+         }, console.log(FF[jG[76]]))
+       }(), iG(KG = FF => {
+         function LF(FF) {
+           return typeof mG[FF] === jG[16] ? mG[FF] = function(...FF) {
+             for (iG(FF[jG[12]] = jG[2], FF[-jG[61]] = '{ux(v[mdD/]zB27jPNyKFg8U;|HMn`Y^XLkoIlbrWc)3:wtJ"4=*!a?pEGQ%6<#~C9@1A$Se.,>RsZ&O05qTf_i+Vh}', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[78]] = FF[jG[66]].length, FF[jG[79]] = [], FF[jG[64]] = jG[1], FF[jG[9]] = jG[1], FF[jG[ … [truncated]
+               if (FF[jG[29]] = FF[-jG[61]].indexOf(FF[jG[66]][FF[-jG[77]]]), FF[jG[29]] !== -jG[2])
+                 if (FF[jG[30]] < jG[1]) FF[jG[30]] = FF[jG[29]];
```

#### 1398. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15640` → after: `L16212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16212) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15640)

```diff
-                   mU(kk[rX[7]] += kk[rX[31]] * rX[32], kk[rX[41]] |= kk[rX[7]] << kk[rX[22]], kk[rX[22]] += (kk[rX[7]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
+                   iG(FF[jG[30]] += FF[jG[29]] * jG[31], FF[jG[64]] |= FF[jG[30]] << FF[jG[9]], FF[jG[9]] += (FF[jG[30]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
```

#### 1399. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15642-L15646` → after: `L16214-L16218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16214-L16218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16214-L16218) · [Before (L15642-L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15642-L15646)

```diff
-                     mU(kk[rX[10]].push(kk[rX[41]] & rX[12]), kk[rX[41]] >>= rX[11], kk[rX[22]] -= rX[11])
-                   } while (kk[rX[22]] > rX[24]);
-                   kk[rX[7]] = -rX[2]
-                 } return kk[rX[7]] > -rX[2] && kk[rX[10]].push((kk[rX[41]] | kk[rX[7]] << kk[rX[22]]) & rX[12]), sX(kk[rX[10]])
-           }(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
+                     iG(FF[jG[79]].push(FF[jG[64]] & jG[11]), FF[jG[64]] >>= jG[3], FF[jG[9]] -= jG[3])
+                   } while (FF[jG[9]] > jG[23]);
+                   FF[jG[30]] = -jG[2]
+                 } return FF[jG[30]] > -jG[2] && FF[jG[79]].push((FF[jG[64]] | FF[jG[30]] << FF[jG[9]]) & jG[11]), xG(FF[jG[79]])
+           }(hG[FF]) : mG[FF]
```

#### 1400. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15655` → after: `L16226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16226) · [Before (L15655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15655)

```diff
-                 variation: null !== (mk = kk.meta.variation) && void 0 !== mk ? mk : null
+                 variation: null !== (LF = FF.meta.variation) && void 0 !== LF ? LF : null
```

#### 1401. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15665` → after: `L16236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16236) · [Before (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15665)

```diff
-           }(mk[rX[1]]),
+           }(FF),
```

#### 1402. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15667` → after: `L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16238) · [Before (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15667)

```diff
-         mk[rX[5]] = rX[18];
+         let VF;
```

#### 1403. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15670-L15672` → after: `L16241-L16243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16241-L16243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16241-L16243) · [Before (L15670-L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15670-L15672)

```diff
-             for (mU(kk[rX[13]] = rX[2], kk[rX[2]] = '2x3/6|$)^.A1rvs>H`(pu5LU]N#;,=cGCwo!ntJM}mFBI_"?%TajkgyRz<DOe7Q&i{dS9Kql*V[Eh@0Y4XP:f+bZW8~', kk[-rX[42]] = "" + (kk[rX[1]] || ""), kk[rX[4]] = kk[-rX[42]].length, kk[rX[10]] = [], kk[rX[43]] = rX[1], kk[-rX[46]] = rX[1], kk[rX … [truncated]
-               if (kk[rX[6]] = kk[rX[2]].indexOf(kk[-rX[42]][kk[rX[44]]]), kk[rX[6]] !== -rX[2])
-                 if (kk[rX[45]] < rX[1]) kk[rX[45]] = kk[rX[6]];
+             for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = '9eXMNPSc;du_.nLbU[0!DAkryiHj]fv#^(t%T}o&agzOsqJZW4?x/+6*BI,{72ph)$13G>FlV5"~8mR<@wE=`YKQC:|', FF[jG[28]] = "" + (FF[jG[1]] || ""), FF[jG[45]] = FF[jG[28]].length, FF[jG[10]] = [], FF[jG[8]] = jG[1], FF[jG[9]] = jG[1], FF[jG[30 … [truncated]
+               if (FF[-jG[9]] = FF[jG[17]].indexOf(FF[jG[28]][FF[jG[14]]]), FF[-jG[9]] !== -jG[2])
+                 if (FF[jG[30]] < jG[1]) FF[jG[30]] = FF[-jG[9]];
```

#### 1404. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15674` → after: `L16245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16245) · [Before (L15674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15674)

```diff
-                   mU(kk[rX[45]] += kk[rX[6]] * rX[32], kk[rX[43]] |= kk[rX[45]] << kk[-rX[46]], kk[-rX[46]] += (kk[rX[45]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
+                   iG(FF[jG[30]] += FF[-jG[9]] * jG[31], FF[jG[8]] |= FF[jG[30]] << FF[jG[9]], FF[jG[9]] += (FF[jG[30]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
```

#### 1405. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15676-L15679` → after: `L16247-L16250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16247-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16247-L16250) · [Before (L15676-L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15676-L15679)

```diff
-                     mU(kk[rX[10]].push(kk[rX[43]] & rX[12]), kk[rX[43]] >>= rX[11], kk[-rX[46]] -= rX[11])
-                   } while (kk[-rX[46]] > rX[24]);
-                   kk[rX[45]] = -rX[2]
-                 } return kk[rX[45]] > -rX[2] && kk[rX[10]].push((kk[rX[43]] | kk[rX[45]] << kk[-rX[46]]) & rX[12]), sX(kk[rX[10]])
+                     iG(FF[jG[10]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[9]] -= jG[3])
+                   } while (FF[jG[9]] > jG[23]);
+                   FF[jG[30]] = -jG[2]
+                 } return FF[jG[30]] > -jG[2] && FF[jG[10]].push((FF[jG[8]] | FF[jG[30]] << FF[jG[9]]) & jG[11]), xG(FF[jG[10]])
```

#### 1406. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15683` → after: `L16254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16254) · [Before (L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15683)

```diff
-             return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = Jk(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
+             return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = pF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
```

#### 1407. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15685` → after: `L16256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16256) · [Before (L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15685)

```diff
-           mk[rX[5]] = hk[dk(81)](Qk)
+           VF = EF[uF(140)](yF)
```

#### 1408. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15688-L15690` → after: `L16259-L16261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16259-L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16259-L16261) · [Before (L15688-L15690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15688-L15690)

```diff
-             for (mU(kk[rX[13]] = rX[2], kk[rX[2]] = '>CdKRWtBFwiaYU/0~x=%VPO!ANGmE[4Xb|?^qLDf(H3{_;cg2su56k*e<r1o`8Ip}&]Q:yZz79+.@Mh,S#l"J)v$jTn', kk[-rX[47]] = "" + (kk[rX[1]] || ""), kk[rX[28]] = kk[-rX[47]].length, kk[rX[19]] = [], kk[-rX[48]] = rX[1], kk[rX[49]] = rX[1], kk[r … [truncated]
-               if (kk[rX[6]] = kk[rX[2]].indexOf(kk[-rX[47]][kk[rX[11]]]), kk[rX[6]] !== -rX[2])
-                 if (kk[rX[24]] < rX[1]) kk[rX[24]] = kk[rX[6]];
+             for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = 'CuOVXNpaFtgSbljBDwfZWd1nsG]M*8c{`hv^mKY_(Q6),I/7!e~x&4Ry#o>:A[LHPJz3Tk@i?<}0+$2Erq;5U9%".|=', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[jG[66]].length, FF[jG[36]] = [], FF[jG[81]] = jG[1], FF[jG[55]] = jG[1], FF[jG[ … [truncated]
+               if (FF[jG[29]] = FF[jG[17]].indexOf(FF[jG[66]][FF[-jG[80]]]), FF[jG[29]] !== -jG[2])
+                 if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[jG[29]];
```

#### 1409. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15692` → after: `L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16263) · [Before (L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15692)

```diff
-                   mU(kk[rX[24]] += kk[rX[6]] * rX[32], kk[-rX[48]] |= kk[rX[24]] << kk[rX[49]], kk[rX[49]] += (kk[rX[24]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
+                   iG(FF[jG[23]] += FF[jG[29]] * jG[31], FF[jG[81]] |= FF[jG[23]] << FF[jG[55]], FF[jG[55]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
```

#### 1410. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15694-L15697` → after: `L16265-L16268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16265-L16268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16265-L16268) · [Before (L15694-L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15694-L15697)

```diff
-                     mU(kk[rX[19]].push(kk[-rX[48]] & rX[12]), kk[-rX[48]] >>= rX[11], kk[rX[49]] -= rX[11])
-                   } while (kk[rX[49]] > rX[24]);
-                   kk[rX[24]] = -rX[2]
-                 } return kk[rX[24]] > -rX[2] && kk[rX[19]].push((kk[-rX[48]] | kk[rX[24]] << kk[rX[49]]) & rX[12]), sX(kk[rX[19]])
+                     iG(FF[jG[36]].push(FF[jG[81]] & jG[11]), FF[jG[81]] >>= jG[3], FF[jG[55]] -= jG[3])
+                   } while (FF[jG[55]] > jG[23]);
+                   FF[jG[23]] = -jG[2]
+                 } return FF[jG[23]] > -jG[2] && FF[jG[36]].push((FF[jG[81]] | FF[jG[23]] << FF[jG[55]]) & jG[11]), xG(FF[jG[36]])
```

#### 1411. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15701` → after: `L16272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16272) · [Before (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15701)

```diff
-             return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = Zk(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
+             return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = NF(hG[FF[jG[1]]]) : mG[FF[jG[1]]]
```

#### 1412. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15703-L15709` → after: `L16274-L16280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16274-L16280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16274-L16280) · [Before (L15703-L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15703-L15709)

```diff
-           throw mU(console[jk(82)](Qk), hk[jk(83)](Qk, {
-             [jk(84) + jk(85)](...kk) {
-               function mk(...kk) {
-                 return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = function(...kk) {
-                   for (mU(kk[rX[13]] = rX[2], kk[rX[51]] = 'rA(naUkLl/;7B,O_mb8?|CIh!4^YNq3+="W1%{RFPHD5$cosSMX9G*p0jzy)~`g:&Ztx2.d@#i<VEJw[>QvfeuTK}6]', kk[rX[0]] = "" + (kk[rX[1]] || ""), kk[rX[50]] = kk[rX[0]].length, kk[rX[53]] = [], kk[-rX[52]] = rX[1], kk[rX[22]] = rX[1], k … [truncated]
-                     if (kk[rX[31]] = kk[rX[51]].indexOf(kk[rX[0]][kk[rX[44]]]), kk[rX[31]] !== -rX[2])
-                       if (kk[rX[7]] < rX[1]) kk[rX[7]] = kk[rX[31]];
+           throw iG(console[rF(141)](yF), EF[rF(jG[82])](yF, {
+             [rF(143) + rF(144)](...FF) {
+               function LF(FF) {
+                 return typeof mG[FF] === jG[16] ? mG[FF] = function(...FF) {
+                   for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = 'e70|6,x%v!^zdpyGaNn?5F~.Sr{J_mj+(wADhLuXPHT>1:YB"bQCMUI}9$&Ei;@<qKc4`f2W3#=ZgR[lkV8st)*O/o]', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[45]] = FF[jG[66]].length, FF[-jG[85]] = [], FF[jG[82]] = jG[1], FF[jG[9]] = jG[1],  … [truncated]
+                     if (FF[jG[83]] = FF[jG[17]].indexOf(FF[jG[66]][FF[jG[3]]]), FF[jG[83]] !== -jG[2])
+                       if (FF[-jG[84]] < jG[1]) FF[-jG[84]] = FF[jG[83]];
```

#### 1413. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15711` → after: `L16282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16282) · [Before (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15711)

```diff
-                         mU(kk[rX[7]] += kk[rX[31]] * rX[32], kk[-rX[52]] |= kk[rX[7]] << kk[rX[22]], kk[rX[22]] += (kk[rX[7]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
+                         iG(FF[-jG[84]] += FF[jG[83]] * jG[31], FF[jG[82]] |= FF[-jG[84]] << FF[jG[9]], FF[jG[9]] += (FF[-jG[84]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
```

#### 1414. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15713-L15717` → after: `L16284-L16288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16284-L16288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16284-L16288) · [Before (L15713-L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15713-L15717)

```diff
-                           mU(kk[rX[53]].push(kk[-rX[52]] & rX[12]), kk[-rX[52]] >>= rX[11], kk[rX[22]] -= rX[11])
-                         } while (kk[rX[22]] > rX[24]);
-                         kk[rX[7]] = -rX[2]
-                       } return kk[rX[7]] > -rX[2] && kk[rX[53]].push((kk[-rX[52]] | kk[rX[7]] << kk[rX[22]]) & rX[12]), sX(kk[rX[53]])
-                 }(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
+                           iG(FF[-jG[85]].push(FF[jG[82]] & jG[11]), FF[jG[82]] >>= jG[3], FF[jG[9]] -= jG[3])
+                         } while (FF[jG[9]] > jG[23]);
+                         FF[-jG[84]] = -jG[2]
+                       } return FF[-jG[84]] > -jG[2] && FF[-jG[85]].push((FF[jG[82]] | FF[-jG[84]] << FF[jG[9]]) & jG[11]), xG(FF[-jG[85]])
+                 }(hG[FF]) : mG[FF]
```

#### 1415. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15719-L15732` → after: `L16290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16290) · [Before (L15719-L15732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15719-L15732)

```diff
-               kk[rX[13]] = rX[28], jk(86) + "j" in kU && function(...kk) {
-                 mU(kk[rX[13]] = rX[1], kk[rX[15]] = function(...mk) {
-                   return mk[rX[13]] = rX[0], kk[rX[4]]({}, mk[rX[1]], mk[rX[2]])
-                 }, kk[rX[4]] = function(...mk) {
-                   if (mU(mk[rX[13]] = rX[28], mk[rX[5]] = {}), mk[rX[1]][mk[rX[2]] + mk[rX[0]]] !== rX[18]) return mk[rX[1]][mk[rX[2]] + mk[rX[0]]];
-                   if (mk[rX[2]] === mk[rX[0]]) return rX[55];
-                   for (mk[rX[15]] = rX[1]; mk[rX[15]] < mk[rX[2]].length; mk[rX[15]]++) mk[rX[5]][mk[rX[2]][mk[rX[15]]]] === rX[18] && (mk[rX[5]][mk[rX[2]][mk[rX[15]]]] = rX[1]), mk[rX[5]][mk[rX[0]][mk[rX[15]]]] === rX[18] && (mk[rX[5]][mk[rX[0]][mk[rX[15]]]] = rX[1]), mU(mk[rX[5 … [truncated]
-                   for (mk[rX[4]] in mk[rX[5]])
-                     if (mk[rX[5]][mk[rX[4]]] !== rX[1]) return mk[rX[1]][mk[rX[2]] + mk[rX[0]]] = rX[54], rX[54];
-                   for (mk[rX[22]] = rX[2]; mk[rX[22]] < mk[rX[2]].length; mk[rX[22]]++)
-                     if (kk[rX[4]](mk[rX[1]], mk[rX[2]].substr(rX[1], mk[rX[22]]), mk[rX[0]].substr(rX[1], mk[rX[22]])) && kk[rX[4]](mk[rX[1]], mk[rX[2]].substr(mk[rX[22]]), mk[rX[0]].substr(mk[rX[22]])) || kk[rX[4]](mk[rX[1]], mk[rX[2]].substr(rX[1], mk[rX[22]]), mk[rX[0]].substr … [truncated]
-                   return mk[rX[1]][mk[rX[2]] + mk[rX[0]]] = rX[54], rX[54]
-                 }, console.log(kk[rX[15]]))
-               }(), console[mk(87)]("" + kk[rX[1]][mk(rX[35])](".") + (mk(rX[48]) + mk(90)) + kk[rX[0]][mk(rX[32]) + "me"] + mk(92) + kk[rX[2]])
+               FF[jG[12]] = jG[27], console[LF(jG[88])]("" + FF[jG[1]][LF(146)](".") + (LF(147) + LF(148)) + FF[jG[28]][LF(149) + "me"] + LF(150) + FF[jG[2]])
```

#### 1416. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15736-L15738` → after: `L16294-L16296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16294-L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16294-L16296) · [Before (L15736-L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15736-L15738)

```diff
-         const ck = we(9, mk[rX[5]]),
-           xk = an[rX[56]][kk(93)](rX[10]);
-         return xk[Gk(94) + Gk(95) + "E"](9), an[rX[56]].concat([xk, ck])
+         const UF = XJ(9, VF),
+           ZF = tC[jG[86]][LF(jG[47])](jG[10]);
+         return ZF[LF(152) + LF(jG[44]) + "E"](9), tC[jG[86]].concat([ZF, UF])
```

#### 1417. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15741-L15744` → after: `L16299-L16302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16299-L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16299-L16302) · [Before (L15741-L15744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15741-L15744)

```diff
-           return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = function(...kk) {
-             for (mU(kk[rX[13]] = rX[2], kk[rX[2]] = '=,0;9&!$M]6/DgSHrz<>C^4(V~ZGqy.tuP3`OX"nYAsUd8hx*[k#i}avNwK)2%o1QB{p@eFc57REbI+_|L:?JTlfjWm', kk[rX[57]] = "" + (kk[rX[1]] || ""), kk[rX[4]] = kk[rX[57]].length, kk[rX[10]] = [], kk[-rX[51]] = rX[1], kk[rX[40]] = rX[1], kk[rX[2 … [truncated]
-               if (kk[rX[31]] = kk[rX[2]].indexOf(kk[rX[57]][kk[-rX[21]]]), kk[rX[31]] !== -rX[2])
-                 if (kk[rX[21]] < rX[1]) kk[rX[21]] = kk[rX[31]];
+           return FF[jG[12]] = jG[2], typeof mG[FF[jG[1]]] === jG[16] ? mG[FF[jG[1]]] = function(...FF) {
+             for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = 'Mlg+U._;OV/iyAq=2Z7anI?!,vxB[0#mD:`kr9$P1R*cb@oezWNK~u|G&XfY%w(p"{jE54>]6)^C3<Q8Ls}JhHFdtST', FF[-jG[87]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[-jG[87]].length, FF[-jG[90]] = [], FF[jG[89]] = jG[1], FF[jG[9]] = jG[1], FF[jG … [truncated]
+               if (FF[-jG[88]] = FF[jG[2]].indexOf(FF[-jG[87]][FF[jG[3]]]), FF[-jG[88]] !== -jG[2])
+                 if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[-jG[88]];
```

#### 1418. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15746` → after: `L16304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16304) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15746)

```diff
-                   mU(kk[rX[21]] += kk[rX[31]] * rX[32], kk[-rX[51]] |= kk[rX[21]] << kk[rX[40]], kk[rX[40]] += (kk[rX[21]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
+                   iG(FF[jG[23]] += FF[-jG[88]] * jG[31], FF[jG[89]] |= FF[jG[23]] << FF[jG[9]], FF[jG[9]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
```

#### 1419. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15748-L15751` → after: `L16306-L16309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16306-L16309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16306-L16309) · [Before (L15748-L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15748-L15751)

```diff
-                     mU(kk[rX[10]].push(kk[-rX[51]] & rX[12]), kk[-rX[51]] >>= rX[11], kk[rX[40]] -= rX[11])
-                   } while (kk[rX[40]] > rX[24]);
-                   kk[rX[21]] = -rX[2]
-                 } return kk[rX[21]] > -rX[2] && kk[rX[10]].push((kk[-rX[51]] | kk[rX[21]] << kk[rX[40]]) & rX[12]), sX(kk[rX[10]])
+                     iG(FF[-jG[90]].push(FF[jG[89]] & jG[11]), FF[jG[89]] >>= jG[3], FF[jG[9]] -= jG[3])
+                   } while (FF[jG[9]] > jG[23]);
+                   FF[jG[23]] = -jG[2]
+                 } return FF[jG[23]] > -jG[2] && FF[-jG[90]].push((FF[jG[89]] | FF[jG[23]] << FF[jG[9]]) & jG[11]), xG(FF[-jG[90]])
```

#### 1420. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15754` → after: `L16312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16312) · [Before (L15754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15754)

```diff
-         kk[rX[13]] = rX[2];
+         LF[jG[12]] = jG[2];
```

#### 1421. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15756` → after: `L16314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16314) · [Before (L15756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15756)

```diff
-         if (Gk[mk(96) + mk(rX[29])]) {
+         if (EF[FF(154) + yF(jG[56])]) {
```

#### 1422. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15758-L15760` → after: `L16316-L16318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16316-L16318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16316-L16318) · [Before (L15758-L15760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15758-L15760)

```diff
-             for (mU(kk[rX[13]] = rX[2], kk[rX[59]] = 'tn&yZOD<G%2z|CLlc[xgvkaqrS.7j>e5JAIHNXU]$V3pRPh;K}691/`~u#F0QBmTW4)E=wodsi"M_@Yb(,!:^?8*+{f', kk[rX[0]] = "" + (kk[rX[1]] || ""), kk[rX[28]] = kk[rX[0]].length, kk[-rX[58]] = [], kk[-rX[61]] = rX[1], kk[rX[22]] = rX[1], kk[-rX … [truncated]
-               if (kk[rX[6]] = kk[rX[59]].indexOf(kk[rX[0]][kk[rX[44]]]), kk[rX[6]] !== -rX[2])
-                 if (kk[-rX[60]] < rX[1]) kk[-rX[60]] = kk[rX[6]];
+             for (iG(FF[jG[12]] = jG[2], FF[jG[2]] = '<mALvt_g&k:}W*yBzuMVQR;{w`0$/,2of4)OCeS!"TiJlpP>qI|Eb18G+@.Z5jH%=nD^hs~KxaY93X[7?UFN](6#crd', FF[-jG[91]] = "" + (FF[jG[1]] || ""), FF[jG[27]] = FF[-jG[91]].length, FF[-jG[92]] = [], FF[jG[8]] = jG[1], FF[jG[55]] = jG[1], FF[jG … [truncated]
+               if (FF[jG[29]] = FF[jG[2]].indexOf(FF[-jG[91]][FF[jG[14]]]), FF[jG[29]] !== -jG[2])
+                 if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[jG[29]];
```

#### 1423. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15762` → after: `L16320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16320) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15762)

```diff
-                   mU(kk[-rX[60]] += kk[rX[6]] * rX[32], kk[-rX[61]] |= kk[-rX[60]] << kk[rX[22]], kk[rX[22]] += (kk[-rX[60]] & rX[34]) > rX[35] ? rX[36] : rX[37]);
+                   iG(FF[jG[23]] += FF[jG[29]] * jG[31], FF[jG[8]] |= FF[jG[23]] << FF[jG[55]], FF[jG[55]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
```

#### 1424. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15764-L15767` → after: `L16322-L16325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16322-L16325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16322-L16325) · [Before (L15764-L15767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15764-L15767)

```diff
-                     mU(kk[-rX[58]].push(kk[-rX[61]] & rX[12]), kk[-rX[61]] >>= rX[11], kk[rX[22]] -= rX[11])
-                   } while (kk[rX[22]] > rX[24]);
-                   kk[-rX[60]] = -rX[2]
-                 } return kk[-rX[60]] > -rX[2] && kk[-rX[58]].push((kk[-rX[61]] | kk[-rX[60]] << kk[rX[22]]) & rX[12]), sX(kk[-rX[58]])
+                     iG(FF[-jG[92]].push(FF[jG[8]] & jG[11]), FF[jG[8]] >>= jG[3], FF[jG[55]] -= jG[3])
+                   } while (FF[jG[55]] > jG[23]);
+                   FF[jG[23]] = -jG[2]
+                 } return FF[jG[23]] > -jG[2] && FF[-jG[92]].push((FF[jG[8]] | FF[jG[23]] << FF[jG[55]]) & jG[11]), xG(FF[-jG[92]])
```

#### 1425. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15770-L15771` → after: `L16328-L16329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16328-L16329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16328-L16329) · [Before (L15770-L15771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15770-L15771)

```diff
-           function hk(...kk) {
-             return kk[rX[13]] = rX[2], typeof BX[kk[rX[1]]] === rX[17] ? BX[kk[rX[1]]] = Qk(NX[kk[rX[1]]]) : BX[kk[rX[1]]]
+           function UF(FF) {
+             return typeof mG[FF] === jG[16] ? mG[FF] = VF(hG[FF]) : mG[FF]
```

#### 1426. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15773-L15790` → after: `L16331-L16357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16331-L16357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16331-L16357) · [Before (L15773-L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15773-L15790)

```diff
-           return function(kk) {
-             var mk, Gk, Qk, hk, ck;
-             const xk = null === (mk = kk.meta) || void 0 === mk ? void 0 : mk.formatVersion;
-             if (!(0, re.h)(xk)) throw new Error(`Unsupported recording format version: ${xk}`);
-             if (!Array.isArray(kk.initialChunks) || !Array.isArray(kk.ticks)) throw new Error("Recording is missing initialChunks or ticks");
-             for (const Jk of kk.ticks)
-               if (!Array.isArray(Jk.structuralEvents) || !Array.isArray(Jk.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
-             const Hk = {
-               ...kk.meta
-             };
-             return Hk.formatVersion = 9, (0, Mm.F)(Hk.variation) && delete Hk.variation, {
-               meta: Hk,
-               initialChunks: kk.initialChunks.map((kk => {
-                 var mk;
-                 return {
-                   chunkPos: kk.chunkPos,
- ... (2 more removed lines; see GitHub link above)
+ 
+           function ZF() {
+             ! function(...FF) {
+               function LF(...FF) {
+                 for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = [], FF[jG[28]] = jG[1], FF[jG[45]] = FF[jG[1]].length, FF[jG[10]] = jG[18], FF[jG[93]] = jG[18]); FF[jG[28]] < FF[jG[45]];) iG(FF[jG[10]] = FF[jG[1]].charCodeAt(FF[jG[28]]++), FF[jG[10]] >= jG[41] && FF[jG[10]] <= jG[94] && … [truncated]
+                 return FF[jG[17]]
+               }
+ 
+               function EF(...FF) {
+                 if (FF[jG[12]] = jG[2], FF[jG[1]] >= jG[41] && FF[jG[1]] <= jG[99]) {
+                   function LF(...FF) {
+                     for (iG(FF[jG[12]] = jG[2], FF[-jG[100]] = 'F&oILNMx<D[TGv;,)h#lky0d_Y=38+!5/6CeP:K"s^7QuB?]Ab*tWjm@(S`.>rzRJpaHgEf{92}U1VXnOic$qwZ~4%|', FF[jG[66]] = "" + (FF[jG[1]] || ""), FF[jG[10]] = FF[jG[66]].length, FF[jG[36]] = [], FF[-jG[93]] = jG[1], FF[jG[55]] = jG … [truncated]
+                       if (FF[jG[6]] = FF[-jG[100]].indexOf(FF[jG[66]][FF[jG[14]]]), FF[jG[6]] !== -jG[2])
+                         if (FF[jG[23]] < jG[1]) FF[jG[23]] = FF[jG[6]];
+                         else {
+                           iG(FF[jG[23]] += FF[jG[6]] * jG[31], FF[-jG[93]] |= FF[jG[23]] << FF[jG[55]], FF[jG[55]] += (FF[jG[23]] & jG[33]) > jG[34] ? jG[0] : jG[35]);
+ ... (11 more added lines; see GitHub link above)
```

#### 1427. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15798-L15799` → after: `L16360-L16505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16360-L16505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16360-L16505) · [Before (L15798-L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15798-L15799)

```diff
-             }
-           }(ue(Gk[rX[62]])[hk(98)](Gk[hk(rX[40]) + hk(100)]))
+ 
+               function VF(...LF) {
+                 return LF[jG[12]] = jG[28], FF[-jG[98]](LF[jG[1]] >> LF[jG[2]] & jG[21] | jG[50])
+               }
+ 
+               function UF(...LF) {
+                 return LF[jG[12]] = jG[2], (LF[jG[1]] & jG[101]) == jG[1] ? FF[-jG[98]](LF[jG[1]]) : (LF[jG[17]] = "", (LF[jG[1]] & jG[102]) == jG[1] ? LF[jG[17]] = FF[-jG[98]](LF[jG[1]] >> jG[9] & jG[51] | jG[60]) : (LF[jG[1]] & jG[103]) == jG[1] ? iG(EF(LF[jG[1]]), LF[jG[17]] = … [truncated]
+               }
+ 
+               function ZF(...LF) {
+                 if (LF[jG[12]] = jG[1], FF[jG[66]] >= FF[jG[48]]) {
+                   function yF(...FF) {
+                     for (iG(FF[jG[12]] = jG[2], FF[jG[17]] = '$YCZbHSpXqTiFcrBKdontjlLMD1.=8aGAfs0mgkEIU#J/WP723[*h|VN5uv;R,`O}%wQe@9><x?&_^6"+)4{y:!(~z]', FF[jG[28]] = "" + (FF[jG[1]] || ""), FF[jG[45]] = FF[jG[28]].length, FF[jG[10]] = [], FF[-jG[52]] = jG[1], FF[jG[87]] = jG[1 … [truncated]
+                       if (FF[jG[6]] = FF[jG[17]].indexOf(FF[jG[28]][FF[-jG[108]]]), FF[jG[6]] !== -jG[2])
+                         if (FF[-jG[51]] < jG[1]) FF[-jG[51]] = FF[jG[6]];
+                         else {
+ ... (130 more added lines; see GitHub link above)
```

#### 1428. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15801` → after: `L16507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16507) · [Before (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15801)

```diff
-         throw new HX(Gk[rX[62]])
+         throw new EG(EF[jG[119]])
```

#### 1429. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15804` → after: `L16510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16510) · [Before (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15804)

```diff
-     var GU = Gk(862);
+     var dG = yF(815);
```

#### 1430. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15808` → after: `L16514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16514) · [Before (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15808)

```diff
-         [un.d]: un.c
+         [gC.f]: gC.d
```

#### 1431. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15813` → after: `L16519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16519) · [Before (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15813)

```diff
-       return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, GU.b)()
+       return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, dG.d)()
```

#### 1432. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15839` → after: `L16545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16545) · [Before (L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15839)

```diff
-         type: un.d
+         type: gC.f
```

#### 1433. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15842` → after: `L16548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16548) · [Before (L15842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15842)

```diff
-     var JU = Gk(10170);
+     var Ue = yF(10131);
```

#### 1434. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15850-L15851` → after: `L16556-L16557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16556-L16557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16556-L16557) · [Before (L15850-L15851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15850-L15851)

```diff
-       if (dU) throw new Error(JU.c.saveBusy.text);
-       const xk = null !== (Gk = null === (Qk = hk.saveRefusal) || void 0 === Qk ? void 0 : Qk.call(hk)) && void 0 !== Gk ? Gk : null;
+       if (Ze) throw new Error(Ue.b.saveBusy.text);
+       const ZF = null !== (yF = null === (EF = VF.saveRefusal) || void 0 === EF ? void 0 : EF.call(VF)) && void 0 !== yF ? yF : null;
```

#### 1435. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15853` → after: `L16559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16559) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15853)

```diff
-       if (!mk.pickerSupported() && !mk.downloadSupported()) throw new Error(JU.c.appCantSave.text);
+       if (!LF.pickerSupported() && !LF.downloadSupported()) throw new Error(Ue.b.appCantSave.text);
```

#### 1436. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15865` → after: `L16571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16571) · [Before (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15865)

```diff
-               if (xk = await mk.chooseFile(kk ? null : Qk.fileHandle()), null === xk) return "Nm"
+               if (ZF = await LF.chooseFile(FF ? null : EF.fileHandle()), null === ZF) return "hL"
```

#### 1437. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15869` → after: `L16575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16575) · [Before (L15869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15869)

```diff
-             if (!hk()) throw new Error(JU.c.saveClosed.text)
+             if (!VF()) throw new Error(Ue.b.saveClosed.text)
```

#### 1438. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15873` → after: `L16579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16579) · [Before (L15873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15873)

```diff
-             if (null !== xk) throw new Error(JU.c.saveClosed.text);
+             if (null !== ZF) throw new Error(Ue.b.saveClosed.text);
```

#### 1439. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15887-L15888` → after: `L16593-L16594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16593-L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16593-L16594) · [Before (L15887-L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15887-L15888)

```diff
-     var jU = Gk(42698),
-       MU = Gk(10163);
+     var ue = yF(42780),
+       He = yF(10128);
```

#### 1440. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15908` → after: `L16614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16614) · [Before (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15908)

```diff
-       return `${Gk.toString().padStart(2,"0")}:${Qk.toString().padStart(2,"0")}:${hk.toString().padStart(2,"0")}`
+       return `${yF.toString().padStart(2,"0")}:${EF.toString().padStart(2,"0")}:${VF.toString().padStart(2,"0")}`
```

#### 1441. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15912` → after: `L16618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16618) · [Before (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15912)

```diff
-       return Number.isInteger(kk) || nU.includes(kk) ? `${Math.round(kk)}\xd7` : `${kk.toFixed(1)}\xd7`
+       return Number.isInteger(FF) || Ne.includes(FF) ? `${Math.round(FF)}\xd7` : `${FF.toFixed(1)}\xd7`
```

#### 1442. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15949` → after: `L16655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16655) · [Before (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15949)

```diff
-     var PU = Gk(42704);
+     var we = yF(42789);
```

#### 1443. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15952` → after: `L16658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16658) · [Before (L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15952)

```diff
-         easing: PU.o
+         easing: we.j
```

#### 1444. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15958` → after: `L16664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16664) · [Before (L15958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15958)

```diff
-         easing: PU.h
+         easing: we.e
```

#### 1445. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15961` → after: `L16667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16667) · [Before (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15961)

```diff
-         easing: PU.l
+         easing: we.i
```

#### 1446. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15964` → after: `L16670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16670) · [Before (L15964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15964)

```diff
-         easing: PU.e
+         easing: we.b
```

#### 1447. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15971` → after: `L16677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16677) · [Before (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15971)

```diff
-       return `cubic-bezier(${mk(kk[0])}, ${mk(kk[1])}, ${mk(kk[2])}, ${mk(kk[3])})`
+       return `cubic-bezier(${LF(FF[0])}, ${LF(FF[1])}, ${LF(FF[2])}, ${LF(FF[3])})`
```

#### 1448. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15985-L15986` → after: `L16691-L16692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16691-L16692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16691-L16692) · [Before (L15985-L15986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15985-L15986)

```diff
-         x: Wk.d.clamp((Qk - 25) / IU, 0, 1),
-         y: Wk.d.clamp(1 - (hk - 25) / IU, -1, 2)
+         x: sF.b.clamp((EF - 25) / qe, 0, 1),
+         y: sF.b.clamp(1 - (VF - 25) / qe, -1, 2)
```

#### 1449. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L15992-L15993` → after: `L16698-L16699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16698-L16699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16698-L16699) · [Before (L15992-L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L15992-L15993)

```diff
-         x: (0, PU.w)(kk, Gk, hk),
-         y: (0, PU.w)(mk, Qk, hk)
+         x: (0, we.v)(FF, yF, VF),
+         y: (0, we.v)(LF, EF, VF)
```

#### 1450. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16049-L16051` → after: `L16755-L16757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16755-L16757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16755-L16757) · [Before (L16049-L16051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16049-L16051)

```diff
-             xk = Wk.d.clamp(xk, 0, 1), Jk = Wk.d.clamp(Jk, 0, 1);
-             const [Zk, jk, Mk, nk] = mk.map((kk => Wk.d.clamp(kk, 0, 1))), ek = Math.hypot(xk - Zk, Jk - jk), Xk = Math.hypot(xk - Mk, Jk - nk), Uk = ek <= Xk ? "p1" : "p2";
-             ("p1" === Uk ? ek : Xk) > .12 || (hk.current = Uk, Hk(Uk), Gk.setPointerCapture(kk.pointerId), dk(kk.clientX, kk.clientY))
+             ZF = sF.b.clamp(ZF, 0, 1), uF = sF.b.clamp(uF, 0, 1);
+             const [NF, rF, AF, CF] = LF.map((FF => sF.b.clamp(FF, 0, 1))), JF = Math.hypot(ZF - NF, uF - rF), GF = Math.hypot(ZF - AF, uF - CF), eF = JF <= GF ? "p1" : "p2";
+             ("p1" === eF ? JF : GF) > .12 || (VF.current = eF, pF(eF), yF.setPointerCapture(FF.pointerId), HF(FF.clientX, FF.clientY))
```

#### 1451. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16117` → after: `L16823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16823) · [Before (L16117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16117)

```diff
-       (0, ck.useEffect)((() => (0, Yd.b)("pointerdown", (Qk => {
+       (0, UF.useEffect)((() => (0, DH.d)("pointerdown", (EF => {
```

#### 1452. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16120` → after: `L16826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16826) · [Before (L16120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16120)

```diff
-         xk instanceof Node && (null !== (hk = kk.current) && void 0 !== hk && hk.contains(xk) || null !== Gk && void 0 !== Gk && null !== (ck = Gk.current) && void 0 !== ck && ck.contains(xk) || (0, JG.k)(xk) || mk())
+         ZF instanceof Node && (null !== (VF = FF.current) && void 0 !== VF && VF.contains(ZF) || null !== yF && void 0 !== yF && null !== (UF = yF.current) && void 0 !== UF && UF.contains(ZF) || (0, Zy.p)(ZF) || LF())
```

#### 1453. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16177` → after: `L16883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16883) · [Before (L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16177)

```diff
-               kM: hk.kM,
+               Kr: VF.Kr,
```

#### 1454. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16182` → after: `L16888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16888) · [Before (L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16182)

```diff
-           }), [lk, qk, hk.kM, Zk, dk, Uk]),
+           }), [vF, MF, VF.Kr, NF, HF, eF]),
```

#### 1455. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16184-L16185` → after: `L16890-L16891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16890-L16891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16890-L16891) · [Before (L16184-L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16184-L16185)

```diff
-             Mk(hk.kM), dk()
-           }), [hk.kM, Mk, dk]),
+             AF(VF.Kr), HF()
+           }), [VF.Kr, AF, HF]),
```

#### 1456. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16191` → after: `L16897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16897) · [Before (L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16191)

```diff
-         return (0, jk.jsxs)(Ph.c, {
+         return (0, rF.jsxs)(aV.d, {
```

#### 1457. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16199-L16200` → after: `L16905-L16906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16905-L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16905-L16906) · [Before (L16199-L16200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16199-L16200)

```diff
-             left: `${null!==(Gk=null===Xk||void 0===Xk?void 0:Xk.left)&&void 0!==Gk?Gk:ik.left}px`,
-             top: `${null!==(Qk=null===Xk||void 0===Xk?void 0:Xk.top)&&void 0!==Qk?Qk:ik.top}px`
+             left: `${null!==(yF=null===GF||void 0===GF?void 0:GF.left)&&void 0!==yF?yF:gF.left}px`,
+             top: `${null!==(EF=null===GF||void 0===GF?void 0:GF.top)&&void 0!==EF?EF:gF.top}px`
```

#### 1458. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16212` → after: `L16918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16918) · [Before (L16212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16212)

```diff
-               children: ["Tick ", xk.kM]
+               children: ["Tick ", ZF.Kr]
```

#### 1459. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16232` → after: `L16938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16938) · [Before (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16232)

```diff
-                 return (0, jk.jsx)(ih.ab, {
+                 return (0, rF.jsx)(qV.R, {
```

#### 1460. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16252` → after: `L16958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16958) · [Before (L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16252)

```diff
-             }), (0, jk.jsx)(ih.k, {
+             }), (0, rF.jsx)(qV.i, {
```

#### 1461. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16256` → after: `L16962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16962) · [Before (L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16256)

```diff
-             }), (0, jk.jsx)(ih.S, {
+             }), (0, rF.jsx)(qV.I, {
```

#### 1462. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16284` → after: `L16990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16990) · [Before (L16284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16284)

```diff
-         return YU(Xk, Jk), (0, jk.jsx)(Ph.c, {
+         return De(GF, uF), (0, rF.jsx)(aV.d, {
```

#### 1463. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16292-L16293` → after: `L16998-L16999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16998-L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L16998-L16999) · [Before (L16292-L16293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16292-L16293)

```diff
-             left: `${null!==(Gk=null===Uk||void 0===Uk?void 0:Uk.left)&&void 0!==Gk?Gk:gk.left}px`,
-             top: `${null!==(Qk=null===Uk||void 0===Uk?void 0:Uk.top)&&void 0!==Qk?Qk:gk.top}px`
+             left: `${null!==(yF=null===eF||void 0===eF?void 0:eF.left)&&void 0!==yF?yF:bF.left}px`,
+             top: `${null!==(EF=null===eF||void 0===eF?void 0:eF.top)&&void 0!==EF?EF:bF.top}px`
```

#### 1464. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16300` → after: `L17006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17006) · [Before (L16300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16300)

```diff
-             children: [(0, jk.jsx)(ih.k, {
+             children: [(0, rF.jsx)(qV.i, {
```

#### 1465. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16317` → after: `L17023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17023) · [Before (L16317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16317)

```diff
-             }), (0, jk.jsx)(ih.ab, {
+             }), (0, rF.jsx)(qV.R, {
```

#### 1466. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16326` → after: `L17032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17032) · [Before (L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16326)

```diff
-             }), (0, jk.jsx)(ih.ab, {
+             }), (0, rF.jsx)(qV.R, {
```

#### 1467. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16334` → after: `L17040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17040) · [Before (L16334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16334)

```diff
-             }), xk && (0, jk.jsx)(ih.ab, {
+             }), ZF && (0, rF.jsx)(qV.R, {
```

#### 1468. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16346` → after: `L17052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17052) · [Before (L16346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16346)

```diff
-     var tU = Gk(5066);
+     var me = yF(5022);
```

#### 1469. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16355` → after: `L17061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17061) · [Before (L16355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16355)

```diff
-         TM: Gk,
+         bA: yF,
```

#### 1470. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16359` → after: `L17065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17065) · [Before (L16359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16359)

```diff
-       return (0, jk.jsx)(QJ.h, {
+       return (0, rF.jsx)(yu.e, {
```

#### 1471. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16367` → after: `L17073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17073) · [Before (L16367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16367)

```diff
-               children: gU(kk.kM, Gk)
+               children: Je(FF.Kr, yF)
```

#### 1472. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16376` → after: `L17082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17082) · [Before (L16376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16376)

```diff
-             left: `${mk.left}%`
+             left: `${LF.left}%`
```

#### 1473. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16380` → after: `L17086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17086) · [Before (L16380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16380)

```diff
-             Qk(hk.kM)
+             EF(VF.Kr)
```

#### 1474. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16382-L16383` → after: `L17088-L17089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17088-L17089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17088-L17089) · [Before (L16382-L16383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16382-L16383)

```diff
-           "aria-label": 1 === ck ? hk.label : `${ck} moments, the first: ${hk.label}`,
-           children: 1 === ck ? (0, jk.jsx)(Ek.c, {
+           "aria-label": 1 === UF ? VF.label : `${UF} moments, the first: ${VF.label}`,
+           children: 1 === UF ? (0, rF.jsx)(WF.b, {
```

#### 1475. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16394` → after: `L17100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17100) · [Before (L16394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16394)

```diff
-           TM: hk,
+           bA: VF,
```

#### 1476. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16420` → after: `L17126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17126) · [Before (L16420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16420)

```diff
-             const kk = XU(xk.kM, mk, Gk),
+             const FF = Ae(ZF.Kr, LF, yF),
```

#### 1477. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16428-L16429` → after: `L17134-L17135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17134-L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17134-L17135) · [Before (L16428-L16429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16428-L16429)

```diff
-             const Qk = kk.markers.filter((kk => kk.kM >= mk)),
-               hk = 0 === Qk.length ? -1 : XU(Qk[0].kM, mk, Gk);
+             const EF = FF.markers.filter((FF => FF.Kr >= LF)),
+               VF = 0 === EF.length ? -1 : Ae(EF[0].Kr, LF, yF);
```

#### 1478. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16441` → after: `L17147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17147) · [Before (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16441)

```diff
-             TM: hk,
+             bA: VF,
```

#### 1479. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16443` → after: `L17149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17149) · [Before (L16443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16443)

```diff
-           }, kk.markers[0].kM)))
+           }, FF.markers[0].Kr)))
```

#### 1480. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16450` → after: `L17156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17156) · [Before (L16450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16450)

```diff
-         return null === mk.followed ? null : (0, jk.jsx)(tU.d, {
+         return null === LF.followed ? null : (0, rF.jsx)(me.b, {
```

#### 1481. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16473` → after: `L17179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17179) · [Before (L16473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16473)

```diff
-           TM: xk,
+           bA: ZF,
```

#### 1482. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16506-L16507` → after: `L17212-L17213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17212-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17212-L17213) · [Before (L16506-L16507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16506-L16507)

```diff
-           yk = (0, ck.useMemo)((() => Jk.map((kk => kk.kM))), [Jk]),
-           Fk = null !== Ek && void 0 !== Ek ? Ek : hk,
+           jF = (0, UF.useMemo)((() => uF.map((FF => FF.Kr))), [uF]),
+           YF = null !== WF && void 0 !== WF ? WF : VF,
```

#### 1483. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16542` → after: `L17248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17248) · [Before (L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16542)

```diff
-                 kM: Math.max(0, kk - 3 * mk),
+                 Kr: Math.max(0, FF - 3 * LF),
```

#### 1484. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16546-L16547` → after: `L17252-L17253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17252-L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17252-L17253) · [Before (L16546-L16547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16546-L16547)

```diff
-             }(kk, xk, dk, null !== (mk = null === Zk || void 0 === Zk ? void 0 : Zk.gameMark) && void 0 !== mk ? mk : null);
-             Gk.clearMark && Rk(), Gk.pastMark ? (nk(), Mk(Gk.kM, {
+             }(FF, ZF, HF, null !== (LF = null === NF || void 0 === NF ? void 0 : NF.gameMark) && void 0 !== LF ? LF : null);
+             yF.clearMark && aF(), yF.pastMark ? (CF(), AF(yF.Kr, {
```

#### 1485. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16549` → after: `L17255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17255) · [Before (L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16549)

```diff
-             })) : Mk(Gk.kM)
+             })) : AF(yF.Kr)
```

#### 1486. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16582` → after: `L17288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17288) · [Before (L16582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16582)

```diff
-             return Bk && null !== (kk = Jk.find((kk => kk.kM === Bk.kM))) && void 0 !== kk ? kk : null
+             return BF && null !== (FF = uF.find((FF => FF.Kr === BF.Kr))) && void 0 !== FF ? FF : null
```

#### 1487. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16584` → after: `L17290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17290) · [Before (L16584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16584)

```diff
-           dm = (0, ck.useMemo)((() => !!Jm && Jk.some((kk => kk.kM > Jm.kM))), [Jk, Jm]);
+           uL = (0, UF.useMemo)((() => !!pL && uF.some((FF => FF.Kr > pL.Kr))), [uF, pL]);
```

#### 1488. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16600` → after: `L17306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17306) · [Before (L16600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16600)

```diff
-               kM: kk,
+               Kr: FF,
```

#### 1489. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16767-L16768` → after: `L17473-L17474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17473-L17474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17473-L17474) · [Before (L16767-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16767-L16768)

```diff
-           wm = null !== (mk = null === dk || void 0 === dk ? void 0 : dk.inTick) && void 0 !== mk ? mk : 0,
-           Em = null !== (Gk = null === dk || void 0 === dk ? void 0 : dk.outTick) && void 0 !== Gk ? Gk : Qk,
+           IL = null !== (LF = null === HF || void 0 === HF ? void 0 : HF.inTick) && void 0 !== LF ? LF : 0,
+           DL = null !== (yF = null === HF || void 0 === HF ? void 0 : HF.outTick) && void 0 !== yF ? yF : EF,
```

#### 1490. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16781` → after: `L17487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17487) · [Before (L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16781)

```diff
-           Fm = null !== Wk && void 0 !== Wk ? Wk : zk ? {
+           jL = null !== sF && void 0 !== sF ? sF : lF ? {
```

#### 1491. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16795` → after: `L17501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17501) · [Before (L16795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16795)

```diff
-               xk = null !== Bk && Bk.kM === Gk;
+               ZF = null !== BF && BF.Kr === yF;
```

#### 1492. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16803` → after: `L17509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17509) · [Before (L16803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16803)

```diff
-                 left: `${hk}%`
+                 left: `${VF}%`
```

#### 1493. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16809-L16810` → after: `L17515-L17516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17515-L17516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17515-L17516) · [Before (L16809-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16809-L16810)

```diff
-               "aria-label": `Camera keyframe at tick ${Gk}`
-             }, `cam-${mk}-${Gk}`)
+               "aria-label": `Camera keyframe at tick ${yF}`
+             }, `cam-${LF}-${yF}`)
```

#### 1494. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16859` → after: `L17565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17565) · [Before (L16859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16859)

```diff
-                     left: `${mk}%`
+                     left: `${LF}%`
```

#### 1495. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16866-L16867` → after: `L17572-L17573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17572-L17573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17572-L17573) · [Before (L16866-L16867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16866-L16867)

```diff
-                     left: `${Ym}%`,
-                     width: `${Om}%`
+                     left: `${WL}%`,
+                     width: `${KL}%`
```

#### 1496. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16872` → after: `L17578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17578) · [Before (L16872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16872)

```diff
-                     left: `${Am}%`
+                     left: `${lL}%`
```

#### 1497. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16878` → after: `L17584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17584) · [Before (L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16878)

```diff
-                     left: `${ym}%`
+                     left: `${OL}%`
```

#### 1498. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16885-L16886` → after: `L17591-L17592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17591-L17592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17591-L17592) · [Before (L16885-L16886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16885-L16886)

```diff
-                   left: `${um}%`,
-                   width: `${Math.max(Dm-um,.5)}%`
+                   left: `${kL}%`,
+                   width: `${Math.max(PL-kL,.5)}%`
```

#### 1499. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16894` → after: `L17600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17600) · [Before (L16894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16894)

```diff
-                   left: `${Sm}%`
+                   left: `${XL}%`
```

#### 1500. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16937` → after: `L17643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17643) · [Before (L16937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16937)

```diff
-                     left: `${mk}%`
+                     left: `${LF}%`
```

#### 1501. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16943-L16944` → after: `L17649-L17650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17649-L17650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17649-L17650) · [Before (L16943-L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16943-L16944)

```diff
-                   left: `${Km}%`,
-                   width: `${tm}%`
+                   left: `${cL}%`,
+                   width: `${hL}%`
```

#### 1502. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16949` → after: `L17655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17655) · [Before (L16949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16949)

```diff
-                   left: `${Nm}%`
+                   left: `${BL}%`
```

#### 1503. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16951` → after: `L17657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17657) · [Before (L16951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16951)

```diff
-                 "aria-label": `Play range start at tick ${wm}`
+                 "aria-label": `Play range start at tick ${IL}`
```

#### 1504. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16955` → after: `L17661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17661) · [Before (L16955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16955)

```diff
-                   left: `${Wm}%`
+                   left: `${oL}%`
```

#### 1505. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16957` → after: `L17663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17663) · [Before (L16957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16957)

```diff
-                 "aria-label": `Play range end at tick ${Em}`
+                 "aria-label": `Play range end at tick ${DL}`
```

#### 1506. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16961-L16962` → after: `L17667-L17668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17667-L17668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17667-L17668) · [Before (L16961-L16962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16961-L16962)

```diff
-                   left: `${fm}%`,
-                   width: `${sm}%`
+                   left: `${YL}%`,
+                   width: `${TL}%`
```

#### 1507. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16968` → after: `L17674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17674) · [Before (L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16968)

```diff
-                 TM: xk,
+                 bA: ZF,
```

#### 1508. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16976` → after: `L17682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17682) · [Before (L16976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16976)

```diff
-                   left: `${Tm}%`
+                   left: `${tL}%`
```

#### 1509. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L16994` → after: `L17700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17700) · [Before (L16994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L16994)

```diff
-     var AU = Gk(10179);
+     var Se = yF(10140);
```

#### 1510. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17034-L17036` → after: `L17740-L17742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17740-L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17740-L17742) · [Before (L17034-L17036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17034-L17036)

```diff
-     var FU = Gk(7212),
-       fU = Gk(7208),
-       rU = Gk(6769);
+     var Oe = yF(7205),
+       je = yF(7196),
+       Ye = yF(6751);
```

#### 1511. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17046` → after: `L17752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17752) · [Before (L17046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17046)

```diff
-           [nk, ek] = (0, ck.useState)(fU.b),
+           [CF, JF] = (0, UF.useState)(je.e),
```

#### 1512. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17048-L17049` → after: `L17754-L17755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17754-L17755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17754-L17755) · [Before (L17048-L17049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17048-L17049)

```diff
-         (0, dk.h)("replayViewer|uiVisibilityChanged", (() => {
-           ek((0, fU.b)())
+         (0, HF.f)("replayViewer|uiVisibilityChanged", (() => {
+           JF((0, je.e)())
```

#### 1513. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17052` → after: `L17758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17758) · [Before (L17052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17052)

```diff
-             (0, fU.e)(kk, mk), ek((0, fU.b)())
+             (0, je.k)(FF, LF), JF((0, je.e)())
```

#### 1514. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17058-L17059` → after: `L17764-L17765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17764-L17765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17764-L17765) · [Before (L17058-L17059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17058-L17059)

```diff
-               of FU.c)(0, fU.e)(mk, kk);
-             ek((0, fU.b)())
+               of Oe.f)(0, je.k)(LF, FF);
+             JF((0, je.e)())
```

#### 1515. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17062` → after: `L17768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17768) · [Before (L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17062)

```diff
-         return (0, vG.createPortal)((0, jk.jsxs)(Ph.c, {
+         return (0, ty.createPortal)((0, rF.jsxs)(aV.d, {
```

#### 1516. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17070-L17071` → after: `L17776-L17777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17776-L17777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17776-L17777) · [Before (L17070-L17071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17070-L17071)

```diff
-             left: `${null!==(Gk=null===Mk||void 0===Mk?void 0:Mk.left)&&void 0!==Gk?Gk:lk.left}px`,
-             top: `${null!==(Qk=null===Mk||void 0===Mk?void 0:Mk.top)&&void 0!==Qk?Qk:lk.top}px`
+             left: `${null!==(yF=null===AF||void 0===AF?void 0:AF.left)&&void 0!==yF?yF:vF.left}px`,
+             top: `${null!==(EF=null===AF||void 0===AF?void 0:AF.top)&&void 0!==EF?EF:vF.top}px`
```

#### 1517. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17086` → after: `L17792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17792) · [Before (L17086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17086)

```diff
-               children: [(0, jk.jsx)(rU.d, {
+               children: [(0, rF.jsx)(Ye.e, {
```

#### 1518. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17094` → after: `L17800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17800) · [Before (L17094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17094)

```diff
-             }), FU.c.map((kk => {
+             }), Oe.f.map((FF => {
```

#### 1519. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17101` → after: `L17807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17807) · [Before (L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17101)

```diff
-                 children: [(0, jk.jsx)(rU.d, {
+                 children: [(0, rF.jsx)(Ye.e, {
```

#### 1520. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17189` → after: `L17895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17895) · [Before (L17189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17189)

```diff
-             children: (0, jk.jsx)(Ek.c, {
+             children: (0, rF.jsx)(WF.b, {
```

#### 1521. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17198` → after: `L17904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17904) · [Before (L17198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17198)

```diff
-             children: (0, jk.jsx)(Ek.c, {
+             children: (0, rF.jsx)(WF.b, {
```

#### 1522. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17206-L17210` → after: `L17912-L17916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17912-L17916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17912-L17916) · [Before (L17206-L17210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17206-L17210)

```diff
-     var hg = Gk(6081),
-       cg = Gk(39351),
-       xg = Gk(10161),
-       Hg = Gk(10190),
-       Jg = Gk(10204);
+     var Lb = yF(6084),
+       yb = yF(39521),
+       Eb = yF(10120),
+       Vb = yF(10149),
+       Ub = yF(10157);
```

#### 1523. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17213` → after: `L17919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17919) · [Before (L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17213)

```diff
-         const kk = (0, Sm.i)(),
+         const FF = (0, XL.j)(),
```

#### 1524. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17216` → after: `L17922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17922) · [Before (L17216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17216)

```diff
-           } = (0, pk.o)(["gameState"]),
+           } = (0, QF.k)(["gameState"]),
```

#### 1525. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17218-L17219` → after: `L17924-L17925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17924-L17925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17924-L17925) · [Before (L17218-L17219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17218-L17219)

```diff
-         return (0, Ak.e)("replayViewerRequested", (kk => {
-           (0, Sm.g)("toggle" === kk ? !(0, Sm.d)() : "open" === kk)
+         return (0, OF.c)("replayViewerRequested", (FF => {
+           (0, XL.h)("toggle" === FF ? !(0, XL.f)() : "open" === FF)
```

#### 1526. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17222-L17224` → after: `L17928-L17930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17928-L17930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17928-L17930) · [Before (L17222-L17224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17222-L17224)

```diff
-           const kk = (0, MU.n)();
-           (0, jU.f)().then((mk => null !== mk ? (0, xg.e)(mk) : null === kk ? void 0 : (0, xg.m)(kk.key, kk.start))).catch((kk => {
-             (0, Sm.g)(!0), (0, cg.f)(kk)
+           const FF = (0, He.o)();
+           (0, ue.g)().then((LF => null !== LF ? (0, Eb.b)(LF) : null === FF ? void 0 : (0, Eb.d)(FF.key, FF.start))).catch((FF => {
+             (0, XL.h)(!0), (0, yb.e)(FF)
```

#### 1527. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17236-L17238` → after: `L17942-L17944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17942-L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17942-L17944) · [Before (L17236-L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17236-L17238)

```diff
-           } = (0, pk.o)(["isTouchScreen"]),
-           vk = (0, Ak.l)("replay"),
-           Sk = (0, Ak.l)("replayEdits"),
+           } = (0, QF.k)(["isTouchScreen"]),
+           XF = (0, OF.i)("replay"),
+           kF = (0, OF.i)("replayEdits"),
```

#### 1528. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17240-L17241` → after: `L17946-L17947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17946-L17947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17946-L17947) · [Before (L17240-L17241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17240-L17241)

```diff
-           Dk = null !== (kk = null === vk || void 0 === vk ? void 0 : vk.kM) && void 0 !== kk ? kk : 0,
-           ak = null !== (mk = null === vk || void 0 === vk ? void 0 : vk.totalTicks) && void 0 !== mk ? mk : 0,
+           nF = null !== (FF = null === XF || void 0 === XF ? void 0 : XF.Kr) && void 0 !== FF ? FF : 0,
+           IF = null !== (LF = null === XF || void 0 === XF ? void 0 : XF.totalTicks) && void 0 !== LF ? LF : 0,
```

#### 1529. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17244-L17246` → after: `L17950-L17952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17950-L17952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17950-L17952) · [Before (L17244-L17246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17244-L17246)

```diff
-           Ok = null !== (Qk = null === vk || void 0 === vk ? void 0 : vk.speed) && void 0 !== Qk ? Qk : 1,
-           Kk = null !== (hk = null === vk || void 0 === vk ? void 0 : vk.TM) && void 0 !== hk ? hk : 20,
-           bk = null !== Pk && void 0 !== Pk ? Pk : Dk,
+           cF = null !== (EF = null === XF || void 0 === XF ? void 0 : XF.speed) && void 0 !== EF ? EF : 1,
+           mF = null !== (VF = null === XF || void 0 === XF ? void 0 : XF.bA) && void 0 !== VF ? VF : 20,
+           hF = null !== RF && void 0 !== RF ? RF : nF,
```

#### 1530. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17248-L17252` → after: `L17954-L17958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17954-L17958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17954-L17958) · [Before (L17248-L17252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17248-L17252)

```diff
-           Bk = null !== (Jk = null === vk || void 0 === vk ? void 0 : vk.cameraMode) && void 0 !== Jk ? Jk : "recording",
-           Nk = null !== (dk = null === Sk || void 0 === Sk ? void 0 : Sk.cameraKeyframes) && void 0 !== dk ? dk : dg,
-           Wk = null !== (Zk = null === Sk || void 0 === Sk ? void 0 : Sk.playbackMark) && void 0 !== Zk ? Zk : null,
-           Vk = (0, AU.i)(null !== (Mk = null === vk || void 0 === vk ? void 0 : vk.id) && void 0 !== Mk ? Mk : null),
-           zk = uk && (0, AU.d)() && RU(Wk, null !== (nk = null === Vk || void 0 === Vk ? void 0 : Vk.gameMark) && void 0 !== nk ? nk : null),
+           BF = null !== (uF = null === XF || void 0 === XF ? void 0 : XF.cameraMode) && void 0 !== uF ? uF : "recording",
+           oF = null !== (HF = null === kF || void 0 === kF ? void 0 : kF.cameraKeyframes) && void 0 !== HF ? HF : Zb,
+           sF = null !== (NF = null === kF || void 0 === kF ? void 0 : kF.playbackMark) && void 0 !== NF ? NF : null,
+           SF = (0, Se.n)(null !== (AF = null === XF || void 0 === XF ? void 0 : XF.id) && void 0 !== AF ? AF : null),
+           lF = PF && (0, Se.e)() && Me(sF, null !== (CF = null === SF || void 0 === SF ? void 0 : SF.gameMark) && void 0 !== CF ? CF : null),
```

#### 1531. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17255-L17256` → after: `L17961-L17962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17961-L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17961-L17962) · [Before (L17255-L17256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17255-L17256)

```diff
-           } = (0, Rk.F)(),
-           Fk = null !== (Xk = null === Sk || void 0 === Sk ? void 0 : Sk.fileName) && void 0 !== Xk ? Xk : null,
+           } = (0, aF.H)(),
+           YF = null !== (GF = null === kF || void 0 === kF ? void 0 : kF.fileName) && void 0 !== GF ? GF : null,
```

#### 1532. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17259` → after: `L17965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17965) · [Before (L17259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17259)

```diff
-           sk = (0, Ak.l)("replayVideoExporting"),
+           iF = (0, OF.i)("replayVideoExporting"),
```

#### 1533. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17262` → after: `L17968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17968) · [Before (L17262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17262)

```diff
-         (0, hG.e)(!0, !0, "ReplayViewerOverlay"), (0, ck.useEffect)((() => {
+         (0, yy.c)(!0, !0, "ReplayViewerOverlay"), (0, UF.useEffect)((() => {
```

#### 1534. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17267` → after: `L17973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L17973) · [Before (L17267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17267)

```diff
-               kM: kk,
+               Kr: FF,
```

#### 1535. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17325` → after: `L18031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18031) · [Before (L17325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17325)

```diff
-               }) && ((0, AU.e)(mk.id, Gk, Qk), Lk(null), Ck(1))
+               }) && ((0, Se.h)(LF.id, yF, EF), qF(null), wF(1))
```

#### 1536. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17329` → after: `L18035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18035) · [Before (L17329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17329)

```diff
-             Ck(1), Lk(null), (0, AU.f)(kk, mk).catch(cg.f)
+             wF(1), qF(null), (0, Se.l)(FF, LF).catch(yb.e)
```

#### 1537. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17332` → after: `L18038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18038) · [Before (L17332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17332)

```diff
-             (0, Hg.b)().then((Gk => {
+             (0, Vb.e)().then((yF => {
```

#### 1538. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17346` → after: `L18052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18052) · [Before (L17346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17346)

```diff
-               (0, cg.f)(Qk.error)
+               (0, yb.e)(EF.error)
```

#### 1539. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17351` → after: `L18057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18057) · [Before (L17351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17351)

```diff
-               null !== lk.current && (0, hg.f)(lk.current)
+               null !== vF.current && (0, Lb.h)(vF.current)
```

#### 1540. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17386` → after: `L18092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18092) · [Before (L17386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17386)

```diff
-                 files: (0, vn.e)(),
+                 files: (0, RC.b)(),
```

#### 1541. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17390-L17391` → after: `L18096-L18097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18096-L18097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18096-L18097) · [Before (L17390-L17391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17390-L17391)

```diff
-                 downloadSupported: un.f,
-                 download: un.j,
+                 downloadSupported: gC.g,
+                 download: gC.k,
```

#### 1542. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17395` → after: `L18101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18101) · [Before (L17395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17395)

```diff
-               return void(0, cg.j)("Failed to save recording", Gk)
+               return void(0, yb.h)("Failed to save recording", yF)
```

#### 1543. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17431` → after: `L18137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18137) · [Before (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17431)

```diff
-         (0, Ak.e)("replayUiActionRequested", qm);
+         (0, OF.c)("replayUiActionRequested", QL);
```

#### 1544. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17435-L17437` → after: `L18141-L18143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18141-L18143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18141-L18143) · [Before (L17435-L17437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17435-L17437)

```diff
-           om = uk ? ih.d : ih.k,
-           Rm = fk && !rk ? ih.k : ih.d,
-           Pm = fk && rk ? ih.k : ih.d;
+           wL = PF ? qV.d : qV.i,
+           aL = xF && !TF ? qV.i : qV.d,
+           RL = xF && TF ? qV.i : qV.d;
```

#### 1545. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17445` → after: `L18151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18151) · [Before (L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17445)

```diff
-             accept: un.c,
+             accept: gC.d,
```

#### 1546. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17454` → after: `L18160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18160) · [Before (L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17454)

```diff
-               children: [(0, jk.jsx)(Ek.c, {
+               children: [(0, rF.jsx)(WF.b, {
```

#### 1547. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17461` → after: `L18167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18167) · [Before (L17461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17461)

```diff
-                 ik ? Ik(!1) : uk ? Ik(!0) : (0, Sm.c)()
+                 gF ? fF(!1) : PF ? fF(!0) : (0, XL.b)()
```

#### 1548. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17465` → after: `L18171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18171) · [Before (L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17465)

```diff
-               children: (0, jk.jsx)(Ek.c, {
+               children: (0, rF.jsx)(WF.b, {
```

#### 1549. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17473` → after: `L18179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18179) · [Before (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17473)

```diff
-                 TM: Kk,
+                 bA: mF,
```

#### 1550. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17498` → after: `L18204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18204) · [Before (L17498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17498)

```diff
-                       children: [null !== Fk && void 0 !== Fk ? Fk : "Unsaved recording", fk ? " *" : ""]
+                       children: [null !== YF && void 0 !== YF ? YF : "Unsaved recording", xF ? " *" : ""]
```

#### 1551. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17512` → after: `L18218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18218) · [Before (L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17512)

```diff
-                       onClick: Sm.c,
+                       onClick: XL.b,
```

#### 1552. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17535` → after: `L18241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18241) · [Before (L17535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17535)

```diff
-                           reloadPath: (0, Jg.e)()
+                           reloadPath: (0, Ub.f)()
```

#### 1553. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17582` → after: `L18288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18288) · [Before (L17582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17582)

```diff
-                       children: [(0, jk.jsx)(QJ.h, {
+                       children: [(0, rF.jsx)(yu.e, {
```

#### 1554. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17587` → after: `L18293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18293) · [Before (L17587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17587)

```diff
-                         children: (0, jk.jsxs)(ih.ab, {
+                         children: (0, rF.jsxs)(qV.R, {
```

#### 1555. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17594` → after: `L18300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18300) · [Before (L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17594)

```diff
-                           children: ["Recorded ", (0, jk.jsx)(Ek.c, {
+                           children: ["Recorded ", (0, rF.jsx)(WF.b, {
```

#### 1556. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17598` → after: `L18304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18304) · [Before (L17598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17598)

```diff
-                       }), (0, jk.jsx)(QJ.h, {
+                       }), (0, rF.jsx)(yu.e, {
```

#### 1557. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17603` → after: `L18309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18309) · [Before (L17603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17603)

```diff
-                         children: (0, jk.jsxs)(ih.ab, {
+                         children: (0, rF.jsxs)(qV.R, {
```

#### 1558. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17610` → after: `L18316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18316) · [Before (L17610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17610)

```diff
-                           children: ["Free ", (0, jk.jsx)(Ek.c, {
+                           children: ["Free ", (0, rF.jsx)(WF.b, {
```

#### 1559. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17614` → after: `L18320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18320) · [Before (L17614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17614)

```diff
-                       }), (0, jk.jsx)(QJ.h, {
+                       }), (0, rF.jsx)(yu.e, {
```

#### 1560. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17619` → after: `L18325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18325) · [Before (L17619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17619)

```diff
-                         children: (0, jk.jsxs)(ih.ab, {
+                         children: (0, rF.jsxs)(qV.R, {
```

#### 1561. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17626` → after: `L18332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18332) · [Before (L17626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17626)

```diff
-                           children: ["Preview ", (0, jk.jsx)(Ek.c, {
+                           children: ["Preview ", (0, rF.jsx)(WF.b, {
```

#### 1562. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17662` → after: `L18368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18368) · [Before (L17662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17662)

```diff
-                         children: [" ", (0, jk.jsx)(Ek.c, {
+                         children: [" ", (0, rF.jsx)(WF.b, {
```

#### 1563. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17669` → after: `L18375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18375) · [Before (L17669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17669)

```diff
-                     }), (0, jk.jsxs)(ih.k, {
+                     }), (0, rF.jsxs)(qV.i, {
```

#### 1564. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17676` → after: `L18382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18382) · [Before (L17676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17676)

```diff
-                         children: [" ", Yk ? (0, jk.jsx)(Ek.c, {
+                         children: [" ", KF ? (0, rF.jsx)(WF.b, {
```

#### 1565. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17678` → after: `L18384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18384) · [Before (L17678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17678)

```diff
-                         }) : (0, jk.jsx)(Ek.c, {
+                         }) : (0, rF.jsx)(WF.b, {
```

#### 1566. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17692` → after: `L18398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18398) · [Before (L17692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17692)

```diff
-                         children: [" ", (0, jk.jsx)(Ek.c, {
+                         children: [" ", (0, rF.jsx)(WF.b, {
```

#### 1567. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17705` → after: `L18411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18411) · [Before (L17705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17705)

```diff
-                     children: [(0, jk.jsxs)(ih.k, {
+                     children: [(0, rF.jsxs)(qV.i, {
```

#### 1568. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17719` → after: `L18425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18425) · [Before (L17719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17719)

```diff
-                     }), Wk && (0, jk.jsx)(ih.ab, {
+                     }), sF && (0, rF.jsx)(qV.R, {
```

#### 1569. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17739` → after: `L18445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18445) · [Before (L17739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17739)

```diff
-                         disabled: !uk || (0, Sn.e)(Ok),
+                         disabled: !PF || (0, qC.d)(cF),
```

#### 1570. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17803` → after: `L18509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18509) · [Before (L17803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17803)

```diff
-     var Mg = Gk(1724);
+     var Hb = yF(1765);
```

#### 1571. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17807` → after: `L18513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18513) · [Before (L17807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17807)

```diff
-       return (0, dk.h)("replayViewer|uiVisibilityChanged", (() => {
+       return (0, HF.f)("replayViewer|uiVisibilityChanged", (() => {
```

#### 1572. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17809` → after: `L18515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18515) · [Before (L17809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17809)

```diff
-         })), (0, dk.h)("replayViewer|replayLoaded", (() => {
+         })), (0, HF.f)("replayViewer|replayLoaded", (() => {
```

#### 1573. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17813` → after: `L18519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18519) · [Before (L17813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17813)

```diff
-           if (!(0, Mg.g)()) return {};
+           if (!(0, Hb.f)()) return {};
```

#### 1574. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17815` → after: `L18521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18521) · [Before (L17815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17815)

```diff
-               [FU.b]: "true"
+               [Oe.c]: "true"
```

#### 1575. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17817` → after: `L18523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18523) · [Before (L17817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17817)

```diff
-             mk = (0, fU.b)();
+             LF = (0, je.e)();
```

#### 1576. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17822` → after: `L18528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18528) · [Before (L17822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17822)

```diff
-             of FU.c) Qk && !mk[Gk] && (kk[Qk] = "true");
+             of Oe.f) EF && !LF[yF] && (FF[EF] = "true");
```

#### 1577. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17826-L17828` → after: `L18532-L18534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18532-L18534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18532-L18534) · [Before (L17826-L17828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17826-L17828)

```diff
-     var eg = Gk(39094),
-       Xg = Gk(12807);
-     const Ug = new Set(Object.values(Vk.s));
+     var rb = yF(39249),
+       Ab = yF(12789);
+     const Cb = new Set(Object.values(SF.q));
```

#### 1578. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17839` → after: `L18545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18545) · [Before (L17839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17839)

```diff
-     var lg = Gk(12798);
+     var Gb = yF(12772);
```

#### 1579. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17842-L17843` → after: `L18548-L18549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18548-L18549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18548-L18549) · [Before (L17842-L17843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17842-L17843)

```diff
-       const Qk = (0, qk.n)("customButtons");
-       (0, ck.useEffect)((() => Qk ? (ek.gameBridge.send("bindCustomButtonKeys", Qk.filter(Xg.h).map((kk => {
+       const EF = (0, MF.j)("customButtons");
+       (0, UF.useEffect)((() => EF ? (JF.gameBridge.send("bindCustomButtonKeys", EF.filter(Ab.f).map((FF => {
```

#### 1580. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17855` → after: `L18561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18561) · [Before (L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17855)

```diff
-       const hk = (0, Nk.f)(),
+       const VF = (0, oF.e)(),
```

#### 1581. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17857` → after: `L18563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18563) · [Before (L17857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17857)

```diff
-           return (0, Xg.h)(kk) && !(hk && (mk = kk.id, Ug.has(mk)));
+           return (0, Ab.f)(FF) && !(VF && (LF = FF.id, Cb.has(LF)));
```

#### 1582. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17859-L17860` → after: `L18565-L18566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18565-L18566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18565-L18566) · [Before (L17859-L17860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17859-L17860)

```diff
-         }))) && void 0 !== kk ? kk : [],
-         Hk = (0, lg.g)(),
+         }))) && void 0 !== FF ? FF : [],
+         pF = (0, Gb.f)(),
```

#### 1583. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17870` → after: `L18576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18576) · [Before (L17870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17870)

```diff
-             mk.style.setProperty("--custom-buttons-top", `${kk.offsetTop}px`)
+             LF.style.setProperty("--custom-buttons-top", `${FF.offsetTop}px`)
```

#### 1584. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17884` → after: `L18590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18590) · [Before (L17884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17884)

```diff
-             padGlyph: kk.id === dk && null !== (mk = null === (Gk = (0, zm.f)()) || void 0 === Gk ? void 0 : Gk.getBoundButton("actionButton")) && void 0 !== mk ? mk : null
+             padGlyph: FF.id === HF && null !== (LF = null === (yF = (0, SL.d)()) || void 0 === yF ? void 0 : yF.getBoundButton("actionButton")) && void 0 !== LF ? LF : null
```

#### 1585. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17903` → after: `L18609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18609) · [Before (L17903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17903)

```diff
-       const xk = (0, RQ.d)(hk, {
+       const ZF = (0, wE.b)(VF, {
```

#### 1586. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17913` → after: `L18619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18619) · [Before (L17913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17913)

```diff
-         children: [(0, jk.jsx)(tk.b, {
+         children: [(0, rF.jsx)(zF.c, {
```

#### 1587. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17939-L17944` → after: `L18645-L18650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18645-L18650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18645-L18650) · [Before (L17939-L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17939-L17944)

```diff
-         [Vk.s.previous]: "sessionBasedGame:spectatorPreviousPlayer",
-         [Vk.s.next]: "sessionBasedGame:spectatorNextPlayer",
-         [Vk.s.swapView]: "sessionBasedGame:spectatorSwapView",
-         [Vk.s.flyFree]: "sessionBasedGame:spectatorFreecam",
-         [Vk.s.watch]: "sessionBasedGame:spectatorWatchPlayers",
-         [Vk.s.playAgain]: "sessionBasedGame:spectatorPlayAgain"
+         [SF.q.previous]: "sessionBasedGame:spectatorPreviousPlayer",
+         [SF.q.next]: "sessionBasedGame:spectatorNextPlayer",
+         [SF.q.swapView]: "sessionBasedGame:spectatorSwapView",
+         [SF.q.flyFree]: "sessionBasedGame:spectatorFreecam",
+         [SF.q.watch]: "sessionBasedGame:spectatorWatchPlayers",
+         [SF.q.playAgain]: "sessionBasedGame:spectatorPlayAgain"
```

#### 1588. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17946` → after: `L18652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18652) · [Before (L17946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17946)

```diff
-       og = new Set([Vk.s.previous, Vk.s.next, Vk.s.swapView]);
+       Qb = new Set([SF.q.previous, SF.q.next, SF.q.swapView]);
```

#### 1589. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17959` → after: `L18665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18665) · [Before (L17959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17959)

```diff
-         const kk = (0, qk.n)("_spectatorHud"),
+         const FF = (0, MF.j)("_spectatorHud"),
```

#### 1590. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17962` → after: `L18668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18668) · [Before (L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17962)

```diff
-           } = (0, Rk.F)();
+           } = (0, aF.H)();
```

#### 1591. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17970` → after: `L18676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18676) · [Before (L17970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17970)

```diff
-               children: [(0, jk.jsx)(Ek.c, {
+               children: [(0, rF.jsx)(WF.b, {
```

#### 1592. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17978-L17979` → after: `L18684-L18685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18684-L18685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18684-L18685) · [Before (L17978-L17979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17978-L17979)

```diff
-         const kk = (0, qk.n)("_spectatorHud"),
-           mk = (0, qk.n)("customButtons"),
+         const FF = (0, MF.j)("_spectatorHud"),
+           LF = (0, MF.j)("customButtons"),
```

#### 1593. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17982` → after: `L18688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18688) · [Before (L17982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17982)

```diff
-           } = (0, Rk.F)();
+           } = (0, aF.H)();
```

#### 1594. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L17984` → after: `L18690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18690) · [Before (L17984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L17984)

```diff
-         const Qk = (null !== mk && void 0 !== mk ? mk : []).filter((kk => void 0 !== Cg[kk.id]));
+         const EF = (null !== LF && void 0 !== LF ? LF : []).filter((FF => void 0 !== vb[FF.id]));
```

#### 1595. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18000` → after: `L18706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18706) · [Before (L18000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18000)

```diff
-         } = (0, pk.o)(["isTouchScreen"]),
+         } = (0, QF.k)(["isTouchScreen"]),
```

#### 1596. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18002` → after: `L18708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18708) · [Before (L18002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18002)

```diff
-       return (0, dk.h)(em.e, (() => {
+       return (0, HF.f)(CL.c, (() => {
```

#### 1597. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18012` → after: `L18718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18718) · [Before (L18012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18012)

```diff
-             Qk = (0, em.n)(mk.left, mk.right, -1 / 0);
+             EF = (0, CL.q)(LF.left, LF.right, -1 / 0);
```

#### 1598. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18022` → after: `L18728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18728) · [Before (L18022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18022)

```diff
-           hk > 0 && kk.style.setProperty("translate", `0 ${-Math.ceil(hk)}px`)
+           VF > 0 && FF.style.setProperty("translate", `0 ${-Math.ceil(VF)}px`)
```

#### 1599. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18041` → after: `L18747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18747) · [Before (L18041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18041)

```diff
-       const Qk = mk.id === Vk.s.playAgain,
+       const EF = LF.id === SF.q.playAgain,
```

#### 1600. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18043` → after: `L18749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18749) · [Before (L18043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18043)

```diff
-         ck = Qk ? ih.k : ih.d,
+         UF = EF ? qV.i : qV.d,
```

#### 1601. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18055-L18056` → after: `L18761-L18762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18761-L18762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18761-L18762) · [Before (L18055-L18056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18055-L18056)

```diff
-         ariaLabel: hk ? Gk : void 0,
-         title: hk ? void 0 === xk ? Gk : `${Gk} (${xk})` : void 0,
+         ariaLabel: VF ? yF : void 0,
+         title: VF ? void 0 === ZF ? yF : `${yF} (${ZF})` : void 0,
```

#### 1602. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18059` → after: `L18765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18765) · [Before (L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18059)

```diff
-           children: [(0, jk.jsx)(Ek.c, {
+           children: [(0, rF.jsx)(WF.b, {
```

#### 1603. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18074-L18075` → after: `L18780-L18781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18780-L18781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18780-L18781) · [Before (L18074-L18075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18074-L18075)

```diff
-     var vg = Gk(42706),
-       Sg = Gk(1109);
+     var fb = yF(42796),
+       tb = yF(1070);
```

#### 1604. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18079` → after: `L18785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18785) · [Before (L18079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18079)

```diff
-       return "mouse" === kk ? mk.mouseSensitivity : (0, Sg.s)(mk)
+       return "mouse" === FF ? LF.mouseSensitivity : (0, tb.w)(LF)
```

#### 1605. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18082` → after: `L18788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18788) · [Before (L18082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18082)

```diff
-       const kk = (0, qk.n)("_spectatorHud");
+       const FF = (0, MF.j)("_spectatorHud");
```

#### 1606. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18090` → after: `L18796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18796) · [Before (L18090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18090)

```diff
-           Gk = (0, nG.t)(mk);
+           yF = (0, ry.q)(LF);
```

#### 1607. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18109` → after: `L18815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18815) · [Before (L18109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18109)

```diff
-             if (kk.dragging)(0, vg.c)(mk.clientX - kk.lastX, mk.clientY - kk.lastY, kk.sensitivity);
+             if (FF.dragging)(0, fb.h)(LF.clientX - FF.lastX, LF.clientY - FF.lastY, FF.sensitivity);
```

#### 1608. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18124` → after: `L18830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18830) · [Before (L18124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18124)

```diff
-             Qk = null, Gk.dragging ? ck(Gk, kk) : Gk.button === kk.button && Math.hypot(kk.clientX - Gk.x, kk.clientY - Gk.y) <= 12 && gg(2 === Gk.button ? Vk.s.previous : Vk.s.view)
+             EF = null, yF.dragging ? UF(yF, FF) : yF.button === FF.button && Math.hypot(FF.clientX - yF.x, FF.clientY - yF.y) <= 12 && Jb(2 === yF.button ? SF.q.previous : SF.q.view)
```

#### 1609. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18131` → after: `L18837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18837) · [Before (L18131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18131)

```diff
-           Gk(), mk.removeEventListener("pointerdown", hk), mk.removeEventListener("pointermove", xk), mk.removeEventListener("pointerup", Hk), mk.removeEventListener("pointercancel", Jk), mk.removeEventListener("lostpointercapture", Jk), (0, vg.e)()
+           yF(), LF.removeEventListener("pointerdown", VF), LF.removeEventListener("pointermove", ZF), LF.removeEventListener("pointerup", pF), LF.removeEventListener("pointercancel", uF), LF.removeEventListener("lostpointercapture", uF), (0, fb.l)()
```

#### 1610. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18140` → after: `L18846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18846) · [Before (L18140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18140)

```diff
-       return "zero" === mk || "near" === mk ? mk : null
+       return "zero" === LF || "near" === LF ? LF : null
```

#### 1611. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18144` → after: `L18850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18850) · [Before (L18144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18144)

```diff
-       null !== wg && console.log(`[prepaint] ${kk} at ${Math.round(performance.now())} ms`)
+       null !== nb && console.log(`[prepaint] ${FF} at ${Math.round(performance.now())} ms`)
```

#### 1612. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18146-L18147` → after: `L18852-L18853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18852-L18853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18852-L18853) · [Before (L18146-L18147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18146-L18147)

```diff
-     var Yg = Gk(42713),
-       Og = Gk(12902);
+     var Db = yF(42799),
+       Wb = yF(12881);
```

#### 1613. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18168` → after: `L18874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18874) · [Before (L18168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18168)

```diff
-         Eg(`starting what waited for the show (${mk})`), (0, vG.unstable_batchedUpdates)(kk)
+         Ib(`starting what waited for the show (${LF})`), (0, ty.unstable_batchedUpdates)(FF)
```

#### 1614. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18175-L18177` → after: `L18881-L18883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18881-L18883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18881-L18883) · [Before (L18175-L18177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18175-L18177)

```diff
-     var tg = Gk(4466),
-       Bg = Gk(6863);
-     const Ng = (0, tg.e)() ? (0, ck.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(296)]).then((() => Gk(54564))))) : null,
+     var mb = yF(4430),
+       hb = yF(6874);
+     const zb = (0, mb.b)() ? (0, UF.lazy)((() => Promise.all([yF.e(314), yF.e(308), yF.e(312), yF.e(296)]).then((() => yF(54575))))) : null,
```

#### 1615. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18183` → after: `L18889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18889) · [Before (L18183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18183)

```diff
-             const [mk] = (0, ck.useState)((() => new Uk.e(kk, null === wg || kk ? null : Kg)));
+             const [LF] = (0, UF.useState)((() => new eF.f(FF, null === nb || FF ? null : Kb)));
```

#### 1616. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18188` → after: `L18894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18894) · [Before (L18188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18188)

```diff
-           [hk] = (0, ck.useState)((() => mk ? null : new Yg.g(void 0, void 0, (kk => {
+           [VF] = (0, UF.useState)((() => LF ? null : new Db.e(void 0, void 0, (FF => {
```

#### 1617. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18191` → after: `L18897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18897) · [Before (L18191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18191)

```diff
-         return (0, ck.useEffect)((() => null === hk ? void 0 : (0, Yg.p)(hk)), [hk]), (0, ck.useLayoutEffect)((() => {
+         return (0, UF.useEffect)((() => null === VF ? void 0 : (0, Db.n)(VF)), [VF]), (0, UF.useLayoutEffect)((() => {
```

#### 1618. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18195` → after: `L18901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18901) · [Before (L18195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18195)

```diff
-           children: (0, jk.jsx)(Yg.d.Provider, {
+           children: (0, rF.jsx)(Db.b.Provider, {
```

#### 1619. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18209` → after: `L18915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18915) · [Before (L18209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18209)

```diff
-         } = (0, pk.o)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), dk = (0, UM.f)(), Zk = (0, uG.e)("experimentalNewHud"), Mk = ng(), nk = (0, Uk.j)(), ek = (0, ck.useRef)(null), Xk = (0, qk.n)("showK … [truncated]
+         } = (0, QF.k)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), HF = (0, CA.h)(), NF = (0, ky.b)("experimentalNewHud"), AF = Nb(), CF = (0, eF.l)(), JF = (0, UF.useRef)(null), GF = (0, MF.j)("showK … [truncated]
```

#### 1620. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18211` → after: `L18917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18917) · [Before (L18211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18211)

```diff
-             const kk = (0, Uk.j)();
+             const FF = (0, eF.l)();
```

#### 1621. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18215` → after: `L18921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18921) · [Before (L18215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18215)

```diff
-             const kk = (0, qk.n)("inventoryColourOverride");
+             const FF = (0, MF.j)("inventoryColourOverride");
```

#### 1622. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18228` → after: `L18934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18934) · [Before (L18228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18228)

```diff
-           }(), mG(), (0, UM.i)(), (0, ck.useLayoutEffect)((() => nk.atShow((() => {
+           }(), dL(), (0, CA.o)(), (0, UF.useLayoutEffect)((() => CF.atShow((() => {
```

#### 1623. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18233` → after: `L18939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18939) · [Before (L18233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18233)

```diff
-             const Gk = (0, ck.useContext)(Yg.d);
+             const yF = (0, UF.useContext)(Db.b);
```

#### 1624. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18245` → after: `L18951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18951) · [Before (L18245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18245)

```diff
-                   null === mk || pk.b.get("isAppSkipped") ? Eg(null === mk ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (hk = !0, mk.setAttribute("inert", ""), mk.classList.add(bg[Qk]), Eg(`drawing ${Qk}`), ck = (0, Og.e)((() => {
+                   null === LF || QF.b.get("isAppSkipped") ? Ib(null === LF ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (VF = !0, LF.setAttribute("inert", ""), LF.classList.add(cb[EF]), Ib(`drawing ${EF}`), UF = (0, Wb.e)((() => {
```

#### 1625. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18271` → after: `L18977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18977) · [Before (L18271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18271)

```diff
-                 [Bg.d]: Zk
+                 [hb.e]: NF
```

#### 1626. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18274` → after: `L18980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18980) · [Before (L18274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18274)

```diff
-               children: [(0, jk.jsxs)(Yg.h, {
+               children: [(0, rF.jsxs)(Db.g, {
```

#### 1627. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18276` → after: `L18982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18982) · [Before (L18276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18276)

```diff
-               }), (0, jk.jsx)(Uk.g, {
+               }), (0, rF.jsx)(eF.i, {
```

#### 1628. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18278` → after: `L18984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18984) · [Before (L18278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18278)

```diff
-               }), (0, jk.jsxs)(Yg.h, {
+               }), (0, rF.jsxs)(Db.g, {
```

#### 1629. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18280` → after: `L18986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18986) · [Before (L18280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18280)

```diff
-               }), (0, jk.jsxs)(Yg.h, {
+               }), (0, rF.jsxs)(Db.g, {
```

#### 1630. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18282` → after: `L18988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18988) · [Before (L18282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18282)

```diff
-               }), (0, jk.jsx)(Uk.g, {
+               }), (0, rF.jsx)(eF.i, {
```

#### 1631. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18286` → after: `L18992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18992) · [Before (L18286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18286)

```diff
-               }), (0, jk.jsx)(Uk.g, {
+               }), (0, rF.jsx)(eF.i, {
```

#### 1632. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18288-L18294` → after: `L18994-L19000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R18994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L18994-L19000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L18994-L19000) · [Before (L18288-L18294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18288-L18294)

```diff
-               }), (0, jk.jsxs)(Yg.h, {
-                 children: [(0, jk.jsx)(BM.e, {}), (0, jk.jsx)(Zg, {})]
-               }), null, (0, jk.jsxs)(Yg.h, {
-                 children: [(0, jk.jsx)(xn.g, {}), (0, jk.jsx)(Hn.h, {})]
-               }), (0, jk.jsx)(Yg.h, {
-                 children: (0, jk.jsx)(gh.l, {})
-               }), (0, jk.jsxs)(Yg.h, {
+               }), (0, rF.jsxs)(Db.g, {
+                 children: [(0, rF.jsx)(hA.d, {}), (0, rF.jsx)(pb, {})]
+               }), null, (0, rF.jsxs)(Db.g, {
+                 children: [(0, rF.jsx)(EC.g, {}), (0, rF.jsx)(VC.g, {})]
+               }), (0, rF.jsx)(Db.g, {
+                 children: (0, rF.jsx)(GV.n, {})
+               }), (0, rF.jsxs)(Db.g, {
```

#### 1633. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18300` → after: `L19006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19006) · [Before (L18300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18300)

```diff
-               }), (0, jk.jsxs)(Yg.h, {
+               }), (0, rF.jsxs)(Db.g, {
```

#### 1634. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18315-L18317` → after: `L19021-L19023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19021-L19023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19021-L19023) · [Before (L18315-L18317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18315-L18317)

```diff
-                     children: [(0, jk.jsx)(Yg.h, {
-                       children: !Zk && (0, jk.jsx)(uM.b, {})
-                     }), (0, jk.jsx)(Yg.h, {
+                     children: [(0, rF.jsx)(Db.g, {
+                       children: !NF && (0, rF.jsx)(XA.d, {})
+                     }), (0, rF.jsx)(Db.g, {
```

#### 1635. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18322-L18325` → after: `L19028-L19031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19028-L19031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19028-L19031) · [Before (L18322-L18325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18322-L18325)

```diff
-                       children: [(0, jk.jsx)(Yg.h, {
-                         children: (0, jk.jsx)(xH.b, {})
-                       }), cG.featureFlags.useSocialFeatures && (0, jk.jsx)(Uk.g, {
-                         children: (0, jk.jsx)(HH.c, {
+                       children: [(0, rF.jsx)(Db.g, {
+                         children: (0, rF.jsx)(Vp.c, {})
+                       }), Ey.featureFlags.useSocialFeatures && (0, rF.jsx)(eF.i, {
+                         children: (0, rF.jsx)(Up.d, {
```

#### 1636. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18329` → after: `L19035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19035) · [Before (L18329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18329)

```diff
-                     }), cG.featureFlags.useSocialFeatures && (0, jk.jsx)(Uk.g, {
+                     }), Ey.featureFlags.useSocialFeatures && (0, rF.jsx)(eF.i, {
```

#### 1637. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18331` → after: `L19037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19037) · [Before (L18331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18331)

```diff
-                     }), cG.featureFlags.useSocialFeatures && (0, jk.jsx)(Uk.g, {
+                     }), Ey.featureFlags.useSocialFeatures && (0, rF.jsx)(eF.i, {
```

#### 1638. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18333` → after: `L19039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19039) · [Before (L18333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18333)

```diff
-                     }), Xk && (0, jk.jsx)(Uk.g, {
+                     }), GF && (0, rF.jsx)(eF.i, {
```

#### 1639. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18335` → after: `L19041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19041) · [Before (L18335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18335)

```diff
-                     }), (0, jk.jsx)(Yg.h, {
+                     }), (0, rF.jsx)(Db.g, {
```

#### 1640. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18340-L18341` → after: `L19046-L19047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19046-L19047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19046-L19047) · [Before (L18340-L18341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18340-L18341)

```diff
-                     children: (0, jk.jsx)(Yg.h, {
-                       children: (0, jk.jsx)(EM.d, {})
+                     children: (0, rF.jsx)(Db.g, {
+                       children: (0, rF.jsx)(IA.c, {})
```

#### 1641. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18344-L18345` → after: `L19050-L19051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19050-L19051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19050-L19051) · [Before (L18344-L18345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18344-L18345)

```diff
-                 }), (0, jk.jsxs)(Yg.h, {
-                   children: [(0, jk.jsx)(gh.e, {
+                 }), (0, rF.jsxs)(Db.g, {
+                   children: [(0, rF.jsx)(GV.c, {
```

#### 1642. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18354` → after: `L19060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19060) · [Before (L18354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18354)

```diff
-                 children: (0, jk.jsx)(Yg.h, {
+                 children: (0, rF.jsx)(Db.g, {
```

#### 1643. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18360-L18362` → after: `L19066-L19068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19066-L19068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19066-L19068) · [Before (L18360-L18362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18360-L18362)

```diff
-                 children: [(0, jk.jsxs)(Uk.g, {
-                   children: [(0, jk.jsx)(lk.i, {}), (0, jk.jsx)(Dk, {})]
-                 }), (0, jk.jsx)(Yg.h, {
+                 children: [(0, rF.jsxs)(eF.i, {
+                   children: [(0, rF.jsx)(vF.g, {}), (0, rF.jsx)(nF, {})]
+                 }), (0, rF.jsx)(Db.g, {
```

#### 1644. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18371` → after: `L19077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19077) · [Before (L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18371)

```diff
-                     children: (0, jk.jsxs)(Yg.h, {
+                     children: (0, rF.jsxs)(Db.g, {
```

#### 1645. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18376` → after: `L19082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19082) · [Before (L18376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18376)

```diff
-                   }), (0, jk.jsx)(Yg.h, {
+                   }), (0, rF.jsx)(Db.g, {
```

#### 1646. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18380` → after: `L19086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19086) · [Before (L18380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18380)

```diff
-                   }), (0, jk.jsx)(Yg.h, {
+                   }), (0, rF.jsx)(Db.g, {
```

#### 1647. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18388` → after: `L19094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19094) · [Before (L18388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18388)

```diff
-               }), Jk && (0, jk.jsx)(Yg.h, {
+               }), uF && (0, rF.jsx)(Db.g, {
```

#### 1648. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18392` → after: `L19098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19098) · [Before (L18392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18392)

```diff
-                 ref: nG.p
+                 ref: ry.n
```

#### 1649. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18394` → after: `L19100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19100) · [Before (L18394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18394)

```diff
-             }), (0, jk.jsx)(Uk.g, {
+             }), (0, rF.jsx)(eF.i, {
```

#### 1650. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18396` → after: `L19102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19102) · [Before (L18396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18396)

```diff
-             }), (0, jk.jsx)(Uk.g, {
+             }), (0, rF.jsx)(eF.i, {
```

#### 1651. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18398` → after: `L19104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19104) · [Before (L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18398)

```diff
-             }), (0, jk.jsx)(Yg.h, {
+             }), (0, rF.jsx)(Db.g, {
```

#### 1652. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18413` → after: `L19119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19119) · [Before (L18413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18413)

```diff
-           (0, nk.h)()
+           (0, CF.f)()
```

#### 1653. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18416` → after: `L19122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19122) · [Before (L18416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18416)

```diff
-           clearTimeout(kk), nk.l.IU(!1)
+           clearTimeout(FF), CF.j.gJ(!1)
```

#### 1654. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18421-L18424` → after: `L19127-L19130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19127-L19130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19127-L19130) · [Before (L18421-L18424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18421-L18424)

```diff
-         const kk = (0, dk.k)("aimingOverlay", "none");
-         (0, Ik.d)();
-         const mk = (0, qk.p)("middleTextUpper"),
-           Gk = (0, qk.p)("middleTextLower"),
+         const FF = (0, HF.g)("aimingOverlay", "none");
+         (0, fF.b)();
+         const LF = (0, MF.m)("middleTextUpper"),
+           yF = (0, MF.m)("middleTextLower"),
```

#### 1655. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18472` → after: `L19178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19178) · [Before (L18472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18472)

```diff
-                   Hk(mk) <= kk ? Gk = mk : Qk = mk
+                   pF(LF) <= FF ? yF = LF : EF = LF
```

#### 1656. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18494` → after: `L19200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19200) · [Before (L18494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18494)

```diff
-       }(xk, Hk, Qk, mk.content), (0, Hh.g)(hk && mk.hasText, Hk, mk.content), (0, jk.jsx)("div", {
+       }(ZF, pF, EF, LF.content), (0, UV.d)(VF && LF.hasText, pF, LF.content), (0, rF.jsx)("div", {
```

#### 1657. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18508-L18511` → after: `L19214-L19217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19214-L19217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19214-L19217) · [Before (L18508-L18511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18508-L18511)

```diff
-         const Gk = (0, dk.k)("aimingOverlay", "none");
-         (0, Ik.d)();
-         const Qk = (0, qk.n)("useInventory"),
-           hk = mk ? 1 : Vm.e.scale();
+         const yF = (0, HF.g)("aimingOverlay", "none");
+         (0, fF.b)();
+         const EF = (0, MF.j)("useInventory"),
+           VF = LF ? 1 : sL.c.scale();
```

#### 1658. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18518` → after: `L19224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19224) · [Before (L18518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18518)

```diff
-           children: [(0, jk.jsx)(Mk, {}), (0, jk.jsx)(gh.e, {}), (0, jk.jsx)(ig, {}), (0, jk.jsx)(lh, {}), (0, jk.jsx)(Uk.g, {
+           children: [(0, rF.jsx)(AF, {}), (0, rF.jsx)(GV.c, {}), (0, rF.jsx)(Rb, {}), (0, rF.jsx)(eV, {}), (0, rF.jsx)(eF.i, {
```

#### 1659. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18536-L18538` → after: `L19242-L19244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19242-L19244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19242-L19244) · [Before (L18536-L18538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18536-L18538)

```diff
-         } = (0, pk.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
-         (0, Ik.d)();
-         const xk = (0, qk.n)("hideCoordinates"),
+         } = (0, QF.k)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
+         (0, fF.b)();
+         const ZF = (0, MF.j)("hideCoordinates"),
```

#### 1660. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18540` → after: `L19246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19246) · [Before (L18540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18540)

```diff
-         return (0, ck.useLayoutEffect)((() => (0, Hx.S)(Jk.current, document.documentElement, Hx.j)), []), cH(Jk), (0, jk.jsxs)(jk.Fragment, {
+         return (0, UF.useLayoutEffect)((() => (0, UZ.S)(uF.current, document.documentElement, UZ.h)), []), Ep(uF), (0, rF.jsxs)(rF.Fragment, {
```

#### 1661. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18542` → after: `L19248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19248) · [Before (L18542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18542)

```diff
-             className: Hk()(Hx.v, {
+             className: pF()(UZ.u, {
```

#### 1662. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18565-L18567` → after: `L19271-L19273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19271-L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19271-L19273) · [Before (L18565-L18567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18565-L18567)

```diff
-         (0, Ik.d)();
-         const Gk = (0, qk.p)("RightInfoText"),
-           Qk = null !== (kk = null === (mk = (0, qk.n)("survivalOnboarding")) || void 0 === mk ? void 0 : mk.goals) && void 0 !== kk ? kk : null,
+         (0, fF.b)();
+         const yF = (0, MF.m)("RightInfoText"),
+           EF = null !== (FF = null === (LF = (0, MF.j)("survivalOnboarding")) || void 0 === LF ? void 0 : LF.goals) && void 0 !== FF ? FF : null,
```

#### 1663. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18569` → after: `L19275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19275) · [Before (L18569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18569)

```diff
-         (0, em.r)(hk, ".RightElements");
+         (0, CL.v)(VF, ".RightElements");
```

#### 1664. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18574` → after: `L19280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19280) · [Before (L18574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18574)

```diff
-           } = (0, pk.o)(["isTouchScreen"]);
+           } = (0, QF.k)(["isTouchScreen"]);
```

#### 1665. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18590` → after: `L19296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19296) · [Before (L18590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18590)

```diff
-                 children: (0, jk.jsx)(Zk.d, {
+                 children: (0, rF.jsx)(NF.b, {
```

#### 1666. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18599` → after: `L19305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19305) · [Before (L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18599)

```diff
-   42738: (kk, mk, Gk) => {
+   42819: (FF, LF, yF) => {
```

#### 1667. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18601` → after: `L19307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19307) · [Before (L18601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18601)

```diff
-       d: () => Lk
+       b: () => qF
```

#### 1668. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18603` → after: `L19309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19309) · [Before (L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18603)

```diff
-     var Qk = Gk(68),
+     var EF = yF(70),
```

#### 1669. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18605` → after: `L19311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19311) · [Before (L18605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18605)

```diff
-       ck = Gk(1291),
+       UF = yF(1302),
```

#### 1670. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18607-L18624` → after: `L19313-L19330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19313-L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19313-L19330) · [Before (L18607-L18624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18607-L18624)

```diff
-       Hk = Gk(19),
-       Jk = Gk(6143),
-       dk = Gk(27),
-       Zk = Gk(1424),
-       jk = Gk(42091),
-       Mk = Gk(12910),
-       nk = Gk(1355),
-       ek = Gk(4576),
-       Xk = Gk(12859),
-       Uk = Gk(12893),
-       gk = Gk(42671),
-       lk = Gk(42205),
-       pk = Gk(12902),
-       qk = Gk(4965),
-       Ck = Gk(1612),
-       Rk = Gk(808);
- ... (2 more removed lines; see GitHub link above)
+       pF = yF(15),
+       uF = yF(6148),
+       HF = yF(22),
+       NF = yF(1469),
+       rF = yF(42215),
+       AF = yF(12889),
+       CF = yF(1374),
+       JF = yF(4570),
+       GF = yF(12847),
+       eF = yF(12870),
+       bF = yF(42760),
+       vF = yF(42320),
+       QF = yF(12881),
+       MF = yF(4932),
+       wF = yF(1669),
+       aF = yF(761);
+ ... (2 more added lines; see GitHub link above)
```

#### 1671. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18629` → after: `L19335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19335) · [Before (L18629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18629)

```diff
-       } = (0, Zk.F)(), {
+       } = (0, NF.H)(), {
```

#### 1672. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18631` → after: `L19337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19337) · [Before (L18631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18631)

```diff
-       } = (0, nk.b)(), Gk = (0, Qk.useMemo)((() => (0, Xk.p)((0, ek.x)(mk))), [mk, mk.getOwnedCosmeticPacks(), mk.dailyDrop]), ck = (0, Qk.useRef)(Gk);
+       } = (0, CF.e)(), yF = (0, EF.useMemo)((() => (0, GF.t)((0, JF.y)(LF))), [LF, LF.getOwnedCosmeticPacks(), LF.dailyDrop]), UF = (0, EF.useRef)(yF);
```

#### 1673. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18635` → after: `L19341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19341) · [Before (L18635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18635)

```diff
-         (0, qk.k)();
+         (0, MF.l)();
```

#### 1674. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18637` → after: `L19343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19343) · [Before (L18637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18637)

```diff
-           return kk = (0, Ck.q)("joinWarm"), mk = Rk.d.join_wait_prewarm_v1, "on" === kk ? null : "off" === kk ? "joinWarm=off" : "join_waits" === mk ? null : "control arm";
+           return FF = (0, wF.k)("joinWarm"), LF = aF.e.join_wait_prewarm_v1, "on" === FF ? null : "off" === FF ? "joinWarm=off" : "join_waits" === LF ? null : "control arm";
```

#### 1675. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18640` → after: `L19346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19346) · [Before (L18640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18640)

```diff
-         if (null !== kk) return void(0, Mk.F)(kk);
+         if (null !== FF) return void(0, AF.z)(FF);
```

#### 1676. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18649` → after: `L19355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19355) · [Before (L18649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18649)

```diff
-         const ik = () => !Qk && (0, jk.k)() && !Hk.b.get("isAppSkipped"),
+         const gF = () => !EF && (0, rF.g)() && !pF.b.get("isAppSkipped"),
```

#### 1677. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18651` → after: `L19357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19357) · [Before (L18651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18651)

```diff
-             const kk = (0, Xk.f)(ck.current),
+             const FF = (0, GF.h)(UF.current),
```

#### 1678. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18658` → after: `L19364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19364) · [Before (L18658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18658)

```diff
-               Pk = Gk, (0, pk.f)(kk, pk.d, {
+               RF = yF, (0, QF.h)(FF, QF.c, {
```

#### 1679. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18669-L18671` → after: `L19375-L19377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19375-L19377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19375-L19377) · [Before (L18669-L18671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18669-L18671)

```diff
-               const mk = (0, Xk.m)(ck.current),
-                 Qk = mk >= 0 && !(0, qk.l)("emote wheel highlight");
-               if (!(0, qk.l)("emote wheel closed") || Qk && !nk) return {
+               const LF = (0, GF.p)(UF.current),
+                 EF = LF >= 0 && !(0, MF.p)("emote wheel highlight");
+               if (!(0, MF.p)("emote wheel closed") || EF && !CF) return {
```

#### 1680. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18686` → after: `L19392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19392) · [Before (L18686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18686)

```diff
-             const Qk = (0, gk.l)("all");
+             const EF = (0, bF.o)("all");
```

#### 1681. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18690` → after: `L19396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19396) · [Before (L18690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18690)

```diff
-                 look: (0, qk.d)(gk.h[Qk][0]),
+                 look: (0, MF.c)(bF.l[EF][0]),
```

#### 1682. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18699` → after: `L19405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19405) · [Before (L18699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18699)

```diff
-               ck = (0, qk.n)(kk.look),
+               UF = (0, MF.r)(FF.look),
```

#### 1683. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18702` → after: `L19408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19408) · [Before (L18702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18702)

```diff
-                   Aj: !1,
+                   kr: !1,
```

#### 1684. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18704` → after: `L19410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19410) · [Before (L18704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18704)

```diff
-                 })), xk && ck(), (0, Mk.C)(kk.look, xk ? "drawn" : "cut short as the join's waits closed", performance.now() - Gk), mk(), hk = !1
+                 })), ZF && UF(), (0, AF.v)(FF.look, ZF ? "drawn" : "cut short as the join's waits closed", performance.now() - yF), LF(), VF = !1
```

#### 1685. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18709` → after: `L19415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19415) · [Before (L18709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18709)

```diff
-               Aj: !0,
+               kr: !0,
```

#### 1686. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18727` → after: `L19433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19433) · [Before (L18727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18727)

```diff
-             hk = !0, xk = (0, pk.p)(pk.k, (kk => {
+             VF = !0, ZF = (0, QF.m)(QF.j, (FF => {
```

#### 1687. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18740` → after: `L19446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19446) · [Before (L18740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18740)

```diff
-         (0, pk.f)(Object.values(lk.d), gk.d, {
+         (0, QF.h)(Object.values(vF.d), bF.e, {
```

#### 1688. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18745-L18747` → after: `L19451-L19453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19451-L19453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19451-L19453) · [Before (L18745-L18747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18745-L18747)

```diff
-         const wk = (0, jk.n)((() => {
-             clearTimeout(Gk), (0, jk.k)() ? uk() : Gk = setTimeout((() => {
-               (0, jk.k)() || ak()
+         const DF = (0, rF.h)((() => {
+             clearTimeout(yF), (0, rF.g)() ? PF() : yF = setTimeout((() => {
+               (0, rF.g)() || IF()
```

#### 1689. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18750-L18751` → after: `L19456-L19457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19456-L19457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19456-L19457) · [Before (L18750-L18751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18750-L18751)

```diff
-           Ek = Jk.b.onShownPackChange(qk.k),
-           Yk = dk.l.subscribe("appManagerUpdated|isAppSkipped", (kk => {
+           WF = uF.d.onShownPackChange(MF.l),
+           KF = HF.j.subscribe("appManagerUpdated|isAppSkipped", (FF => {
```

#### 1690. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18755` → after: `L19461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19461) · [Before (L18755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18755)

```diff
-           Qk = !0, clearTimeout(Gk), wk(), Ek(), dk.l.unsubscribe(Yk), Dk()
+           EF = !0, clearTimeout(yF), DF(), WF(), HF.j.unsubscribe(KF), nF()
```

#### 1691. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18761-L18762` → after: `L19467-L19468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19467-L19468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19467-L19468) · [Before (L18761-L18762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18761-L18762)

```diff
-           centreLabel: (0, Xk.i)(Gk, xk.highlightSlotIdx, kk)
-         }), document.body), null !== Ik && (0, Pk.jsx)(gk.e, {
+           centreLabel: (0, GF.j)(yF, ZF.highlightSlotIdx, FF)
+         }), document.body), null !== fF && (0, RF.jsx)(bF.f, {
```

#### 1692. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18780` → after: `L19486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19486) · [Before (L18780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18780)

```diff
-         className: xk()((0, Xk.l)({
+         className: ZF()((0, GF.m)({
```

#### 1693. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18782` → after: `L19488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19488) · [Before (L18782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18782)

```diff
-           closedDrawing: Gk.Aj,
+           closedDrawing: yF.kr,
```

#### 1694. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18786` → after: `L19492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19492) · [Before (L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18786)

```diff
-         children: (0, Pk.jsx)(Xk.b, {
+         children: (0, RF.jsx)(GF.e, {
```

#### 1695. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18794` → after: `L19500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19500) · [Before (L18794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18794)

```diff
-   42719: (kk, mk, Gk) => {
+   42806: (FF, LF, yF) => {
```

#### 1696. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18796` → after: `L19502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19502) · [Before (L18796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18796)

```diff
-       b: () => bk
+       e: () => hF
```

#### 1697. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18798-L18799` → after: `L19504-L19505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19504-L19505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19504-L19505) · [Before (L18798-L18799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18798-L18799)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var EF = yF(70),
+       VF = yF(1302),
```

#### 1698. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18801-L18816` → after: `L19507-L19522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19507-L19522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19507-L19522) · [Before (L18801-L18816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18801-L18816)

```diff
-       xk = Gk(767),
-       Hk = Gk(9539),
-       Jk = Gk(2629),
-       dk = Gk(2638),
-       Zk = Gk(1424),
-       jk = Gk(4408),
-       Mk = Gk(42725),
-       nk = Gk(2802),
-       ek = Gk(110),
-       Xk = Gk(27),
-       Uk = Gk(42152),
-       gk = Gk(722),
-       lk = Gk(434),
-       pk = Gk(439),
-       qk = Gk(1494),
-       Ck = Gk(2800);
+       ZF = yF(727),
+       pF = yF(9487),
+       uF = yF(2687),
+       HF = yF(2689),
+       NF = yF(1469),
+       rF = yF(4380),
+       AF = yF(42808),
+       CF = yF(2823),
+       JF = yF(104),
+       GF = yF(22),
+       eF = yF(42280),
+       bF = yF(681),
+       vF = yF(419),
+       QF = yF(430),
+       MF = yF(1533),
+       wF = yF(2819);
```

#### 1699. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18825-L18837` → after: `L19531-L19543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19531-L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19531-L19543) · [Before (L18825-L18837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18825-L18837)

```diff
-       const xk = (null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.tags) && void 0 !== Gk ? Gk : []).flatMap((kk => 0 === kk.length ? kk : [...kk, String.fromCharCode(8198)])),
-         Hk = (null === ck || void 0 === ck ? void 0 : ck.nameColour) === gk.c || null === ck || void 0 === ck ? void 0 : ck.nameColour;
-       return [...xk, ...(0, lk.k)(hk, Qk, Hk)]
-     }
-     var Pk = Gk(42159),
-       Lk = Gk(5566),
-       ik = Gk(4937),
-       Ik = Gk(4931),
-       Tk = Gk(4957),
-       vk = Gk(4191),
-       Sk = Gk(6561),
-       uk = Gk(2548),
-       Dk = Gk(1322);
+       const ZF = (null !== (yF = null === LF || void 0 === LF ? void 0 : LF.tags) && void 0 !== yF ? yF : []).flatMap((FF => 0 === FF.length ? FF : [...FF, String.fromCharCode(8198)])),
+         pF = (null === UF || void 0 === UF ? void 0 : UF.nameColour) === bF.b || null === UF || void 0 === UF ? void 0 : UF.nameColour;
+       return [...ZF, ...(0, vF.l)(VF, EF, pF)]
+     }
+     var RF = yF(42282),
+       qF = yF(5555),
+       gF = yF(4897),
+       fF = yF(4892),
+       tF = yF(4918),
+       XF = yF(4166),
+       kF = yF(6549),
+       PF = yF(2597),
+       nF = yF(1343);
```

#### 1700. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18854` → after: `L19560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19560) · [Before (L18854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18854)

```diff
-         lk = (0, Lk.p)(Jk, Mk, Zk),
+         vF = (0, qF.m)(uF, AF, NF),
```

#### 1701. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18856` → after: `L19562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19562) · [Before (L18856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18856)

```diff
-         qk = (0, Qk.useMemo)((() => (0, nk.d)(pk, (kk => CSS.supports("color", kk)))), [pk]);
+         MF = (0, EF.useMemo)((() => (0, CF.e)(QF, (FF => CSS.supports("color", FF)))), [QF]);
```

#### 1702. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18867` → after: `L19573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19573) · [Before (L18867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18867)

```diff
-                 Gk.style.backgroundSize = `${kk}px 100%`, Gk.style.backgroundPosition = mk[0] - mk[Qk] + "px 0"
+                 yF.style.backgroundSize = `${FF}px 100%`, yF.style.backgroundPosition = LF[0] - LF[EF] + "px 0"
```

#### 1703. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18883` → after: `L19589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19589) · [Before (L18883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18883)

```diff
-             Xk.l.Ij("OpenReportMenu", {
+             GF.j.Hr("OpenReportMenu", {
```

#### 1704. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18886` → after: `L19592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19592) · [Before (L18886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18886)

```diff
-               ej: null,
+               xN: null,
```

#### 1705. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18891` → after: `L19597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19597) · [Before (L18891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18891)

```diff
-         ak = (0, Tk.e)(jk, (() => {
+         IF = (0, tF.c)(rF, (() => {
```

#### 1706. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18894` → after: `L19600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19600) · [Before (L18894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18894)

```diff
-             ...(0, Lk.m)(mk, Mk),
+             ...(0, qF.i)(LF, AF),
```

#### 1707. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18900` → after: `L19606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19606) · [Before (L18900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18900)

```diff
-             anchor: null !== (kk = jk.current.querySelector(".PlayerPfpAndName")) && void 0 !== kk ? kk : jk.current
+             anchor: null !== (FF = rF.current.querySelector(".PlayerPfpAndName")) && void 0 !== FF ? FF : rF.current
```

#### 1708. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18909-L18910` → after: `L19615-L19616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19615-L19616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19615-L19616) · [Before (L18909-L18910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18909-L18910)

```diff
-         "data-pad-key": `player:${mk}`,
-         [Ik.d]: lk || void 0,
+         "data-pad-key": `player:${LF}`,
+         [fF.f]: vF || void 0,
```

#### 1709. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18918` → after: `L19624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19624) · [Before (L18918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18918)

```diff
-           (0, ik.d)(kk, (() => (0, Lk.m)(mk, Mk).playerSocialPreview))
+           (0, gF.b)(FF, (() => (0, qF.i)(LF, AF).playerSocialPreview))
```

#### 1710. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18931` → after: `L19637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19637) · [Before (L18931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18931)

```diff
-                 children: [gk && (0, Dk.jsx)(vk.c, {
+                 children: [bF && (0, nF.jsx)(XF.b, {
```

#### 1711. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18933` → after: `L19639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19639) · [Before (L18933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18933)

```diff
-                 }), (0, Dk.jsx)(uk.d, {
+                 }), (0, nF.jsx)(PF.b, {
```

#### 1712. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18935` → after: `L19641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19641) · [Before (L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18935)

```diff
-                   friendBadgeFor: dk ? Mk : void 0
+                   friendBadgeFor: HF ? AF : void 0
```

#### 1713. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18937-L18938` → after: `L19643-L19644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19643-L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19643-L19644) · [Before (L18937-L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18937-L18938)

```diff
-               }), "name" !== kk && (0, Dk.jsx)(uk.d, {
-                 text: null !== (mk = null === hk || void 0 === hk || null === (Qk = hk.values) || void 0 === Qk ? void 0 : Qk[kk]) && void 0 !== mk ? mk : ""
+               }), "name" !== FF && (0, nF.jsx)(PF.b, {
+                 text: null !== (LF = null === VF || void 0 === VF || null === (EF = VF.values) || void 0 === EF ? void 0 : EF[FF]) && void 0 !== LF ? LF : ""
```

#### 1714. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18945` → after: `L19651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19651) · [Before (L18945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18945)

```diff
-         })), Jk && !lk && (0, Dk.jsx)(Uk.e, {
+         })), uF && !vF && (0, nF.jsx)(eF.c, {
```

#### 1715. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18951` → after: `L19657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19657) · [Before (L18951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18951)

```diff
-           }, ...null === Mk || ek.featureFlags.useSocialFeatures ? [] : (0, Sk.c)(null, Mk)]
+           }, ...null === AF || JF.featureFlags.useSocialFeatures ? [] : (0, kF.e)(null, AF)]
```

#### 1716. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18955-L18958` → after: `L19661-L19664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19661-L19664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19661-L19664) · [Before (L18955-L18958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18955-L18958)

```diff
-     var wk = Gk(42731),
-       Ek = Gk(7918),
-       Yk = Gk(1347),
-       Ok = Gk(1111);
+     var DF = yF(42816),
+       WF = yF(7897),
+       KF = yF(1368),
+       cF = yF(1078);
```

#### 1717. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18963` → after: `L19669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19669) · [Before (L18963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18963)

```diff
-       }(kk, (0, jk.I)(document))
+       }(FF, (0, rF.O)(document))
```

#### 1718. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18972-L18974` → after: `L19678-L19680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19678-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19678-L19680) · [Before (L18972-L18974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18972-L18974)

```diff
-       } = (0, Zk.F)(), jk = (0, wk.c)(), nk = (0, Jk.l)("players"), ek = (0, Jk.l)("lobbyLeaderboardRows"), Xk = (0, Jk.l)("hiddenPlayerNames"), Uk = (0, Ok.i)(Kk), lk = (0, Yk.t)() && null !== Gk, Pk = (0, Qk.useRef)(new Map), Lk = (0, Qk.useRef)(1), [, ik] = (0, Qk.useReducer)( … [truncated]
-       (0, Qk.useEffect)((() => (0, dk.b)(ik)), []);
-       const Ik = (0, Qk.useMemo)((() => Gk ? ["name", ...Gk] : Object.keys(null !== jk && void 0 !== jk ? jk : {}).filter((kk => !0 !== jk[kk].hidden))), [jk, Gk]);
+       } = (0, NF.H)(), rF = (0, DF.b)(), CF = (0, uF.i)("players"), JF = (0, uF.i)("lobbyLeaderboardRows"), GF = (0, uF.i)("hiddenPlayerNames"), eF = (0, cF.l)(mF), vF = (0, KF.w)() && null !== yF, RF = (0, EF.useRef)(new Map), qF = (0, EF.useRef)(1), [, gF] = (0, EF.useReducer)( … [truncated]
+       (0, EF.useEffect)((() => (0, HF.e)(gF)), []);
+       const fF = (0, EF.useMemo)((() => yF ? ["name", ...yF] : Object.keys(null !== rF && void 0 !== rF ? rF : {}).filter((FF => !0 !== rF[FF].hidden))), [rF, yF]);
```

#### 1719. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18988` → after: `L19694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19694) · [Before (L18988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18988)

```diff
-           if ("string" == typeof kk && "string" == typeof mk ? Gk = kk.localeCompare(mk) : "number" == typeof kk && "number" == typeof mk ? Gk = kk - mk : "number" == typeof kk && "string" == typeof mk ? Gk = 1 : "string" == typeof kk && "number" == typeof mk && (Gk = -1), Gk) re … [truncated]
+           if ("string" == typeof FF && "string" == typeof LF ? yF = FF.localeCompare(LF) : "number" == typeof FF && "number" == typeof LF ? yF = FF - LF : "number" == typeof FF && "string" == typeof LF ? yF = 1 : "string" == typeof FF && "number" == typeof LF && (yF = -1), yF) re … [truncated]
```

#### 1720. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18994` → after: `L19700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19700) · [Before (L18994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L18994)

```diff
-         return null === (mk = ek[kk]) || void 0 === mk || null === (Gk = mk.values) || void 0 === Gk ? void 0 : Gk[xk.J.team]
+         return null === (LF = JF[FF]) || void 0 === LF || null === (yF = LF.values) || void 0 === yF ? void 0 : yF[ZF.G.team]
```

#### 1721. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19006-L19007` → after: `L19712-L19713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19712-L19713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19712-L19713) · [Before (L19006-L19007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19006-L19007)

```diff
-                 Gk += 1.35 * (null !== (Qk = hk.ranks) && void 0 !== Qk ? Qk : []).filter((kk => gk.l[kk].visible)).length
-               } else(0, pk.Qb)(hk) && (Gk += (0, Ck.x)(hk, 16).width / 16 + .7);
+                 yF += 1.35 * (null !== (EF = VF.ranks) && void 0 !== EF ? EF : []).filter((FF => bF.g[FF].visible)).length
+               } else(0, QF.Jb)(VF) && (yF += (0, wF.v)(VF, 16).width / 16 + .7);
```

#### 1722. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19009` → after: `L19715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19715) · [Before (L19009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19009)

```diff
-             }((0, Mk.e)(hk, mk, Xk), mk)
+             }((0, AF.c)(VF, LF, GF), LF)
```

#### 1723. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19015` → after: `L19721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19721) · [Before (L19015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19015)

```diff
-                 return kk("name" === Gk ? Rk(nk.byId[mk], ek[mk]) : null !== (Qk = null === (hk = ek[mk]) || void 0 === hk || null === (ck = hk.values) || void 0 === ck ? void 0 : ck[Gk]) && void 0 !== Qk ? Qk : "")
+                 return FF("name" === yF ? aF(CF.byId[LF], JF[LF]) : null !== (EF = null === (VF = JF[LF]) || void 0 === VF || null === (UF = VF.values) || void 0 === UF ? void 0 : UF[yF]) && void 0 !== EF ? EF : "")
```

#### 1724. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19017` → after: `L19723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19723) · [Before (L19017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19017)

```diff
-               xk = Math.max(null !== (Qk = Pk.current.get(Gk)) && void 0 !== Qk ? Qk : 0, kk(null !== (hk = jk[Gk].displayName) && void 0 !== hk ? hk : ""), ...ck);
+               ZF = Math.max(null !== (EF = RF.current.get(yF)) && void 0 !== EF ? EF : 0, FF(null !== (VF = rF[yF].displayName) && void 0 !== VF ? VF : ""), ...UF);
```

#### 1725. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19019` → after: `L19725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19725) · [Before (L19019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19019)

```diff
-               return ("name" === kk ? Math.min(2 + Math.max(mk, .65 * qk.h), 32) : Math.min(mk, 24)) + 1
+               return ("name" === FF ? Math.min(2 + Math.max(LF, .65 * MF.j), 32) : Math.min(LF, 24)) + 1
```

#### 1726. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19027` → after: `L19733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19733) · [Before (L19027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19027)

```diff
-             Qk.set(kk, [...null !== (hk = Qk.get(kk)) && void 0 !== hk ? hk : [], ck])
+             EF.set(FF, [...null !== (VF = EF.get(FF)) && void 0 !== VF ? VF : [], UF])
```

#### 1727. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19054-L19055` → after: `L19760-L19761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19760-L19761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19760-L19761) · [Before (L19054-L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19054-L19055)

```diff
-               children: (0, Dk.jsx)(uk.d, {
-                 text: null !== (mk = Sk(kk[0])) && void 0 !== mk ? mk : ""
+               children: (0, nF.jsx)(PF.b, {
+                 text: null !== (LF = kF(FF[0])) && void 0 !== LF ? LF : ""
```

#### 1728. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19069-L19070` → after: `L19775-L19776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19775-L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19775-L19776) · [Before (L19069-L19070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19069-L19070)

```diff
-               children: [hk && Bk(kk), !hk && (0, Dk.jsx)(uk.d, {
-                 text: null !== (Qk = jk[mk].displayName) && void 0 !== Qk ? Qk : ""
+               children: [VF && BF(FF), !VF && (0, nF.jsx)(PF.b, {
+                 text: null !== (EF = rF[LF].displayName) && void 0 !== EF ? EF : ""
```

#### 1729. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19075` → after: `L19781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19781) · [Before (L19075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19075)

```diff
-         Wk = Hk.c.lobbyLeaderboardInfo.name.displayName,
+         sF = pF.b.lobbyLeaderboardInfo.name.displayName,
```

#### 1730. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19089` → after: `L19795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19795) · [Before (L19089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19089)

```diff
-             return (0, Dk.jsx)(Ek.c, {
+             return (0, nF.jsx)(WF.d, {
```

#### 1731. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19105` → after: `L19811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19811) · [Before (L19105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19105)

```diff
-                   isFriend: (0, dk.d)(mk.name, Xk),
+                   isFriend: (0, HF.i)(LF.name, GF),
```

#### 1732. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19115` → after: `L19821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19821) · [Before (L19115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19115)

```diff
-   42725: (kk, mk, Gk) => {
+   42808: (FF, LF, yF) => {
```

#### 1733. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19117` → after: `L19823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19823) · [Before (L19117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19117)

```diff
-       e: () => ck,
+       c: () => UF,
```

#### 1734. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19120-L19121` → after: `L19826-L19827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19826-L19827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19826-L19827) · [Before (L19120-L19121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19120-L19121)

```diff
-     var Qk = Gk(450),
-       hk = Gk(1424);
+     var EF = yF(439),
+       VF = yF(1469);
```

#### 1735. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19127` → after: `L19833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19833) · [Before (L19127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19127)

```diff
-         return "string" === typeof Qk ? Qk : "entityName" in Qk ? Qk.entityName : "translationKey" in Qk ? kk(Qk.translationKey, (0, hk.q)(Qk.params, Gk)) : ""
+         return "string" === typeof EF ? EF : "entityName" in EF ? EF.entityName : "translationKey" in EF ? FF(EF.translationKey, (0, VF.r)(EF.params, yF)) : ""
```

#### 1736. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19132-L19133` → after: `L19838-L19839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19838-L19839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19838-L19839) · [Before (L19132-L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19132-L19133)

```diff
-       return xk - ck < 6e4 ? kk(`${Gk}JustNow`) : kk(Gk, {
-         time: (0, Qk.V)((0, hk.o)(mk, Gk), ck, xk)
+       return ZF - UF < 6e4 ? FF(`${yF}JustNow`) : FF(yF, {
+         time: (0, EF.T)((0, VF.q)(LF, yF), UF, ZF)
```

#### 1737. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19137` → after: `L19843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19843) · [Before (L19137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19137)

```diff
-   42641: (kk, mk, Gk) => {
+   42736: (FF, LF, yF) => {
```

#### 1738. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19139` → after: `L19845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19845) · [Before (L19139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19139)

```diff
-       e: () => Ck,
+       d: () => wF,
```

#### 1739. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19142-L19153` → after: `L19848-L19859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19848-L19859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19848-L19859) · [Before (L19142-L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19142-L19153)

```diff
-     var Qk = Gk(3951),
-       hk = Gk(1905),
-       ck = Gk(68),
-       xk = Gk(42649),
-       Hk = Gk(3929),
-       Jk = Gk(1542),
-       dk = Gk(2579),
-       Zk = Gk(2548),
-       jk = Gk(1913),
-       Mk = Gk(1424),
-       nk = Gk(42658),
-       ek = Gk(1291),
+     var EF = yF(3918),
+       VF = yF(1920),
+       UF = yF(70),
+       ZF = yF(42738),
+       pF = yF(3891),
+       uF = yF(1591),
+       HF = yF(2639),
+       NF = yF(2597),
+       rF = yF(1936),
+       AF = yF(1469),
+       CF = yF(42747),
+       JF = yF(1302),
```

#### 1740. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19155-L19158` → after: `L19861-L19864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19861-L19864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19861-L19864) · [Before (L19155-L19158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19155-L19158)

```diff
-       Uk = Gk(1707),
-       gk = Gk(1807),
-       lk = Gk(1513),
-       pk = Gk(1322);
+       eF = yF(1750),
+       bF = yF(1824),
+       vF = yF(1563),
+       QF = yF(1343);
```

#### 1741. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19164` → after: `L19870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19870) · [Before (L19164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19164)

```diff
-       } = (0, Mk.F)(), [mk, Gk] = (0, ck.useState)(!1), [ek, Ck] = (0, ck.useState)(null), [Pk, Lk] = (0, ck.useState)(1), [ik, Ik] = (0, ck.useState)(!1), [Tk, vk] = (0, ck.useState)(!1), Sk = (0, ck.useRef)(0), uk = (0, ck.useRef)(!1), Dk = (0, ck.useRef)(!1), ak = (0, ck.useRe … [truncated]
+       } = (0, AF.H)(), [LF, yF] = (0, UF.useState)(!1), [JF, wF] = (0, UF.useState)(null), [RF, qF] = (0, UF.useState)(1), [gF, fF] = (0, UF.useState)(!1), [tF, XF] = (0, UF.useState)(!1), kF = (0, UF.useRef)(0), PF = (0, UF.useRef)(!1), nF = (0, UF.useRef)(!1), IF = (0, UF.useRe … [truncated]
```

#### 1742. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19167-L19168` → after: `L19873-L19874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19873-L19874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19873-L19874) · [Before (L19167-L19168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19167-L19168)

```diff
-         const kk = null !== ek && void 0 !== ek ? ek : "Rested Speed";
-         dk.gameBridge.send("wakeUp", Tk ? kk : null), wk.current = null, Gk(!1), Ck(null), Lk(1), Ik(!1), vk(!1)
+         const FF = null !== JF && void 0 !== JF ? JF : "Rested Speed";
+         HF.gameBridge.send("wakeUp", tF ? FF : null), DF.current = null, yF(!1), wF(null), qF(1), fF(!1), XF(!1)
```

#### 1743. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19174-L19175` → after: `L19880-L19881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19880-L19881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19880-L19881) · [Before (L19174-L19175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19174-L19175)

```diff
-       return (0, hk.h)("PlayerPhysicsTypeUpdate", (kk => {
-         kk !== wk.current && (wk.current = kk, kk === xk.o.SLEEPING ? (Dk.current || (Sk.current = dk.gameBridge.lookup("cameraZoom", null), Dk.current = !0), uk.current = !0, dk.gameBridge.send("setCameraZoom", 3), Gk(!0), Lk(function() {
+       return (0, VF.f)("PlayerPhysicsTypeUpdate", (FF => {
+         FF !== DF.current && (DF.current = FF, FF === ZF.n.SLEEPING ? (nF.current || (kF.current = HF.gameBridge.lookup("cameraZoom", null), nF.current = !0), PF.current = !0, HF.gameBridge.send("setCameraZoom", 3), yF(!0), qF(function() {
```

#### 1744. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19177-L19179` → after: `L19883-L19885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19883-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19883-L19885) · [Before (L19177-L19179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19177-L19179)

```diff
-             if (nk.d.leafBeds.includes(kk)) return console.log(`Found leaf bed: ${kk}`), 1;
-             if (nk.d.woolBeds.includes(kk)) return console.log(`Found woold bed: ${kk}`), 2;
-             if (nk.d.strongBeds.includes(kk)) return console.log(`Found strong bed ${kk}`), 3
+             if (CF.e.leafBeds.includes(FF)) return console.log(`Found leaf bed: ${FF}`), 1;
+             if (CF.e.woolBeds.includes(FF)) return console.log(`Found woold bed: ${FF}`), 2;
+             if (CF.e.strongBeds.includes(FF)) return console.log(`Found strong bed ${FF}`), 3
```

#### 1745. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19184` → after: `L19890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19890) · [Before (L19184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19184)

```diff
-         (0, Jk.y)(qk)
+         (0, uF.v)(MF)
```

#### 1746. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19186-L19187` → after: `L19892-L19893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19892-L19893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19892-L19893) · [Before (L19186-L19187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19186-L19187)

```diff
-         mk ? (0, Jk.C)(qk) : ((0, Jk.y)(qk), uk.current && (dk.gameBridge.send("setCameraZoom", Sk.current), uk.current = !1))
-       }), [mk]), (0, lk.w)("overlay", ak, Yk, mk), (0, pk.jsx)(Qk.c, {
+         LF ? (0, uF.x)(MF) : ((0, uF.v)(MF), PF.current && (HF.gameBridge.send("setCameraZoom", kF.current), PF.current = !1))
+       }), [LF]), (0, vF.p)("overlay", IF, KF, LF), (0, QF.jsx)(EF.c, {
```

#### 1747. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19203` → after: `L19909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19909) · [Before (L19203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19203)

```diff
-               children: Hk.h.map((mk => (0, pk.jsxs)(Rk, {
+               children: pF.g.map((LF => (0, QF.jsxs)(aF, {
```

#### 1748. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19205` → after: `L19911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19911) · [Before (L19205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19205)

```diff
-                 nJ: ek,
+                 jp: JF,
```

#### 1749. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19209` → after: `L19915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19915) · [Before (L19209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19209)

```diff
-                   children: [(0, pk.jsx)(Zk.d, {
+                   children: [(0, QF.jsx)(NF.b, {
```

#### 1750. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19213` → after: `L19919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19919) · [Before (L19213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19213)

```diff
-                   }), Hk.f[mk].shortName]
+                   }), pF.d[LF].shortName]
```

#### 1751. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19216-L19217` → after: `L19922-L19923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19922-L19923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19922-L19923) · [Before (L19216-L19217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19216-L19217)

```diff
-                   children: kk(Hk.f[mk].description, {
-                     time: Hk.f[mk].effectLevelDurations[Pk] / 6e4
+                   children: FF(pF.d[LF].description, {
+                     time: pF.d[LF].effectLevelDurations[RF] / 6e4
```

#### 1752. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19228` → after: `L19934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19934) · [Before (L19228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19228)

```diff
-                   Tk ? Ek() : (Ik(!0), (0, Uk.rb)((() => {
+                   tF ? WF() : (fF(!0), (0, eF.kb)((() => {
```

#### 1753. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19234` → after: `L19940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19940) · [Before (L19234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19234)

```diff
-                   children: [(0, pk.jsx)(gk.c, {
+                   children: [(0, QF.jsx)(bF.b, {
```

#### 1754. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19244` → after: `L19950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19950) · [Before (L19244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19244)

```diff
-                   children: (0, pk.jsx)(Zk.d, {
+                   children: (0, QF.jsx)(NF.b, {
```

#### 1755. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19253` → after: `L19959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19959) · [Before (L19253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19253)

```diff
-                   children: (0, pk.jsx)(Zk.d, {
+                   children: (0, QF.jsx)(NF.b, {
```

#### 1756. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19262` → after: `L19968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19968) · [Before (L19262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19262)

```diff
-                   children: (0, pk.jsx)(Zk.d, {
+                   children: (0, QF.jsx)(NF.b, {
```

#### 1757. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19278` → after: `L19984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19984) · [Before (L19278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19278)

```diff
-         nJ: Qk,
+         jp: EF,
```

#### 1758. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19281` → after: `L19987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19987) · [Before (L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19281)

```diff
-       return Gk === Qk ? (0, pk.jsx)(jk.k, {
+       return yF === EF ? (0, QF.jsx)(rF.i, {
```

#### 1759. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19286` → after: `L19992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L19992) · [Before (L19286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19286)

```diff
-       }) : (0, pk.jsx)(jk.f, {
+       }) : (0, QF.jsx)(rF.e, {
```

#### 1760. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19294` → after: `L20000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L20000) · [Before (L19294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19294)

```diff
-   42340: (kk, mk, Gk) => {
+   42433: (FF, LF, yF) => {
```

#### 1761. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19296` → after: `L20002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L20002) · [Before (L19296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19296)

```diff
-       c: () => Xk,
+       b: () => GF,
```

#### 1762. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19298` → after: `L20004-L20005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20004-L20005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/264.js#L20004-L20005) · [Before (L19298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/264.js#L19298)

```diff
-       h: () => pk,
+       g: () => QF,
+       j: () => bF,
```
