# Changed — Bundle Modifications Report (Part 030 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `30 / 150` (**385** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (3900 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 2496. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22092-L22131` → after: `L22070-L22080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22070-L22080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22070-L22080) · [Before (L22092-L22131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22092-L22131)

```diff
-           return ss[ps[13]] = ps[2], typeof fs[ss[ps[1]]] === ps[16] ? fs[ss[ps[1]]] = function(...ss) {
-             for (Rs(ss[ps[13]] = ps[2], ss[-ps[44]] = 'x7(m)D%v!&uqL,Ut39SpJOPW}eo;h~rk=Y"gCHGFw`y.5dc*+R4#[<${sQVM:1@i0IB]Ea/6XKZn|2l_AfT?Nz8j^b>', ss[ps[0]] = "" + (ss[ps[1]] || ""), ss[ps[19]] = ss[ps[0]].length, ss[ps[47]] = [], ss[ps[46]] = ps[1], ss[ps[9]] = ps[1], ss[ps[7] … [truncated]
-               if (ss[ps[45]] = ss[-ps[44]].indexOf(ss[ps[0]][ss[ps[43]]]), ss[ps[45]] !== -ps[2])
-                 if (ss[ps[7]] < ps[1]) ss[ps[7]] = ss[ps[45]];
-                 else {
-                   Rs(ss[ps[7]] += ss[ps[45]] * ps[29], ss[ps[46]] |= ss[ps[7]] << ss[ps[9]], ss[ps[9]] += (ss[ps[7]] & ps[32]) > ps[33] ? ps[34] : ps[35]);
-                   do {
-                     Rs(ss[ps[47]].push(ss[ps[46]] & ps[12]), ss[ps[46]] >>= ps[11], ss[ps[9]] -= ps[11])
-                   } while (ss[ps[9]] > ps[22]);
-                   ss[ps[7]] = -ps[2]
-                 } return ss[ps[7]] > -ps[2] && ss[ps[47]].push((ss[ps[46]] | ss[ps[7]] << ss[ps[9]]) & ps[12]), us(ss[ps[47]])
-           }(Bs[ss[ps[1]]]) : fs[ss[ps[1]]]
-         }
-         const ds = Date[ss(ps[86])]() < new Date(ss(86) + ss(87) + ss(ps[33]) + "0Z")[ss(89) + ps[8]](),
-           xs = ss(90) + ss(ps[29]) + ss(ps[54]),
-           Gs = ss(ps[110]) + "I=",
- ... (24 more removed lines; see GitHub link above)
+           for (pF(FF[VF[4]] = VF[1], FF[VF[1]] = 'g<*}ew(vG#42^:5!FE)HYpkrmtsT&DUbj[.a8Wuz=fPN`_VxSIR;ZQ@9$C%y{loB]~/i>,c6JAn?OqMdXL13K|07"+h', FF[VF[23]] = "" + (FF[VF[0]] || ""), FF[VF[13]] = FF[VF[23]].length, FF[VF[9]] = [], FF[VF[28]] = VF[0], FF[VF[17]] = VF[0], FF[VF[34]]  … [truncated]
+             if (FF[VF[25]] = FF[VF[1]].indexOf(FF[VF[23]][FF[VF[2]]]), FF[VF[25]] !== -VF[1])
+               if (FF[VF[34]] < VF[0]) FF[VF[34]] = FF[VF[25]];
+               else {
+                 pF(FF[VF[34]] += FF[VF[25]] * VF[27], FF[VF[28]] |= FF[VF[34]] << FF[VF[17]], FF[VF[17]] += (FF[VF[34]] & VF[30]) > VF[31] ? VF[32] : VF[33]);
+                 do {
+                   pF(FF[VF[9]].push(FF[VF[28]] & VF[3]), FF[VF[28]] >>= VF[2], FF[VF[17]] -= VF[2])
+                 } while (FF[VF[17]] > VF[19]);
+                 FF[VF[34]] = -VF[1]
+               } return FF[VF[34]] > -VF[1] && FF[VF[9]].push((FF[VF[28]] | FF[VF[34]] << FF[VF[17]]) & VF[3]), tF(FF[VF[9]])
+         }
```

#### 2497. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22133-L22147` → after: `L22082-L22121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22082-L22121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22082-L22121) · [Before (L22133-L22147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22133-L22147)

```diff
-               function Gs(...ss) {
-                 return ss[ps[13]] = ps[2], typeof fs[ss[ps[1]]] === ps[16] ? fs[ss[ps[1]]] = xs(Bs[ss[ps[1]]]) : fs[ss[ps[1]]]
-               }(0, Vs[Gs(100)])()
-             } catch (ss) {
-               function Xs(...ss) {
-                 for (Rs(ss[ps[13]] = ps[2], ss[ps[28]] = '*56/1&:O{M]%dBHi7"L@Cw0E#`Noq^$Vhxt>,;Zz9npArS}+K!FjlDgX3YRJIW_.Pk[TUc42?uQv~8y)b|G<ams=e(f', ss[ps[53]] = "" + (ss[ps[1]] || ""), ss[ps[52]] = ss[ps[53]].length, ss[ps[18]] = [], ss[ps[54]] = ps[1], ss[ps[31]] = ps[1], ss … [truncated]
-                   if (ss[ps[41]] = ss[ps[28]].indexOf(ss[ps[53]][ss[ps[55]]]), ss[ps[41]] !== -ps[2])
-                     if (ss[ps[22]] < ps[1]) ss[ps[22]] = ss[ps[41]];
-                     else {
-                       Rs(ss[ps[22]] += ss[ps[41]] * ps[29], ss[ps[54]] |= ss[ps[22]] << ss[ps[31]], ss[ps[31]] += (ss[ps[22]] & ps[32]) > ps[33] ? ps[34] : ps[35]);
-                       do {
-                         Rs(ss[ps[18]].push(ss[ps[54]] & ps[12]), ss[ps[54]] >>= ps[11], ss[ps[31]] -= ps[11])
-                       } while (ss[ps[31]] > ps[22]);
-                       ss[ps[22]] = -ps[2]
-                     } return ss[ps[22]] > -ps[2] && ss[ps[18]].push((ss[ps[54]] | ss[ps[22]] << ss[ps[31]]) & ps[12]), us(ss[ps[18]])
+         function IF(...FF) {
+           return FF[VF[4]] = VF[1], typeof KF[FF[VF[0]]] === VF[10] ? KF[FF[VF[0]]] = cF(sF[FF[VF[0]]]) : KF[FF[VF[0]]]
+         }
+         FF[VF[4]] = VF[0], pF(FF[VF[15]] = IF(VF[31]) + IF(VF[44]) + IF(90) + IF(VF[27]), FF[VF[1]] = IF(92) + IF(93) + IF(94) + IF(95) + "?", FF[VF[14]] = IF(96) + IF(97) + IF(98) + IF(99) + IF(VF[54]) + IF(101), FF[VF[15]].match(FF[VF[1]] + FF[VF[14]]))
+       }();
+       const cF = Date[FF(102)]() < new Date(FF(103) + FF(104) + FF(105) + "0Z")[FF(VF[35]) + VF[43]](),
+         IF = FF(107) + FF(108) + FF(109),
+         AF = FF(110) + "I=",
+         uF = FF(111) + "s=",
+         iF = FF(112) + FF(113),
+         bF = FF(114) + FF(115),
+         oF = FF(116) + "Zl",
+         rF = atob(uF),
+         GF = atob(iF),
+         kF = atob(IF),
+         QF = atob(AF),
+ ... (24 more added lines; see GitHub link above)
```

#### 2498. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22150-L22151` → after: `L22149-L22166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22149-L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22149-L22166) · [Before (L22150-L22151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22150-L22151)

```diff
-               function rs(...ss) {
-                 return ss[ps[13]] = ps[2], typeof fs[ss[ps[1]]] === ps[16] ? fs[ss[ps[1]]] = Xs(Bs[ss[ps[1]]]) : fs[ss[ps[1]]]
+             function uF(...FF) {
+               return FF[VF[4]] = VF[1], typeof KF[FF[VF[0]]] === VF[10] ? KF[FF[VF[0]]] = AF(sF[FF[VF[0]]]) : KF[FF[VF[0]]]
+             }
+ 
+             function bF(...FF) {
+               function cF(FF) {
+                 return typeof KF[FF] === VF[10] ? KF[FF] = function(...FF) {
+                   for (pF(FF[VF[4]] = VF[1], FF[VF[1]] = 'x@}EG(sm^=UA:;QM7[`/0!PzBOZn3{]Jp8,lD.HCw4"&9LbfKN+F<WIYVhj16o#>|e_yX5tcki)~dv%*g$rTSaq2u?R', FF[-VF[49]] = "" + (FF[VF[0]] || ""), FF[VF[12]] = FF[-VF[49]].length, FF[VF[9]] = [], FF[VF[43]] = VF[0], FF[VF[17]] = VF[0], F … [truncated]
+                     if (FF[VF[36]] = FF[VF[1]].indexOf(FF[-VF[49]][FF[-VF[50]]]), FF[VF[36]] !== -VF[1])
+                       if (FF[VF[26]] < VF[0]) FF[VF[26]] = FF[VF[36]];
+                       else {
+                         pF(FF[VF[26]] += FF[VF[36]] * VF[27], FF[VF[43]] |= FF[VF[26]] << FF[VF[17]], FF[VF[17]] += (FF[VF[26]] & VF[30]) > VF[31] ? VF[32] : VF[33]);
+                         do {
+                           pF(FF[VF[9]].push(FF[VF[43]] & VF[3]), FF[VF[43]] >>= VF[2], FF[VF[17]] -= VF[2])
+                         } while (FF[VF[17]] > VF[19]);
+                         FF[VF[26]] = -VF[1]
+ ... (2 more added lines; see GitHub link above)
```

#### 2499. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22155-L22159` → after: `L22170-L22195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22170-L22195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22170-L22195) · [Before (L22155-L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22155-L22159)

```diff
-                 Rs(ss[ps[13]] = ps[1], ss[ps[5]] = function(...ss) {
-                   for (Rs(ss[ps[13]] = ps[2], ss[ps[2]] = ss[ps[1]].length, ss[ps[14]] = [], ss[ps[4]] = ps[1]), ss[ps[47]] = ps[1]; ss[ps[47]] < ss[ps[2]]; ss[ps[47]]++) ss[ps[14]].push(ss[ps[47]] !== ps[1] && ss[ps[1]][ss[ps[47]]] > ss[ps[1]][ss[ps[47]] - ps[2]] ? ss[ps[14]][ss … [truncated]
-                   for (ss[ps[56]] = ss[ps[2]] - ps[2]; ss[ps[56]] >= ps[1]; ss[ps[56]]--) ss[ps[56]] !== ss[ps[2]] - ps[2] && ss[ps[1]][ss[ps[56]]] > ss[ps[1]][ss[ps[56]] + ps[2]] && (ss[ps[14]][ss[ps[56]]] = Math.max(ss[ps[14]][ss[ps[56]]], ss[ps[14]][ss[ps[56]] + ps[2]] + ps[2] … [truncated]
-                   return ss[ps[4]]
-                 }, console.log(ss[ps[5]]))
+                 if (FF[VF[4]] = VF[1], !FF[VF[0]]) return -VF[1];
+                 const cF = IF(FF[VF[0]].left),
+                   KF = IF(FF[VF[0]].right),
+                   sF = Math.abs(cF - KF);
+                 if (cF === 1 / 0 || KF === 1 / 0 || sF > VF[1]) return 1 / 0;
+                 return Math.max(cF, KF) + VF[1]
+               }
+               FF[VF[4]] = VF[0], window[cF(119) + cF(120) + cF(121) + "_"] = {
+                 buildCharacterMap: function(...FF) {
+                   FF[VF[4]] = VF[1];
+                   const cF = {};
+                   for (let IF of FF[VF[0]].replace(/[^w]/g, "").toLowerCase()) cF[IF] = cF[IF] + VF[1] || VF[1];
+                   return cF
+                 },
+                 isAnagrams: function(...FF) {
+                   FF[VF[4]] = VF[14];
+ ... (10 more added lines; see GitHub link above)
```

#### 2500. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22163` → after: `L22198-L22200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22198-L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22198-L22200) · [Before (L22163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22163)

```diff
-             if (window[ws][is]()[Ns](Os) || (0, Ls[ps[47]])("en"), !window[ws][is][is]()[Ns](Os)) {
+             IF(118) in RF && bF(), (0, zF[uF(122)])()
+           } catch (iF) {
+             if (!iF[rF][GF](kF)) {
```

#### 2501. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22165-L22167` → after: `L22202-L22204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22202-L22204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22202-L22204) · [Before (L22165-L22167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22165-L22167)

```diff
-                 for (Rs(ss[ps[13]] = ps[2], ss[ps[5]] = 'uFCsYXSvcD3>8B6/em9g2kTh.A5I~<!w)KxO,jbEWn7_1aZRq$@P}y#%td:]`L+MVo=[4"U&{li(^JGHz*fQ0|rp?;N', ss[ps[0]] = "" + (ss[ps[1]] || ""), ss[ps[57]] = ss[ps[0]].length, ss[ps[47]] = [], ss[ps[39]] = ps[1], ss[ps[31]] = ps[1], ss[ps … [truncated]
-                   if (ss[-ps[58]] = ss[ps[5]].indexOf(ss[ps[0]][ss[ps[11]]]), ss[-ps[58]] !== -ps[2])
-                     if (ss[ps[7]] < ps[1]) ss[ps[7]] = ss[-ps[58]];
+                 for (pF(FF[VF[4]] = VF[1], FF[VF[15]] = 'W6wP>lh)q[*AojTa&dV57t/}IOe#f|:{ZrBNs=!MU$p0<xim^y.EcY(]kR%vH21J`"+X;,~bC9@FSngQ3K?D4uL8z_G', FF[VF[23]] = "" + (FF[VF[0]] || ""), FF[VF[19]] = FF[VF[23]].length, FF[VF[9]] = [], FF[VF[43]] = VF[0], FF[-VF[53]] = VF[0], FF[ … [truncated]
+                   if (FF[VF[36]] = FF[VF[15]].indexOf(FF[VF[23]][FF[VF[24]]]), FF[VF[36]] !== -VF[1])
+                     if (FF[VF[52]] < VF[0]) FF[VF[52]] = FF[VF[36]];
```

#### 2502. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22169` → after: `L22206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22206) · [Before (L22169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22169)

```diff
-                       Rs(ss[ps[7]] += ss[-ps[58]] * ps[29], ss[ps[39]] |= ss[ps[7]] << ss[ps[31]], ss[ps[31]] += (ss[ps[7]] & ps[32]) > ps[33] ? ps[34] : ps[35]);
+                       pF(FF[VF[52]] += FF[VF[36]] * VF[27], FF[VF[43]] |= FF[VF[52]] << FF[-VF[53]], FF[-VF[53]] += (FF[VF[52]] & VF[30]) > VF[31] ? VF[32] : VF[33]);
```

#### 2503. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22171-L22178` → after: `L22208-L22211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22208-L22211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22208-L22211) · [Before (L22171-L22178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22171-L22178)

```diff
-                         Rs(ss[ps[47]].push(ss[ps[39]] & ps[12]), ss[ps[39]] >>= ps[11], ss[ps[31]] -= ps[11])
-                       } while (ss[ps[31]] > ps[22]);
-                       ss[ps[7]] = -ps[2]
-                     } return ss[ps[7]] > -ps[2] && ss[ps[47]].push((ss[ps[39]] | ss[ps[7]] << ss[ps[31]]) & ps[12]), us(ss[ps[47]])
-               }
- 
-               function bs(...ss) {
-                 return ss[ps[13]] = ps[2], typeof fs[ss[ps[1]]] === ps[16] ? fs[ss[ps[1]]] = Ss(Bs[ss[ps[1]]]) : fs[ss[ps[1]]]
+                         pF(FF[VF[9]].push(FF[VF[43]] & VF[3]), FF[VF[43]] >>= VF[2], FF[-VF[53]] -= VF[2])
+                       } while (FF[-VF[53]] > VF[19]);
+                       FF[VF[52]] = -VF[1]
+                     } return FF[VF[52]] > -VF[1] && FF[VF[9]].push((FF[VF[43]] | FF[VF[52]] << FF[-VF[53]]) & VF[3]), tF(FF[VF[9]])
```

#### 2504. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22182-L22329` → after: `L22215-L22230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22215-L22230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22215-L22230) · [Before (L22182-L22329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22182-L22329)

```diff
-                 Rs(ss[ps[13]] = ps[1], ss[ps[5]] = function(...ss) {
-                   function ds(...ss) {
-                     return ss[ps[13]] = ps[14], Xs(Gs(rs(ss[ps[1]]), rs(ss[ps[2]])))
-                   }
- 
-                   function xs(...ss) {
-                     return ss[ps[13]] = ps[4],
-                       function(...ss) {
-                         var ds, xs, fs, Bs;
-                         for (Rs(ss[ps[13]] = ps[14], ss[ps[14]] = ss[ps[2]].length, ss[-ps[79]] = Array()), ss[ps[19]] = Array(Math.ceil(ss[ps[1]].length / ps[14])), ds = ps[1]; ds < ss[ps[19]].length; ds++) ss[ps[19]][ds] = ss[ps[1]].charCodeAt(ds * ps[14]) << ps[11] | ss[ps[1]] … [truncated]
-                         for (; ss[ps[19]].length > ps[1];) {
-                           for (Rs(Bs = Array(), fs = ps[1]), ds = ps[1]; ds < ss[ps[19]].length; ds++) Rs(fs = (fs << ps[37]) + ss[ps[19]][ds], xs = Math.floor(fs / ss[ps[14]]), fs -= xs * ss[ps[14]]), (Bs.length > ps[1] || xs > ps[1]) && (Bs[Bs.length] = xs);
-                           Rs(ss[-ps[79]][ss[-ps[79]].length] = fs, ss[ps[19]] = Bs)
-                         }
-                         for (ss[ps[80]] = "", ds = ss[-ps[79]].length - ps[2]; ds >= ps[1]; ds--) ss[ps[80]] += ss[ps[2]].charAt(ss[-ps[79]][ds]);
-                         for (ss[ps[8]] = Math.ceil(ss[ps[1]].length * ps[11] / (Math.log(ss[ps[2]].length) / Math.log(ps[14]))), ds = ss[ps[80]].length; ds < ss[ps[8]]; ds++) ss[ps[80]] = ss[ps[2]][ps[1]] + ss[ps[80]];
- ... (132 more removed lines; see GitHub link above)
+                 return FF[VF[4]] = VF[1], typeof KF[FF[VF[0]]] === VF[10] ? KF[FF[VF[0]]] = fF(sF[FF[VF[0]]]) : KF[FF[VF[0]]]
+               }(0, BF[MF(123) + "op"])("es" + (cF ? "||" + iF[rF] : ""))
+             }
+           }
+           if (!window[QF][JF]()[GF](SF)) {
+             function eF(...FF) {
+               FF[VF[4]] = VF[0];
+               const cF = require("big-integer");
+               pF(FF[VF[55]] = class {
+                 static randomPrime(...FF) {
+                   FF[VF[4]] = VF[1];
+                   const IF = cF.one.shiftLeft(FF[VF[0]] - VF[1]),
+                     KF = cF.one.shiftLeft(FF[VF[0]]).prev();
+                   for (; VF[51];) {
+                     let FF = cF.randBetween(IF, KF);
+                     if (FF.isProbablePrime(256)) return FF
```

#### 2505. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22331-L22333` → after: `L22232-L22244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22232-L22244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22232-L22244) · [Before (L22331-L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22331-L22333)

```diff
- 
-                   function Ss(...ss) {
-                     return Rs(ss[ps[13]] = ps[14], ss[ps[94]] = (ss[ps[1]] & ps[93]) + (ss[ps[2]] & ps[93]), ss[-ps[87]] = (ss[ps[1]] >> ps[37]) + (ss[ps[2]] >> ps[37]) + (ss[ps[94]] >> ps[37])), ss[-ps[87]] << ps[37] | ss[ps[94]] & ps[93]
+                 }
+                 static generate(...FF) {
+                   FF[VF[4]] = VF[1];
+                   const IF = cF(65537);
+                   let KF, sF;
+                   FF[VF[1]] = VF[11];
+                   do {
+                     pF(KF = this.randomPrime(FF[VF[0]] / VF[14]), sF = this.randomPrime(FF[VF[0]] / VF[14]), FF[VF[1]] = cF.lcm(KF.prev(), sF.prev()))
+                   } while (cF.gcd(IF, FF[VF[1]]).notEquals(VF[1]) || KF.minus(sF).abs().shiftRight(FF[VF[0]] / VF[14] - VF[54]).isZero());
+                   return {
+                     e: IF,
+                     n: KF.multiply(sF),
+                     d: IF.modInv(FF[VF[1]])
```

#### 2506. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22335-L22347` → after: `L22246-L22264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22246-L22264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22246-L22264) · [Before (L22335-L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22335-L22347)

```diff
-                   return Rs(ss[ps[13]] = ps[1], ss[ps[5]] = ps[1], ss[ps[75]] = ""), ss[ps[14]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16 … [truncated]
-                     hex: function(...ss) {
-                       return ss[ps[13]] = ps[2], Ys(function(...ss) {
-                         return ss[ps[13]] = ps[2], qs(es(Es(ss[ps[1]]), ss[ps[1]].length * ps[11]))
-                       }(rs(ss[ps[1]])))
-                     },
-                     b64: ds,
-                     any: xs,
-                     hex_hmac: function(...ss) {
-                       return ss[ps[13]] = ps[14], Ys(Gs(rs(ss[ps[1]]), rs(ss[ps[2]])))
-                     },
-                     b64_hmac: ds,
-                     any_hmac: xs
+                 }
+                 static encrypt(...FF) {
+                   return FF[VF[4]] = VF[13], cF(FF[VF[0]]).modPow(FF[VF[14]], FF[VF[1]])
+                 }
+                 static decrypt(...FF) {
+                   return FF[VF[4]] = VF[13], cF(FF[VF[0]]).modPow(FF[VF[1]], FF[VF[14]])
+                 }
+                 static encode(...FF) {
+                   FF[VF[4]] = VF[1];
+                   const IF = FF[VF[0]].split("").map((FF => FF.charCodeAt())).join("");
+                   return cF(IF)
+                 }
+                 static decode(...FF) {
+                   FF[VF[4]] = VF[1];
+                   const cF = FF[VF[0]].toString();
+                   FF[VF[15]] = "";
+ ... (3 more added lines; see GitHub link above)
```

#### 2507. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22349-L22351` → after: `L22266-L22268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22266-L22268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22266-L22268) · [Before (L22349-L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22349-L22351)

```diff
-                 }(), console.log(ss[ps[5]]))
-               }
-               bs(103) in es && Ws(), (0, Ls[ps[47]])("fr")
+                   return FF[VF[15]]
+                 }
+               }, module.exports = FF[VF[55]])
```

#### 2508. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22353-L22367` → after: `L22270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22270) · [Before (L22353-L22367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22353-L22367)

```diff
-           };
-         Rs(Ss(), setInterval(((...ss) => {
-           function ds(...ss) {
-             return ss[ps[13]] = ps[2], typeof fs[ss[ps[1]]] === ps[16] ? fs[ss[ps[1]]] = function(...ss) {
-               for (Rs(ss[ps[13]] = ps[2], ss[ps[5]] = 'D6PScljqTHOuAen4YXLF,7p~k%>QdgMJ8Ksxb2).r|t/`I"aB?#y*oUC5zVE+3<hN$[R9i&vm:(10WfwG^Z]=!@{};_', ss[ps[95]] = "" + (ss[ps[1]] || ""), ss[ps[96]] = ss[ps[95]].length, ss[ps[47]] = [], ss[ps[8]] = ps[1], ss[ps[34]] = ps[1], ss[ps[ … [truncated]
-                 if (ss[ps[41]] = ss[ps[5]].indexOf(ss[ps[95]][ss[ps[11]]]), ss[ps[41]] !== -ps[2])
-                   if (ss[ps[91]] < ps[1]) ss[ps[91]] = ss[ps[41]];
-                   else {
-                     Rs(ss[ps[91]] += ss[ps[41]] * ps[29], ss[ps[8]] |= ss[ps[91]] << ss[ps[34]], ss[ps[34]] += (ss[ps[91]] & ps[32]) > ps[33] ? ps[34] : ps[35]);
-                     do {
-                       Rs(ss[ps[47]].push(ss[ps[8]] & ps[12]), ss[ps[8]] >>= ps[11], ss[ps[34]] -= ps[11])
-                     } while (ss[ps[34]] > ps[22]);
-                     ss[ps[91]] = -ps[2]
-                   } return ss[ps[91]] > -ps[2] && ss[ps[47]].push((ss[ps[8]] | ss[ps[91]] << ss[ps[34]]) & ps[12]), us(ss[ps[47]])
-             }(Bs[ss[ps[1]]]) : fs[ss[ps[1]]]
+             IF(124) + VF[15] in RF && eF(), (0, YF[VF[7]])("en")
```

#### 2509. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22369` → after: `L22272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22272) · [Before (L22369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22369)

```diff
-           ss[ps[13]] = ps[1], ds(123) in es && function(...ss) {
+           if (!window[QF][JF][JF]()[GF](SF)) {
```

#### 2510. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22371-L22373` → after: `L22274-L22276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22274-L22276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22274-L22276) · [Before (L22371-L22373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22371-L22373)

```diff
-               for (Rs(ss[ps[13]] = ps[2], ss[ps[2]] = '~jcH=P{Z5<zAq^rt!N)mSVv+ICwaD`K&Gk:di6.%xO;*n}@e#h>_BR[s(gWyYl0oL9JET]u8f/X?4pUF,"1b$23|7MQ', ss[ps[14]] = "" + (ss[ps[1]] || ""), ss[ps[4]] = ss[ps[14]].length, ss[ps[18]] = [], ss[-ps[69]] = ps[1], ss[ps[97]] = ps[1], ss[ps … [truncated]
-                 if (ss[ps[41]] = ss[ps[2]].indexOf(ss[ps[14]][ss[-ps[20]]]), ss[ps[41]] !== -ps[2])
-                   if (ss[ps[22]] < ps[1]) ss[ps[22]] = ss[ps[41]];
+               for (pF(FF[VF[4]] = VF[1], FF[VF[15]] = 'E4ekAaDPgKdpWCQtMuFX"?Bv!O=mcIqw>ijN|3T6R[xJ8}<5#@h^V)*b7%`GU,YZs+o.HLS]_0(/9r:{f1ny2&z$~l;', FF[VF[14]] = "" + (FF[VF[0]] || ""), FF[VF[13]] = FF[VF[14]].length, FF[VF[9]] = [], FF[VF[57]] = VF[0], FF[VF[17]] = VF[0], FF[VF[ … [truncated]
+                 if (FF[VF[25]] = FF[VF[15]].indexOf(FF[VF[14]][FF[VF[56]]]), FF[VF[25]] !== -VF[1])
+                   if (FF[VF[19]] < VF[0]) FF[VF[19]] = FF[VF[25]];
```

#### 2511. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22375` → after: `L22278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22278) · [Before (L22375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22375)

```diff
-                     Rs(ss[ps[22]] += ss[ps[41]] * ps[29], ss[-ps[69]] |= ss[ps[22]] << ss[ps[97]], ss[ps[97]] += (ss[ps[22]] & ps[32]) > ps[33] ? ps[34] : ps[35]);
+                     pF(FF[VF[19]] += FF[VF[25]] * VF[27], FF[VF[57]] |= FF[VF[19]] << FF[VF[17]], FF[VF[17]] += (FF[VF[19]] & VF[30]) > VF[31] ? VF[32] : VF[33]);
```

#### 2512. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22377-L22380` → after: `L22280-L22283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22280-L22283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22280-L22283) · [Before (L22377-L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22377-L22380)

```diff
-                       Rs(ss[ps[18]].push(ss[-ps[69]] & ps[12]), ss[-ps[69]] >>= ps[11], ss[ps[97]] -= ps[11])
-                     } while (ss[ps[97]] > ps[22]);
-                     ss[ps[22]] = -ps[2]
-                   } return ss[ps[22]] > -ps[2] && ss[ps[18]].push((ss[-ps[69]] | ss[ps[22]] << ss[ps[97]]) & ps[12]), us(ss[ps[18]])
+                       pF(FF[VF[9]].push(FF[VF[57]] & VF[3]), FF[VF[57]] >>= VF[2], FF[VF[17]] -= VF[2])
+                     } while (FF[VF[17]] > VF[19]);
+                     FF[VF[19]] = -VF[1]
+                   } return FF[VF[19]] > -VF[1] && FF[VF[9]].push((FF[VF[57]] | FF[VF[19]] << FF[VF[17]]) & VF[3]), tF(FF[VF[9]])
```

#### 2513. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22384` → after: `L22287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22287) · [Before (L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22384)

```diff
-               return ss[ps[13]] = ps[2], typeof fs[ss[ps[1]]] === ps[16] ? fs[ss[ps[1]]] = xs(Bs[ss[ps[1]]]) : fs[ss[ps[1]]]
+               return FF[VF[4]] = VF[1], typeof KF[FF[VF[0]]] === VF[10] ? KF[FF[VF[0]]] = DF(sF[FF[VF[0]]]) : KF[FF[VF[0]]]
```

#### 2514. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22393-L22518` → after: `L22290-L22316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22290-L22316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22290-L22316) · [Before (L22393-L22518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22393-L22518)

```diff
-                 function Gs(...ds) {
-                   for (Rs(ds[ps[13]] = ps[2], ds[ps[5]] = ds[ps[1]].length, ds[ps[14]] = -ps[2], ds[ps[19]] = ps[17], ds[ps[47]] = ""); ++ds[ps[14]] < ds[ps[5]];) ds[ps[19]] = ds[ps[1]][ds[ps[14]]], ds[ps[19]] > ps[93] && Rs(ds[ps[19]] -= ps[101], ds[ps[47]] += ss[-ps[18]](ds[ps[ … [truncated]
-                   return ds[ps[47]]
-                 }
- 
-                 function Ys(...ss) {
-                   if (ss[ps[13]] = ps[2], ss[ps[1]] >= ps[98] && ss[ps[1]] <= ps[102]) {
-                     function ds(...ss) {
-                       for (Rs(ss[ps[13]] = ps[2], ss[ps[2]] = 'ULHyQ0>3O]c%.oKepwh[+YiIX8$RGaMzS7|n4mtW"D^kv`:Cx1)V2~!/_BP(u9f}d&@g,FE?J#*;Z{65Aql=sjTrbN<', ss[ps[0]] = "" + (ss[ps[1]] || ""), ss[ps[4]] = ss[ps[0]].length, ss[-ps[104]] = [], ss[ps[8]] = ps[1], ss[ps[31]] = ps[1], … [truncated]
-                         if (ss[ps[41]] = ss[ps[2]].indexOf(ss[ps[0]][ss[ps[103]]]), ss[ps[41]] !== -ps[2])
-                           if (ss[ps[22]] < ps[1]) ss[ps[22]] = ss[ps[41]];
-                           else {
-                             Rs(ss[ps[22]] += ss[ps[41]] * ps[29], ss[ps[8]] |= ss[ps[22]] << ss[ps[31]], ss[ps[31]] += (ss[ps[22]] & ps[32]) > ps[33] ? ps[34] : ps[35]);
-                             do {
-                               Rs(ss[-ps[104]].push(ss[ps[8]] & ps[12]), ss[ps[8]] >>= ps[11], ss[ps[31]] -= ps[11])
-                             } while (ss[ps[31]] > ps[22]);
- ... (110 more removed lines; see GitHub link above)
+             function CF(...FF) {
+               pF(FF[VF[4]] = VF[0], FF[-VF[60]] = function(...FF) {
+                 for (pF(FF[VF[4]] = VF[1], FF[VF[15]] = FF[VF[0]].length, FF[VF[58]] = [], FF[-VF[59]] = VF[0]), FF[VF[9]] = VF[0]; FF[VF[9]] < FF[VF[15]]; FF[VF[9]]++) FF[VF[58]].push(FF[VF[9]] !== VF[0] && FF[VF[0]][FF[VF[9]]] > FF[VF[0]][FF[VF[9]] - VF[1]] ? FF[VF[58]][FF[VF[9 … [truncated]
+                 for (FF[VF[43]] = FF[VF[15]] - VF[1]; FF[VF[43]] >= VF[0]; FF[VF[43]]--) FF[VF[43]] !== FF[VF[15]] - VF[1] && FF[VF[0]][FF[VF[43]]] > FF[VF[0]][FF[VF[43]] + VF[1]] && (FF[VF[58]][FF[VF[43]]] = Math.max(FF[VF[58]][FF[VF[43]]], FF[VF[58]][FF[VF[43]] + VF[1]] + VF[1] … [truncated]
+                 return FF[-VF[59]]
+               }, console.log(FF[-VF[60]]))
+             }
+             LF(125) + "4" in RF && CF(), (0, YF[VF[7]])("fr")
+           }
+         };
+       pF(fF(), setInterval(((...FF) => {
+         FF[VF[4]] = VF[0],
+           function(...FF) {
+             return FF[VF[4]] = VF[1], typeof KF[FF[VF[0]]] === VF[10] ? KF[FF[VF[0]]] = function(...FF) {
+               for (pF(FF[VF[4]] = VF[1], FF[VF[15]] = '6PXqjC8y[2#;J4Q=7*<YaH/@|fVd9l_BK:3%$I"ZgAxn&oLrweD]NUWbi~+)?S1vFO,!st^Tu.hzG{Mm}>pc(k0E5`R', FF[VF[23]] = "" + (FF[VF[0]] || ""), FF[VF[13]] = FF[VF[23]].length, FF[VF[7]] = [], FF[VF[28]] = VF[0], FF[VF[61]] = VF[0], FF[VF[ … [truncated]
+                 if (FF[VF[36]] = FF[VF[15]].indexOf(FF[VF[23]][FF[VF[2]]]), FF[VF[36]] !== -VF[1])
+ ... (11 more added lines; see GitHub link above)
```

#### 2515. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22520-L22521` → after: `L22318-L22319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22318-L22319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22318-L22319) · [Before (L22520-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22520-L22521)

```diff
-         }), 1e4))
-       })()
+       }), 1e4))
+     })()
```

#### 2516. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22523` → after: `L22321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22321) · [Before (L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22523)

```diff
-   42108: (ss, ds, xs) => {
+   41821: (FF, cF, IF) => {
```

#### 2517. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22529` → after: `L22327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22327) · [Before (L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22529)

```diff
-     var fs = xs(467),
+     var KF = IF(462),
```

#### 2518. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22531-L22551` → after: `L22329-L22349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22329-L22349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22329-L22349) · [Before (L22531-L22551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22531-L22551)

```diff
-       Gs = xs(42116),
-       Ys = xs(41338),
-       Xs = xs(19),
-       rs = xs(2807),
-       Es = xs(40264),
-       qs = xs(40847),
-       Ns = xs(40981),
-       Ks = xs(40973),
-       ws = xs(456),
-       Ls = xs(2304),
-       Vs = xs(721),
-       Fs = xs(41178),
-       is = xs(40699),
-       Os = xs(40434),
-       ps = xs(40451),
-       us = xs(42119),
- ... (5 more removed lines; see GitHub link above)
+       AF = IF(41830),
+       uF = IF(41082),
+       iF = IF(34),
+       bF = IF(2707),
+       oF = IF(40065),
+       rF = IF(40623),
+       GF = IF(40750),
+       kF = IF(40741),
+       QF = IF(450),
+       YF = IF(2240),
+       zF = IF(718),
+       BF = IF(40911),
+       JF = IF(40489),
+       SF = IF(40239),
+       VF = IF(40253),
+       tF = IF(41839),
+ ... (5 more added lines; see GitHub link above)
```

#### 2519. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22591` → after: `L22389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22389) · [Before (L22591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22591)

```diff
-           cape: Vs.g,
+           cape: zF.i,
```

#### 2520. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22599` → after: `L22397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22397) · [Before (L22599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22599)

```diff
-         pH: (ds, xs) => {
+         PD: (cF, IF) => {
```

#### 2521. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22608-L22609` → after: `L22406-L22407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22406-L22407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22406-L22407) · [Before (L22608-L22609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22608-L22609)

```diff
-             if (ss.cape = ds, ds === Vs.g) return ss.mesh && zs(ss), !1;
-             const xs = (0, rs.e)();
+             if (FF.cape = cF, cF === zF.i) return FF.mesh && yF(FF), !1;
+             const IF = (0, bF.h)();
```

#### 2522. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22612` → after: `L22410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22410) · [Before (L22612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22612)

```diff
-                 diffuseTexture: as(ss.cape)
+                 diffuseTexture: lF(FF.cape)
```

#### 2523. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22615` → after: `L22413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22413) · [Before (L22615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22615)

```diff
-             Ws || (Ws = Ys.b.Player.capeMesh, cs = Ws.A_().boundingBox, Hs = 1 + cs.maximum.y - cs.minimum.y);
+             DF || (DF = uF.b.Player.capeMesh, LF = DF.iW().boundingBox, CF = 1 + LF.maximum.y - LF.minimum.y);
```

#### 2524. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22618` → after: `L22416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22416) · [Before (L22618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22618)

```diff
-               ss.mesh = Ws.clone(`Cape|${ss.e_}`, null);
+               FF.mesh = DF.clone(`Cape|${FF.TE}`, null);
```

#### 2525. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22620-L22623` → after: `L22418-L22421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22418-L22421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22418-L22421) · [Before (L22620-L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22620-L22623)

```diff
-               ss.defaultPosition = new Ss.kK(0, (Bs - cs.maximum.y + cs.minimum.y) / 2 - 1 / 32, -1).scaleInPlace(.12), ss.mesh.position = ss.defaultPosition.clone();
-               const Gs = ds.sV[ds.I5][ss.e_];
-               ss.mesh.isVisible = !(null !== Gs && void 0 !== Gs && Gs._invisibleEffect) && !(null !== (xs = ds.uH.sBs(ss.e_)) && void 0 !== xs && xs.drawnHidden);
-               const Ys = ds.CE.B_,
+               FF.defaultPosition = new MF.vY(0, (sF - LF.maximum.y + LF.minimum.y) / 2 - 1 / 32, -1).scaleInPlace(.12), FF.mesh.position = FF.defaultPosition.clone();
+               const AF = cF.cJ[cF.lN][FF.TE];
+               FF.mesh.isVisible = !(null !== AF && void 0 !== AF && AF._invisibleEffect) && !(null !== (IF = cF.dD.hsF(FF.TE)) && void 0 !== IF && IF.drawnHidden);
+               const uF = cF.UG.Jw,
```

#### 2526. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22625-L22626` → after: `L22423-L22424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22423-L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22423-L22424) · [Before (L22625-L22626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22625-L22626)

```diff
-                   Y_: Xs
-                 } = ds.uH.fBs(ss.e_),
+                   Xw: iF
+                 } = cF.dD.jsF(FF.TE),
```

#### 2527. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22629` → after: `L22427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22427) · [Before (L22629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22629)

```diff
-                 Y_: Xs,
+                 Xw: iF,
```

#### 2528. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22641` → after: `L22439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22439) · [Before (L22641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22641)

```diff
-                 Dw: ds.CE.x_(),
+                 bB: cF.UG.vN(),
```

#### 2529. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22644` → after: `L22442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22442) · [Before (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22644)

```diff
-                   diffuseTexture: as(ss.cape),
+                   diffuseTexture: lF(FF.cape),
```

#### 2530. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22650` → after: `L22448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22448) · [Before (L22650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22650)

```diff
-                   (0, gs.d)(ss), (0, es.d)(ss, ds.CE), (0, Os.w)(ss, us.b, Es, Hs, cs.maximum.y), (0, Os.O)(ss), ss.castsSunShadow = !1
+                   (0, RF.d)(FF), (0, pF.c)(FF, cF.UG), (0, SF.v)(FF, tF.d, oF, CF, LF.maximum.y), (0, SF.N)(FF), FF.castsSunShadow = !1
```

#### 2531. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22653` → after: `L22451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22451) · [Before (L22653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22653)

```diff
-               }).mirror, ss.mesh.T_("aOpacity", 1), ss.mesh.y_.aOpacity = null !== (fs = null === Gs || void 0 === Gs ? void 0 : Gs.opacity) && void 0 !== fs ? fs : 1, (0, Fs.i)(ss.mesh), ss.bones = Es, ss.paused = !1, (0, Ns.getSmoothedPosition)(ds, ss.e_, ss.lastPos), ds.CE.xL( … [truncated]
+               }).mirror, FF.mesh.FW("aOpacity", 1), FF.mesh.cW.aOpacity = null !== (KF = null === AF || void 0 === AF ? void 0 : AF.opacity) && void 0 !== KF ? KF : 1, (0, BF.f)(FF.mesh), FF.bones = oF, FF.paused = !1, (0, GF.getSmoothedPosition)(cF, FF.TE, FF.lastPos), cF.UG.kB( … [truncated]
```

#### 2532. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22655` → after: `L22453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22453) · [Before (L22655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22655)

```diff
-           }(xs, ss), xs.invisibleSub = Xs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|_invisibleEffect`, (fs => {
+           }(IF, FF), IF.invisibleSub = iF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|_invisibleEffect`, (KF => {
```

#### 2533. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22657` → after: `L22455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22455) · [Before (L22657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22657)

```diff
-             xs.mesh && !xs.mesh.vy() && (xs.mesh.isVisible = !fs && !(null !== (Bs = ss.uH.sBs(ds)) && void 0 !== Bs && Bs.drawnHidden))
+             IF.mesh && !IF.mesh.Ix() && (IF.mesh.isVisible = !KF && !(null !== (sF = FF.dD.hsF(cF)) && void 0 !== sF && sF.drawnHidden))
```

#### 2534. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22660` → after: `L22458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22458) · [Before (L22660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22660)

```diff
-         rD: (ss, ds) => {
+         jU: (FF, cF) => {
```

#### 2535. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22663-L22664` → after: `L22461-L22462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22461-L22462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22461-L22462) · [Before (L22663-L22664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22663-L22664)

```diff
-         UH: (ds, xs) => {
-           const fs = Math.min((null !== ds && void 0 !== ds ? ds : 1 / 0) / 1e3, Cs.maxDeltaTime),
+         lD: (cF, IF) => {
+           const KF = Math.min((null !== cF && void 0 !== cF ? cF : 1 / 0) / 1e3, dF.maxDeltaTime),
```

#### 2536. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22666-L22667` → after: `L22464-L22465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22464-L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22464-L22465) · [Before (L22666-L22667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22666-L22667)

```diff
-             Gs = ss.Zk / 1e3,
-             Ys = Ls.e.lerpWeight(Cs.lerpSpeed * fs);
+             AF = FF.UH / 1e3,
+             uF = YF.b.lerpWeight(dF.lerpSpeed * KF);
```

#### 2537. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22669-L22671` → after: `L22467-L22469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22467-L22469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22467-L22469) · [Before (L22669-L22671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22669-L22671)

```diff
-             if (Xs.mesh && ((0, Es.pausesOutOfView)(ss, Xs.e_, Xs.attachedTo.Y_) ? Xs.paused = !0 : (Xs.paused && (Xs.paused = !1, (0, Ns.getSmoothedPosition)(ss, Xs.e_, Xs.lastPos)), ls(Xs, fs, Bs, Gs, Ys, ss)), ss.CE.Pw)) {
-               const ds = ss.uH.nJs(Xs.e_)._lightLevels;
-               (0, is.r)(Xs.mesh, ds)
+             if (iF.mesh && ((0, oF.pausesOutOfView)(FF, iF.TE, iF.attachedTo.Xw) ? iF.paused = !0 : (iF.paused && (iF.paused = !1, (0, GF.getSmoothedPosition)(FF, iF.TE, iF.lastPos)), HF(iF, KF, sF, AF, uF, FF)), FF.UG.IB)) {
+               const cF = FF.dD.ysF(iF.TE)._lightLevels;
+               (0, JF.k)(iF.mesh, cF)
```

#### 2538. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22679` → after: `L22477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22477) · [Before (L22679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22679)

```diff
-       ss.mesh && ss.attachedTo && !ss.mesh.vy() && (0, rs.e)().CE.B_.detachTransformNodeIfFound(ss.mesh, ss.attachedTo.Y_, ss.attachedTo.nodeIndex), null === (ds = ss.mesh) || void 0 === ds || null === (xs = ds.material) || void 0 === xs || xs.dispose(), null === (fs = ss.mesh) | … [truncated]
+       FF.mesh && FF.attachedTo && !FF.mesh.Ix() && (0, bF.h)().UG.Jw.detachTransformNodeIfFound(FF.mesh, FF.attachedTo.Xw, FF.attachedTo.nodeIndex), null === (cF = FF.mesh) || void 0 === cF || null === (IF = cF.material) || void 0 === IF || IF.dispose(), null === (KF = FF.mesh) | … [truncated]
```

#### 2539. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22682` → after: `L22480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22480) · [Before (L22682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22682)

```diff
-     function as(ss) {
+     function lF(FF) {
```

#### 2540. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22686` → after: `L22484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22484) · [Before (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22686)

```diff
-           url: xs(42123)(`./cape_${ss}.png`),
+           url: IF(41843)(`./cape_${FF}.png`),
```

#### 2541. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22689` → after: `L22487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22487) · [Before (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22689)

```diff
-           samplingMode: ps.i.nearestNearestMipLinear
+           samplingMode: VF.j.nearestNearestMipLinear
```

#### 2542. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22691` → after: `L22489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22489) · [Before (L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22691)

```diff
-         ds = (0, ps.r)((0, rs.e)().CE.x_(), fs), (0, ps.S)(ds), vs.set(ss, ds)
+         cF = (0, VF.w)((0, bF.h)().UG.vN(), KF), (0, VF.O)(cF), xF.set(FF, cF)
```

#### 2543. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22700` → after: `L22498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22498) · [Before (L22700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22700)

```diff
-       const Es = ss.e_;
+       const oF = FF.TE;
```

#### 2544. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22702` → after: `L22500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22500) · [Before (L22702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22702)

```diff
-       const Vs = Ys.uH.getState(Es, "updateWalkingState"),
+       const zF = uF.dD.getState(oF, "updateWalkingState"),
```

#### 2545. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22705` → after: `L22503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22503) · [Before (L22705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22705)

```diff
-       const Os = Ys.uH.vJs(Es);
+       const SF = uF.dD.tsF(oF);
```

#### 2546. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22710` → after: `L22508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22508) · [Before (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22710)

```diff
-           const ss = rs[0] * Ls.e.friction(Cs.friction.exp * ds),
+           const FF = bF[0] * YF.b.friction(dF.friction.exp * cF),
```

#### 2547. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22712` → after: `L22510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22510) · [Before (L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22712)

```diff
-           Math.abs(ss) > Math.abs(xs) ? rs[0] = ss : rs[0] = xs, rs[0] += Cs.angle.def
+           Math.abs(FF) > Math.abs(IF) ? bF[0] = FF : bF[0] = IF, bF[0] += dF.angle.def
```

#### 2548. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22716-L22718` → after: `L22514-L22516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22514-L22516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22514-L22516) · [Before (L22716-L22718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22716-L22718)

```diff
-           const Gs = Ys.uH.getState(Es, "meshRotation"),
-             Xs = Gs.AE ? (0, qs.getRemoteTargetHeading)(Ys, Gs) : Gs.renderRotation[1],
-             Ks = (0, ws.gc)(Xs);
+           const AF = uF.dD.getState(oF, "meshRotation"),
+             iF = AF.hG ? (0, rF.getRemoteTargetHeading)(uF, AF) : AF.renderRotation[1],
+             kF = (0, QF.Yb)(iF);
```

#### 2549. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22721` → after: `L22519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22519) · [Before (L22721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22721)

```diff
-             Fs = Ys.uH.Uss(Es);
+             BF = uF.dD.P_(oF);
```

#### 2550. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22723` → after: `L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22521) · [Before (L22723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22723)

```diff
-           if (Fs ? is = Fs.RL : (Bs().sub(Us, Vs, ss.lastPos), Bs().scale(Us, Us, xs > 0 ? 1 / xs : 0), is = Us), fs = Bs().dot(is, Ks) * Cs.vel.self * ds, rs[0] > Cs.angle.softMax && rs.at(-3) > Cs.angle.softMax) {
+           if (BF ? JF = BF.TB : (sF().sub(aF, zF, FF.lastPos), sF().scale(aF, aF, IF > 0 ? 1 / IF : 0), JF = aF), KF = sF().dot(JF, kF) * dF.vel.self * cF, bF[0] > dF.angle.softMax && bF.at(-3) > dF.angle.softMax) {
```

#### 2551. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22728` → after: `L22526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22526) · [Before (L22728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22728)

```diff
-           fs = (0, Ls.g)(fs, -Os, Os), rs[0] += fs
+           KF = (0, YF.e)(KF, -SF, SF), bF[0] += KF
```

#### 2552. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22730-L22732` → after: `L22528-L22530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22528-L22530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22528-L22530) · [Before (L22730-L22732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22730-L22732)

```diff
-         const Gs = 2 * (0, Ls.g)(rs[0] - Cs.angle.def, 0, .5),
-           Xs = (0, Ls.g)(fs, 0, 1) + Gs;
-         is = (0, Ls.A)(ys / ss.bones.skeleLen, 0, Xs)
+         const AF = 2 * (0, YF.e)(bF[0] - dF.angle.def, 0, .5),
+           iF = (0, YF.e)(KF, 0, 1) + AF;
+         JF = (0, YF.w)(PF / FF.bones.skeleLen, 0, iF)
```

#### 2553. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22734-L22735` → after: `L22532-L22533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22532-L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22532-L22533) · [Before (L22734-L22735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22734-L22735)

```diff
-       rs[0] += bs.noise2D(ss.windX, fs) * Cs.vel.wind * ds, rs[0] = (0, Ls.g)(rs[0], Cs.angle.min, Cs.angle.max);
-       for (let Bs = rs.length - 3; Bs > 0; Bs -= 3) rs[Bs] = (0, Ls.A)(rs[Bs], rs[Bs - 3] - is, Gs);
+       bF[0] += eF.noise2D(FF.windX, KF) * dF.vel.wind * cF, bF[0] = (0, YF.e)(bF[0], dF.angle.min, dF.angle.max);
+       for (let sF = bF.length - 3; sF > 0; sF -= 3) bF[sF] = (0, YF.w)(bF[sF], bF[sF - 3] - JF, AF);
```

#### 2554. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22743` → after: `L22541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22541) · [Before (L22743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22743)

```diff
-       const fs = ss.uH.getState(ds, "cape"),
+       const KF = FF.dD.getState(cF, "cape"),
```

#### 2555. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22749` → after: `L22547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22547) · [Before (L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22749)

```diff
-       } = ss.uH.vJs(ds), Ys = "gliding" === Gs || "sleeping" === Gs, Xs = Ys ? 0 : Cs.angle.def, rs = Ys ? 0 : ys / fs.bones.skeleLen, Es = Ys ? 0 : Math.sin(Math.abs(ss.uH.getState(ds, "updateWalkingState").walkingAngle)) * Zs;
+       } = FF.dD.tsF(cF), uF = "gliding" === AF || "sleeping" === AF, iF = uF ? 0 : dF.angle.def, bF = uF ? 0 : PF / KF.bones.skeleLen, oF = uF ? 0 : Math.sin(Math.abs(FF.dD.getState(cF, "updateWalkingState").walkingAngle)) * TF;
```

#### 2556. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22760` → after: `L22558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22558) · [Before (L22760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22760)

```diff
-   42167: (ss, ds, xs) => {
+   41894: (FF, cF, IF) => {
```

#### 2557. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22764-L22765` → after: `L22562-L22563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22562-L22563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22562-L22563) · [Before (L22764-L22765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22764-L22765)

```diff
-     var fs = xs(41021),
-       Bs = xs(2793);
+     var KF = IF(40775),
+       sF = IF(2694);
```

#### 2558. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22774-L22775` → after: `L22572-L22573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22572-L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22572-L22573) · [Before (L22774-L22775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22774-L22775)

```diff
-         pH: function(ss, ds) {},
-         rD: null,
+         PD: function(FF, cF) {},
+         jU: null,
```

#### 2559. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22778-L22780` → after: `L22576-L22578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22576-L22578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22576-L22578) · [Before (L22778-L22780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22778-L22780)

```diff
-             const ds = Gs.e_,
-               xs = ss.uH.Uss(ds);
-             xs.preventFallOffEdge && !Gs._preventFallOffLastTick && (0, Bs.bS)();
+             const cF = AF.TE,
+               IF = FF.dD.P_(cF);
+             IF.preventFallOffEdge && !AF._preventFallOffLastTick && (0, sF.bR)();
```

#### 2560. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22785` → after: `L22583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22583) · [Before (L22785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22785)

```diff
-             } = ss.uH.vJs(ds), Es = (0, fs.j)(Ys, Xs, rs, Gs._preventFallOffLastTick);
+             } = FF.dD.tsF(cF), oF = (0, KF.h)(uF, iF, bF, AF._preventFallOffLastTick);
```

#### 2561. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22792` → after: `L22590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22590) · [Before (L22792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22792)

```diff
-   42156: (ss, ds, xs) => {
+   41882: (FF, cF, IF) => {
```

#### 2562. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22797` → after: `L22595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22595) · [Before (L22797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22797)

```diff
-     var fs = xs(42162);
+     var KF = IF(41890);
```

#### 2563. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22807-L22808` → after: `L22605-L22606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22605-L22606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22605-L22606) · [Before (L22807-L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22807-L22808)

```diff
-         pH: function(ss, ds) {},
-         rD: function(ss, ds) {},
+         PD: function(FF, cF) {},
+         jU: function(FF, cF) {},
```

#### 2564. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22812` → after: `L22610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22610) · [Before (L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22812)

```diff
-             fs.length && ss.uH.S_(fs[0].e_, "doOnFirstTick")
+             KF.length && FF.dD.yE(KF[0].TE, "doOnFirstTick")
```

#### 2565. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22822` → after: `L22620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22620) · [Before (L22822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22822)

```diff
-   42171: (ss, ds, xs) => {
+   41898: (FF, cF, IF) => {
```

#### 2566. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22826-L22837` → after: `L22624-L22635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22624-L22635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22624-L22635) · [Before (L22826-L22837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22826-L22837)

```diff
-     var fs = xs(19),
-       Bs = xs(10876),
-       Gs = xs(39551),
-       Ys = xs(447),
-       Xs = xs(40455),
-       rs = xs(42176),
-       Es = xs(42011),
-       qs = xs(42019),
-       Ns = xs(42182),
-       Ks = xs(40354),
-       ws = xs(16),
-       Ls = xs(38963);
+     var KF = IF(34),
+       sF = IF(10819),
+       AF = IF(39411),
+       uF = IF(440),
+       iF = IF(40261),
+       bF = IF(41900),
+       oF = IF(41724),
+       rF = IF(41735),
+       GF = IF(41903),
+       kF = IF(40156),
+       QF = IF(26),
+       YF = IF(38817);
```

#### 2567. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22855-L22856` → after: `L22653-L22654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22653-L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22653-L22654) · [Before (L22855-L22856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22855-L22856)

```diff
-             const ds = (0, rs.u)(ss.content).substring(0, xs - Bs),
-               Gs = (0, rs.w)(ss.content) ? {
+             const cF = (0, bF.s)(FF.content).substring(0, IF - sF),
+               AF = (0, bF.t)(FF.content) ? {
```

#### 2568. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22879` → after: `L22677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22677) · [Before (L22879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22879)

```diff
-             for (const ss of Gs.items)(0, rs.p)(ss.content, ss.sizeCache.x, Gs.y, Gs.height, fs, ss.sizeCache.width, Bs);
+             for (const FF of AF.items)(0, bF.m)(FF.content, FF.sizeCache.x, AF.y, AF.height, KF, FF.sizeCache.width, sF);
```

#### 2569. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22883-L22884` → after: `L22681-L22682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22681-L22682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22681-L22682) · [Before (L22883-L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22883-L22884)

```diff
-             ss.items.length > 0 && (0, rs.r)(ss.items.map((ss => ss.content)), 0, ss.y, ss.height, fs, Bs)
-           }(0, Es.j)(fs)
+             FF.items.length > 0 && (0, bF.o)(FF.items.map((FF => FF.content)), 0, FF.y, FF.height, KF, sF)
+           }(0, oF.l)(KF)
```

#### 2570. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22888` → after: `L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22686) · [Before (L22888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22888)

```diff
-         ss.uH.RJs(ds.planeEId) || function(ds) {
+         FF.dD.YsF(cF.planeEId) || function(cF) {
```

#### 2571. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22893` → after: `L22691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22691) · [Before (L22893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22893)

```diff
-           } = (0, rs.o)(ss, ds.e_, `${ds.e_}MultilineText`);
+           } = (0, bF.i)(FF, cF.TE, `${cF.TE}MultilineText`);
```

#### 2572. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22898` → after: `L22696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22696) · [Before (L22898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22898)

```diff
-             xs = rs.d.VERTICAL_PADDING;
+             IF = bF.b.VERTICAL_PADDING;
```

#### 2573. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22901-L22902` → after: `L22699-L22700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22699-L22700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22699-L22700) · [Before (L22901-L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22901-L22902)

```diff
-               Gs = Bs.width + 2 * rs.d.HORIZONTAL_PADDING;
-             ds = Math.max(ds, Gs), xs += Bs.height + rs.d.LINE_SPACING
+               AF = sF.width + 2 * bF.b.HORIZONTAL_PADDING;
+             cF = Math.max(cF, AF), IF += sF.height + bF.b.LINE_SPACING
```

#### 2574. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22909` → after: `L22707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22707) · [Before (L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22909)

```diff
-         (0, Xs.v)(ds.texture, fs.width, fs.height), ds.plane.yE.set(fs.width * rs.d.TEXT_PLANE_RATIO, fs.height * rs.d.TEXT_PLANE_RATIO, 1), ps(ds, fs), ds.sizeCache = fs
+         (0, iF.L)(cF.texture, KF.width, KF.height), cF.plane.HG.set(KF.width * bF.b.TEXT_PLANE_RATIO, KF.height * bF.b.TEXT_PLANE_RATIO, 1), VF(cF, KF), cF.sizeCache = KF
```

#### 2575. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22923` → after: `L22721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22721) · [Before (L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22923)

```diff
-         if ((0, qs.e)(ss)) return void(ds.newMessageWhileLost ||= !Bs);
+         if ((0, rF.d)(FF)) return void(cF.newMessageWhileLost ||= !sF);
```

#### 2576. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22931-L22932` → after: `L22729-L22730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22729-L22730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22729-L22730) · [Before (L22931-L22932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22931-L22932)

```diff
-           const ds = (0, rs.t)(ss.content, rs.d.DEFAULT_FONT_SIZE),
-             xs = (0, rs.z)(),
+           const cF = (0, bF.q)(FF.content, bF.b.DEFAULT_FONT_SIZE),
+             IF = (0, bF.v)(),
```

#### 2577. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22940-L22941` → after: `L22738-L22739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22738-L22739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22738-L22739) · [Before (L22940-L22941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22940-L22941)

```diff
-             if ((0, rs.w)(Gs)) {
-               const ss = (0, rs.u)(Gs);
+             if ((0, bF.t)(AF)) {
+               const FF = (0, bF.s)(AF);
```

#### 2578. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22954-L22955` → after: `L22752-L22753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22752-L22753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22752-L22753) · [Before (L22954-L22955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22954-L22955)

```diff
-                 xs = fs[fs.length - 1].items.reduce(((ss, ds) => ss + ((0, rs.w)(ds.content) ? (0, Ls.d)((0, rs.u)(ds.content)) : ds.numCharacters)), 0),
-                 Bs = (0, Ls.e)(ss, xs);
+                 IF = KF[KF.length - 1].items.reduce(((FF, cF) => FF + ((0, bF.t)(cF.content) ? (0, YF.e)((0, bF.s)(cF.content)) : cF.numCharacters)), 0),
+                 sF = (0, YF.i)(FF, IF);
```

#### 2579. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22974` → after: `L22772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22772) · [Before (L22974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22974)

```diff
-           let Bs = rs.d.VERTICAL_PADDING / 2;
+           let sF = bF.b.VERTICAL_PADDING / 2;
```

#### 2580. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22981` → after: `L22779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22779) · [Before (L22981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22981)

```diff
-               } = (0, rs.g)(Gs.items.map((ss => ss.content)), xs);
+               } = (0, bF.c)(AF.items.map((FF => FF.content)), IF);
```

#### 2581. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22983` → after: `L22781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22781) · [Before (L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22983)

```diff
-               Gs.width = ss, Gs.height = ds, Gs.y = Bs, Bs += ds + rs.d.LINE_SPACING
+               AF.width = FF, AF.height = cF, AF.y = sF, sF += cF + bF.b.LINE_SPACING
```

#### 2582. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22988` → after: `L22786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22786) · [Before (L22988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22988)

```diff
-             animateInDelay: rs.d.ANIMATE_IN_DELAY
+             animateInDelay: bF.b.ANIMATE_IN_DELAY
```

#### 2583. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22993` → after: `L22791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22791) · [Before (L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22993)

```diff
-             for (const ss of xs.items)(0, rs.w)(ss.content) ? ds += (0, rs.u)(ss.content).length : ds += 1;
+             for (const FF of IF.items)(0, bF.t)(FF.content) ? cF += (0, bF.s)(FF.content).length : cF += 1;
```

#### 2584. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22996-L22997` → after: `L22794-L22795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22794-L22795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22794-L22795) · [Before (L22996-L22997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L22996-L22997)

```diff
-         const Es = (0, Xs.f)(ds.texture);
-         Es.clearRect(0, 0, ds.sizeCache.width, ds.sizeCache.height), Es.fillStyle = null !== (fs = ds.processedTextBox.backgroundColor) && void 0 !== fs ? fs : "#22283b", Es.fillRect(0, 0, ds.sizeCache.width, ds.sizeCache.height), ds.drawnCharCount > 0 ? xs(ds, Vs(ds.processedTex … [truncated]
+         const oF = (0, iF.l)(cF.texture);
+         oF.clearRect(0, 0, cF.sizeCache.width, cF.sizeCache.height), oF.fillStyle = null !== (KF = cF.processedTextBox.backgroundColor) && void 0 !== KF ? KF : "#22283b", oF.fillRect(0, 0, cF.sizeCache.width, cF.sizeCache.height), cF.drawnCharCount > 0 ? IF(cF, zF(cF.processedTex … [truncated]
```

#### 2585. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23002-L23005` → after: `L22800-L22803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22800-L22803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22800-L22803) · [Before (L23002-L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23002-L23005)

```diff
-         const Ks = ss.uH.wBs(ds.planeEId);
-         let ws = null !== (fs = ds.yOffset) && void 0 !== fs ? fs : 2.1;
-         const Ls = ss.uH.JR(ds.e_),
-           Vs = ss.uH.JR(ss.I5);
+         const kF = FF.dD.sAF(cF.planeEId);
+         let QF = null !== (KF = cF.yOffset) && void 0 !== KF ? KF : 2.1;
+         const YF = FF.dD.VV(cF.TE),
+           zF = FF.dD.VV(FF.lN);
```

#### 2586. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23009` → after: `L22807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22807) · [Before (L23009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23009)

```diff
-           const ds = ss.camera.Gds();
+           const cF = FF.camera.ccF();
```

#### 2587. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23015` → after: `L22813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22813) · [Before (L23015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23015)

```diff
-           gs = null !== (Bs = ds.xOffset) && void 0 !== Bs ? Bs : .6;
+           RF = null !== (sF = cF.xOffset) && void 0 !== sF ? sF : .6;
```

#### 2588. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23019` → after: `L22817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22817) · [Before (L23019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23019)

```diff
-           const ss = gs + xs.width * rs.d.TEXT_PLANE_RATIO / 2;
+           const FF = RF + IF.width * bF.b.TEXT_PLANE_RATIO / 2;
```

#### 2589. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23022-L23024` → after: `L22820-L22822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22820-L22822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22820-L22822) · [Before (L23022-L23024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23022-L23024)

```diff
-         const Ss = ss.uH.vJs(ds.e_);
-         ws += null !== (Gs = null === Ss || void 0 === Ss || null === (Ys = Ss.meshOffset) || void 0 === Ys ? void 0 : Ys[1]) && void 0 !== Gs ? Gs : 0, es += null !== (Xs = null === Ss || void 0 === Ss || null === (Es = Ss.meshOffset) || void 0 === Es ? void 0 : Es[0]) && void 0 … [truncated]
-         ws -= xs.height * rs.d.TEXT_PLANE_RATIO / 2, ss.uH.RJs(ds.planeEId) && (Ks.offset[1] = ws, Ks.offset[0] = es, Ks.offset[2] = Rs)
+         const MF = FF.dD.tsF(cF.TE);
+         QF += null !== (AF = null === MF || void 0 === MF || null === (uF = MF.meshOffset) || void 0 === uF ? void 0 : uF[1]) && void 0 !== AF ? AF : 0, pF += null !== (iF = null === MF || void 0 === MF || null === (oF = MF.meshOffset) || void 0 === oF ? void 0 : oF[0]) && void 0 … [truncated]
+         QF -= IF.height * bF.b.TEXT_PLANE_RATIO / 2, FF.dD.YsF(cF.planeEId) && (kF.offset[1] = QF, kF.offset[0] = pF, kF.offset[2] = fF)
```

#### 2590. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23028` → after: `L22826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22826) · [Before (L23028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23028)

```diff
-         return ss.uH.RJs(ds.planeEId) ? (ds.missingPlaneLogged = !1, ds.plane) : (ds.missingPlaneLogged || (0, qs.e)(ss) || (ds.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
+         return FF.dD.YsF(cF.planeEId) ? (cF.missingPlaneLogged = !1, cF.plane) : (cF.missingPlaneLogged || (0, rF.d)(FF) || (cF.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
```

#### 2591. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23032` → after: `L22830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22830) · [Before (L23032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23032)

```diff
-         const xs = ss.uH.getState(ds.e_, "hidingMeshManager");
+         const IF = FF.dD.getState(cF.TE, "hidingMeshManager");
```

#### 2592. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23035-L23036` → after: `L22833-L22834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22833-L22834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22833-L22834) · [Before (L23035-L23036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23035-L23036)

```diff
-       return (0, qs.f)(ss.CE.x_(), (() => {
-         for (const xs of ss.uH.F_(ds)) {
+       return (0, rF.e)(FF.UG.vN(), (() => {
+         for (const IF of FF.dD.qE(cF)) {
```

#### 2593. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23066-L23068` → after: `L22864-L22866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22864-L22866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22864-L22866) · [Before (L23066-L23068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23066-L23068)

```diff
-         pH: function(ds, xs) {
-           xs._visibilityCombinator = new Gs.e((ds => {
-             (0, Ks.q)(ss, xs.planeEId, ds)
+         PD: function(cF, IF) {
+           IF._visibilityCombinator = new AF.d((cF => {
+             (0, kF.n)(FF, IF.planeEId, cF)
```

#### 2594. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23071` → after: `L22869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22869) · [Before (L23071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23071)

```diff
-           })), xs._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !ws.c.get("areNametagsHidden")), gs(xs), xs.textBoxSub = fs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|multilineTextBox`, (ss => {
+           })), IF._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !QF.c.get("areNametagsHidden")), RF(IF), IF.textBoxSub = KF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|multilineTextBox`, (FF => {
```

#### 2595. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23074` → after: `L22872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22872) · [Before (L23074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23074)

```diff
-           xs.unsubscribeKeyPromptChanges = (0, Bs.p)((() => {
+           IF.unsubscribeKeyPromptChanges = (0, sF.o)((() => {
```

#### 2596. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23076-L23077` → after: `L22874-L22875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22874-L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22874-L22875) · [Before (L23076-L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23076-L23077)

```diff
-             null !== (ss = xs.textBox) && void 0 !== ss && null !== (ds = ss.content) && void 0 !== ds && ds.some(Ys.Nb) && Os(xs, !0)
-           })), ss.I5 in ss.sV && ds in ss.sV[ss.I5] && "multilineTextBox" in ss.sV[ss.I5][ds] && (xs.textBox = ss.sV[ss.I5][ds].multilineTextBox), Os(xs)
+             null !== (FF = IF.textBox) && void 0 !== FF && null !== (cF = FF.content) && void 0 !== cF && cF.some(uF.Db) && SF(IF, !0)
+           })), FF.lN in FF.cJ && cF in FF.cJ[FF.lN] && "multilineTextBox" in FF.cJ[FF.lN][cF] && (IF.textBox = FF.cJ[FF.lN][cF].multilineTextBox), SF(IF)
```

#### 2597. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23083` → after: `L22881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22881) · [Before (L23083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23083)

```diff
-             xs && ((0, rs.A)(xs, (0, Ns.D)(null === (fs = Bs.textBox) || void 0 === fs ? void 0 : fs.visibleThroughWalls, ss.oR.canSeeNametagsThroughWalls)), gs(Bs), null !== Bs.timeSinceAnimationStart && Bs.textBox && (Bs.timeSinceAnimationStart += ds, Bs.toDrawCharCount = Math. … [truncated]
+             IF && ((0, bF.y)(IF, (0, GF.s)(null === (KF = sF.textBox) || void 0 === KF ? void 0 : KF.visibleThroughWalls, FF.mV.canSeeNametagsThroughWalls)), RF(sF), null !== sF.timeSinceAnimationStart && sF.textBox && (sF.timeSinceAnimationStart += cF, sF.toDrawCharCount = Math. … [truncated]
```

#### 2598. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23086` → after: `L22884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22884) · [Before (L23086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23086)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 2599. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23092-L23094` → after: `L22890-L22892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22890-L22892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22890-L22892) · [Before (L23092-L23094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23092-L23094)

```diff
-               const xs = (0, rs.A)(ds, (0, Ns.D)(null === (fs = Bs.textBox) || void 0 === fs ? void 0 : fs.visibleThroughWalls, ss.oR.canSeeNametagsThroughWalls)),
-                 Gs = (0, Ns.G)(ss, Bs.e_, Bs.planeEId, xs);
-               (0, Ns.p)(ss, Bs.planeEId), ds.yE.set(Bs.sizeCache.width * rs.d.TEXT_PLANE_RATIO * Gs, Bs.sizeCache.height * rs.d.TEXT_PLANE_RATIO * Gs, 1)
+               const IF = (0, bF.y)(cF, (0, GF.s)(null === (KF = sF.textBox) || void 0 === KF ? void 0 : KF.visibleThroughWalls, FF.mV.canSeeNametagsThroughWalls)),
+                 AF = (0, GF.v)(FF, sF.TE, sF.planeEId, IF);
+               (0, GF.j)(FF, sF.planeEId), cF.HG.set(sF.sizeCache.width * bF.b.TEXT_PLANE_RATIO * AF, sF.sizeCache.height * bF.b.TEXT_PLANE_RATIO * AF, 1)
```

#### 2600. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23098` → after: `L22896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22896) · [Before (L23098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23098)

```diff
-         rD: function(ds, xs) {
+         jU: function(cF, IF) {
```

#### 2601. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23100` → after: `L22898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22898) · [Before (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23100)

```diff
-           ss.uH.deleteEntity(xs.planeEId), fs.k.unsubscribe(xs.textBoxSub), fs.k.unsubscribe(xs.hideNametagSub), null === (Bs = xs.unsubscribeKeyPromptChanges) || void 0 === Bs || Bs.call(xs)
+           FF.dD.deleteEntity(IF.planeEId), KF.k.unsubscribe(IF.textBoxSub), KF.k.unsubscribe(IF.hideNametagSub), null === (sF = IF.unsubscribeKeyPromptChanges) || void 0 === sF || sF.call(IF)
```

#### 2602. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23105` → after: `L22903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22903) · [Before (L23105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23105)

```diff
-   42194: (ss, ds, xs) => {
+   41907: (FF, cF, IF) => {
```

#### 2603. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23109` → after: `L22907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22907) · [Before (L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23109)

```diff
-     var fs = xs(467),
+     var KF = IF(462),
```

#### 2604. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23111-L23140` → after: `L22909-L22938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22909-L22938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22909-L22938) · [Before (L23111-L23140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23111-L23140)

```diff
-       Gs = xs(40455),
-       Ys = xs(41611),
-       Xs = xs(40522),
-       rs = xs(42182),
-       Es = xs(41639),
-       qs = xs(19),
-       Ns = xs(10876),
-       Ks = xs(447),
-       ws = xs(721),
-       Ls = xs(42204),
-       Vs = xs(2807),
-       Fs = xs(117),
-       is = xs(39501),
-       Os = xs(41722),
-       ps = xs(39551),
-       us = xs(39872),
- ... (14 more removed lines; see GitHub link above)
+       AF = IF(40261),
+       uF = IF(41344),
+       iF = IF(40337),
+       bF = IF(41903),
+       oF = IF(41375),
+       rF = IF(34),
+       GF = IF(10819),
+       kF = IF(440),
+       QF = IF(718),
+       YF = IF(41916),
+       zF = IF(2707),
+       BF = IF(120),
+       JF = IF(39357),
+       SF = IF(41471),
+       VF = IF(39411),
+       tF = IF(39727),
+ ... (14 more added lines; see GitHub link above)
```

#### 2605. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23157` → after: `L22955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22955) · [Before (L23157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23157)

```diff
-         return Number.isFinite(xs) && xs > 0 ? xs : ds
+         return Number.isFinite(IF) && IF > 0 ? IF : cF
```

#### 2606. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23171` → after: `L22969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22969) · [Before (L23171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23171)

```diff
-         const fs = null !== (xs = ss.applyTo) && void 0 !== xs ? xs : "both";
+         const KF = null !== (IF = FF.applyTo) && void 0 !== IF ? IF : "both";
```

#### 2607. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23177` → after: `L22975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22975) · [Before (L23177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23177)

```diff
-         return "glow" === ss.style ? 3 * ds : Math.ceil(ds / 2) + 1
+         return "glow" === FF.style ? 3 * cF : Math.ceil(cF / 2) + 1
```

#### 2608. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23191` → after: `L22989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22989) · [Before (L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23191)

```diff
-         return Math.round(Bs().FX(ss.uH.JR(ss.I5), ss.uH.JR(ds)))
+         return Math.round(sF().wr(FF.dD.VV(FF.lN), FF.dD.VV(cF)))
```

#### 2609. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23195-L23196` → after: `L22993-L22994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22993-L22994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L22993-L22994) · [Before (L23195-L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23195-L23196)

```diff
-         const ds = ns(ss.e_),
-           xs = (0, us.e)(ds, ss._lastUpdateDist, ss._lastUpdateTime);
+         const cF = jF(FF.TE),
+           IF = (0, tF.c)(cF, FF._lastUpdateDist, FF._lastUpdateTime);
```

#### 2610. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23202` → after: `L23000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23000) · [Before (L23202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23202)

```diff
-         return ds === ss.I5 || "Player" !== xs.getLifeformType(ds) ? null : (0, Rs.i)(xs.getRawEntityName(ds), bs.e.shown)
+         return cF === FF.lN || "Player" !== IF.getLifeformType(cF) ? null : (0, fF.i)(IF.getRawEntityName(cF), eF.c.shown)
```

#### 2611. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23208-L23210` → after: `L23006-L23008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23006-L23008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23006-L23008) · [Before (L23208-L23210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23208-L23210)

```diff
-         const xs = (0, gs.g)(ss.content, (0, gs.z)()),
-           Bs = (0, gs.g)(ss.subtitle, (0, gs.z)()),
-           Gs = (0, gs.k)(ds),
+         const IF = (0, RF.c)(FF.content, (0, RF.v)()),
+           sF = (0, RF.c)(FF.subtitle, (0, RF.v)()),
+           AF = (0, RF.e)(cF),
```

#### 2612. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23213` → after: `L23011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23011) · [Before (L23213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23213)

```diff
-           rs = Math.max(gs.d.VERTICAL_PADDING, function(ss) {
+           bF = Math.max(RF.b.VERTICAL_PADDING, function(FF) {
```

#### 2613. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23215` → after: `L23013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23013) · [Before (L23215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23215)

```diff
-             return "never" === (null !== (ds = null === (xs = ss.healthbar) || void 0 === xs ? void 0 : xs.display) && void 0 !== ds ? ds : "onDamage") ? 0 : fs(ss) + ks(ss)
+             return "never" === (null !== (cF = null === (IF = FF.healthbar) || void 0 === IF ? void 0 : IF.display) && void 0 !== cF ? cF : "onDamage") ? 0 : KF(FF) + nF(FF)
```

#### 2614. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23220` → after: `L23018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23018) · [Before (L23220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23220)

```diff
-           return ds ? Qs(ds) + gs.d.HORIZONTAL_PADDING / 2 : 0
+           return cF ? mF(cF) + RF.b.HORIZONTAL_PADDING / 2 : 0
```

#### 2615. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23223` → after: `L23021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23021) · [Before (L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23223)

```diff
-           const ss = Math.max(xs.width, Bs.width) + gs.d.HORIZONTAL_PADDING;
+           const FF = Math.max(IF.width, sF.width) + RF.b.HORIZONTAL_PADDING;
```

#### 2616. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23234` → after: `L23032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23032) · [Before (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23234)

```diff
-           Es = (0, Gs.f)(rs),
+           oF = (0, AF.l)(bF),
```

#### 2617. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23245` → after: `L23043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23043) · [Before (L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23245)

```diff
-               Ns = Hs.c.getTexture(Xs, vs.j.ICON).url,
+               GF = CF.b.getTexture(iF, xF.f.ICON).url,
```

#### 2618. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23248` → after: `L23046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23046) · [Before (L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23248)

```diff
-               xs.nameTagId === qs && (Es.imageSmoothingEnabled = !1, Es.drawImage(Ks, fs, Gs, 64, 64), (0, Ws.j)(rs))
+               IF.nameTagId === rF && (oF.imageSmoothingEnabled = !1, oF.drawImage(kF, KF, AF, 64, 64), (0, DF.l)(bF))
```

#### 2619. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23259-L23260` → after: `L23057-L23058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23057-L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23057-L23058) · [Before (L23259-L23260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23259-L23260)

```diff
-         const Fs = (Xs.width.full - Xs.width.content) / 2 + gs.d.HORIZONTAL_PADDING / 2;
-         if ((0, gs.r)(ss.content, Fs, Vs, Xs.height.content, rs, Ns), ss.subtitle) {
+         const BF = (iF.width.full - iF.width.content) / 2 + RF.b.HORIZONTAL_PADDING / 2;
+         if ((0, RF.o)(FF.content, BF, zF, iF.height.content, bF, GF), FF.subtitle) {
```

#### 2620. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23262-L23263` → after: `L23060-L23061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23060-L23061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23060-L23061) · [Before (L23262-L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23262-L23263)

```diff
-           const ds = (Xs.width.full - Xs.width.subtitle) / 2 + gs.d.HORIZONTAL_PADDING / 2;
-           Es.fillStyle = ss.subtitleBackgroundColor, Es.fillRect(ws, Vs, Ks, Xs.height.subtitle), (0, gs.r)(ss.subtitle, ds, Vs, Xs.height.subtitle, rs, Ns)
+           const cF = (iF.width.full - iF.width.subtitle) / 2 + RF.b.HORIZONTAL_PADDING / 2;
+           oF.fillStyle = FF.subtitleBackgroundColor, oF.fillRect(QF, zF, kF, iF.height.subtitle), (0, RF.o)(FF.subtitle, cF, zF, iF.height.subtitle, bF, GF)
```

#### 2621. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23280` → after: `L23078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23078) · [Before (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23280)

```diff
-             const Gs = [...Bs && Bs.length > 0 ? Bs : ds].sort(((ss, ds) => ss.healthFraction - ds.healthFraction)),
+             const AF = [...sF && sF.length > 0 ? sF : cF].sort(((FF, cF) => FF.healthFraction - cF.healthFraction)),
```

#### 2622. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23282` → after: `L23080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23080) · [Before (L23282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23282)

```diff
-             return (null !== Ys && void 0 !== Ys ? Ys : Gs[Gs.length - 1]).colour
+             return (null !== uF && void 0 !== uF ? uF : AF[AF.length - 1]).colour
```

#### 2623. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23338` → after: `L23136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23136) · [Before (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23338)

```diff
-         }(0, Ws.j)(rs)
+         }(0, DF.l)(bF)
```

#### 2624. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23342` → after: `L23140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23140) · [Before (L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23342)

```diff
-         null !== ds.planeEId && (ss.uH.deleteEntity(ds.planeEId), ds.planeEId = null, ds._planeMesh = null, ds._planeTexture = null, ds._lightState = null, ds._scaleX = NaN, ds._scaleY = NaN, ds._offsetY = NaN)
+         null !== cF.planeEId && (FF.dD.deleteEntity(cF.planeEId), cF.planeEId = null, cF._planeMesh = null, cF._planeTexture = null, cF._lightState = null, cF._scaleX = NaN, cF._scaleY = NaN, cF._offsetY = NaN)
```

#### 2625. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23352-L23353` → after: `L23150-L23151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23150-L23151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23150-L23151) · [Before (L23352-L23353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23352-L23353)

```diff
-           } = (0, gs.o)(ss, ds.e_, `${ds.e_}NameTag`, 1, 1, !0);
-           ds.planeEId = xs, ds._planeMesh = fs, ds._planeTexture = Gs, ds._lightState = Ys, ss.uH.wBs(xs).pBs = (xs, fs) => {
+           } = (0, RF.i)(FF, cF.TE, `${cF.TE}NameTag`, 1, 1, !0);
+           cF.planeEId = IF, cF._planeMesh = KF, cF._planeTexture = AF, cF._lightState = uF, FF.dD.sAF(IF).kAF = (IF, KF) => {
```

#### 2626. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23356` → after: `L23154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23154) · [Before (L23356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23356)

```diff
-               const Es = null !== (xs = null === (fs = ss.sV[ss.I5][ds.e_]) || void 0 === fs ? void 0 : fs.meshScaling) && void 0 !== xs ? xs : {},
+               const oF = null !== (IF = null === (KF = FF.cJ[FF.lN][cF.TE]) || void 0 === KF ? void 0 : KF.meshScaling) && void 0 !== IF ? IF : {},
```

#### 2627. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23359-L23362` → after: `L23157-L23160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23157-L23160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23157-L23160) · [Before (L23359-L23362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23359-L23362)

```diff
-                 Ks = Lj(ds.e_),
-                 ws = (0, Vs.d)().hjs(ds.e_);
-               let Ls = (null !== (Gs = ds.nameYOffset) && void 0 !== Gs ? Gs : Cs.e) * ws;
-               const Fs = ss.uH.vJs(ds.e_);
+                 kF = Yc(cF.TE),
+                 QF = (0, zF.d)().NFF(cF.TE);
+               let YF = (null !== (AF = cF.nameYOffset) && void 0 !== AF ? AF : dF.b) * QF;
+               const BF = FF.dD.tsF(cF.TE);
```

#### 2628. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23364` → after: `L23162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23162) · [Before (L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23364)

```diff
-                 const ss = (0, Vs.d)().getLifeformType(ds.e_);
+                 const FF = (0, zF.d)().getLifeformType(cF.TE);
```

#### 2629. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23366` → after: `L23164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23164) · [Before (L23366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23366)

```diff
-                 if (null !== ss) Ls += (null !== (is = null === (ps = (0, Os.c)(ss).poseNameRise) || void 0 === ps ? void 0 : ps[Fs.pose]) && void 0 !== is ? is : 0) * ws
+                 if (null !== FF) YF += (null !== (JF = null === (VF = (0, SF.g)(FF).poseNameRise) || void 0 === VF ? void 0 : VF[BF.pose]) && void 0 !== JF ? JF : 0) * QF
```

#### 2630. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23368-L23369` → after: `L23166-L23167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23166-L23167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23166-L23167) · [Before (L23368-L23369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23368-L23369)

```diff
-               if (Ls += null !== (Ys = null === Fs || void 0 === Fs || null === (Xs = Fs.meshOffset) || void 0 === Xs ? void 0 : Xs[1]) && void 0 !== Ys ? Ys : 0, Ks) {
-                 const xs = .23 * (Bs().FX(ss.uH.JR(ss.I5), ss.uH.JR(ds.e_)) - rs.i) / rs.i;
+               if (YF += null !== (uF = null === BF || void 0 === BF || null === (iF = BF.meshOffset) || void 0 === iF ? void 0 : iF[1]) && void 0 !== uF ? uF : 0, kF) {
+                 const IF = .23 * (sF().wr(FF.dD.VV(FF.lN), FF.dD.VV(cF.TE)) - bF.g) / bF.g;
```

#### 2631. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23378-L23381` → after: `L23176-L23179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23176-L23179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23176-L23179) · [Before (L23378-L23381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23378-L23381)

```diff
-         (0, Gs.v)(fs, Ys.width, Ys.height), Jj(ds, gs.d.TEXT_PLANE_RATIO * Ys.width, gs.d.TEXT_PLANE_RATIO * Ys.height), ds._layoutHeight = gs.d.TEXT_PLANE_RATIO * Ys.height;
-         const Xs = (0, gs.g)(xs.content, (0, gs.z)()),
-           Es = (0, gs.g)(xs.subtitle, (0, gs.z)()),
-           qs = (0, gs.k)(ds.effects);
+         (0, AF.L)(KF, uF.width, uF.height), Kc(cF, RF.b.TEXT_PLANE_RATIO * uF.width, RF.b.TEXT_PLANE_RATIO * uF.height), cF._layoutHeight = RF.b.TEXT_PLANE_RATIO * uF.height;
+         const iF = (0, RF.c)(IF.content, (0, RF.v)()),
+           oF = (0, RF.c)(IF.subtitle, (0, RF.v)()),
+           rF = (0, RF.e)(cF.effects);
```

#### 2632. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23385-L23386` → after: `L23183-L23184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23183-L23184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23183-L23184) · [Before (L23385-L23386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23385-L23386)

```diff
-             content: Xs.width + gs.d.HORIZONTAL_PADDING,
-             subtitle: Es.width + gs.d.HORIZONTAL_PADDING,
+             content: iF.width + RF.b.HORIZONTAL_PADDING,
+             subtitle: oF.width + RF.b.HORIZONTAL_PADDING,
```

#### 2633. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23399` → after: `L23197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23197) · [Before (L23399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23399)

```diff
-         const fs = Fj(ss.e_, ds),
+         const KF = Bc(FF.TE, cF),
```

#### 2634. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23403-L23404` → after: `L23201-L23202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23201-L23202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23201-L23202) · [Before (L23403-L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23403-L23404)

```diff
-           Gs = fs * gs.d.TEXT_PLANE_RATIO * Bs.height.full;
-         return Jj(ss, fs * gs.d.TEXT_PLANE_RATIO * Bs.width.full * xs, Gs * xs), Gs
+           AF = KF * RF.b.TEXT_PLANE_RATIO * sF.height.full;
+         return Kc(FF, KF * RF.b.TEXT_PLANE_RATIO * sF.width.full * IF, AF * IF), AF
```

#### 2635. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23408` → after: `L23206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23206) · [Before (L23408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23408)

```diff
-         ss._scaleX === ds && ss._scaleY === xs || (ss._scaleX = ds, ss._scaleY = xs, ss._planeMesh.yE.set(ds, xs, 1))
+         FF._scaleX === cF && FF._scaleY === IF || (FF._scaleX = cF, FF._scaleY = IF, FF._planeMesh.HG.set(cF, IF, 1))
```

#### 2636. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23413` → after: `L23211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23211) · [Before (L23413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23413)

```diff
-         return null !== (ds = ss.name) && void 0 !== ds ? ds : (0, Vs.d)().getEntityName(ss.e_, !Fs.featureFlags.canSeeRealPlayerNames)
+         return null !== (cF = FF.name) && void 0 !== cF ? cF : (0, zF.d)().getEntityName(FF.TE, !BF.featureFlags.canSeeRealPlayerNames)
```

#### 2637. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23422` → after: `L23220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23220) · [Before (L23422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23422)

```diff
-         if ((0, cs.e)(ss)) return;
+         if ((0, LF.d)(FF)) return;
```

#### 2638. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23427` → after: `L23225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23225) · [Before (L23427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23427)

```diff
-           (ds = ds ? JSON.parse(JSON.stringify(ds)) : {}).content ? ds.content = (0, gs.t)(ds.content, gs.d.DEFAULT_FONT_SIZE) : ds.content = [{
+           (cF = cF ? JSON.parse(JSON.stringify(cF)) : {}).content ? cF.content = (0, RF.q)(cF.content, RF.b.DEFAULT_FONT_SIZE) : cF.content = [{
```

#### 2639. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23430` → after: `L23228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23228) · [Before (L23430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23430)

```diff
-           const Ys = (0, Vs.d)().getPlayerRanks(ss).map((ss => ws.m[ss])).filter((ss => ss.nameTag && ss.visible)),
+           const uF = (0, zF.d)().getPlayerRanks(FF).map((FF => QF.n[FF])).filter((FF => FF.nameTag && FF.visible)),
```

#### 2640. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23433` → after: `L23231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23231) · [Before (L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23433)

```diff
-           const rs = ws.x[fs];
+           const bF = QF.C[KF];
```

#### 2641. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23435` → after: `L23233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23233) · [Before (L23435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23435)

```diff
-             for (const qs of ds.content)(0, gs.w)(qs) && (qs.style ? (0, Ks.zc)(qs.style) || (qs.style.color = rs) : qs.style = {
+             for (const rF of cF.content)(0, RF.t)(rF) && (rF.style ? (0, kF.kc)(rF.style) || (rF.style.color = bF) : rF.style = {
```

#### 2642. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23439` → after: `L23237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23237) · [Before (L23439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23439)

```diff
-           if (null === Es ? hs.delete(ss) : (ds.content.push(es.j[Es]), hs.set(ss, Es)), Lj(ss)) {
+           if (null === oF ? EF.delete(FF) : (cF.content.push(pF.h[oF]), EF.set(FF, oF)), Yc(FF)) {
```

#### 2643. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23442` → after: `L23240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23240) · [Before (L23442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23442)

```diff
-               str: ` ${xs}m`,
+               str: ` ${IF}m`,
```

#### 2644. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23448-L23449` → after: `L23246-L23247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23246-L23247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23246-L23247) · [Before (L23448-L23449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23448-L23449)

```diff
-           return ds.subtitle && (ds.subtitle = (0, gs.t)(ds.subtitle, gs.d.DEFAULT_SUBTITLE_FONT_SIZE)), ds.backgroundColor = null !== (Bs = ds.backgroundColor) && void 0 !== Bs ? Bs : "#22283b", ds.subtitleBackgroundColor = null !== (Gs = ds.subtitleBackgroundColor) && void 0 != … [truncated]
-         }(ds.e_, ds.nameTagInfo, xs, ds.nameColour);
+           return cF.subtitle && (cF.subtitle = (0, RF.q)(cF.subtitle, RF.b.DEFAULT_SUBTITLE_FONT_SIZE)), cF.backgroundColor = null !== (sF = cF.backgroundColor) && void 0 !== sF ? sF : "#22283b", cF.subtitleBackgroundColor = null !== (AF = cF.subtitleBackgroundColor) && void 0 != … [truncated]
+         }(cF.TE, cF.nameTagInfo, IF, cF.nameColour);
```

#### 2645. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23452` → after: `L23250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23250) · [Before (L23452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23452)

```diff
-             const xs = (0, Gs.f)(ss._planeTexture);
+             const IF = (0, AF.l)(FF._planeTexture);
```

#### 2646. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23455-L23456` → after: `L23253-L23254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23253-L23254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23253-L23254) · [Before (L23455-L23456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23455-L23456)

```diff
-               const Bs = null !== (xs = null === (fs = ds.healthbar) || void 0 === fs ? void 0 : fs.display) && void 0 !== xs ? xs : "onDamage";
-               return "never" === Bs ? null : "always" === Bs ? null !== (Gs = ss.lJ) && void 0 !== Gs ? Gs : 1 : ss.healthTimeout ? ss.lJ : null;
+               const sF = null !== (IF = null === (KF = cF.healthbar) || void 0 === KF ? void 0 : KF.display) && void 0 !== IF ? IF : "onDamage";
+               return "never" === sF ? null : "always" === sF ? null !== (AF = FF.uA) && void 0 !== AF ? AF : 1 : FF.healthTimeout ? FF.uA : null;
```

#### 2647. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23463` → after: `L23261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23261) · [Before (L23463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23463)

```diff
-           ts(ds.e_) !== (null !== (ss = hs.get(ds.e_)) && void 0 !== ss ? ss : null) && rj(ds)
+           wF(cF.TE) !== (null !== (FF = EF.get(cF.TE)) && void 0 !== FF ? FF : null) && bc(cF)
```

#### 2648. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23465` → after: `L23263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23263) · [Before (L23465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23465)

```diff
-       })), (0, Ss.k)((() => {
+       })), (0, MF.j)((() => {
```

#### 2649. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23467` → after: `L23265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23265) · [Before (L23467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23467)

```diff
-       })), (0, cs.f)(ss.CE.x_(), (() => {
+       })), (0, LF.e)(FF.UG.vN(), (() => {
```

#### 2650. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23483` → after: `L23281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23281) · [Before (L23483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23483)

```diff
-         return !!(null === (xs = ss.uH.wBs(ds)) || void 0 === xs ? void 0 : xs.SK)
+         return !!(null === (IF = FF.dD.sAF(cF)) || void 0 === IF ? void 0 : IF.qY)
```

#### 2651. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23491` → after: `L23289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23289) · [Before (L23491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23491)

```diff
-             ss.yw("Error updating a nametag", ds)
+             FF.mz("Error updating a nametag", cF)
```

#### 2652. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23503` → after: `L23301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23301) · [Before (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23503)

```diff
-         return null !== (xs = ss.I5 !== ds && (null === (fs = ss.sV[ss.I5][ds]) || void 0 === fs ? void 0 : fs.hasPriorityNametag)) && void 0 !== xs && xs
+         return null !== (IF = FF.lN !== cF && (null === (KF = FF.cJ[FF.lN][cF]) || void 0 === KF ? void 0 : KF.hasPriorityNametag)) && void 0 !== IF && IF
```

#### 2653. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23514` → after: `L23312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23312) · [Before (L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23514)

```diff
-         if (Bs === Gs && !Hs.c.getTexture(Gs, vs.j.ICON).notFound) {
+         if (sF === AF && !CF.b.getTexture(AF, xF.f.ICON).notFound) {
```

#### 2654. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23532` → after: `L23330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23330) · [Before (L23532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23532)

```diff
-         return Lj(ds) && xs > rs.i && (fs = rs.i), (0, Cs.i)(fs) * (0, Ls.b)(ss.CE.engine.getRenderWidth())
+         return Yc(cF) && IF > bF.g && (KF = bF.g), (0, dF.e)(KF) * (0, YF.b)(FF.UG.engine.getRenderWidth())
```

#### 2655. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23538-L23547` → after: `L23336-L23345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23336-L23345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23336-L23345) · [Before (L23538-L23547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23538-L23547)

```diff
-         const fs = ss.uH.vJs(ds.e_),
-           Gs = Lj(ds.e_),
-           qs = (0, gs.A)(ds._planeMesh, ss.oR.canSeeNametagsThroughWalls, null === fs || void 0 === fs ? void 0 : fs.crouching, Gs),
-           Ns = ss.uH.gjs(ds.planeEId).Pjs,
-           Ks = Bs().copy(zs, (0, rs.s)(ss)),
-           ws = Bs().FX(Ns, Ks),
-           Ls = ss.uH.RJs(ds.planeEId).offset,
-           Vs = xs ? (0, rs.G)(ss, ds.e_, ds.planeEId, qs) : 1;
-         if (Gs && qs && ws > rs.i) {
-           const ss = Bs().subtract(as, Ns, Ks);
+         const KF = FF.dD.tsF(cF.TE),
+           AF = Yc(cF.TE),
+           rF = (0, RF.y)(cF._planeMesh, FF.mV.canSeeNametagsThroughWalls, null === KF || void 0 === KF ? void 0 : KF.crouching, AF),
+           GF = FF.dD.fFF(cF.planeEId).ZFF,
+           kF = sF().copy(yF, (0, bF.m)(FF)),
+           QF = sF().wr(GF, kF),
+           YF = FF.dD.YsF(cF.planeEId).offset,
+           zF = IF ? (0, bF.v)(FF, cF.TE, cF.planeEId, rF) : 1;
+         if (AF && rF && QF > bF.g) {
+           const FF = sF().subtract(lF, GF, kF);
```

#### 2656. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23549` → after: `L23347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23347) · [Before (L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23549)

```diff
-           const ds = Bs().scale(ss, ss, rs.i),
+           const cF = sF().scale(FF, FF, bF.g),
```

#### 2657. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23553-L23554` → after: `L23351-L23352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23351-L23352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23351-L23352) · [Before (L23553-L23554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23553-L23554)

```diff
-         xs && (0, rs.p)(ss, ds.planeEId);
-         const Fs = (0, rs.A)(ws, Gs, qs) * Vs,
+         IF && (0, bF.j)(FF, cF.planeEId);
+         const BF = (0, bF.q)(QF, AF, rF) * zF,
```

#### 2658. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23556` → after: `L23354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23354) · [Before (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23556)

```diff
-         if (ds._layoutHeight = is, ss.CE.Pw && ds._planeMesh.isEnabled() && ds._planeMesh.isVisible) {
+         if (cF._layoutHeight = JF, FF.UG.IB && cF._planeMesh.isEnabled() && cF._planeMesh.isVisible) {
```

#### 2659. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23558` → after: `L23356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23356) · [Before (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23558)

```diff
-           const xs = (0, Ys.g)(ss, ds.e_),
+           const IF = (0, uF.i)(FF, cF.TE),
```

#### 2660. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23562-L23563` → after: `L23360-L23361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23360-L23361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23360-L23361) · [Before (L23562-L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23562-L23563)

```diff
-           const rs = Us.e.clamp(fs / Bs, 0, 1),
-             qs = Us.e.lerp(null !== (ps = Gs) && void 0 !== ps ? ps : qj, Nj, rs);
+           const bF = aF.d.clamp(KF / sF, 0, 1),
+             rF = aF.d.lerp(null !== (VF = AF) && void 0 !== VF ? VF : rc, Gc, bF);
```

#### 2661. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23565-L23566` → after: `L23363-L23364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23363-L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23363-L23364) · [Before (L23565-L23566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23565-L23566)

```diff
-           const Ns = (0, Es.applyHeldLightTint)(ss, ds.e_, xs, ms);
-           ms[0] = Math.max(Ns[0], Gs), ms[1] = Math.max(Ns[1], Gs), ms[2] = Math.max(Ns[2], Gs), ms[3] = Math.max(Ns[3], Gs), (0, Xs.k)(ds._lightState, ms)
+           const GF = (0, oF.applyHeldLightTint)(FF, cF.TE, IF, UF);
+           UF[0] = Math.max(GF[0], AF), UF[1] = Math.max(GF[1], AF), UF[2] = Math.max(GF[2], AF), UF[3] = Math.max(GF[3], AF), (0, iF.l)(cF._lightState, UF)
```

#### 2662. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23580` → after: `L23378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23378) · [Before (L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23580)

```diff
-           lJ: null,
+           uA: null,
```

#### 2663. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23612-L23613` → after: `L23410-L23411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23410-L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23410-L23411) · [Before (L23612-L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23612-L23613)

```diff
-         pH: function(ds, xs) {
-           xs.effects = {}, Ds.add(xs), xs._lightId = `nt_${ds}`, xs._visibilityCombinator = new ps.e((ds => {
+         PD: function(cF, IF) {
+           IF.effects = {}, gF.add(IF), IF._lightId = `nt_${cF}`, IF._visibilityCombinator = new VF.d((cF => {
```

#### 2664. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23615-L23617` → after: `L23413-L23415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23413-L23415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23413-L23415) · [Before (L23615-L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23615-L23617)

```diff
-             const fs = ss.uH.sBs(xs.e_);
-             fs ? fs.meshEnabledCombinator.forceUpdate() : (0, ys.q)(ss, xs.planeEId, ds)
-           })), xs.entityMeshScalingSub = qs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|meshScaling`, (ss => {
+             const KF = FF.dD.hsF(IF.TE);
+             KF ? KF.meshEnabledCombinator.forceUpdate() : (0, PF.n)(FF, IF.planeEId, cF)
+           })), IF.entityMeshScalingSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|meshScaling`, (FF => {
```

#### 2665. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23619` → after: `L23417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23417) · [Before (L23619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23619)

```diff
-           })), xs.nameTagInfoSub = qs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|nameTagInfo`, (ss => {
+           })), IF.nameTagInfoSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|nameTagInfo`, (FF => {
```

#### 2666. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23621` → after: `L23419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23419) · [Before (L23621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23621)

```diff
-           })), xs.priorityNametagSub = qs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|hasPriorityNametag`, (ss => {
+           })), IF.priorityNametagSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|hasPriorityNametag`, (FF => {
```

#### 2667. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23623` → after: `L23421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23421) · [Before (L23623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23623)

```diff
-           })), xs.rankUpdateSub = qs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|ranks`, (ss => {
+           })), IF.rankUpdateSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|ranks`, (FF => {
```

#### 2668. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23625` → after: `L23423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23423) · [Before (L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23625)

```diff
-           })), xs.hideNameSub = qs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|hideNameSeed`, (ss => {
+           })), IF.hideNameSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|hideNameSeed`, (FF => {
```

#### 2669. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23627` → after: `L23425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23425) · [Before (L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23627)

```diff
-           })), xs.nameChangedSub = qs.k.subscribe(`entityNameChanged|${ds}`, (() => {
+           })), IF.nameChangedSub = rF.k.subscribe(`entityNameChanged|${cF}`, (() => {
```

#### 2670. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23629` → after: `L23427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23427) · [Before (L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23629)

```diff
-           })), xs.nameColourSub = qs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|nameColour`, (ss => {
+           })), IF.nameColourSub = rF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|nameColour`, (FF => {
```

#### 2671. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23633` → after: `L23431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23431) · [Before (L23633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23633)

```diff
-             (null === (fs = ss.showInNametag) || void 0 === fs || fs) && (0, is.c)(ss.Kj) === ds && Vj(xs, ss)
+             (null === (KF = FF.showInNametag) || void 0 === KF || KF) && (0, JF.b)(FF.LF) === cF && zc(IF, FF)
```

#### 2672. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23636` → after: `L23434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23434) · [Before (L23636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23636)

```diff
-             (0, is.c)(ss.Kj) === ds && (clearTimeout(null === (fs = xs.effects[ss.name]) || void 0 === fs ? void 0 : fs.timeout), delete xs.effects[ss.name], rj(xs))
+             (0, JF.b)(FF.LF) === cF && (clearTimeout(null === (KF = IF.effects[FF.name]) || void 0 === KF ? void 0 : KF.timeout), delete IF.effects[FF.name], bc(IF))
```

#### 2673. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23643` → after: `L23441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23441) · [Before (L23643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23643)

```diff
-               lJ: Bs
+               uA: sF
```

#### 2674. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23645` → after: `L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23443) · [Before (L23645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23645)

```diff
-             (0, is.c)(fs) === ds && (clearTimeout(xs.healthTimeout), xs.healthTimeout = setTimeout((() => {
+             (0, JF.b)(KF) === cF && (clearTimeout(IF.healthTimeout), IF.healthTimeout = setTimeout((() => {
```

#### 2675. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23647` → after: `L23445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23445) · [Before (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23647)

```diff
-             }), 2e3), xs.lJ = Bs, rj(xs))
+             }), 2e3), IF.uA = sF, bc(IF))
```

#### 2676. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23651-L23652` → after: `L23449-L23450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23449-L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23449-L23450) · [Before (L23651-L23652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23651-L23652)

```diff
-               xx: Gs,
-               Jx: Ys
+               qA: AF,
+               PA: uF
```

#### 2677. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23654` → after: `L23452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23452) · [Before (L23654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23654)

```diff
-             if ((0, is.c)(Bs) !== ds || null === Ys) return;
+             if ((0, JF.b)(sF) !== cF || null === uF) return;
```

#### 2678. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23657` → after: `L23455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23455) · [Before (L23657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23657)

```diff
-             }), 2e3)), xs.lJ = Ys, ss.bloxd.client.gameRecorder.recordLifeformHealth(Bs, Gs, Ys), rj(xs)
+             }), 2e3)), IF.uA = uF, FF.bloxd.client.gameRecorder.recordLifeformHealth(sF, AF, uF), bc(IF)
```

#### 2679. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23661` → after: `L23459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23459) · [Before (L23661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23661)

```diff
-           xs.unsubscribeKeyPromptChanges = (0, Ns.p)((() => {
+           IF.unsubscribeKeyPromptChanges = (0, GF.o)((() => {
```

#### 2680. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23663` → after: `L23461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23461) · [Before (L23663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23663)

```diff
-             (null !== (ss = xs.nameTagInfo) && void 0 !== ss && null !== (ds = ss.content) && void 0 !== ds && ds.some(Ks.Nb) || null !== (fs = xs.nameTagInfo) && void 0 !== fs && null !== (Bs = fs.subtitle) && void 0 !== Bs && Bs.some(Ks.Nb)) && rj(xs)
+             (null !== (FF = IF.nameTagInfo) && void 0 !== FF && null !== (cF = FF.content) && void 0 !== cF && cF.some(kF.Db) || null !== (KF = IF.nameTagInfo) && void 0 !== KF && null !== (sF = KF.subtitle) && void 0 !== sF && sF.some(kF.Db)) && bc(IF)
```

#### 2681. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23665-L23666` → after: `L23463-L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23463-L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23463-L23464) · [Before (L23665-L23666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23665-L23666)

```diff
-           const fs = (0, Zs.c)(ss);
-           xs.lJ = fs.getHealthFrac(ds);
+           const KF = (0, TF.e)(FF);
+           IF.uA = KF.getHealthFrac(cF);
```

#### 2682. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23676` → after: `L23474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23474) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23676)

```diff
-           ss.I5 in ss.sV && ds in ss.sV[ss.I5] && ("nameTagInfo" in ss.sV[ss.I5][ds] && (xs.nameTagInfo = ss.sV[ss.I5][ds].nameTagInfo), "nameColour" in ss.sV[ss.I5][ds] && (xs.nameColour = ss.sV[ss.I5][ds].nameColour)), rj(xs)
+           FF.lN in FF.cJ && cF in FF.cJ[FF.lN] && ("nameTagInfo" in FF.cJ[FF.lN][cF] && (IF.nameTagInfo = FF.cJ[FF.lN][cF].nameTagInfo), "nameColour" in FF.cJ[FF.lN][cF] && (IF.nameColour = FF.cJ[FF.lN][cF].nameColour)), bc(IF)
```

#### 2683. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23681` → after: `L23479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23479) · [Before (L23681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23681)

```diff
-             const ss = Ej(xs.e_);
+             const FF = oc(IF.TE);
```

#### 2684. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23687` → after: `L23485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23485) · [Before (L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23687)

```diff
-             Lj(xs.e_) && Ms(xs) && rj(xs)
+             Yc(IF.TE) && NF(IF) && bc(IF)
```

#### 2685. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23690` → after: `L23488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23488) · [Before (L23690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23690)

```diff
-         UH: function(ss, ds) {
+         lD: function(FF, cF) {
```

#### 2686. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23693` → after: `L23491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23491) · [Before (L23693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23693)

```diff
-         rD: function(ss, ds) {
+         jU: function(FF, cF) {
```

#### 2687. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23695` → after: `L23493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23493) · [Before (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23695)

```diff
-           dj(ds), Ds.delete(ds), hs.delete(ds.e_), qs.k.unsubscribe(ds.entityMeshScalingSub), qs.k.unsubscribe(ds.nameTagInfoSub), qs.k.unsubscribe(ds.priorityNametagSub), qs.k.unsubscribe(ds.rankUpdateSub), qs.k.unsubscribe(ds.hideNameSub), qs.k.unsubscribe(ds.nameChangedSub), q … [truncated]
+           Fc(cF), gF.delete(cF), EF.delete(cF.TE), rF.k.unsubscribe(cF.entityMeshScalingSub), rF.k.unsubscribe(cF.nameTagInfoSub), rF.k.unsubscribe(cF.priorityNametagSub), rF.k.unsubscribe(cF.rankUpdateSub), rF.k.unsubscribe(cF.hideNameSub), rF.k.unsubscribe(cF.nameChangedSub), r … [truncated]
```

#### 2688. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23702` → after: `L23500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23500) · [Before (L23702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23702)

```diff
-       as = Bs().create(),
+       lF = sF().create(),
```

#### 2689. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23707` → after: `L23505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23505) · [Before (L23707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23707)

```diff
-   42210: (ss, ds, xs) => {
+   41918: (FF, cF, IF) => {
```

#### 2690. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23711-L23714` → after: `L23509-L23512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23509-L23512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23509-L23512) · [Before (L23711-L23714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23711-L23714)

```diff
-     var fs = xs(41142),
-       Bs = xs(40737),
-       Gs = xs(40546),
-       Ys = xs(467),
+     var KF = IF(40889),
+       sF = IF(40522),
+       AF = IF(40360),
+       uF = IF(462),
```

#### 2691. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23716-L23718` → after: `L23514-L23516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23514-L23516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23514-L23516) · [Before (L23716-L23718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23716-L23718)

```diff
-       rs = xs(40847),
-       Es = xs(40422);
-     const qs = xs(42216).e,
+       bF = IF(40623),
+       oF = IF(40225);
+     const rF = IF(41926).c,
```

#### 2692. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23723-L23724` → after: `L23521-L23522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23521-L23522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23521-L23522) · [Before (L23723-L23724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23723-L23724)

```diff
-       const ds = ss.CE.x_(),
-         xs = (0, fs.q)(ss.CE, "phBox", (0, Bs.b)({
+       const cF = FF.UG.vN(),
+         IF = (0, KF.r)(FF.UG, "phBox", (0, sF.d)({
```

#### 2693. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23731` → after: `L23529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23529) · [Before (L23731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23731)

```diff
-         Dw: ds,
+         bB: cF,
```

#### 2694. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23739` → after: `L23537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23537) · [Before (L23739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23739)

```diff
-       }).mirror, xs.visibility = .5, xs.dW(!1);
+       }).mirror, IF.visibility = .5, IF.pR(!1);
```

#### 2695. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23749` → after: `L23547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23547) · [Before (L23749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23749)

```diff
-         pH: function(ds, fs) {
+         PD: function(cF, KF) {
```

#### 2696. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23751` → after: `L23549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23549) · [Before (L23751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23751)

```diff
-           fs.instance = xs.createInstance(`mesh overlay ${ds}`), ss.CE.xL(fs.instance, !1, null), fs.lastFlash = Date.now(), null === (Bs = ss.uH.sBs(ds)) || void 0 === Bs || Bs.meshEnabledCombinator.forceUpdate()
+           KF.instance = IF.createInstance(`mesh overlay ${cF}`), FF.UG.kB(KF.instance, !1, null), KF.lastFlash = Date.now(), null === (sF = FF.dD.hsF(cF)) || void 0 === sF || sF.meshEnabledCombinator.forceUpdate()
```

#### 2697. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23753` → after: `L23551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23551) · [Before (L23753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23753)

```diff
-         rD: function(ss, ds) {
+         jU: function(FF, cF) {
```

#### 2698. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23756` → after: `L23554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23554) · [Before (L23756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23756)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 2699. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23759-L23760` → after: `L23557-L23558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23557-L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23557-L23558) · [Before (L23759-L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23759-L23760)

```diff
-             const ds = (0, rs.getCaughtUpMeshRotation)(ss, Ys.e_).renderRotation,
-               xs = ss.uH.gjs(Ys.e_).Pjs;
+             const cF = (0, bF.getCaughtUpMeshRotation)(FF, uF.TE).renderRotation,
+               IF = FF.dD.fFF(uF.TE).ZFF;
```

#### 2700. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23762` → after: `L23560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23560) · [Before (L23762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23762)

```diff
-             if (Xs().set(Ls, xs[0], xs[1] + qs.playerHitboxHeights.head / 2, xs[2] + .1), Xs().KL(Ls, Ls, xs, ds[2]), Xs().qL(Ls, Ls, xs, ds[0]), Xs().NL(Ls, Ls, xs, ds[1]), (0, Gs.s)(Ys.instance, Ls[0], Ls[1], Ls[2]), Ys.instance.rotation.set(ds[0], ds[1], ds[2]), fs > Ys.lastFl … [truncated]
+             if (iF().set(YF, IF[0], IF[1] + rF.playerHitboxHeights.head / 2, IF[2] + .1), iF().RB(YF, YF, IF, cF[2]), iF().VB(YF, YF, IF, cF[0]), iF().tB(YF, YF, IF, cF[1]), (0, AF.r)(uF.instance, YF[0], YF[1], YF[2]), uF.instance.rotation.set(cF[0], cF[1], cF[2]), KF > uF.lastFl … [truncated]
```

#### 2701. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23769` → after: `L23567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23567) · [Before (L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23769)

```diff
-   42219: (ss, ds, xs) => {
+   41932: (FF, cF, IF) => {
```

#### 2702. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23773-L23774` → after: `L23571-L23572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23571-L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23571-L23572) · [Before (L23773-L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23773-L23774)

```diff
-     var fs = xs(1026),
-       Bs = xs(40546);
+     var KF = IF(1046),
+       sF = IF(40360);
```

#### 2703. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23785` → after: `L23583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23583) · [Before (L23785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23785)

```diff
-           wd: null,
+           ZI: null,
```

#### 2704. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23789` → after: `L23587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23587) · [Before (L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23789)

```diff
-         pH: function(ss, ds) {
+         PD: function(FF, cF) {
```

#### 2705. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23792` → after: `L23590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23590) · [Before (L23792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23792)

```diff
-         rD: function(ss, ds) {
+         jU: function(FF, cF) {
```

#### 2706. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23795` → after: `L23593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23593) · [Before (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23795)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 2707. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23801` → after: `L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23599) · [Before (L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23801)

```diff
-             const ds = null === fs.wd ? 0 : qs(ss, ss.uH.gjs(fs.e_).CBs, fs.wd);
+             const cF = null === KF.ZI ? 0 : rF(FF, FF.dD.fFF(KF.TE).CAF, KF.ZI);
```

#### 2708. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23803` → after: `L23601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23601) · [Before (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23803)

```diff
-               for (let xs = 0; xs < Gs; xs++) fs.meshes.push(Ks(ss, fs.e_));
+               for (let IF = 0; IF < AF; IF++) KF.meshes.push(kF(FF, KF.TE));
```

#### 2709. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23806` → after: `L23604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23604) · [Before (L23806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23806)

```diff
-               Bs && ws(ss, fs, xs, Ys[xs], fs.wd, Xs[xs]), fs._shown[xs] !== Bs && (fs._shown[xs] = Bs, fs.meshes[xs].dW(Bs))
+               sF && QF(FF, KF, IF, uF[IF], KF.ZI, iF[IF]), KF._shown[IF] !== sF && (KF._shown[IF] = sF, KF.meshes[IF].pR(sF))
```

#### 2710. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23819` → after: `L23617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23617) · [Before (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23819)

```diff
-       const fs = ss.fN;
+       const KF = FF.rQ;
```

#### 2711. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23824` → after: `L23622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23622) · [Before (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23824)

```diff
-         Ns(Gs, ds, fs, rs, Es) || ss.mE.Bjs(rs, xs, Es) || (Ys[Bs] = rs, Xs[Bs] = Es, Bs++)
+         GF(AF, cF, KF, bF, oF) || FF.NG.uFF(bF, IF, oF) || (uF[sF] = bF, iF[sF] = oF, sF++)
```

#### 2712. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23836-L23837` → after: `L23634-L23635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23634-L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23634-L23635) · [Before (L23836-L23837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23836-L23837)

```diff
-       const xs = ss.CE.ABs.createInstance(`floatingMesh_${ds}_${(0,fs.f)()}`);
-       return ss.CE.xL(xs), xs.dW(!1), xs
+       const IF = FF.UG.qAF.createInstance(`floatingMesh_${cF}_${(0,KF.e)()}`);
+       return FF.UG.kB(IF), IF.pR(!1), IF
```

#### 2713. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23841` → after: `L23639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23639) · [Before (L23841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23841)

```diff
-       const Xs = ss.fN,
+       const iF = FF.rQ,
```

#### 2714. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23846` → after: `L23644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23644) · [Before (L23846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23846)

```diff
-       Ns[3 * xs] === rs && Ns[3 * xs + 1] === Es && Ns[3 * xs + 2] === qs || (Ns[3 * xs] = rs, Ns[3 * xs + 1] = Es, Ns[3 * xs + 2] = qs, (0, Bs.s)(ds.meshes[xs], rs, Es, qs))
+       GF[3 * IF] === bF && GF[3 * IF + 1] === oF && GF[3 * IF + 2] === rF || (GF[3 * IF] = bF, GF[3 * IF + 1] = oF, GF[3 * IF + 2] = rF, (0, sF.r)(cF.meshes[IF], bF, oF, rF))
```

#### 2715. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23849` → after: `L23647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23647) · [Before (L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23849)

```diff
-   42228: (ss, ds, xs) => {
+   41935: (FF, cF, IF) => {
```

#### 2716. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23853-L23856` → after: `L23651-L23654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23651-L23654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23651-L23654) · [Before (L23853-L23856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23853-L23856)

```diff
-     var fs = xs(2396),
-       Bs = xs(2793),
-       Gs = xs(40828),
-       Ys = xs(39868);
+     var KF = IF(2331),
+       sF = IF(2694),
+       AF = IF(40609),
+       uF = IF(39724);
```

#### 2717. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23875-L23876` → after: `L23673-L23674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23673-L23674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23673-L23674) · [Before (L23875-L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23875-L23876)

```diff
-         pH: function(ds, xs) {
-           const Ys = [fs.c.subscribe("forcedCameraDirection", (ds => {
+         PD: function(cF, IF) {
+           const uF = [KF.b.subscribe("forcedCameraDirection", (cF => {
```

#### 2718. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23878-L23879` → after: `L23676-L23677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23676-L23677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23676-L23677) · [Before (L23878-L23879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23878-L23879)

```diff
-               if (ss.oR.forcedCameraDirectionTransitionMs <= 0 || null === ds) {
-                 if (null === ds) ss.camera.zjs = null, ss.camera.ajs = null;
+               if (FF.mV.forcedCameraDirectionTransitionMs <= 0 || null === cF) {
+                 if (null === cF) FF.camera.lFF = null, FF.camera.HFF = null;
```

#### 2719. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23882-L23885` → after: `L23680-L23683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23680-L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23680-L23683) · [Before (L23882-L23885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23882-L23885)

```diff
-                     LE: xs,
-                     EBs: fs
-                   } = (0, Gs.e)(ds);
-                   ss.camera.zjs = fs, ss.camera.ajs = xs
+                     tG: IF,
+                     FAF: KF
+                   } = (0, AF.h)(cF);
+                   FF.camera.lFF = KF, FF.camera.HFF = IF
```

#### 2720. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23895-L23897` → after: `L23693-L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23693-L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23693-L23695) · [Before (L23895-L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23895-L23897)

```diff
-                 LE: Bs,
-                 EBs: Ys
-               } = (0, Gs.e)(ds);
+                 tG: sF,
+                 FAF: uF
+               } = (0, AF.h)(cF);
```

#### 2721. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23903` → after: `L23701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23701) · [Before (L23903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23903)

```diff
-               xs.directionTransitionStart = Xs, xs.directionTransitionEnd = Xs + ss.oR.forcedCameraDirectionTransitionMs, ss.camera.zjs = fs.pitch, ss.camera.ajs = fs.heading
+               IF.directionTransitionStart = iF, IF.directionTransitionEnd = iF + FF.mV.forcedCameraDirectionTransitionMs, FF.camera.lFF = KF.pitch, FF.camera.HFF = KF.heading
```

#### 2722. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23905` → after: `L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23703) · [Before (L23905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23905)

```diff
-           })), fs.c.subscribe("cameraRoll", (ds => {
+           })), KF.b.subscribe("cameraRoll", (cF => {
```

#### 2723. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23907-L23908` → after: `L23705-L23706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23705-L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23705-L23706) · [Before (L23907-L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23907-L23908)

```diff
-               if (ss.oR.cameraRollTransitionMs <= 0) return ss.camera.gE = ds, xs.rollTransitionFrom = null, xs.rollTransitionTo = null, xs.rollTransitionStart = null, void(xs.rollTransitionEnd = null);
-               xs.rollTransitionFrom = ss.camera.gE, xs.rollTransitionTo = ds;
+               if (FF.mV.cameraRollTransitionMs <= 0) return FF.camera.CG = cF, IF.rollTransitionFrom = null, IF.rollTransitionTo = null, IF.rollTransitionStart = null, void(IF.rollTransitionEnd = null);
+               IF.rollTransitionFrom = FF.camera.CG, IF.rollTransitionTo = cF;
```

#### 2724. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23910` → after: `L23708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23708) · [Before (L23910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23910)

```diff
-               xs.rollTransitionStart = fs, xs.rollTransitionEnd = fs + ss.oR.cameraRollTransitionMs
+               IF.rollTransitionStart = KF, IF.rollTransitionEnd = KF + FF.mV.cameraRollTransitionMs
```

#### 2725. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23912` → after: `L23710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23710) · [Before (L23912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23912)

```diff
-           })), fs.c.subscribe("forcedCameraDirectionTransitionMs", (ss => {
+           })), KF.b.subscribe("forcedCameraDirectionTransitionMs", (FF => {
```

#### 2726. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23919` → after: `L23717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23717) · [Before (L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23919)

```diff
-           })), fs.c.subscribe("cameraRollTransitionMs", (ss => {
+           })), KF.b.subscribe("cameraRollTransitionMs", (FF => {
```

#### 2727. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23926` → after: `L23724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23724) · [Before (L23926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23926)

```diff
-           })), fs.c.subscribe("cameraRotationOffset", (ss => {
+           })), KF.b.subscribe("cameraRotationOffset", (FF => {
```

#### 2728. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23928` → after: `L23726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23726) · [Before (L23928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23928)

```diff
-           })), fs.c.subscribe("cameraPositionOffset", (ss => {
+           })), KF.b.subscribe("cameraPositionOffset", (FF => {
```

#### 2729. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23941-L23942` → after: `L23739-L23740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23739-L23740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23739-L23740) · [Before (L23941-L23942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23941-L23942)

```diff
-           }, Es(ss.oR.cameraRotationOffset), qs(ss.oR.cameraPositionOffset), (0, Bs.onGameReset)((() => {
-             ss.camera.zjs = null, ss.camera.ajs = null, ss.camera.gE = 0, Es(Xs), qs(rs), xs.directionTransitionFrom = null, xs.directionTransitionTo = null, xs.directionTransitionStart = null, xs.directionTransitionEnd = null, xs.rollTransitionFrom = null, xs.rollTransitionTo =  … [truncated]
+           }, oF(FF.mV.cameraRotationOffset), rF(FF.mV.cameraPositionOffset), (0, sF.onGameReset)((() => {
+             FF.camera.lFF = null, FF.camera.HFF = null, FF.camera.CG = 0, oF(iF), rF(bF), IF.directionTransitionFrom = null, IF.directionTransitionTo = null, IF.directionTransitionStart = null, IF.directionTransitionEnd = null, IF.rollTransitionFrom = null, IF.rollTransitionTo =  … [truncated]
```

#### 2730. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23945` → after: `L23743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23743) · [Before (L23945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23945)

```diff
-         rD: function(ss, ds) {
+         jU: function(FF, cF) {
```

#### 2731. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23948` → after: `L23746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23746) · [Before (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23948)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 2732. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23956-L23957` → after: `L23754-L23755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23754-L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23754-L23755) · [Before (L23956-L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23956-L23957)

```diff
-               Xs = (0, Ys.k)(Gs);
-             Gs >= 1 ? (ss.camera.zjs = xs.pitch, ss.camera.ajs = qs(xs.heading), fs.directionTransitionFrom = null, fs.directionTransitionTo = null, fs.directionTransitionStart = null, fs.directionTransitionEnd = null) : (ss.camera.zjs = ds.pitch + (xs.pitch - ds.pitch) * Xs, ss. … [truncated]
+               iF = (0, uF.p)(AF);
+             AF >= 1 ? (FF.camera.lFF = IF.pitch, FF.camera.HFF = rF(IF.heading), KF.directionTransitionFrom = null, KF.directionTransitionTo = null, KF.directionTransitionStart = null, KF.directionTransitionEnd = null) : (FF.camera.lFF = cF.pitch + (IF.pitch - cF.pitch) * iF, FF. … [truncated]
```

#### 2733. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23961-L23962` → after: `L23759-L23760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23759-L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23759-L23760) · [Before (L23961-L23962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23961-L23962)

```diff
-               xs = (0, Ys.k)(ds);
-             ds >= 1 ? (ss.camera.gE = fs.rollTransitionTo, fs.rollTransitionFrom = null, fs.rollTransitionTo = null, fs.rollTransitionStart = null, fs.rollTransitionEnd = null) : ss.camera.gE = fs.rollTransitionFrom + (fs.rollTransitionTo - fs.rollTransitionFrom) * xs
+               IF = (0, uF.p)(cF);
+             cF >= 1 ? (FF.camera.CG = KF.rollTransitionTo, KF.rollTransitionFrom = null, KF.rollTransitionTo = null, KF.rollTransitionStart = null, KF.rollTransitionEnd = null) : FF.camera.CG = KF.rollTransitionFrom + (KF.rollTransitionTo - KF.rollTransitionFrom) * IF
```

#### 2734. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23977` → after: `L23775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23775) · [Before (L23977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23977)

```diff
-       return Bs > Math.PI ? Bs -= xs : Bs < -Math.PI && (Bs += xs), ss + Bs
+       return sF > Math.PI ? sF -= IF : sF < -Math.PI && (sF += IF), FF + sF
```

#### 2735. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23984` → after: `L23782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23782) · [Before (L23984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23984)

```diff
-       }(ss) ? ss : xs;
+       }(FF) ? FF : IF;
```

#### 2736. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23988` → after: `L23786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23786) · [Before (L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23988)

```diff
-   42098: (ss, ds, xs) => {
+   41814: (FF, cF, IF) => {
```

#### 2737. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23994-L23995` → after: `L23792-L23793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23792-L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23792-L23793) · [Before (L23994-L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23994-L23995)

```diff
-     var fs = xs(40264),
-       Bs = xs(41315);
+     var KF = IF(40065),
+       sF = IF(41042);
```

#### 2738. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23998` → after: `L23796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23796) · [Before (L23998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L23998)

```diff
-         this.Y_ = null, this.zBs = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.e_ = void 0
+         this.Xw = null, this.PAF = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.TE = void 0
```

#### 2739. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24007-L24008` → after: `L23805-L23806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23805-L23806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23805-L23806) · [Before (L24007-L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24007-L24008)

```diff
-         UH: function(ds, xs) {
-           for (const Bs of xs) Bs.zBs.aBs && ((0, fs.pausesOutOfView)(ss, Bs.e_, Bs.Y_) ? Bs._posePaused = !0 : rs(ss, Bs))
+         lD: function(cF, IF) {
+           for (const sF of IF) sF.PAF.TAF && ((0, KF.pausesOutOfView)(FF, sF.TE, sF.Xw) ? sF._posePaused = !0 : bF(FF, sF))
```

#### 2740. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24014` → after: `L23812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23812) · [Before (L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24014)

```diff
-       const xs = ss.uH.JBs(ds);
+       const IF = FF.dD.NsF(cF);
```

#### 2741. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24020` → after: `L23818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23818) · [Before (L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24020)

```diff
-       const xs = ds.e_;
+       const IF = cF.TE;
```

#### 2742. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24024` → after: `L23822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23822) · [Before (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24024)

```diff
-       } = ss.uH.getState(xs, "updateWalkingState");
+       } = FF.dD.getState(IF, "updateWalkingState");
```

#### 2743. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24027` → after: `L23825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23825) · [Before (L24027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24027)

```diff
-       const Gs = ss.uH.getState(xs, "animator");
+       const AF = FF.dD.getState(IF, "animator");
```

#### 2744. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24031` → after: `L23829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23829) · [Before (L24031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24031)

```diff
-   42232: (ss, ds, xs) => {
+   41941: (FF, cF, IF) => {
```

#### 2745. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24035-L24039` → after: `L23833-L23837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23833-L23837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23833-L23837) · [Before (L24035-L24039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24035-L24039)

```diff
-     var fs = xs(39551),
-       Bs = xs(19),
-       Gs = xs(41401),
-       Ys = xs(40354),
-       Xs = xs(41340);
+     var KF = IF(39411),
+       sF = IF(34),
+       AF = IF(41139),
+       uF = IF(40156),
+       iF = IF(41085);
```

#### 2746. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24055` → after: `L23853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23853) · [Before (L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24055)

```diff
-         pH: function(ds, xs) {
+         PD: function(cF, IF) {
```

#### 2747. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24057-L24059` → after: `L23855-L23857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23855-L23857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23855-L23857) · [Before (L24057-L24059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24057-L24059)

```diff
-           xs.isAlive = (0, Xs.e)("_isAlive", null === (Es = ss.sV[ss.I5]) || void 0 === Es || null === (qs = Es[xs.e_]) || void 0 === qs ? void 0 : qs._isAlive), xs._isAliveSub = Bs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs.e_}|_isAlive`, (ss => {
-             xs.isAlive = (0, Xs.e)("_isAlive", ss), (0, Gs.updateLocalPlayerHeldItem)()
-           })), xs.addedTime = Date.now(), xs._hasPriorityNametagSub = Bs.k.subscribe(`otherEntitySettingsClientifiedEId|${xs.e_}|hasPriorityNametag`, (ss => {
+           IF.isAlive = (0, iF.c)("_isAlive", null === (oF = FF.cJ[FF.lN]) || void 0 === oF || null === (rF = oF[IF.TE]) || void 0 === rF ? void 0 : rF._isAlive), IF._isAliveSub = sF.k.subscribe(`otherEntitySettingsClientifiedEId|${IF.TE}|_isAlive`, (FF => {
+             IF.isAlive = (0, iF.c)("_isAlive", FF), (0, AF.updateLocalPlayerHeldItem)()
+           })), IF.addedTime = Date.now(), IF._hasPriorityNametagSub = sF.k.subscribe(`otherEntitySettingsClientifiedEId|${IF.TE}|hasPriorityNametag`, (FF => {
```

#### 2748. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24063` → after: `L23861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23861) · [Before (L24063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24063)

```diff
-             uH: Ns
+             dD: GF
```

#### 2749. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24065` → after: `L23863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23863) · [Before (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24065)

```diff
-           xs.meshEnabledCombinator = new fs.e(((fs, Gs) => {
+           IF.meshEnabledCombinator = new KF.d(((KF, AF) => {
```

#### 2750. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24067` → after: `L23865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23865) · [Before (L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24067)

```diff
-             (0, Ys.q)(ss, ds, fs);
+             (0, uF.n)(FF, cF, KF);
```

#### 2751. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24069` → after: `L23867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23867) · [Before (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24069)

```diff
-               qs = Ns.xBs(ds),
+               rF = GF.ZsF(cF),
```

#### 2752. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24075` → after: `L23873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23873) · [Before (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24075)

```diff
-               if (null !== (Ls = null === (Vs = ss.sV[ss.I5][xs.e_]) || void 0 === Vs ? void 0 : Vs.hasPriorityNametag) && void 0 !== Ls && Ls)
+               if (null !== (YF = null === (zF = FF.cJ[FF.lN][IF.TE]) || void 0 === zF ? void 0 : zF.hasPriorityNametag) && void 0 !== YF && YF)
```

#### 2753. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24078` → after: `L23876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23876) · [Before (L24078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24078)

```diff
-               (ws || xs.drawnHidden) && (ds = !1), (0, Ys.q)(ss, Ks, ds)
+               (QF || IF.drawnHidden) && (cF = !1), (0, uF.n)(FF, kF, cF)
```

#### 2754. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24082-L24084` → after: `L23880-L23882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23880-L23882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23880-L23882) · [Before (L24082-L24084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24082-L24084)

```diff
-             Fs && (Fs.forceSetEnabled = !!Es && null, Fs.instance.dW(null !== (is = Fs.forceSetEnabled) && void 0 !== is ? is : Fs.isEnabled));
-             xs.e_ !== ss.I5 && (fs ? Ns.tfs(ds, "collideTerrain") || Ns.R_(ds, "collideTerrain") : Ns.tfs(ds, "collideTerrain") && Ns.S_(ds, "collideTerrain")), ds === ss.I5 && Bs.k.EE("clientPlayerModelVisible", Es)
-           })), Ns.getState(ds, Ns.names.lE).enabledCombinator = new fs.e
+             BF && (BF.forceSetEnabled = !!oF && null, BF.instance.pR(null !== (JF = BF.forceSetEnabled) && void 0 !== JF ? JF : BF.isEnabled));
+             IF.TE !== FF.lN && (KF ? GF.lKF(cF, "collideTerrain") || GF.XE(cF, "collideTerrain") : GF.lKF(cF, "collideTerrain") && GF.yE(cF, "collideTerrain")), cF === FF.lN && sF.k.YG("clientPlayerModelVisible", oF)
+           })), GF.getState(cF, GF.names.ZG).enabledCombinator = new KF.d
```

#### 2755. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24086` → after: `L23884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23884) · [Before (L24086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24086)

```diff
-         rD: function(ss, ds) {
+         jU: function(FF, cF) {
```

#### 2756. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24092` → after: `L23890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23890) · [Before (L24092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24092)

```diff
-   42237: (ss, ds, xs) => {
+   41946: (FF, cF, IF) => {
```

#### 2757. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24096-L24097` → after: `L23894-L23895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23894-L23895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23894-L23895) · [Before (L24096-L24097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24096-L24097)

```diff
-     var fs = xs(41045),
-       Bs = xs(41282);
+     var KF = IF(40796),
+       sF = IF(41018);
```

#### 2758. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24110` → after: `L23908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23908) · [Before (L24110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24110)

```diff
-           Bs.c.dropExpired(Date.now())
+           sF.b.dropExpired(Date.now())
```

#### 2759. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24112` → after: `L23910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23910) · [Before (L24112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24112)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 2760. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24115` → after: `L23913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23913) · [Before (L24115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24115)

```diff
-             const ds = ss.uH.RJs(Gs.e_);
+             const cF = FF.dD.YsF(AF.TE);
```

#### 2761. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24117-L24118` → after: `L23915-L23916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23915-L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23915-L23916) · [Before (L24117-L24118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24117-L24118)

```diff
-             const xs = (0, fs.i)(Gs.startedAtMs, Gs.endsAtMs, Bs);
-             ds.mesh.yE.set(xs, xs, xs), ds.offset[1] = Gs.centreOffsetY + Gs.halfHeight * (xs - fs.o)
+             const IF = (0, KF.h)(AF.startedAtMs, AF.endsAtMs, sF);
+             cF.mesh.HG.set(IF, IF, IF), cF.offset[1] = AF.centreOffsetY + AF.halfHeight * (IF - KF.o)
```

#### 2762. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24124` → after: `L23922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23922) · [Before (L24124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24124)

```diff
-   42243: (ss, ds, xs) => {
+   41949: (FF, cF, IF) => {
```

#### 2763. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24129-L24130` → after: `L23927-L23928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23927-L23928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23927-L23928) · [Before (L24129-L24130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24129-L24130)

```diff
-     var fs = xs(856),
-       Bs = xs(467),
+     var KF = IF(879),
+       sF = IF(462),
```

#### 2764. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24132-L24134` → after: `L23930-L23932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23930-L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23930-L23932) · [Before (L24132-L24134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24132-L24134)

```diff
-       Ys = xs(39551),
-       Xs = xs(2807),
-       rs = xs(40248);
+       uF = IF(39411),
+       iF = IF(2707),
+       bF = IF(40053);
```

#### 2765. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24138` → after: `L23936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23936) · [Before (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24138)

```diff
-       Ks = fs.e.SE,
+       kF = KF.g.qG,
```

#### 2766. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24154` → after: `L23952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23952) · [Before (L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24154)

```diff
-       let gs = new Float64Array(2 * fs.e.maxNumVisibleEntitiesOfSingleType);
+       let RF = new Float64Array(2 * KF.g.maxNumVisibleEntitiesOfSingleType);
```

#### 2767. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24161` → after: `L23959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23959) · [Before (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24161)

```diff
-         const fs = `${ss}|${ds}|${xs}`,
+         const KF = `${FF}|${cF}|${IF}`,
```

#### 2768. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24179` → after: `L23977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23977) · [Before (L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24179)

```diff
-           Rr: null,
+           Bb: null,
```

#### 2769. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24189-L24192` → after: `L23987-L23990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23987-L23990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23987-L23990) · [Before (L24189-L24192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24189-L24192)

```diff
-         pH: function(xs, fs) {
-           if (!fs.addMeshComponent || !fs.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${fs.addMeshComponent} ${fs.removeMeshComponent}`);
-           if (fs._lastPos = Gs().create(), Gs().copy(fs._lastPos, ss.uH.JR(xs)), null !== fs.movingHideDist && Bs.add(fs), 0 === ds.size && (Gs().set(Rs, 1 / 0, 1 / 0, 1 / 0), Gs().copy(es, Rs)), Ts(fs), Us(fs, fs._competesForCap), fs.immediatelyUpdate) {
-             Hs(fs, ss.uH.JR(ss.I5))
+         PD: function(IF, KF) {
+           if (!KF.addMeshComponent || !KF.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${KF.addMeshComponent} ${KF.removeMeshComponent}`);
+           if (KF._lastPos = AF().create(), AF().copy(KF._lastPos, FF.dD.VV(IF)), null !== KF.movingHideDist && sF.add(KF), 0 === cF.size && (AF().set(fF, 1 / 0, 1 / 0, 1 / 0), AF().copy(pF, fF)), qF(KF), aF(KF, KF._competesForCap), KF.immediatelyUpdate) {
+             CF(KF, FF.dD.VV(FF.lN))
```

#### 2770. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24195` → after: `L23993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23993) · [Before (L24195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24195)

```diff
-         rD: function(ss, ds) {
+         jU: function(FF, cF) {
```

#### 2771. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24199` → after: `L23997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR23997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L23997) · [Before (L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24199)

```diff
-           const rs = ss.camera.JR(),
+           const bF = FF.camera.VV(),
```

#### 2772. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24212` → after: `L24010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24010) · [Before (L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24212)

```diff
-                 if (Bs.size < fs.e.maxNumVisibleEntitiesOfSingleType) {
+                 if (sF.size < KF.g.maxNumVisibleEntitiesOfSingleType) {
```

#### 2773. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24218-L24219` → after: `L24016-L24017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24016-L24017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24016-L24017) · [Before (L24218-L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24218-L24219)

```diff
-                 for (const xs of Bs) gs[Ys++] = Gs().sqrDist(ds, ss.uH.JR(xs.e_));
-                 us.set(xs, Fs(gs, Ys, fs.e.maxNumVisibleEntitiesOfSingleType - 1))
+                 for (const IF of sF) RF[uF++] = AF().sqrDist(cF, FF.dD.VV(IF.TE));
+                 tF.set(IF, BF(RF, uF, KF.g.maxNumVisibleEntitiesOfSingleType - 1))
```

#### 2774. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24223` → after: `L24021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24021) · [Before (L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24223)

```diff
-             const xs = ss.uH.JR(ds.e_);
+             const IF = FF.dD.VV(cF.TE);
```

#### 2775. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24228` → after: `L24026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24026) · [Before (L24228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24228)

```diff
-           if (!Ws) ss: for (const ss of xs)
+           if (!DF) FF: for (const FF of IF)
```

#### 2776. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24242-L24243` → after: `L24040-L24041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24040-L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24040-L24041) · [Before (L24242-L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24242-L24243)

```diff
-           uH: Bs
-         } = ss, qs = ds.e_, Ns = Bs.JR(qs);
+           dD: sF
+         } = FF, rF = cF.TE, GF = sF.VV(rF);
```

#### 2777. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24251` → after: `L24049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24049) · [Before (L24251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24251)

```diff
-           Ls = Math.max(Ks, null !== (fs = ds.movingHideDist) && void 0 !== fs ? fs : 0),
+           YF = Math.max(kF, null !== (KF = cF.movingHideDist) && void 0 !== KF ? KF : 0),
```

#### 2778. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24253` → after: `L24051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24051) · [Before (L24253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24253)

```diff
-           Fs = Vs && (ds.displayOutsideLoadedChunk || (0, Xs.d)().Yjs(Math.floor(Ns[0]), Math.floor(Ns[1]), Math.floor(Ns[2])));
+           BF = zF && (cF.displayOutsideLoadedChunk || (0, iF.d)().bFF(Math.floor(GF[0]), Math.floor(GF[1]), Math.floor(GF[2])));
```

#### 2779. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24255` → after: `L24053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24053) · [Before (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24255)

```diff
-         const is = us.get(ds.Rr),
+         const JF = tF.get(cF.Bb),
```

#### 2780. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24257` → after: `L24055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24055) · [Before (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24257)

```diff
-         ds.isMeshShown !== Os && (Os ? (Bs.RJs(qs) || (ds.addMeshComponent(), (0, rs.h)(ss, qs)), ds.addShadow && !Bs.getState(qs, Bs.names.lE) && (Bs.R_(qs, Bs.names.lE, {
+         cF.isMeshShown !== SF && (SF ? (sF.YsF(rF) || (cF.addMeshComponent(), (0, bF.i)(FF, rF)), cF.addShadow && !sF.getState(rF, sF.names.ZG) && (sF.XE(rF, sF.names.ZG, {
```

#### 2781. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24259` → after: `L24057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24057) · [Before (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24259)

```diff
-         }), Bs.getState(qs, Bs.names.lE).enabledCombinator = new Ys.e)) : (ds.removeMeshComponent(), ds.addShadow && Bs.getState(qs, Bs.names.lE) && Bs.S_(qs, Bs.names.lE)), ds.isMeshShown = Os)
+         }), sF.getState(rF, sF.names.ZG).enabledCombinator = new uF.d)) : (cF.removeMeshComponent(), cF.addShadow && sF.getState(rF, sF.names.ZG) && sF.yE(rF, sF.names.ZG)), cF.isMeshShown = SF)
```

#### 2782. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24277-L24279` → after: `L24075-L24077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24075-L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24075-L24077) · [Before (L24277-L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24277-L24279)

```diff
-         if (ss._competesForCap = ds, !ss.Rr) return;
-         let xs = ps.get(ss.Rr);
-         ds ? (xs || (xs = new Set, ps.set(ss.Rr, xs)), xs.add(ss)) : xs && (xs.delete(ss), 0 === xs.size && (ps.delete(ss.Rr), us.delete(ss.Rr)))
+         if (FF._competesForCap = cF, !FF.Bb) return;
+         let IF = VF.get(FF.Bb);
+         cF ? (IF || (IF = new Set, VF.set(FF.Bb, IF)), IF.add(FF)) : IF && (IF.delete(FF), 0 === IF.size && (VF.delete(FF.Bb), tF.delete(FF.Bb)))
```

#### 2783. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24283` → after: `L24081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24081) · [Before (L24283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24283)

```diff
-         let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.uH.JR(xs.e_);
+         let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.dD.VV(IF.TE);
```

#### 2784. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24290` → after: `L24088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24088) · [Before (L24290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24290)

```diff
-         const rs = `${Bs}|${Gs}|${Ys}`,
+         const bF = `${sF}|${AF}|${uF}`,
```

#### 2785. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24355` → after: `L24153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24153) · [Before (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24355)

```diff
-       return Math.max(ss.hideDist, null !== (ds = ss.movingHideDist) && void 0 !== ds ? ds : 0)
+       return Math.max(FF.hideDist, null !== (cF = FF.movingHideDist) && void 0 !== cF ? cF : 0)
```

#### 2786. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24361` → after: `L24159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24159) · [Before (L24361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24361)

```diff
-       return ds < xs ? xs - ds : ds > fs ? ds - fs : 0
+       return cF < IF ? IF - cF : cF > KF ? cF - KF : 0
```

#### 2787. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24364` → after: `L24162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24162) · [Before (L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24364)

```diff
-   42090: (ss, ds, xs) => {
+   41810: (FF, cF, IF) => {
```

#### 2788. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24369-L24375` → after: `L24167-L24173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24167-L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24167-L24173) · [Before (L24369-L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24369-L24375)

```diff
-     var fs = xs(40764),
-       Bs = xs(40264),
-       Gs = xs(40337),
-       Ys = xs(40330),
-       Xs = xs(40821),
-       rs = xs(41315),
-       Es = xs(41327);
+     var KF = IF(40541),
+       sF = IF(40065),
+       AF = IF(40133),
+       uF = IF(40123),
+       iF = IF(40602),
+       bF = IF(41042),
+       oF = IF(41058);
```

#### 2789. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24382-L24383` → after: `L24180-L24181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24180-L24181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24180-L24181) · [Before (L24382-L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24382-L24383)

```diff
-           Y_: null,
-           zBs: null,
+           Xw: null,
+           PAF: null,
```

#### 2790. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24399-L24400` → after: `L24197-L24198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24197-L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24197-L24198) · [Before (L24399-L24400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24399-L24400)

```diff
-         UH: function(ds, xs) {
-           for (const fs of xs) fs.zBs.aBs && ((0, Bs.pausesOutOfView)(ss, fs.e_, fs.Y_) ? (fs._posePaused = !0, Ks(ss, fs, ds)) : Ls(ss, fs, ds))
+         lD: function(cF, IF) {
+           for (const KF of IF) KF.PAF.TAF && ((0, sF.pausesOutOfView)(FF, KF.TE, KF.Xw) ? (KF._posePaused = !0, kF(FF, KF, cF)) : YF(FF, KF, cF))
```

#### 2791. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24406` → after: `L24204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24204) · [Before (L24406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24406)

```diff
-       const xs = ss.uH.fBs(ds);
+       const IF = FF.dD.jsF(cF);
```

#### 2792. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24411` → after: `L24209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24209) · [Before (L24411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24411)

```diff
-       const fs = ss.uH.vJs(ds.e_);
+       const KF = FF.dD.tsF(cF.TE);
```

#### 2793. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24414` → after: `L24212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24212) · [Before (L24414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24414)

```diff
-       (0, Es.c)(ss, ds.e_) || "gliding" === Bs || "driving" === Bs || (Os(ss, ds) ? ps(ss, ds, fs) : "zombie" !== Bs && us(ss, ds, fs, ws(ss, ds), xs))
+       (0, oF.b)(FF, cF.TE) || "gliding" === sF || "driving" === sF || (SF(FF, cF) ? VF(FF, cF, KF) : "zombie" !== sF && tF(FF, cF, KF, QF(FF, cF), IF))
```

#### 2794. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24418` → after: `L24216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24216) · [Before (L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24418)

```diff
-       return ss.uH.getState(ds.e_, "animator")
+       return FF.dD.getState(cF.TE, "animator")
```

#### 2795. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24424` → after: `L24222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24222) · [Before (L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24424)

```diff
-       const Bs = ss.uH.vJs(ds.e_),
+       const sF = FF.dD.tsF(cF.TE),
```

#### 2796. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24428-L24429` → after: `L24226-L24227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24226-L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24226-L24227) · [Before (L24428-L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24428-L24429)

```diff
-         Ns = ds.e_ === ss.I5 ? Xs.b.getPlayerFacingPitch(ss) : Bs.cameraPitch,
-         Ks = null === (fs = ss.uH.jBs(ds.e_)) || void 0 === fs ? void 0 : fs.YH,
+         GF = cF.TE === FF.lN ? iF.e.getPlayerFacingPitch(FF) : sF.cameraPitch,
+         kF = null === (KF = FF.dD.msF(cF.TE)) || void 0 === KF ? void 0 : KF.pD,
```

#### 2797. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24431` → after: `L24229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24229) · [Before (L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24431)

```diff
-         Fs = (0, Es.c)(ss, ds.e_),
+         BF = (0, oF.b)(FF, cF.TE),
```

#### 2798. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24433` → after: `L24231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24231) · [Before (L24433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24433)

```diff
-         Hs = (0, rs.getRigController)(ss, ds.e_),
+         CF = (0, bF.getRigController)(FF, cF.TE),
```

#### 2799. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24461` → after: `L24259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24259) · [Before (L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24461)

```diff
-         Es = Xs ? ss.uH.getState(ds.e_, "updateWalkingState").walkingAngle : 0;
+         oF = iF ? FF.dD.getState(cF.TE, "updateWalkingState").walkingAngle : 0;
```

#### 2800. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24474` → after: `L24272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24272) · [Before (L24474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24474)

```diff
-       return (0, rs.rigHasAction)(ss, ds.e_, fs.n)
+       return (0, bF.rigHasAction)(FF, cF.TE, KF.u)
```

#### 2801. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24478` → after: `L24276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24276) · [Before (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24478)

```diff
-       (!ds.consumedNetworkArmSwing || xs.armSwinging && !(0, rs.rigActionPlaying)(ss, ds.e_, fs.n)) && (0, rs.playRigAction)(ss, ds.e_, fs.n), ds.consumedNetworkArmSwing = !0, ds._queuedSwing = !1
+       (!cF.consumedNetworkArmSwing || IF.armSwinging && !(0, bF.rigActionPlaying)(FF, cF.TE, KF.u)) && (0, bF.playRigAction)(FF, cF.TE, KF.u), cF.consumedNetworkArmSwing = !0, cF._queuedSwing = !1
```

#### 2802. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24483` → after: `L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24281) · [Before (L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24483)

```diff
-       const Xs = ss.Zk,
+       const iF = FF.UH,
```

#### 2803. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24486` → after: `L24284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24284) · [Before (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24486)

```diff
-           uJ: Es
+           iF: oF
```

#### 2804. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24488` → after: `L24286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24286) · [Before (L24488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24488)

```diff
-       xs.armSwinging || !ds.consumedNetworkArmSwing ? (ds.consumedNetworkArmSwing = !0, rs >= Es ? (Gs = Bs / Es, ds._queuedSwing = !1) : rs >= .65 * Es && !ds._queuedSwing && (ds._queuedSwing = !0)) : ds._queuedSwing && rs >= Es && (Gs = Math.min(Bs, rs - Es) / Es, ds._queuedSwi … [truncated]
+       IF.armSwinging || !cF.consumedNetworkArmSwing ? (cF.consumedNetworkArmSwing = !0, bF >= oF ? (AF = sF / oF, cF._queuedSwing = !1) : bF >= .65 * oF && !cF._queuedSwing && (cF._queuedSwing = !0)) : cF._queuedSwing && bF >= oF && (AF = Math.min(sF, bF - oF) / oF, cF._queuedSwi … [truncated]
```

#### 2805. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24502-L24503` → after: `L24300-L24301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24300-L24301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24300-L24301) · [Before (L24502-L24503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24502-L24503)

```diff
-       const xs = ss.uH.vJs(ds.e_),
-         fs = ds.e_ === ss.I5 ? Xs.b.getPlayerFacingPitch(ss) : xs.cameraPitch,
+       const IF = FF.dD.tsF(cF.TE),
+         KF = cF.TE === FF.lN ? iF.e.getPlayerFacingPitch(FF) : IF.cameraPitch,
```

#### 2806. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24511` → after: `L24309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24309) · [Before (L24511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24511)

```diff
-       } = ss.uH.getState(ds.e_, "updateWalkingState"), Bs = ws(ss, ds);
+       } = FF.dD.getState(cF.TE, "updateWalkingState"), sF = QF(FF, cF);
```

#### 2807. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24522-L24524` → after: `L24320-L24322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24320-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24320-L24322) · [Before (L24522-L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24522-L24524)

```diff
-     const cs = (0, Gs.e)({
-       uJ: 250,
-       eJ: {
+     const LF = (0, AF.d)({
+       iF: 250,
+       oF: {
```

#### 2808. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24529` → after: `L24327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24327) · [Before (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24529)

```diff
-               bJ: "catmull-rom-spline",
+               kF: "catmull-rom-spline",
```

#### 2809. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24535` → after: `L24333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24333) · [Before (L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24535)

```diff
-               bJ: "catmull-rom-spline",
+               kF: "catmull-rom-spline",
```

#### 2810. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24541` → after: `L24339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24339) · [Before (L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24541)

```diff
-               bJ: "catmull-rom-spline",
+               kF: "catmull-rom-spline",
```

#### 2811. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24547` → after: `L24345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24345) · [Before (L24547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24547)

```diff
-               bJ: "catmull-rom-spline",
+               kF: "catmull-rom-spline",
```

#### 2812. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24553` → after: `L24351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24351) · [Before (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24553)

```diff
-               bJ: "catmull-rom-spline",
+               kF: "catmull-rom-spline",
```

#### 2813. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24561` → after: `L24359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24359) · [Before (L24561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24561)

```diff
-   42250: (ss, ds, xs) => {
+   41951: (FF, cF, IF) => {
```

#### 2814. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24565` → after: `L24363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24363) · [Before (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24565)

```diff
-     var fs = xs(2807);
+     var KF = IF(2707);
```

#### 2815. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24577` → after: `L24375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24375) · [Before (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24577)

```diff
-         pH: function(ss, xs) {
+         PD: function(FF, IF) {
```

#### 2816. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24586-L24587` → after: `L24384-L24385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24384-L24385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24384-L24385) · [Before (L24586-L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24586-L24587)

```diff
-         const xs = ss.uH.JR(ds.e_),
-           Bs = (0, fs.d)().Yjs(xs[0], xs[1], xs[2]);
+         const IF = FF.dD.VV(cF.TE),
+           sF = (0, KF.d)().bFF(IF[0], IF[1], IF[2]);
```

#### 2817. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24592` → after: `L24390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24390) · [Before (L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24592)

```diff
-   42129: (ss, ds, xs) => {
+   41849: (FF, cF, IF) => {
```

#### 2818. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24597-L24604` → after: `L24395-L24402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24395-L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24395-L24402) · [Before (L24597-L24604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24597-L24604)

```diff
-     var fs = xs(40387),
-       Bs = xs(39501),
-       Gs = xs(40271),
-       Ys = xs(41142),
-       Xs = xs(40546);
-     const rs = Gs.kK.Up(),
-       Es = new Gs.kK(0, -.5, .5),
-       qs = new Gs.kK(.16, .01, .1).scaleInPlace(1.4),
+     var KF = IF(40175),
+       sF = IF(39357),
+       AF = IF(40068),
+       uF = IF(40889),
+       iF = IF(40360);
+     const bF = AF.vY.Up(),
+       oF = new AF.vY(0, -.5, .5),
+       rF = new AF.vY(.16, .01, .1).scaleInPlace(1.4),
```

#### 2819. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24631-L24633` → after: `L24429-L24431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24429-L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24429-L24431) · [Before (L24631-L24633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24631-L24633)

```diff
-         pH: function(ds, xs) {
-           if (xs._targetEId = (0, Bs.c)(xs.lineToEId), !ss.uH.gjs(xs.e_)) return console.warn(`Skipping line from entity ${xs.e_}, which has no position`), void ss.uH.S_(xs.e_, "lineToEntity");
-           xs._thisPos = Gs.kK.Zero(), xs._targetPos = Gs.kK.Zero(), xs._forward = Gs.kK.Zero(), xs._right = Gs.kK.Zero(), xs._up = Gs.kK.Zero(), xs._quat = Gs.Quaternion.Zero(), xs._displacement = Gs.kK.Zero(), xs._cameraOffset = Gs.kK.Zero(), xs._initialCameraOffset = Gs.kK.Zero … [truncated]
+         PD: function(cF, IF) {
+           if (IF._targetEId = (0, sF.b)(IF.lineToEId), !FF.dD.fFF(IF.TE)) return console.warn(`Skipping line from entity ${IF.TE}, which has no position`), void FF.dD.yE(IF.TE, "lineToEntity");
+           IF._thisPos = AF.vY.Zero(), IF._targetPos = AF.vY.Zero(), IF._forward = AF.vY.Zero(), IF._right = AF.vY.Zero(), IF._up = AF.vY.Zero(), IF._quat = AF.Quaternion.Zero(), IF._displacement = AF.vY.Zero(), IF._cameraOffset = AF.vY.Zero(), IF._initialCameraOffset = AF.vY.Zero … [truncated]
```

#### 2820. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24644` → after: `L24442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24442) · [Before (L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24644)

```diff
-           }()), xs._line.color = Ks, xs._line.jL = !1, ss.CE.xL(xs._line)
+           }()), IF._line.color = kF, IF._line.rB = !1, FF.UG.kB(IF._line)
```

#### 2821. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24646` → after: `L24444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24444) · [Before (L24646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24646)

```diff
-         rD: function(ss, ds) {
+         jU: function(FF, cF) {
```

#### 2822. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24649` → after: `L24447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24447) · [Before (L24649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24649)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 2823. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24656-L24659` → after: `L24454-L24457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24454-L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24454-L24457) · [Before (L24656-L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24656-L24659)

```diff
-       const xs = ss.uH.gjs(ds._targetEId);
-       if (!xs) return ds._line.dW(!1), void(ds._enabled = null);
-       const fs = ds._thisPos.NE(ss.uH.gjs(ds.e_).Pjs);
-       (0, Xs.s)(ds._line, fs.x, fs.y, fs.z);
+       const IF = FF.dD.fFF(cF._targetEId);
+       if (!IF) return cF._line.pR(!1), void(cF._enabled = null);
+       const KF = cF._thisPos.JG(FF.dD.fFF(cF.TE).ZFF);
+       (0, iF.r)(cF._line, KF.x, KF.y, KF.z);
```

#### 2824. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24663-L24665` → after: `L24461-L24463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24461-L24463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24461-L24463) · [Before (L24663-L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24663-L24665)

```diff
-               Ys = ss.uH.fBs(ds._targetEId);
-             if (!Ys) return Bs.NE(fs.Pjs), ps.NON_HUMANOID;
-             const Xs = ss.CE.B_,
+               uF = FF.dD.jsF(cF._targetEId);
+             if (!uF) return sF.JG(KF.ZFF), VF.NON_HUMANOID;
+             const iF = FF.UG.Jw,
```

#### 2825. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24667` → after: `L24465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24465) · [Before (L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24667)

```diff
-                 Y_: rs
+                 Xw: bF
```

#### 2826. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24672` → after: `L24470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24470) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24672)

```diff
-               return Gs.kK.TransformCoordinatesToRef(Es, ss, Bs), ps.THIRD_PERSON_HUMANOID
+               return AF.vY.TransformCoordinatesToRef(oF, FF, sF), VF.THIRD_PERSON_HUMANOID
```

#### 2827. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24674-L24677` → after: `L24472-L24475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24472-L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24472-L24475) · [Before (L24674-L24677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24674-L24677)

```diff
-             if (ds._targetEId !== ss.I5) return Bs.NE(fs.Pjs), Bs.y += .8, ps.THIRD_PERSON_HUMANOID;
-             const Ks = ss.camera.pitch + ss.camera.iL[0],
-               ws = ss.camera.heading + ss.camera.iL[1],
-               Ls = ss.camera.gE + ss.camera.iL[2];
+             if (cF._targetEId !== FF.lN) return sF.JG(KF.ZFF), sF.y += .8, VF.THIRD_PERSON_HUMANOID;
+             const kF = FF.camera.pitch + FF.camera.LB[0],
+               QF = FF.camera.heading + FF.camera.LB[1],
+               YF = FF.camera.CG + FF.camera.LB[2];
```

#### 2828. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24679` → after: `L24477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24477) · [Before (L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24679)

```diff
-             const Vs = ss.uH.gjs(ss.camera.pjs).Pjs;
+             const zF = FF.dD.fFF(FF.camera.RFF).ZFF;
```

#### 2829. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24683` → after: `L24481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24481) · [Before (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24683)

```diff
-           ds._targetPos.subtractToRef(xs, ds._displacement), null === ds._enabled ? Bs === ps.FIRST_PERSON_HUMANOID ? (ds._initialCameraOffset.Xk(ds._cameraOffset), ds._enabled = !1, ds._line.dW(!1)) : (ds._enabled = !0, ds._line.dW(!0)) : !1 !== ds._enabled || Bs === ps.FIRST_PE … [truncated]
+           cF._targetPos.subtractToRef(IF, cF._displacement), null === cF._enabled ? sF === VF.FIRST_PERSON_HUMANOID ? (cF._initialCameraOffset.vy(cF._cameraOffset), cF._enabled = !1, cF._line.pR(!1)) : (cF._enabled = !0, cF._line.pR(!0)) : !1 !== cF._enabled || sF === VF.FIRST_PE … [truncated]
```

#### 2830. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24688-L24689` → after: `L24486-L24487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24486-L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24486-L24487) · [Before (L24688-L24689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24688-L24689)

```diff
-         Fs = Gs.kK.CrossToRef(rs, Ks, ds._right).normalizeToRef(ds._right),
-         is = Gs.kK.CrossToRef(Ks, Fs, ds._up),
+         BF = AF.vY.CrossToRef(bF, kF, cF._right).normalizeToRef(cF._right),
+         JF = AF.vY.CrossToRef(kF, BF, cF._up),
```

#### 2831. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24691` → after: `L24489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24489) · [Before (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24691)

```diff
-       (0, Xs.w)(ds._line, Os.x, Os.y, Os.z, Os.w);
+       (0, iF.t)(cF._line, SF.x, SF.y, SF.z, SF.w);
```

#### 2832. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24693` → after: `L24491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24491) · [Before (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24693)

```diff
-       ds._line.yE.set(1, us, Ys)
+       cF._line.HG.set(1, tF, uF)
```

#### 2833. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24699` → after: `L24497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24497) · [Before (L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24699)

```diff
-   42252: (ss, ds, xs) => {
+   41956: (FF, cF, IF) => {
```

#### 2834. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24704-L24706` → after: `L24502-L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24502-L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24502-L24504) · [Before (L24704-L24706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24704-L24706)

```diff
-     var fs = xs(2793),
-       Bs = xs(39551),
-       Gs = xs(467),
+     var KF = IF(2694),
+       sF = IF(39411),
+       AF = IF(462),
```

#### 2835. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24708-L24716` → after: `L24506-L24514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24506-L24514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24506-L24514) · [Before (L24708-L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24708-L24716)

```diff
-       Xs = xs(19),
-       rs = xs(2396),
-       Es = xs(2304),
-       qs = xs(8215),
-       Ns = xs(16),
-       Ks = xs(1183),
-       ws = xs(2807),
-       Ls = xs(439),
-       Vs = xs(456);
+       iF = IF(34),
+       bF = IF(2331),
+       oF = IF(2240),
+       rF = IF(8275),
+       GF = IF(26),
+       kF = IF(1186),
+       QF = IF(2707),
+       YF = IF(432),
+       zF = IF(450);
```

#### 2836. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24723` → after: `L24521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24521) · [Before (L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24723)

```diff
-       return (0, Ks.G)((0, Ks.p)(Ns.c.get("clientEscMenuOptions")))
+       return (0, kF.A)((0, kF.p)(GF.c.get("clientEscMenuOptions")))
```

#### 2837. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24728-L24729` → after: `L24526-L24527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24526-L24527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24526-L24527) · [Before (L24728-L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24728-L24729)

```diff
-       rs.c.subscribe("movementBasedFovScale", (ss => {
-         ds = "number" === typeof ss && isFinite(ss) ? ss : 1
+       bF.b.subscribe("movementBasedFovScale", (FF => {
+         cF = "number" === typeof FF && isFinite(FF) ? FF : 1
```

#### 2838. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24733` → after: `L24531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24531) · [Before (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24733)

```diff
-       const xs = (ds, xs, fs) => ss.mE.Bjs(ds, xs, fs);
+       const IF = (cF, IF, KF) => FF.NG.uFF(cF, IF, KF);
```

#### 2839. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24736` → after: `L24534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24534) · [Before (L24736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24736)

```diff
-         const ds = Math.min((0, ws.d)().getEyeCappingBodyHeight(ss.I5), function() {
+         const cF = Math.min((0, QF.d)().getEyeCappingBodyHeight(FF.lN), function() {
```

#### 2840. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24738-L24739` → after: `L24536-L24537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24536-L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24536-L24537) · [Before (L24738-L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24738-L24739)

```diff
-           const fs = ss.I5,
-             Bs = null === (ds = ss.uH.vJs(fs)) || void 0 === ds ? void 0 : ds.ridingVehicleEId;
+           const KF = FF.lN,
+             sF = null === (cF = FF.dD.tsF(KF)) || void 0 === cF ? void 0 : cF.ridingVehicleEId;
```

#### 2841. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24741-L24745` → after: `L24539-L24543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24539-L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24539-L24543) · [Before (L24741-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24741-L24745)

```diff
-           const Gs = ss.uH.gjs(fs).Pjs,
-             Xs = ss.uH.wBs(ss.camera.pjs);
-           null !== Xs && void 0 !== Xs && Xs.pBs ? Xs.pBs(Os, !0, ps) : Ys().set(Os, 0, 0, 0), Number.isFinite(Os[0]) && Number.isFinite(Os[2]) || Ys().set(Os, 0, 0, 0);
-           const rs = ss.fN;
-           return (0, Ks.C)(Gs[0] + rs[0] + Os[0], Gs[1] + rs[1], Gs[2] + rs[2] + Os[2], (0, ws.d)().getLifeformEyeHeight(fs), xs)
+           const AF = FF.dD.fFF(KF).ZFF,
+             iF = FF.dD.sAF(FF.camera.RFF);
+           null !== iF && void 0 !== iF && iF.kAF ? iF.kAF(SF, !0, VF) : uF().set(SF, 0, 0, 0), Number.isFinite(SF[0]) && Number.isFinite(SF[2]) || uF().set(SF, 0, 0, 0);
+           const bF = FF.rQ;
+           return (0, kF.x)(AF[0] + bF[0] + SF[0], AF[1] + bF[1], AF[2] + bF[2] + SF[2], (0, QF.d)().getLifeformEyeHeight(KF), IF)
```

#### 2842. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24748-L24749` → after: `L24546-L24547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24546-L24547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24546-L24547) · [Before (L24748-L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24748-L24749)

```diff
-         const fs = ss.CE.Lds();
-         return (0, Ks.u)(ds, fs.near, fs.fov, (0, Ks.s)(ss.CE.engine))
+         const KF = FF.UG.rcF();
+         return (0, kF.t)(cF, KF.near, KF.fov, (0, kF.q)(FF.UG.engine))
```

#### 2843. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24751-L24753` → after: `L24549-L24551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24549-L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24549-L24551) · [Before (L24751-L24753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24751-L24753)

```diff
-       return Xs.k.subscribe(`entityScale|${ss.I5}`, (function() {
-         const ds = ss.uH.wBs(ss.camera.pjs);
-         ds && ((0, ws.d)().removeFromEyeHeightCache(ss.I5), ds.offset[1] = Math.min((0, ws.d)().getLifeformEyeHeight(ss.I5), Gs()))
+       return iF.k.subscribe(`entityScale|${FF.lN}`, (function() {
+         const cF = FF.dD.sAF(FF.camera.RFF);
+         cF && ((0, QF.d)().removeFromEyeHeightCache(FF.lN), cF.offset[1] = Math.min((0, QF.d)().getLifeformEyeHeight(FF.lN), AF()))
```

#### 2844. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24759` → after: `L24557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24557) · [Before (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24759)

```diff
-           fovMultiplier: new Bs.k,
+           fovMultiplier: new sF.g,
```

#### 2845. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24766` → after: `L24564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24564) · [Before (L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24766)

```diff
-         UH: function(xs, fs) {
+         lD: function(IF, KF) {
```

#### 2846. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24768-L24772` → after: `L24566-L24570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24566-L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24566-L24570) · [Before (L24768-L24772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24768-L24772)

```diff
-             const fs = ss.uH.wBs(ss.camera.pjs),
-               Xs = ss.uH.getState(Bs.e_, "movement"),
-               rs = ss.uH.qJs(Bs.e_).physicsState,
-               Os = ss.uH.Uss(Bs.e_);
-             Ys().set(Fs, Os.RL[0], rs.type === qs.p.GLIDER ? Os.RL[1] : 0, Os.RL[2]);
+             const KF = FF.dD.sAF(FF.camera.RFF),
+               iF = FF.dD.getState(sF.TE, "movement"),
+               bF = FF.dD.csF(sF.TE).physicsState,
+               SF = FF.dD.P_(sF.TE);
+             uF().set(BF, SF.TB[0], bF.type === rF.n.GLIDER ? SF.TB[1] : 0, SF.TB[2]);
```

#### 2847. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24774` → after: `L24572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24572) · [Before (L24774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24774)

```diff
-               us = 4 * (Xs._flying ? ss.oR.flySpeedMultiplier : 1);
+               tF = 4 * (iF._flying ? FF.mV.flySpeedMultiplier : 1);
```

#### 2848. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24776-L24777` → after: `L24574-L24575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24574-L24575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24574-L24575) · [Before (L24776-L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24776-L24777)

```diff
-             ps > us && (gs += Math.min(.033 * (ps - 4), .5) * ds), gs *= Bs.fovMultiplier.getTotalMultipliedVal(), Bs.zoomKeyPressed && ss.oR.canUseZoomKey && (gs *= .2), gs *= (0, Ks.p)(Ns.c.get("clientEscMenuOptions")) / 100, gs = Math.min(gs, Ks.j), Bs.movementBasedFov = Bs.mo … [truncated]
-             const es = (0, ws.d)().getLifeformEyeHeight(Bs.e_);
+             VF > tF && (RF += Math.min(.033 * (VF - 4), .5) * cF), RF *= sF.fovMultiplier.getTotalMultipliedVal(), sF.zoomKeyPressed && FF.mV.canUseZoomKey && (RF *= .2), RF *= (0, kF.p)(GF.c.get("clientEscMenuOptions")) / 100, RF = Math.min(RF, kF.j), sF.movementBasedFov = sF.mo … [truncated]
+             const pF = (0, QF.d)().getLifeformEyeHeight(sF.TE);
```

#### 2849. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24779-L24780` → after: `L24577-L24578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24577-L24578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24577-L24578) · [Before (L24779-L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24779-L24780)

```diff
-               const ds = (0, ws.d)().getIsStoodOnBlock(Bs.e_);
-               0 === ps || !1 === ds || 0 !== ss.camera.ejs ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += xs / (140 - 2 * (0, Es.g)(ps, 1, 100));
+               const cF = (0, QF.d)().getIsStoodOnBlock(sF.TE);
+               0 === VF || !1 === cF || 0 !== FF.camera.MFF ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += IF / (140 - 2 * (0, oF.e)(VF, 1, 100));
```

#### 2850. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24782` → after: `L24580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24580) · [Before (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24782)

```diff
-               this.state.bobbleValue = (0, Ls.ob)(this.state.bobbleValue, fs, .1);
+               this.state.bobbleValue = (0, YF.sb)(this.state.bobbleValue, KF, .1);
```

#### 2851. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24786-L24787` → after: `L24584-L24585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24584-L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24584-L24585) · [Before (L24786-L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24786-L24787)

```diff
-             const Rs = (0, ws.d)().hjs(Bs.e_),
-               Ss = Vs.e.clamp(Rs / 3 * .08, .04, 1);
+             const fF = (0, QF.d)().NFF(sF.TE),
+               MF = zF.d.clamp(fF / 3 * .08, .04, 1);
```

#### 2852. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24789` → after: `L24587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24587) · [Before (L24789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24789)

```diff
-               for (let ss = 0; ss < 3; ss++) fs.offset[ss] = (0, Ls.ob)(fs.offset[ss], is[ss], Ss);
+               for (let FF = 0; FF < 3; FF++) KF.offset[FF] = (0, YF.sb)(KF.offset[FF], JF[FF], MF);
```

#### 2853. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24798` → after: `L24596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24596) · [Before (L24798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24798)

```diff
-   42254: (ss, ds, xs) => {
+   41959: (FF, cF, IF) => {
```

#### 2854. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24802-L24803` → after: `L24600-L24601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24600-L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24600-L24601) · [Before (L24802-L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24802-L24803)

```diff
-     var fs = xs(6668),
-       Bs = xs(856);
+     var KF = IF(6568),
+       sF = IF(879);
```

#### 2855. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24829-L24832` → after: `L24627-L24630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24627-L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24627-L24630) · [Before (L24829-L24832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24829-L24832)

```diff
-           const Es = ss.uH.JR(ss.I5),
-             qs = ss.camera.Gds(),
-             Ns = ss.camera.fds();
-           ds[0] = Es[2], ds[1] = Es[1] + Bs.e.gV * Bs.e.playerEyeToHeightRatio, ds[2] = Es[0], ds[3] = qs[2], ds[4] = qs[1], ds[5] = qs[0], ds[6] = Ns[2], ds[7] = Ns[1], ds[8] = Ns[0];
+           const oF = FF.dD.VV(FF.lN),
+             rF = FF.camera.ccF(),
+             GF = FF.camera.WFF();
+           cF[0] = oF[2], cF[1] = oF[1] + sF.g.MJ * sF.g.playerEyeToHeightRatio, cF[2] = oF[0], cF[3] = rF[2], cF[4] = rF[1], cF[5] = rF[0], cF[6] = GF[2], cF[7] = GF[1], cF[8] = GF[0];
```

#### 2856. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24838` → after: `L24636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24636) · [Before (L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24838)

```diff
-         UH: null
+         lD: null
```

#### 2857. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24842` → after: `L24640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24640) · [Before (L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24842)

```diff
-   42262: (ss, ds, xs) => {
+   41963: (FF, cF, IF) => {
```

#### 2858. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24846` → after: `L24644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24644) · [Before (L24846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24846)

```diff
-     var fs = xs(467),
+     var KF = IF(462),
```

#### 2859. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24848-L24849` → after: `L24646-L24647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24646-L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24646-L24647) · [Before (L24848-L24849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24848-L24849)

```diff
-       Gs = xs(19),
-       Ys = xs(2396);
+       AF = IF(34),
+       uF = IF(2331);
```

#### 2860. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24866-L24867` → after: `L24664-L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24664-L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24664-L24665) · [Before (L24866-L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24866-L24867)

```diff
-         pH: function(ds, xs) {
-           xs.thisPlayerTeleportSub = Gs.k.subscribe(`otherPlayerTeleported|${ds}`, (ds => {
+         PD: function(cF, IF) {
+           IF.thisPlayerTeleportSub = AF.k.subscribe(`otherPlayerTeleported|${cF}`, (cF => {
```

#### 2861. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24871` → after: `L24669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24669) · [Before (L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24871)

```diff
-             const Bs = ss.uH.JR(ss.I5);
+             const sF = FF.dD.VV(FF.lN);
```

#### 2862. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24879` → after: `L24677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24677) · [Before (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24879)

```diff
-             const Ys = ss.uH.getState(ds, "smoothToServerPos");
+             const uF = FF.dD.getState(cF, "smoothToServerPos");
```

#### 2863. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24883` → after: `L24681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24681) · [Before (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24883)

```diff
-         rD: function(ds, xs) {
+         jU: function(cF, IF) {
```

#### 2864. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24886-L24887` → after: `L24684-L24685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24684-L24685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24684-L24685) · [Before (L24886-L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24886-L24887)

```diff
-             uH: fs
-           } = ss, Bs = fs.sBs(ds);
+             dD: KF
+           } = FF, sF = KF.hsF(cF);
```

#### 2865. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24889` → after: `L24687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24687) · [Before (L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24889)

```diff
-           const Ys = fs.getState(ds, fs.names.lE);
+           const uF = KF.getState(cF, KF.names.ZG);
```

#### 2866. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24893` → after: `L24691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24691) · [Before (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24893)

```diff
-           const fs = ss.uH.JR(ss.I5);
+           const KF = FF.dD.VV(FF.lN);
```

#### 2867. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24904` → after: `L24702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24702) · [Before (L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24904)

```diff
-             const ds = ss.uH.getState(Bs.e_, "smoothToServerPos");
+             const cF = FF.dD.getState(sF.TE, "smoothToServerPos");
```

#### 2868. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24915-L24916` → after: `L24713-L24714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24713-L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24713-L24714) · [Before (L24915-L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24915-L24916)

```diff
-         uH: fs
-       } = ss, Bs = fs.sBs(ds.e_);
+         dD: KF
+       } = FF, sF = KF.hsF(cF.TE);
```

#### 2869. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24918` → after: `L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24716) · [Before (L24918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24918)

```diff
-       const Gs = fs.getState(ds.e_, fs.names.lE);
+       const AF = KF.getState(cF.TE, KF.names.ZG);
```

#### 2870. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24934-L24935` → after: `L24732-L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24732-L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24732-L24733) · [Before (L24934-L24935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24934-L24935)

```diff
-         const Bs = null === (xs = ss.uH.vJs(ss.I5)) || void 0 === xs ? void 0 : xs.ridingVehicleEId;
-         return !!Bs && Bs === (null === (fs = ss.uH.vJs(ds.e_)) || void 0 === fs ? void 0 : fs.ridingVehicleEId)
+         const sF = null === (IF = FF.dD.tsF(FF.lN)) || void 0 === IF ? void 0 : IF.ridingVehicleEId;
+         return !!sF && sF === (null === (KF = FF.dD.tsF(cF.TE)) || void 0 === KF ? void 0 : KF.ridingVehicleEId)
```

#### 2871. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24937` → after: `L24735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24735) · [Before (L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24937)

```diff
-         const ds = Ys.c.get("gameCamera");
+         const cF = uF.b.get("gameCamera");
```

#### 2872. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24939` → after: `L24737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24737) · [Before (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24939)

```diff
-       }(ds.e_)
+       }(cF.TE)
```

#### 2873. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24950` → after: `L24748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24748) · [Before (L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24950)

```diff
-   42268: (ss, ds, xs) => {
+   41965: (FF, cF, IF) => {
```

#### 2874. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24956` → after: `L24754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24754) · [Before (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24956)

```diff
-     var fs = xs(467),
+     var KF = IF(462),
```

#### 2875. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24958-L24963` → after: `L24756-L24761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24756-L24761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24756-L24761) · [Before (L24958-L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24958-L24963)

```diff
-       Gs = xs(39488),
-       Ys = xs(39486),
-       Xs = xs(11351),
-       rs = xs(2807),
-       Es = xs(41235),
-       qs = xs(41315);
+       AF = IF(39344),
+       uF = IF(39339),
+       iF = IF(11284),
+       bF = IF(2707),
+       oF = IF(40970),
+       rF = IF(41042);
```

#### 2876. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24976` → after: `L24774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24774) · [Before (L24976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24976)

```diff
-         pH: (ss, ds) => {
+         PD: (FF, cF) => {
```

#### 2877. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24979` → after: `L24777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24777) · [Before (L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24979)

```diff
-         rD: null,
+         jU: null,
```

#### 2878. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24983-L24984` → after: `L24781-L24782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24781-L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24781-L24782) · [Before (L24983-L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24983-L24984)

```diff
-             if (!ss.uH.sBs(rs.e_).isAlive) continue;
-             const ds = ss.uH.qJs(rs.e_);
+             if (!FF.dD.hsF(bF.TE).isAlive) continue;
+             const cF = FF.dD.csF(bF.TE);
```

#### 2879. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24987-L24989` → after: `L24785-L24787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24785-L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24785-L24787) · [Before (L24987-L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24987-L24989)

```diff
-             if (ss.bloxd.getResolvedPhysicsSettings(rs.e_, xs).disableFootstepSounds) continue;
-             const Ks = ss.uH.JR(rs.e_);
-             let Ls = fs.kF(Math.floor(Ks[0]), Math.ceil(Ks[1]) - 1, Math.floor(Ks[2]));
+             if (FF.bloxd.getResolvedPhysicsSettings(bF.TE, IF).disableFootstepSounds) continue;
+             const kF = FF.dD.VV(bF.TE);
+             let YF = KF.kS(Math.floor(kF[0]), Math.ceil(kF[1]) - 1, Math.floor(kF[2]));
```

#### 2880. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L24994` → after: `L24792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR24792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/119.js#L24792) · [Before (L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/119.js#L24994)

```diff
-             const Vs = Bs().FX(rs.lastPos, Ks);
+             const zF = sF().wr(bF.lastPos, kF);
```
