# Changed — Bundle Modifications Report (Part 059 / 167)

- **Updated at**: `2026-12-10T19:50 JST`
- **Part**: `59 / 167` (**436** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 058](part-058.md) · [Part 060 →](part-060.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (8wx45.6e265ffb → hvkwon.28d2233f · continued)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (720 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 591. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3525-L3534` → after: `L3547-L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3547-L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3547-L3561) · [Before (L3525-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3525-L3534)

```diff
-             }(99), tt[lp[1]].encode = function(tt) {
-               var ht, Lt, Rt, bt, Ut = pt(tt);
-               for (Wp(ht = Ut.length, Lt = -lp[2], Rt = void 0, bt = ""); ++Lt < ht;) Wp(Rt = Ut[Lt], bt += At(Rt));
-               return bt
-             }, tt[lp[1]].decode = function(...ht) {
-               for (Wp(ht[lp[12]] = lp[2], tt[-lp[72]] = pt(ht[lp[1]]), tt[lp[71]] = tt[-lp[72]].length, tt[-lp[69]] = lp[1], ht[lp[6]] = [], ht[lp[79]] = lp[18]);
-                 (ht[lp[79]] = Ut()) !== lp[39];) ht[lp[6]].push(ht[lp[79]]);
-               return function(pt) {
-                 var ht, Lt, Rt, At = pt.length;
-                 for (Wp(ht = -lp[2], Lt = void 0, Rt = ""); ++ht < At;)(Lt = pt[ht]) > 65535 && Wp(Lt -= lp[52], Rt += tt[-lp[53]](Lt >>> lp[54] & lp[51] | lp[55]), Lt = lp[56] | Lt & lp[51]), Rt += tt[-lp[53]](Lt);
+             }
+ 
+             function eN(...NN) {
+               if (NN[sn[12]] = sn[2], !NN[sn[1]]) return -sn[2];
+               const nN = eN(NN[sn[1]].left),
+                 tN = eN(NN[sn[1]].right),
+                 ON = Math.abs(nN - tN);
+               if (nN === 1 / 0 || tN === 1 / 0 || ON > sn[2]) return 1 / 0;
+               return Math.max(nN, tN) + sn[2]
+             }
+             NN[sn[12]] = sn[1], window[nN(122) + nN(123) + nN(124) + "_"] = {
+               buildCharacterMap: function(...NN) {
+                 NN[sn[12]] = sn[2];
+                 const nN = {};
+                 for (let eN of NN[sn[1]].replace(/[^w]/g, "").toLowerCase()) nN[eN] = nN[eN] + sn[2] || sn[2];
```

#### 592. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3536-L3538` → after: `L3563-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3563-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3563-L3577) · [Before (L3536-L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3536-L3538)

```diff
-               }(ht[lp[6]])
-             })
-           }(typeof exports === Lt(lp[102]) + Lt(101) ? this.utf8 = {} : exports)
+               },
+               isAnagrams: function(NN, nN) {
+                 const eN = buildCharMap(NN),
+                   tN = buildCharMap(nN);
+                 for (let ON in eN)
+                   if (eN[ON] !== tN[ON]) return sn[80];
+                 return Object.keys(eN).length !== Object.keys(tN).length ? sn[80] : sn[88]
+               },
+               isBalanced: function(NN) {
+                 return eN(NN) !== 1 / 0
+               },
+               getHeightBalanced: eN
+             }
+           }
+           nN(121) + "v" in Mn && VN(), fn = sn[1]
```

#### 593. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3568-L3572` → after: `L3581-L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3581-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3581-L3585) · [Before (L3568-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3568-L3572)

```diff
-       if ((arguments[Xp(103)] > lp[2] && arguments[lp[2]] !== lp[18] ? arguments[lp[2]] : lp[39]) && (0, Vt[lp[48]])(tt)) {
-         function ht(...tt) {
-           for (Wp(tt[lp[12]] = lp[2], tt[-lp[90]] = 'C4zu>|:{P308~&+rtpeUR7Tjx$_G<,9b6va%J)cs#IBhi2K}XqEMYZy?oDk5df1*AVw`=^/Q!@L(gNW.mF;]HS[Oln"', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[lp[35]] = tt[lp[19]].length, tt[lp[14]] = [], tt[lp[8]] = lp[1], tt[lp[92]] = lp[1], tt[lp[91 … [truncated]
-             if (tt[lp[30]] = tt[-lp[90]].indexOf(tt[lp[19]][tt[lp[89]]]), tt[lp[30]] !== -lp[2])
-               if (tt[lp[91]] < lp[1]) tt[lp[91]] = tt[lp[30]];
+       function nN(...NN) {
+         return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = function(...NN) {
+           for (Dn(NN[sn[12]] = sn[2], NN[-sn[83]] = '$ce3:gkf_)v8@N"bP`~KHuA}i51<UE/*=DX#ClFT?09O|S+at&6yBmL7,>%{MYdoh;Z!rQ^pG4[(xJ]RIVwzq2.Wsnj', NN[sn[81]] = "" + (NN[sn[1]] || ""), NN[sn[4]] = NN[sn[81]].length, NN[sn[10]] = [], NN[-sn[54]] = sn[1], NN[sn[45]] = sn[1], NN[-sn[ … [truncated]
+             if (NN[sn[5]] = NN[-sn[83]].indexOf(NN[sn[81]][NN[sn[82]]]), NN[sn[5]] !== -sn[2])
+               if (NN[-sn[84]] < sn[1]) NN[-sn[84]] = NN[sn[5]];
```

#### 594. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3574` → after: `L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3587) · [Before (L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3574)

```diff
-                 Wp(tt[lp[91]] += tt[lp[30]] * lp[29], tt[lp[8]] |= tt[lp[91]] << tt[lp[92]], tt[lp[92]] += (tt[lp[91]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
+                 Dn(NN[-sn[84]] += NN[sn[5]] * sn[32], NN[-sn[54]] |= NN[-sn[84]] << NN[sn[45]], NN[sn[45]] += (NN[-sn[84]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
```

#### 595. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3576-L3580` → after: `L3589-L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3589-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3589-L3596) · [Before (L3576-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3576-L3580)

```diff
-                   Wp(tt[lp[14]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[lp[92]] -= lp[3])
-                 } while (tt[lp[92]] > lp[22]);
-                 tt[lp[91]] = -lp[2]
-               } return tt[lp[91]] > -lp[2] && tt[lp[14]].push((tt[lp[8]] | tt[lp[91]] << tt[lp[92]]) & lp[11]), sp(tt[lp[14]])
-         }
+                   Dn(NN[sn[10]].push(NN[-sn[54]] & sn[11]), NN[-sn[54]] >>= sn[3], NN[sn[45]] -= sn[3])
+                 } while (NN[sn[45]] > sn[7]);
+                 NN[-sn[84]] = -sn[2]
+               } return NN[-sn[84]] > -sn[2] && NN[sn[10]].push((NN[-sn[54]] | NN[-sn[84]] << NN[sn[45]]) & sn[11]), yn(NN[sn[10]])
+         }(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
+       }
+       if (nN(125) in Mn && function() {
+           var NN, nN, eN;
```

#### 596. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3582-L3584` → after: `L3598-L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3598-L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3598-L3609) · [Before (L3582-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3582-L3584)

```diff
-         function Lt(...tt) {
-           return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = ht(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
-         }
+           function tN(...NN) {
+             for (Dn(NN[sn[12]] = sn[2], NN[sn[14]] = '%PAbKh*/@p8SluT6!YmtRB"`qf,rjNZ9)+oIOsnMXv;7[CL5:WJyx0~}&|{wa$?Qci2]geG(DzFkH_^#>d<.4=13EVU', NN[-sn[72]] = "" + (NN[sn[1]] || ""), NN[sn[4]] = NN[-sn[72]].length, NN[sn[85]] = [], NN[sn[39]] = sn[1], NN[sn[65]] = sn[1], NN[-s … [truncated]
+               if (NN[sn[5]] = NN[sn[14]].indexOf(NN[-sn[72]][NN[sn[42]]]), NN[sn[5]] !== -sn[2])
+                 if (NN[-sn[86]] < sn[1]) NN[-sn[86]] = NN[sn[5]];
+                 else {
+                   Dn(NN[-sn[86]] += NN[sn[5]] * sn[32], NN[sn[39]] |= NN[-sn[86]] << NN[sn[65]], NN[sn[65]] += (NN[-sn[86]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
+                   do {
+                     Dn(NN[sn[85]].push(NN[sn[39]] & sn[11]), NN[sn[39]] >>= sn[3], NN[sn[65]] -= sn[3])
+                   } while (NN[sn[65]] > sn[7]);
+                   NN[-sn[86]] = -sn[2]
+                 } return NN[-sn[86]] > -sn[2] && NN[sn[85]].push((NN[sn[39]] | NN[-sn[86]] << NN[sn[65]]) & sn[11]), yn(NN[sn[85]])
+           }
```

#### 597. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3586-L3611` → after: `L3611-L3612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3611-L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3611-L3612) · [Before (L3586-L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3586-L3611)

```diff
-         function Rt() {
-           module.exports = async (tt = () => {
-             throw new Error(Lt(105))
-           }) => {
-             const pt = new Set(process.argv.slice(lp[19]));
-             if (!pt.has(Lt(106))) {
-               if (pt.size !== lp[2]) return lp[39];
-               if (!pt.has("-v")) return lp[39]
-             }
-             return await (async () => {
-               function pt(...tt) {
-                 return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = function(...tt) {
-                   for (Wp(tt[lp[12]] = lp[2], tt[lp[2]] = 'c0Ds<%Clk]{a37`(=)_@O|Z.PKw#inu2$?>W}!;I+XBdY569E:jAF8L[rx",GSJTy1H/mV4b^ghvote*Rq~MN&fQzpU', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[lp[93]] = tt[lp[19]].length, tt[lp[10]] = [], tt[lp[8]] = lp[1], tt[lp[48]] = lp[1], tt … [truncated]
-                     if (tt[lp[94]] = tt[lp[2]].indexOf(tt[lp[19]][tt[lp[3]]]), tt[lp[94]] !== -lp[2])
-                       if (tt[lp[37]] < lp[1]) tt[lp[37]] = tt[lp[94]];
-                       else {
- ... (10 more removed lines; see GitHub link above)
+           function ON(...NN) {
+             return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = tN(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
```

#### 598. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3614-L3630` → after: `L3636-L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3636-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3636-L3639) · [Before (L3614-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3614-L3630)

```diff
-         return void(Lt(104) in dp && Rt())
-       }
-       const pt = window[Xp(lp[44])];
-       if (typeof pt !== function(...tt) {
-           return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = function(...tt) {
-             for (Wp(tt[lp[12]] = lp[2], tt[lp[15]] = '1MomQLJZIH4}<:dT~7?xvNa6,03(jU^XOsR.C8u|@pY;=[5fByctn]D%Ar9#PG2e$/*`wESKi+h_ql!kWF>&{)"gVbz', tt[-lp[70]] = "" + (tt[lp[1]] || ""), tt[-lp[80]] = tt[-lp[70]].length, tt[lp[88]] = [], tt[lp[65]] = lp[1], tt[lp[48]] = lp[1], tt[ … [truncated]
-               if (tt[lp[6]] = tt[lp[15]].indexOf(tt[-lp[70]][tt[lp[26]]]), tt[lp[6]] !== -lp[2])
-                 if (tt[lp[37]] < lp[1]) tt[lp[37]] = tt[lp[6]];
-                 else {
-                   Wp(tt[lp[37]] += tt[lp[6]] * lp[29], tt[lp[65]] |= tt[lp[37]] << tt[lp[48]], tt[lp[48]] += (tt[lp[37]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
-                   do {
-                     Wp(tt[lp[88]].push(tt[lp[65]] & lp[11]), tt[lp[65]] >>= lp[3], tt[lp[48]] -= lp[3])
-                   } while (tt[lp[48]] > lp[22]);
-                   tt[lp[37]] = -lp[2]
-                 } return tt[lp[37]] > -lp[2] && tt[lp[88]].push((tt[lp[65]] | tt[lp[37]] << tt[lp[48]]) & lp[11]), sp(tt[lp[88]])
-           }(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
- ... (1 more removed lines; see GitHub link above)
+         return void(nN(sn[41]) + "A" in Mn && tN())
+       }
+       const eN = window[nN(142)];
+       if (typeof eN !== nN(143) + "on" || NN instanceof eN || (0, IN.y)(NN)) {
```

#### 599. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3632-L3634` → after: `L3641-L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3641-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3641-L3643) · [Before (L3632-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3632-L3634)

```diff
-           for (Wp(tt[lp[12]] = lp[2], tt[-lp[59]] = 'N5SEXmsjRhq}PrA3{(#@DB$e;0p6aoJgVUY7T*~Z|H1f?IC=`"K&WM+:t%G./c,!Fx9bLd^n8u)vOw>_4Qy[iz]2kl<', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[lp[35]] = tt[lp[19]].length, tt[lp[10]] = [], tt[lp[8]] = lp[1], tt[lp[9]] = lp[1], tt[lp[22] … [truncated]
-             if (tt[lp[28]] = tt[-lp[59]].indexOf(tt[lp[19]][tt[lp[3]]]), tt[lp[28]] !== -lp[2])
-               if (tt[lp[22]] < lp[1]) tt[lp[22]] = tt[lp[28]];
+           for (Dn(NN[sn[12]] = sn[2], NN[sn[14]] = '4QHnVtWljXrCobKfScUZpPYkGRdFgiqLBIJMDEha|9N?e5sO10~m%A(8^+T!]7x=*u)&:z{3/}v[,y$;_<`#62@w>".', NN[sn[0]] = "" + (NN[sn[1]] || ""), NN[sn[4]] = NN[sn[0]].length, NN[sn[10]] = [], NN[sn[15]] = sn[1], NN[sn[22]] = sn[1], NN[-sn[32]] … [truncated]
+             if (NN[sn[5]] = NN[sn[14]].indexOf(NN[sn[0]][NN[sn[42]]]), NN[sn[5]] !== -sn[2])
+               if (NN[-sn[32]] < sn[1]) NN[-sn[32]] = NN[sn[5]];
```

#### 600. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3636` → after: `L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3645) · [Before (L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3636)

```diff
-                 Wp(tt[lp[22]] += tt[lp[28]] * lp[29], tt[lp[8]] |= tt[lp[22]] << tt[lp[9]], tt[lp[9]] += (tt[lp[22]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
+                 Dn(NN[-sn[32]] += NN[sn[5]] * sn[32], NN[sn[15]] |= NN[-sn[32]] << NN[sn[22]], NN[sn[22]] += (NN[-sn[32]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
```

#### 601. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3638-L3641` → after: `L3647-L3650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3647-L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3647-L3650) · [Before (L3638-L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3638-L3641)

```diff
-                   Wp(tt[lp[10]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[lp[9]] -= lp[3])
-                 } while (tt[lp[9]] > lp[22]);
-                 tt[lp[22]] = -lp[2]
-               } return tt[lp[22]] > -lp[2] && tt[lp[10]].push((tt[lp[8]] | tt[lp[22]] << tt[lp[9]]) & lp[11]), sp(tt[lp[10]])
+                   Dn(NN[sn[10]].push(NN[sn[15]] & sn[11]), NN[sn[15]] >>= sn[3], NN[sn[22]] -= sn[3])
+                 } while (NN[sn[22]] > sn[7]);
+                 NN[-sn[32]] = -sn[2]
+               } return NN[-sn[32]] > -sn[2] && NN[sn[10]].push((NN[sn[15]] | NN[-sn[32]] << NN[sn[22]]) & sn[11]), yn(NN[sn[10]])
```

#### 602. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3645` → after: `L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3654) · [Before (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3645)

```diff
-           return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = At(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
+           return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = ON(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
```

#### 603. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3654-L3701` → after: `L3672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3672) · [Before (L3654-L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3654-L3701)

```diff
-             tt[lp[12]] = lp[1];
-             const pt = require("big-integer");
-             Wp(tt[lp[15]] = class {
-               static randomPrime(...tt) {
-                 tt[lp[12]] = lp[2];
-                 const ht = pt.one.shiftLeft(tt[lp[1]] - lp[2]),
-                   Lt = pt.one.shiftLeft(tt[lp[1]]).prev();
-                 for (; lp[95];) {
-                   let tt = pt.randBetween(ht, Lt);
-                   if (tt.isProbablePrime(256)) return tt
-                 }
-               }
-               static generate(...tt) {
-                 tt[lp[12]] = lp[2];
-                 const ht = pt(65537);
-                 let Lt, Rt;
- ... (32 more removed lines; see GitHub link above)
+             return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = uN(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
```

#### 604. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3703-L3710` → after: `L3674-L3679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3674-L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3674-L3679) · [Before (L3703-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3703-L3710)

```diff
-           bt(124) in dp && Gt(), (0, Tt[lp[14]])("3 ")
-         } else {
-           function et() {
-             var tt;
-             Wp(tt = function(...pt) {
-               if (Wp(pt[lp[12]] = lp[9], pt[lp[9]] = lp[87]), !(pt[lp[65]] < lp[1])) {
-                 if (pt[lp[65]] === lp[1]) return pt[lp[1]].push(pt[lp[2]]);
-                 for (pt[lp[25]] = pt[lp[19]]; pt[lp[25]] < pt[lp[35]] && !(pt[lp[10]][pt[lp[25]]] > pt[lp[65]]); pt[lp[25]]++) pt[lp[25]] > pt[lp[19]] && pt[lp[10]][pt[lp[25]]] === pt[lp[10]][pt[lp[25]] - lp[2]] || Wp(pt[lp[9]] = Array.from(pt[lp[2]]), pt[lp[9]].push(pt[lp[10]][p … [truncated]
+ 
+           function HN(...NN) {
+             Dn(NN[sn[12]] = sn[1], NN[sn[2]] = function(...NN) {
+               for (Dn(NN[sn[12]] = sn[2], NN[sn[14]] = sn[1], NN[sn[90]] = {}, NN[-sn[91]] = sn[1], NN[sn[10]] = sn[1], NN[-sn[93]] = sn[1], NN[-sn[67]] = NN[sn[1]].length), NN[sn[64]] = sn[1]; NN[sn[64]] < NN[-sn[67]]; NN[sn[64]]++) {
+                 for (Dn(NN[sn[90]] = {}, NN[-sn[91]] = sn[1], NN[sn[10]] = sn[2]), NN[-sn[92]] = NN[sn[64]] + sn[2]; NN[-sn[92]] < NN[-sn[67]]; NN[-sn[92]]++) NN[sn[1]][NN[sn[64]]].x !== NN[sn[1]][NN[-sn[92]]].x || NN[sn[1]][NN[sn[64]]].y !== NN[sn[1]][NN[-sn[92]]].y ? (NN[sn[1]] … [truncated]
+                 Dn(NN[-sn[91]] += NN[sn[10]], NN[sn[14]] = Math.max(NN[sn[14]], NN[-sn[91]]))
```

#### 605. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3712-L3714` → after: `L3681-L3682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3681-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3681-L3682) · [Before (L3712-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3712-L3714)

```diff
-             }, console.log((function(...pt) {
-               return Wp(pt[lp[12]] = lp[19], pt[-lp[104]] = [], pt[lp[25]] = pt[lp[1]].length, pt[lp[1]].sort(((tt, pt) => tt - pt)), tt(pt[-lp[104]], [], lp[1], pt[lp[25]], pt[lp[1]], pt[lp[2]])), pt[-lp[104]]
-             })))
+               return NN[sn[14]]
+             }, console.log(NN[sn[2]]))
```

#### 606. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3716-L3719` → after: `L3684-L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3684-L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3684-L3687) · [Before (L3716-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3716-L3719)

```diff
-           bt(125) in dp && et(), ip()
-         }
-       } else(0, Tt[lp[14]])("5 ")
-     }, Kt.m.subscribe("customBindingsChanged", (() => {
+           KN(146) + sn[45] in Mn && HN(), (0, dN[sn[0]])("3 ")
+         } else Tn()
+       } else(0, dN[sn[0]])("5 ")
+     }, TN.k.subscribe("customBindingsChanged", (() => {
```

#### 607. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3724` → after: `L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3692) · [Before (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3724)

```diff
-     const vp = () => Fp || np && dt.c.isInGame(),
+     const kn = () => In || Sn && yN.e.isInGame(),
```

#### 608. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3728` → after: `L3696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3696) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3728)

```diff
-     Kt.m.subscribe("displaymodeFullscreenChange", (tt => {
+     TN.k.subscribe("displaymodeFullscreenChange", (NN => {
```

#### 609. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3730` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3698) · [Before (L3730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3730)

```diff
-     })), Kt.m.subscribe("pointerLockUpdate", (tt => {
+     })), TN.k.subscribe("pointerLockUpdate", (NN => {
```

#### 610. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3732` → after: `L3700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3700) · [Before (L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3732)

```diff
-     })), Kt.m.subscribe("freeCursorUpdate", (tt => {
+     })), TN.k.subscribe("freeCursorUpdate", (NN => {
```

#### 611. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3736` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3704) · [Before (L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3736)

```diff
-         window.removeEventListener("wheel", Zp), Wt.isIframed && !(0, Ut.s)() && (Fp || np) && window.addEventListener("wheel", Zp, {
+         window.removeEventListener("wheel", Un), CN.isIframed && !(0, KN.k)() && (In || Sn) && window.addEventListener("wheel", Un, {
```

#### 612. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3750` → after: `L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3718) · [Before (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3750)

```diff
-       Kt.m.bm("QTEMouseState", {
+       TN.k.dr("QTEMouseState", {
```

#### 613. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3757-L3758` → after: `L3725-L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3725-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3725-L3726) · [Before (L3757-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3757-L3758)

```diff
-       const kt = (0, lt.d)();
-       kt.JLt = null !== (pt = function(tt, pt) {
+       const fN = (0, sN.g)();
+       fN.atN = null !== (nN = function(NN, nN) {
```

#### 614. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3763` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3731) · [Before (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3763)

```diff
-         const At = null !== (ht = null === pt || void 0 === pt ? void 0 : pt.pht) && void 0 !== ht ? ht : null;
+         const VN = null !== (eN = null === nN || void 0 === nN ? void 0 : nN.EnN) && void 0 !== eN ? eN : null;
```

#### 615. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3765-L3766` → after: `L3733-L3734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3733-L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3733-L3734) · [Before (L3765-L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3765-L3766)

```diff
-         const bt = null !== (Lt = null === pt || void 0 === pt ? void 0 : pt.position) && void 0 !== Lt ? Lt : null;
-         if (Rt.playerCanChangePos(tt.LJ, bt[0], bt[1], bt[2])) return null;
+         const uN = null !== (tN = null === nN || void 0 === nN ? void 0 : nN.position) && void 0 !== tN ? tN : null;
+         if (ON.playerCanChangePos(NN.cW, uN[0], uN[1], uN[2])) return null;
```

#### 616. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3774-L3779` → after: `L3742-L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3742-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3742-L3747) · [Before (L3774-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3774-L3779)

```diff
-         tt.rRt && (Gt = [...tt.rRt], tt.Bpt(Gt, Gt));
-         const et = (Gt ? tt.camera.Stt : 0) + Rt.getBlockReach(tt.LJ);
-         return tt.pickBlock(Gt, tt.fRt, et, ((pt, ht, Lt, At) => 0 !== pt && ("Board" !== Rt.getMetaInfo(pt).rootName || Rt.playerCanChangePos(tt.LJ, ht, Lt, At) || Ut(ht, Lt, At))))
-       }(kt, kt.JLt)) && void 0 !== pt ? pt : kt.JLt;
-       const Tt = null !== (ht = null === (Rt = kt.JLt) || void 0 === Rt ? void 0 : Rt.position) && void 0 !== ht ? ht : null,
-         Ot = null !== (At = kt.fRt) && void 0 !== At ? At : kt.camera.jpt(),
+         NN.FON && (HN = [...NN.FON], NN.RnN(HN, HN));
+         const FN = (HN ? NN.camera.ENN : 0) + ON.getBlockReach(NN.cW);
+         return NN.pickBlock(HN, NN.fON, FN, ((nN, eN, tN, VN) => 0 !== nN && ("Board" !== ON.getMetaInfo(nN).rootName || ON.playerCanChangePos(NN.cW, eN, tN, VN) || KN(eN, tN, VN))))
+       }(fN, fN.atN)) && void 0 !== nN ? nN : fN.atN;
+       const dN = null !== (eN = null === (ON = fN.atN) || void 0 === ON ? void 0 : ON.position) && void 0 !== eN ? eN : null,
+         LN = null !== (VN = fN.fON) && void 0 !== VN ? VN : fN.camera.inN(),
```

#### 617. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3781` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3749) · [Before (L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3781)

```diff
-         it = null !== (bt = kt.JLt) && void 0 !== bt && bt.pht ? (0, vt.d)(kt.JLt.pht) : "Air",
+         hN = null !== (uN = fN.atN) && void 0 !== uN && uN.EnN ? (0, SN.h)(fN.atN.EnN) : "Air",
```

#### 618. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3786-L3787` → after: `L3754-L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3754-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3754-L3755) · [Before (L3786-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3786-L3787)

```diff
-       Kt.m.bm("mouseState", {
-         fb: tt,
+       TN.k.dr("mouseState", {
+         iu: NN,
```

#### 619. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3789-L3794` → after: `L3757-L3762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3757-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3757-L3762) · [Before (L3789-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3789-L3794)

```diff
-       }), (0, Lt.sendColyMessage)(mt.lh, {
-         fb: tt,
-         Kb: Qt,
-         eb: Tt,
-         kb: ft
-       }, !0), (0, lt.b)().client.triggerGameCallback(ot, kt.LJ, It, null !== (Ut = null === Tt || void 0 === Tt ? void 0 : Tt[0]) && void 0 !== Ut ? Ut : null, null !== (Gt = null === Tt || void 0 === Tt ? void 0 : Tt[1]) && void 0 !== Gt ? Gt : null, null !== (et = null === Tt | … [truncated]
+       }), (0, tN.sendColyMessage)(rN.rh, {
+         iu: NN,
+         wu: gN,
+         hu: dN,
+         Ru: jN
+       }, !0), (0, sN.c)().client.triggerGameCallback(XN, fN.cW, YN, null !== (KN = null === dN || void 0 === dN ? void 0 : dN[0]) && void 0 !== KN ? KN : null, null !== (HN = null === dN || void 0 === dN ? void 0 : dN[1]) && void 0 !== HN ? HN : null, null !== (FN = null === dN | … [truncated]
```

#### 620. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3799-L3801` → after: `L3767-L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3767-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3767-L3769) · [Before (L3799-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3799-L3801)

```diff
-       (0, Ft.b)(tt, (() => {
-         const tt = (0, lt.d)();
-         return (0, gt.I)(tt) || !1 !== tt.uB.canCustomiseChar
+       (0, vN.e)(NN, (() => {
+         const NN = (0, sN.g)();
+         return (0, pN.G)(NN) || !1 !== NN.RJ.canCustomiseChar
```

#### 621. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3805` → after: `L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3773) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3805)

```diff
-   43417: (tt, pt, ht) => {
+   43432: (NN, nN, eN) => {
```

#### 622. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3807-L3808` → after: `L3775-L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3775-L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3775-L3776) · [Before (L3807-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3807-L3808)

```diff
-       e: () => At,
-       f: () => bt
+       c: () => VN,
+       d: () => uN
```

#### 623. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3810` → after: `L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3778) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3810)

```diff
-     var Lt = ht(42634);
+     var tN = eN(42654);
```

#### 624. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3818` → after: `L3786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3786) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3818)

```diff
-       Rt = tt, tt ? Lt.h.setMultiplierType("emoteWheel", 0) : Lt.h.removeMultiplier("emoteWheel")
+       ON = NN, NN ? tN.c.setMultiplierType("emoteWheel", 0) : tN.c.removeMultiplier("emoteWheel")
```

#### 625. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3821` → after: `L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3789) · [Before (L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3821)

```diff
-   43433: (tt, pt, ht) => {
+   43445: (NN, nN, eN) => {
```

#### 626. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3823` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3791) · [Before (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3823)

```diff
-       return Boolean(tt.uB.useInventory && tt.uB.useFullInventory && tt.fC.JRt(tt.LJ))
+       return Boolean(NN.RJ.useInventory && NN.RJ.useFullInventory && NN.pG.zON(NN.cW))
```

#### 627. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3826` → after: `L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3794) · [Before (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3826)

```diff
-       d: () => Lt
+       e: () => tN
```

#### 628. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3829` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3797) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3829)

```diff
-   43330: (tt, pt, ht) => {
+   43341: (NN, nN, eN) => {
```

#### 629. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3831-L3832` → after: `L3799-L3800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3799-L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3799-L3800) · [Before (L3831-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3831-L3832)

```diff
-       e: () => At,
-       h: () => Rt
+       c: () => VN,
+       g: () => ON
```

#### 630. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3834` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3802) · [Before (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3834)

```diff
-     var Lt = ht(40455);
+     var tN = eN(40486);
```

#### 631. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3851-L3852` → after: `L3819-L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3819-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3819-L3820) · [Before (L3851-L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3851-L3852)

```diff
-             zh: pt,
-             ah: ht
+             ze: nN,
+             qe: eN
```

#### 632. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3855` → after: `L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3823) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3855)

```diff
-         Ut = null === bt ? ht : null,
+         KN = null === uN ? eN : null,
```

#### 633. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3857-L3860` → after: `L3825-L3828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3825-L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3825-L3828) · [Before (L3857-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3857-L3860)

```diff
-           zh: Gt = null,
-           ah: et = 0
-         } = null !== bt && void 0 !== bt ? bt : {};
-       tt.animateEntity(pt, Lt.c.Custom, Ut, Rt, At, Gt, et)
+           ze: HN = null,
+           qe: FN = 0
+         } = null !== uN && void 0 !== uN ? uN : {};
+       NN.animateEntity(nN, tN.i.Custom, KN, ON, VN, HN, FN)
```

#### 634. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3863` → after: `L3831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3831) · [Before (L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3863)

```diff
-   43424: (tt, pt, ht) => {
+   43436: (NN, nN, eN) => {
```

#### 635. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3865` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3833) · [Before (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3865)

```diff
-       d: () => kt
+       c: () => fN
```

#### 636. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3867-L3869` → after: `L3835-L3837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3835-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3835-L3837) · [Before (L3867-L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3867-L3869)

```diff
-     var Lt = ht(42597),
-       Rt = ht(432),
-       At = ht(3028);
+     var tN = eN(42584),
+       ON = eN(448),
+       VN = eN(3125);
```

#### 637. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3873-L3876` → after: `L3841-L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3841-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3841-L3844) · [Before (L3873-L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3873-L3876)

```diff
-       const bt = (0, At.d)(),
-         Ut = null !== (tt = null === (pt = bt.fC.aRt(bt.LJ)) || void 0 === pt ? void 0 : pt.selectedItem) && void 0 !== tt ? tt : null,
-         Gt = Ut ? (0, At.b)().getItemStat(bt.LJ, Ut.name, "attackCooldownMs") : null,
-         et = (0, Rt.yd)(Gt, null === Ut || void 0 === Ut || null === (ht = Ut.attributes.customAttributes) || void 0 === ht || null === (Lt = ht.enchantments) || void 0 === Lt ? void 0 : Lt["Attack Speed"]);
+       const uN = (0, VN.g)(),
+         KN = null !== (NN = null === (nN = uN.pG.PON(uN.cW)) || void 0 === nN ? void 0 : nN.selectedItem) && void 0 !== NN ? NN : null,
+         HN = KN ? (0, VN.c)().getItemStat(uN.cW, KN.name, "attackCooldownMs") : null,
+         FN = (0, ON.Td)(HN, null === KN || void 0 === KN || null === (eN = KN.attributes.customAttributes) || void 0 === eN || null === (tN = eN.enchantments) || void 0 === tN ? void 0 : tN["Attack Speed"]);
```

#### 638. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3897-L3898` → after: `L3865-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3865-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3865-L3866) · [Before (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3897-L3898)

```diff
-     var Gt = ht(43417),
-       et = ht(1516);
+     var HN = eN(43432),
+       FN = eN(1531);
```

#### 639. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3907` → after: `L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3875) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3907)

```diff
-             if (pt.noteTry(tt, ht), this.tries = pt, (0, et.A)() && !(0, Gt.e)()) {
+             if (nN.noteTry(NN, eN), this.tries = nN, (0, FN.A)() && !(0, HN.c)()) {
```

#### 640. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3910-L3911` → after: `L3878-L3879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3878-L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3878-L3879) · [Before (L3910-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3910-L3911)

```diff
-               const tt = (0, At.d)();
-               null === (Rt = tt.fC.qAt(tt.LJ)) || void 0 === Rt || null === (Ut = Rt.bC) || void 0 === Ut || Ut.repeatAttack()
+               const NN = (0, VN.g)();
+               null === (ON = NN.pG.jVN(NN.cW)) || void 0 === ON || null === (KN = ON.YG) || void 0 === KN || KN.repeatAttack()
```

#### 641. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3936` → after: `L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3904) · [Before (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3936)

```diff
-   43336: (tt, pt, ht) => {
+   43344: (NN, nN, eN) => {
```

#### 642. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3938-L3941` → after: `L3906-L3908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3906-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3906-L3908) · [Before (L3938-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3938-L3941)

```diff
-       b: () => rt,
-       e: () => kt,
-       i: () => Ot,
-       l: () => Tt,
+       d: () => BN,
+       g: () => fN,
+       k: () => LN,
```

#### 643. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3943` → after: `L3910-L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3910-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3910-L3911) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3943)

```diff
-       n: () => mt
+       q: () => jN,
+       r: () => rN
```

#### 644. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3945-L3950` → after: `L3913-L3918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3913-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3913-L3918) · [Before (L3945-L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3945-L3950)

```diff
-     var Lt = ht(43344),
-       Rt = ht(41307),
-       At = ht(3006),
-       bt = ht(2395),
-       Ut = ht(26),
-       Gt = ht(3028);
+     var tN = eN(43352),
+       ON = eN(41334),
+       VN = eN(3112),
+       uN = eN(2435),
+       KN = eN(27),
+       HN = eN(3125);
```

#### 645. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3964` → after: `L3932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3932) · [Before (L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3964)

```diff
-         void 0 !== pt && bt.e.delete(pt)
+         void 0 !== nN && uN.d.delete(nN)
```

#### 646. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3966` → after: `L3934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3934) · [Before (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3966)

```diff
-       mt(), Ut.m.bm("playerRosterChanged", et.ids())
+       rN(), KN.k.dr("playerRosterChanged", FN.ids())
```

#### 647. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3972-L3973` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3940-L3941) · [Before (L3972-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3972-L3973)

```diff
-       const Rt = (0, Gt.d)();
-       return null === (ht = Rt.ti[Rt.LJ]) || void 0 === ht || null === (Lt = ht[tt]) || void 0 === Lt ? void 0 : Lt[pt]
+       const ON = (0, HN.g)();
+       return null === (eN = ON.WT[ON.cW]) || void 0 === eN || null === (tN = eN[NN]) || void 0 === tN ? void 0 : tN[nN]
```

#### 648. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3986` → after: `L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3954) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3986)

```diff
-         of ht) void 0 === At || Kt(Rt) || bt.e.delete(At);
+         of eN) void 0 === VN || TN(ON) || uN.d.delete(VN);
```

#### 649. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L3994-L3995` → after: `L3962-L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3962-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3962-L3963) · [Before (L3994-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L3994-L3995)

```diff
-           for (const tt in bt)(0, Rt.n)(At, tt, bt[tt]);
-       (pt.length > 0 || ht.length > 0) && Ut.m.bm("playerRosterChanged", et.ids())
+           for (const NN in uN)(0, ON.i)(VN, NN, uN[NN]);
+       (nN.length > 0 || eN.length > 0) && KN.k.dr("playerRosterChanged", FN.ids())
```

#### 650. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4001-L4002` → after: `L3969-L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3969-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3969-L3970) · [Before (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4001-L4002)

```diff
-         (0, Rt.f)(tt);
-         for (const ht in pt)(0, Rt.b)(tt, ht, pt[ht])
+         (0, ON.g)(NN);
+         for (const eN in nN)(0, ON.e)(NN, eN, nN[eN])
```

#### 651. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4007` → after: `L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3975) · [Before (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4007)

```diff
-       return tt === (0, Gt.d)().fS || (0, Gt.b)().client.hasEntity(tt)
+       return NN === (0, HN.g)().wW || (0, HN.c)().client.hasEntity(NN)
```

#### 652. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4010` → after: `L3978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3978) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4010)

```diff
-   42294: (tt, pt, ht) => {
+   42286: (NN, nN, eN) => {
```

#### 653. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4013-L4016` → after: `L3981-L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3981-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3981-L3984) · [Before (L4013-L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4013-L4016)

```diff
-       d: () => Yt,
-       e: () => Dt,
-       h: () => Mt,
-       i: () => jt
+       f: () => JN,
+       j: () => wN,
+       m: () => ZN,
+       n: () => GN
```

#### 654. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4018-L4020` → after: `L3986-L3988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3986-L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3986-L3988) · [Before (L4018-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4018-L4020)

```diff
-     var Lt = ht(41223),
-       Rt = ht(42300),
-       At = ht(441),
+     var tN = eN(41252),
+       ON = eN(42293),
+       VN = eN(456),
```

#### 655. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4022-L4027` → after: `L3990-L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3990-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L3990-L3995) · [Before (L4022-L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4022-L4027)

```diff
-       Ut = ht(5787);
-     const Gt = new Lt.ar,
-       et = new Lt.ar,
-       kt = new Lt.ar,
-       mt = new Lt.ar,
-       Tt = new Lt.ar,
+       KN = eN(5870);
+     const HN = new tN.AB,
+       FN = new tN.AB,
+       fN = new tN.AB,
+       rN = new tN.AB,
+       dN = new tN.AB,
```

#### 656. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4033-L4034` → after: `L4001-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4001-L4002) · [Before (L4033-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4033-L4034)

```diff
-       ft = new Lt.ar(1, 0, 0),
-       Kt = new Lt.ar(0, 1, 0),
+       jN = new tN.AB(1, 0, 0),
+       TN = new tN.AB(0, 1, 0),
```

#### 657. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4038` → after: `L4006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4006) · [Before (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4038)

```diff
-       It = new Lt.ar,
+       YN = new tN.AB,
```

#### 658. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4049` → after: `L4017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4017) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4049)

```diff
-         return Math.abs(ht) <= Ut.b && Math.abs(Lt) <= (0, Ut.h)() ? {
+         return Math.abs(eN) <= KN.b && Math.abs(tN) <= (0, KN.j)() ? {
```

#### 659. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4054` → after: `L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4022) · [Before (L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4054)

```diff
-       kt.MLt(pt[0], pt[1], pt[2]),
+       fN.RtN(nN[0], nN[1], nN[2]),
```

#### 660. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4056-L4058` → after: `L4024-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4024-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4024-L4026) · [Before (L4056-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4056-L4058)

```diff
-           const pt = tt.Wm.Tbt(),
-             ht = pt ? Lt.Matrix.FromArrayToRef(pt.worldMatrix, 0, ot) : tt.Wm.bJ().activeCamera.getWorldMatrix();
-           Lt.ar.TransformNormalToRef(ft, ht, mt), mt.normalize(), Lt.ar.TransformNormalToRef(Kt, ht, Tt), Tt.normalize()
+           const nN = NN.Ir.VuN(),
+             eN = nN ? tN.Matrix.FromArrayToRef(nN.worldMatrix, 0, XN) : NN.Ir.UW().activeCamera.getWorldMatrix();
+           tN.AB.TransformNormalToRef(jN, eN, rN), rN.normalize(), tN.AB.TransformNormalToRef(TN, eN, dN), dN.normalize()
```

#### 661. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4060-L4061` → after: `L4028-L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4028-L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4028-L4029) · [Before (L4060-L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4060-L4061)

```diff
-       const bt = Lt.ar.Dot(kt, mt);
-       let Gt = -Lt.ar.Dot(kt, Tt);
+       const uN = tN.AB.Dot(fN, rN);
+       let HN = -tN.AB.Dot(fN, dN);
```

#### 662. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4063` → after: `L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4031) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4063)

```diff
-       const et = null !== (ht = null === (Rt = tt.Wm.Tbt()) || void 0 === Rt ? void 0 : Rt.projectionMatrix) && void 0 !== ht ? ht : tt.Wm.bJ().activeCamera.getProjectionMatrix().m;
+       const FN = null !== (eN = null === (ON = NN.Ir.VuN()) || void 0 === ON ? void 0 : ON.projectionMatrix) && void 0 !== eN ? eN : NN.Ir.UW().activeCamera.getProjectionMatrix().m;
```

#### 663. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4068-L4069` → after: `L4036-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4036-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4036-L4037) · [Before (L4068-L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4068-L4069)

```diff
-       const ht = tt.Wm.bJ(),
-         Rt = ht.Vr(),
+       const eN = NN.Ir.UW(),
+         ON = eN.zB(),
```

#### 664. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4073-L4075` → after: `L4041-L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4041-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4041-L4043) · [Before (L4073-L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4073-L4075)

```diff
-       const Ut = tt.Wm.Tbt(),
-         kt = Ut ? It.MLt(Ut.eye[0], Ut.eye[1], Ut.eye[2]) : tt.Wm.camera.globalPosition;
-       Gt.MLt(kt.x + 10 * pt[0], kt.y + 10 * pt[1], kt.z + 10 * pt[2]);
+       const KN = NN.Ir.VuN(),
+         fN = KN ? YN.RtN(KN.eye[0], KN.eye[1], KN.eye[2]) : NN.Ir.camera.globalPosition;
+       HN.RtN(fN.x + 10 * nN[0], fN.y + 10 * nN[1], fN.z + 10 * nN[2]);
```

#### 665. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4077` → after: `L4045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4045) · [Before (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4077)

```diff
-       return Lt.ar.ProjectToRef(Gt, it, mt, Qt, et), et.z < 0 || et.z > 1 ? null : (rt.x = et.x / At * 100, rt.y = et.y / bt * 100, rt)
+       return tN.AB.ProjectToRef(HN, hN, rN, gN, FN), FN.z < 0 || FN.z > 1 ? null : (BN.x = FN.x / VN * 100, BN.y = FN.y / uN * 100, BN)
```

#### 666. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4094` → after: `L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4062) · [Before (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4094)

```diff
-       return 1 / (null !== (pt = null === (ht = tt.Wm.Tbt()) || void 0 === ht ? void 0 : ht.projectionMatrix[0]) && void 0 !== pt ? pt : tt.Wm.bJ().activeCamera.getProjectionMatrix().m[0])
+       return 1 / (null !== (nN = null === (eN = NN.Ir.VuN()) || void 0 === eN ? void 0 : eN.projectionMatrix[0]) && void 0 !== nN ? nN : NN.Ir.UW().activeCamera.getProjectionMatrix().m[0])
```

#### 667. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4098-L4100` → after: `L4066-L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4066-L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4066-L4068) · [Before (L4098-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4098-L4100)

```diff
-       const Lt = tt.Wm.Tbt(),
-         Rt = Lt ? Lt.worldMatrix : tt.Wm.bJ().activeCamera.getWorldMatrix().m,
-         At = tt.tO;
+       const tN = NN.Ir.VuN(),
+         ON = tN ? tN.worldMatrix : NN.Ir.UW().activeCamera.getWorldMatrix().m,
+         VN = NN.KL;
```

#### 668. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4106-L4108` → after: `L4074-L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4074-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4074-L4076) · [Before (L4106-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4106-L4108)

```diff
-       const ht = tt.tO,
-         Lt = tt.Wm.Tbt(),
-         Rt = Lt ? It.MLt(Lt.eye[0], Lt.eye[1], Lt.eye[2]) : tt.Wm.camera.globalPosition;
+       const eN = NN.KL,
+         tN = NN.Ir.VuN(),
+         ON = tN ? YN.RtN(tN.eye[0], tN.eye[1], tN.eye[2]) : NN.Ir.camera.globalPosition;
```

#### 669. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4113` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4081) · [Before (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4113)

```diff
-       return (0, Ut.e)(tt, pt, Ut.b, (0, Ut.h)())
+       return (0, KN.f)(NN, nN, KN.b, (0, KN.j)())
```

#### 670. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4116` → after: `L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4084) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4116)

```diff
-   43314: (tt, pt, ht) => {
+   43324: (NN, nN, eN) => {
```

#### 671. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4120-L4121` → after: `L4088-L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4088-L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4088-L4089) · [Before (L4120-L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4120-L4121)

```diff
-     var Lt = ht(864),
-       Rt = ht(441),
+     var tN = eN(888),
+       ON = eN(456),
```

#### 672. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4123-L4126` → after: `L4091-L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4091-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4091-L4094) · [Before (L4123-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4123-L4126)

```diff
-       bt = ht(40304),
-       Ut = ht(40308),
-       Gt = ht(3028);
-     const et = Lt.e.Di * Lt.e.playerEyeToHeightRatio,
+       uN = eN(40316),
+       KN = eN(40324),
+       HN = eN(3125);
+     const FN = tN.d.Xh * tN.d.playerEyeToHeightRatio,
```

#### 673. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4156-L4157` → after: `L4124-L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4124-L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4124-L4125) · [Before (L4156-L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4156-L4157)

```diff
-           if (!Lt) return console.error(`AudioEntityManager: no sound found for "${pt.soundName}", dropping audio entity ${tt}`), void this.remove(tt);
-           const Rt = bt.c.play(Lt, pt.volume, ht, pt.maxHearDist, pt.refDistance, !0);
+           if (!tN) return console.error(`AudioEntityManager: no sound found for "${nN.soundName}", dropping audio entity ${NN}`), void this.remove(NN);
+           const ON = uN.e.play(tN, nN.volume, eN, nN.maxHearDist, nN.refDistance, !0);
```

#### 674. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4164` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4132) · [Before (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4164)

```diff
-           const tt = (0, Gt.d)();
+           const NN = (0, HN.g)();
```

#### 675. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4166` → after: `L4134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4134) · [Before (L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4166)

```diff
-           const pt = tt.fC.EY(tt.LJ);
+           const nN = NN.pG.EY(NN.cW);
```

#### 676. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4169-L4170` → after: `L4137-L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4137-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4137-L4138) · [Before (L4169-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4169-L4170)

```diff
-               if (!tt.fC.TRt(ht, "position")) continue;
-               const Rt = tt.fC.EY(ht),
+               if (!NN.pG.uON(eN, "position")) continue;
+               const ON = NN.pG.EY(eN),
```

#### 677. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4181` → after: `L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4149) · [Before (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4181)

```diff
-   40116: (tt, pt, ht) => {
+   40104: (NN, nN, eN) => {
```

#### 678. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4183` → after: `L4151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4151) · [Before (L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4183)

```diff
-       c: () => Gt
+       d: () => HN
```

#### 679. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4185-L4187` → after: `L4153-L4155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4153-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4153-L4155) · [Before (L4185-L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4185-L4187)

```diff
-     var Lt = ht(11613),
-       Rt = ht(8860),
-       At = ht(40122);
+     var tN = eN(11792),
+       ON = eN(8963),
+       VN = eN(40110);
```

#### 680. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4200` → after: `L4168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4168) · [Before (L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4200)

```diff
-       if (tt instanceof Rt.i) return {
+       if (NN instanceof ON.f) return {
```

#### 681. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4204-L4206` → after: `L4172-L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4172-L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4172-L4174) · [Before (L4204-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4204-L4206)

```diff
-       const ht = (0, Lt.f)(tt),
-         Gt = "number" === typeof ht ? ht : 0;
-       return null !== (0, At.e)(Gt).name ? {
+       const eN = (0, tN.j)(NN),
+         HN = "number" === typeof eN ? eN : 0;
+       return null !== (0, VN.i)(HN).name ? {
```

#### 682. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4215` → after: `L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4183) · [Before (L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4215)

```diff
-   11613: (tt, pt, ht) => {
+   11792: (NN, nN, eN) => {
```

#### 683. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4217-L4220` → after: `L4185-L4186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4185-L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4185-L4186) · [Before (L4217-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4217-L4220)

```diff
-       d: () => At,
-       e: () => Gt,
-       f: () => bt,
-       i: () => kt,
+       c: () => VN,
+       g: () => HN,
```

#### 684. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4223` → after: `L4189-L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4189-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4189-L4191) · [Before (L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4223)

```diff
-       q: () => Tt
+       q: () => rN,
+       s: () => LN,
+       u: () => dN
```

#### 685. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4225-L4226` → after: `L4193-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4193-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4193-L4194) · [Before (L4225-L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4225-L4226)

```diff
-     var Lt = ht(864),
-       Rt = ht(6550);
+     var tN = eN(888),
+       ON = eN(6586);
```

#### 686. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4229` → after: `L4197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4197) · [Before (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4229)

```diff
-       return bt(tt) === Lt.c.gameOrPluginOnPlayerAuthRejected.code
+       return uN(NN) === tN.b.gameOrPluginOnPlayerAuthRejected.code
```

#### 687. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4235` → after: `L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4203) · [Before (L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4235)

```diff
-     const Ut = new Set([Lt.c.failedConnectionArgs.code, Lt.c.failedConnectionArgs2.code, Lt.c.failedConnectionArgs4.code, Lt.c.failedConnectionArgs5.code]);
+     const KN = new Set([tN.b.failedConnectionArgs.code, tN.b.failedConnectionArgs2.code, tN.b.failedConnectionArgs4.code, tN.b.failedConnectionArgs5.code]);
```

#### 688. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4248` → after: `L4216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4216) · [Before (L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4248)

```diff
-       return null !== (pt = Object.keys(Rt.c).find((pt => Rt.c[pt] === tt))) && void 0 !== pt ? pt : null
+       return null !== (nN = Object.keys(ON.c).find((nN => ON.c[nN] === NN))) && void 0 !== nN ? nN : null
```

#### 689. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4261` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4229) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4261)

```diff
-   43356: (tt, pt, ht) => {
+   43361: (NN, nN, eN) => {
```

#### 690. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4263` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4231) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4263)

```diff
-       b: () => kt
+       c: () => fN
```

#### 691. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4265-L4271` → after: `L4233-L4239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4233-L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4233-L4239) · [Before (L4265-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4265-L4271)

```diff
-     var Lt = ht(417),
-       Rt = ht(118),
-       At = ht(22),
-       bt = ht(1605),
-       Ut = ht(1613),
-       Gt = ht(1847),
-       et = ht(40510);
+     var tN = eN(423),
+       ON = eN(138),
+       VN = eN(21),
+       uN = eN(1635),
+       KN = eN(1650),
+       HN = eN(1875),
+       FN = eN(40539);
```

#### 692. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4275-L4276` → after: `L4243-L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4243-L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4243-L4244) · [Before (L4275-L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4275-L4276)

```diff
-         ct: pt,
-         zt: ht
+         QN: nN,
+         lN: eN
```

#### 693. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4278-L4280` → after: `L4246-L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4246-L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4246-L4248) · [Before (L4278-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4278-L4280)

```diff
-       const kt = null !== pt && void 0 !== pt ? pt : (0, Ut.d)().gameNameWithVariation;
-       (0, Lt.G)(kt) && ((0, et.m)(), (0, bt.U)((() => {
-         console.log("Received matchmaking order from game server to game", pt), (0, At.k)("inGameReplay"), (0, Gt.navigatePreserveSearch)((0, Rt.e)(kt, null !== ht && void 0 !== ht ? ht : void 0))
+       const fN = null !== nN && void 0 !== nN ? nN : (0, KN.b)().gameNameWithVariation;
+       (0, tN.D)(fN) && ((0, FN.l)(), (0, uN.eb)((() => {
+         console.log("Received matchmaking order from game server to game", nN), (0, VN.o)("inGameReplay"), (0, HN.navigatePreserveSearch)((0, ON.d)(fN, null !== eN && void 0 !== eN ? eN : void 0))
```

#### 694. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4284` → after: `L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4252) · [Before (L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4284)

```diff
-   43353: (tt, pt, ht) => {
+   43354: (NN, nN, eN) => {
```

#### 695. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4289` → after: `L4255-L4257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4255-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4255-L4257) · [Before (L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4289)

```diff
-       f: () => mt
+       h: () => HN,
+       i: () => FN,
+       l: () => rN
```

#### 696. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4291-L4294` → after: `L4259-L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4259-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4259-L4262) · [Before (L4291-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4291-L4294)

```diff
-     var Lt = ht(2391),
-       Rt = ht(26),
-       At = ht(1631),
-       bt = ht(1472);
+     var tN = eN(2428),
+       ON = eN(27),
+       VN = eN(1666),
+       uN = eN(1492);
```

#### 697. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4298` → after: `L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4266) · [Before (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4298)

```diff
-       Rt.m.bm("newUiRequest", {
+       ON.k.dr("newUiRequest", {
```

#### 698. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4305` → after: `L4273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4273) · [Before (L4305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4305)

```diff
-       Rt.m.bm("removeUiRequest", tt, !0);
+       ON.k.dr("removeUiRequest", NN, !0);
```

#### 699. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4311` → after: `L4279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4279) · [Before (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4311)

```diff
-       Rt.m.bm("clearUiRequests");
+       ON.k.dr("clearUiRequests");
```

#### 700. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4335` → after: `L4303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4303) · [Before (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4335)

```diff
-   40122: (tt, pt, ht) => {
+   40110: (NN, nN, eN) => {
```

#### 701. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4340` → after: `L4307-L4308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4307-L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4307-L4308) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4340)

```diff
-       m: () => At
+       m: () => KN,
+       q: () => VN
```

#### 702. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4342-L4343` → after: `L4310-L4311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4310-L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4310-L4311) · [Before (L4342-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4342-L4343)

```diff
-     var Lt = ht(864),
-       Rt = ht(3120);
+     var tN = eN(888),
+       ON = eN(3207);
```

#### 703. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4346` → after: `L4314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4314) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4346)

```diff
-       const pt = tt.endsWith(Lt.j);
+       const nN = NN.endsWith(tN.f);
```

#### 704. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4348` → after: `L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4316) · [Before (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4348)

```diff
-         text: (pt ? tt.slice(0, -Lt.j.length) : tt) || null,
+         text: (nN ? NN.slice(0, -tN.f.length) : NN) || null,
```

#### 705. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4356` → after: `L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4324) · [Before (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4356)

```diff
-       return null !== ht.name && "" === Lt.c[ht.name].text && null !== pt ? pt : ht.reason
+       return null !== eN.name && "" === tN.b[eN.name].text && null !== nN ? nN : eN.reason
```

#### 706. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4363` → after: `L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4331) · [Before (L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4363)

```diff
-       const At = null !== (pt = Object.keys(Lt.c).find((pt => Lt.c[pt].code === tt))) && void 0 !== pt ? pt : null;
+       const VN = null !== (nN = Object.keys(tN.b).find((nN => tN.b[nN].code === NN))) && void 0 !== nN ? nN : null;
```

#### 707. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4367` → after: `L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4335) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4367)

```diff
-         reason: null !== ht && void 0 !== ht ? ht : `${bt}\nCode: ${tt}`,
+         reason: null !== eN && void 0 !== eN ? eN : `${uN}\nCode: ${NN}`,
```

#### 708. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4375` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4343) · [Before (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4375)

```diff
-       } = Lt.c[At], kt = tt === Lt.c.outdatedVersion.code || tt === Lt.c.loadRecaptchaError.code;
+       } = tN.b[VN], fN = NN === tN.b.outdatedVersion.code || NN === tN.b.loadRecaptchaError.code;
```

#### 709. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4379` → after: `L4347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4347) · [Before (L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4379)

```diff
-         reason: "" !== Ut ? Ut : null !== ht && void 0 !== ht ? ht : tt === Lt.c.gameOrPluginKick.code ? Gt : `Code: ${tt}`,
+         reason: "" !== KN ? KN : null !== eN && void 0 !== eN ? eN : NN === tN.b.gameOrPluginKick.code ? HN : `Code: ${NN}`,
```

#### 710. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4381` → after: `L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4349) · [Before (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4381)

```diff
-         automaticallyReconnect: (0, Rt.q)(tt),
+         automaticallyReconnect: (0, ON.u)(NN),
```

#### 711. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4386` → after: `L4354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4354) · [Before (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4386)

```diff
-   43344: (tt, pt, ht) => {
+   43352: (NN, nN, eN) => {
```

#### 712. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4400-L4401` → after: `L4368-L4369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4368-L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4368-L4369) · [Before (L4400-L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4400-L4401)

```diff
-         for (const Lt of tt.NA) {
-           let tt = this.members.get(Lt.wA);
+         for (const tN of NN.WV) {
+           let NN = this.members.get(tN.zV);
```

#### 713. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4405-L4406` → after: `L4373-L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4373-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4373-L4374) · [Before (L4405-L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4405-L4406)

```diff
-             }, this.members.set(Lt.wA, tt), pt.added.push(Lt.wA)), null !== Lt.xA && (tt.name = Lt.xA), null !== Lt.HA || Lt.VA.length > 0) {
-             const ht = null === Lt.HA ? {} : JSON.parse(Lt.HA);
+             }, this.members.set(tN.zV, NN), nN.added.push(tN.zV)), null !== tN.qV && (NN.name = tN.qV), null !== tN.AV || tN.nu.length > 0) {
+             const eN = null === tN.AV ? {} : JSON.parse(tN.AV);
```

#### 714. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4408` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4376) · [Before (L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4408)

```diff
-             for (const pt of Lt.VA) delete tt.settings[pt], ht[pt] = void 0;
+             for (const nN of tN.nu) delete NN.settings[nN], eN[nN] = void 0;
```

#### 715. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4410` → after: `L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4378) · [Before (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4410)

```diff
-               playerId: Lt.wA,
+               playerId: tN.zV,
```

#### 716. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4415` → after: `L4383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4383) · [Before (L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4415)

```diff
-         for (const Lt of tt.cA) {
+         for (const tN of NN.eu) {
```

#### 717. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4420` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4388) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4420)

```diff
-             name: null !== (ht = tt.name) && void 0 !== ht ? ht : void 0
+             name: null !== (eN = NN.name) && void 0 !== eN ? eN : void 0
```

#### 718. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4433` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4401) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4433)

```diff
-         return null !== (pt = null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : void 0
+         return null !== (nN = null === (eN = this.members.get(NN)) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : void 0
```

#### 719. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4448` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4416) · [Before (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4448)

```diff
-   43370: (tt, pt, ht) => {
+   43381: (NN, nN, eN) => {
```

#### 720. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4450-L4451` → after: `L4418-L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4418-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/195.js#L4418-L4419) · [Before (L4450-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/195.js#L4450-L4451)

```diff
-       c: () => Lt,
-       e: () => Rt
+       d: () => tN,
+       f: () => ON
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (113 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   37552: (tt, pt, ht) => {
+   37548: (NN, nN, eN) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L6-L9) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L6-L9)

```diff
-       e: () => ut,
-       f: () => Pt,
-       i: () => Ft,
-       m: () => gt
+       b: () => MN,
+       c: () => DN,
+       d: () => vN,
+       f: () => pN
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L11-L20` → after: `L11-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L11-L20) · [Before (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L11-L20)

```diff
-     var Lt = ht(64),
-       Rt = ht(424),
-       At = ht(3941),
-       bt = ht(1762),
-       Ut = ht(1679),
-       Gt = ht(1418),
-       et = ht(22),
-       kt = ht(37559),
-       mt = ht(37567),
-       Tt = ht(37607);
+     var tN = eN(77),
+       ON = eN(435),
+       VN = eN(4004),
+       uN = eN(1797),
+       KN = eN(1709),
+       HN = eN(1441),
+       FN = eN(21),
+       fN = eN(37557),
+       rN = eN(37566),
+       dN = eN(37595);
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L25)

```diff
-       if (0 === tt.beds) return null !== ht && void 0 !== ht ? ht : "";
+       if (0 === NN.beds) return null !== eN && void 0 !== eN ? eN : "";
```

#### 5. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L37-L42` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L37-L42) · [Before (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L37-L42)

```diff
-     var ft = ht(37611),
-       Kt = ht(1760),
-       it = ht(37614),
-       qt = ht(4079),
-       ot = ht(6046),
-       It = ht(26);
+     var jN = eN(37599),
+       TN = eN(1791),
+       hN = eN(37602),
+       RN = eN(4130),
+       XN = eN(6145),
+       YN = eN(27);
```

#### 6. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L44-L45` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L44-L45) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L44-L45)

```diff
-       Yt = `.InGameUi .${it.i}`,
-       Bt = [`${Yt} .UiRequests`, `${Yt} .${ot.c}`, `body > .${ot.e}`, ".InGameUi .ChatInputWrapper"],
+       JN = `.InGameUi .${hN.j}`,
+       iN = [`${JN} .UiRequests`, `${JN} .${XN.b}`, `body > .${XN.e}`, ".InGameUi .ChatInputWrapper"],
```

#### 7. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L81)

```diff
-                   ht = Lt.filter((tt => tt.top < pt && tt.bottom + it.c > Rt));
+                   eN = tN.filter((NN => NN.top < nN && NN.bottom + hN.b > ON));
```

#### 8. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L83)

```diff
-                 Rt = Math.max(...ht.map((tt => tt.bottom + it.c))), At = !0
+                 ON = Math.max(...eN.map((NN => NN.bottom + hN.b))), VN = !0
```

#### 9. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L88)

```diff
-           ht.style.setProperty(Qt, `${et}px`);
+           eN.style.setProperty(gN, `${FN}px`);
```

#### 10. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L91)

```diff
-           (void 0 !== kt && kt.height > 0 && kt.left < Ut.right && kt.right > Ut.left && kt.top < mt + Ut.height && kt.bottom > mt || et + Ut.height > .5 * Gt.height + it.c) && ht.setAttribute(Mt, "")
+           (void 0 !== fN && fN.height > 0 && fN.left < KN.right && fN.right > KN.left && fN.top < rN + KN.height && fN.bottom > rN || FN + KN.height > .5 * HN.height + hN.b) && eN.setAttribute(ZN, "")
```

#### 11. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L94)

```diff
-         for (const tt of document.querySelectorAll(`${Yt}, ${Yt} .${it.k}`)) Lt.observe(tt);
+         for (const NN of document.querySelectorAll(`${JN}, ${JN} .${hN.n}`)) tN.observe(NN);
```

#### 12. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L98)

```diff
-         const Gt = (0, It.o)(qt.f, bt);
+         const HN = (0, YN.l)(RN.f, uN);
```

#### 13. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L104-L105` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L104-L105) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L104-L105)

```diff
-     ht(2359);
-     var jt = ht(1504);
+     eN(2397);
+     var GN = eN(1521);
```

#### 14. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L127-L128` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L127-L128) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L127-L128)

```diff
-         ht = (0, ft.h)(),
-         Rt = (0, kt.b)(),
+         eN = (0, jN.f)(),
+         ON = (0, fN.e)(),
```

#### 15. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L131)

```diff
-         } = (0, et.l)(["isUiHidden"]);
+         } = (0, FN.s)(["isUiHidden"]);
```

#### 16. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L139-L140)

```diff
-       } = (0, et.l)(["isTouchScreen", "openEverythingMenuName"]);
-       return !tt && null !== pt && pt !== Rt.q.SHOP
+       } = (0, FN.s)(["isTouchScreen", "openEverythingMenuName"]);
+       return !NN && null !== nN && nN !== ON.o.SHOP
```

#### 17. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L165)

```diff
-         } = (0, et.l)(["crosshairGameView"]);
+         } = (0, FN.s)(["crosshairGameView"]);
```

#### 18. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L178)

```diff
-       const tt = (0, At.j)("matchReplay");
+       const NN = (0, VN.k)("matchReplay");
```

#### 19. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L190)

```diff
-       } = (0, Gt.A)(), At = (0, Kt.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+       } = (0, HN.D)(), VN = (0, TN.f)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
```

#### 20. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L192) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L192)

```diff
-       } = (0, et.l)(["isTouchScreen"]);
+       } = (0, FN.s)(["isTouchScreen"]);
```

#### 21. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L209)

```diff
-             (0, mt.h)(pt.key).catch(Tt.h)
+             (0, rN.h)(nN.key).catch(dN.d)
```

#### 22. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L218)

```diff
-           }), (0, jt.jsx)(Ut.e, {
+           }), (0, GN.jsx)(KN.d, {
```

#### 23. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L221)

```diff
-         }), void 0 !== ht && (0, jt.jsx)(bt.k, {
+         }), void 0 !== eN && (0, GN.jsx)(uN.i, {
```

#### 24. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L229)

```diff
-   37611: (tt, pt, ht) => {
+   37599: (NN, nN, eN) => {
```

#### 25. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L232-L235` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L233-L235) · [Before (L232-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L232-L235)

```diff
-       d: () => ft,
-       h: () => Gt,
-       k: () => kt,
-       n: () => Ot
+       f: () => HN,
+       g: () => fN,
+       k: () => LN
```

#### 26. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L237-L239` → after: `L237-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L237-L239) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L237-L239)

```diff
-     var Lt = ht(64),
-       Rt = ht(1518),
-       At = ht(22);
+     var tN = eN(77),
+       ON = eN(1534),
+       VN = eN(21);
```

#### 27. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L241)

```diff
-     const Ut = new Rt.e;
+     const KN = new ON.d;
```

#### 28. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L277)

```diff
-         if (tt) return At.b.set({
+         if (NN) return VN.d.set({
```

#### 29. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L280)

```diff
-           At.b.set({
+           VN.d.set({
```

#### 30. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L296)

```diff
-       mt = tt, Tt = pt, At.b.set({
+       rN = NN, dN = nN, VN.d.set({
```

#### 31. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L305)

```diff
-   37590: (tt, pt, ht) => {
+   37578: (NN, nN, eN) => {
```

#### 32. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L307) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L307)

```diff
-       e: () => Rt
+       b: () => ON
```

#### 33. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L309)

```diff
-     var Lt = ht(37594);
+     var tN = eN(37581);
```

#### 34. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L312)

```diff
-       return (0, Lt.f)("Leave current game and play recording?")
+       return (0, tN.e)("Leave current game and play recording?")
```

#### 35. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L315)

```diff
-   37607: (tt, pt, ht) => {
+   37595: (NN, nN, eN) => {
```

#### 36. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L318-L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L319) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L318-L319)

```diff
-       h: () => Ut,
-       i: () => bt
+       g: () => uN
```

#### 37. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L321-L322` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L321-L322) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L321-L322)

```diff
-     var Lt = ht(1631),
-       Rt = ht(11620);
+     var tN = eN(1666),
+       ON = eN(11812);
```

#### 38. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L329)

```diff
-         subtitle: null !== (At = (0, Rt.e)(pt)) && void 0 !== At ? At : ht,
+         subtitle: null !== (VN = (0, ON.i)(nN)) && void 0 !== VN ? VN : eN,
```

#### 39. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L335) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L335)

```diff
-       bt(At, tt, Rt.b.cantOpen.text)
+       uN(VN, NN, ON.e.cantOpen.text)
```

#### 40. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L338)

```diff
-   37575: (tt, pt, ht) => {
+   37572: (NN, nN, eN) => {
```

#### 41. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L340-L342` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L340-L342) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L340-L342)

```diff
-       c: () => Tt,
-       d: () => mt,
-       g: () => Ot
+       e: () => dN,
+       h: () => rN,
+       j: () => LN
```

#### 42. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L344-L347` → after: `L344-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L344-L347) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L344-L347)

```diff
-     var Lt = ht(64),
-       Rt = ht(2391),
-       At = ht(37581),
-       bt = ht(432);
+     var tN = eN(77),
+       ON = eN(2428),
+       VN = eN(37575),
+       uN = eN(448);
```

#### 43. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L379-L380` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L379-L380) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L379-L380)

```diff
-             const ht = tt.streak > 0 ? ` \xb7 ${tt.streak} kill streak` : "",
-               Lt = `${tt.finalKill?"Final kill: ":""}${this.name(tt.killer)} eliminated ${this.name(tt.victim,"you")}${ht}`;
+             const eN = NN.streak > 0 ? ` \xb7 ${NN.streak} kill streak` : "",
+               tN = `${NN.finalKill?"Final kill: ":""}${this.name(NN.killer)} eliminated ${this.name(NN.victim,"you")}${eN}`;
```

#### 44. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L382)

```diff
-               Pm: tt.Pm,
+               kr: NN.kr,
```

#### 45. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L389)

```diff
-               Pm: tt.Pm,
+               kr: NN.kr,
```

#### 46. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L397)

```diff
-               Pm: tt.Pm, icon: "skull", tone: tt.victim === pt ? "bad" : "neutral", label: `${this.name(tt.victim)} died`
+               kr: NN.kr, icon: "skull", tone: NN.victim === nN ? "bad" : "neutral", label: `${this.name(NN.victim)} died`
```

#### 47. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L401-L402` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L401-L402) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L401-L402)

```diff
-             const Rt = null === tt.breaker ? null !== (Lt = tt.breakerName) && void 0 !== Lt ? Lt : "Something" : this.name(tt.breaker),
-               At = tt.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,bt.O)(tt.team)} bed`,
+             const ON = null === NN.breaker ? null !== (tN = NN.breakerName) && void 0 !== tN ? tN : "Something" : this.name(NN.breaker),
+               VN = NN.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,uN.W)(NN.team)} bed`,
```

#### 48. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L405)

```diff
-               Pm: tt.Pm,
+               kr: NN.kr,
```

#### 49. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L408)

```diff
-               label: `${Rt} broke ${At}`
+               label: `${ON} broke ${VN}`
```

#### 50. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L413-L414` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L413-L414) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L413-L414)

```diff
-               ht = null === pt ? "" : ` \u2192 ${pt}`,
-               Lt = "" === tt.withItem ? "" : ` (${tt.withItem})`;
+               eN = null === nN ? "" : ` \u2192 ${nN}`,
+               tN = "" === NN.withItem ? "" : ` (${NN.withItem})`;
```

#### 51. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L416)

```diff
-               Pm: tt.Pm,
+               kr: NN.kr,
```

#### 52. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L419)

```diff
-               label: `${this.name(tt.actor)}${ht}${Lt}`
+               label: `${this.name(NN.actor)}${eN}${tN}`
```

#### 53. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L424) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L424)

```diff
-               Pm: tt.Pm, icon: "shield", tone: tt.player === pt ? "good" : "neutral", label: `${this.name(tt.player)} got ${tt.material} armour`
+               kr: NN.kr, icon: "shield", tone: NN.player === nN ? "good" : "neutral", label: `${this.name(NN.player)} got ${NN.material} armour`
```

#### 54. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L427)

```diff
-             const pt = tt.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,bt.O)(tt.team)} team`;
+             const nN = NN.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,uN.W)(NN.team)} team`;
```

#### 55. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L429)

```diff
-               Pm: tt.Pm,
+               kr: NN.kr,
```

#### 56. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L432) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L432)

```diff
-               label: `${pt} upgraded armour to ${tt.tier}`
+               label: `${nN} upgraded armour to ${NN.tier}`
```

#### 57. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L439)

```diff
-         return tt === this.me && this.found.ownRecording ? pt : this.found.names.get(tt) || Ut
+         return NN === this.me && this.found.ownRecording ? nN : this.found.names.get(NN) || KN
```

#### 58. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L442)

```diff
-     var et = ht(1518);
+     var FN = eN(1534);
```

#### 59. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L445)

```diff
-         this.scan = tt, this.replayId = pt, this.playbackMark = ht, this.listeners = new et.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
+         this.scan = NN, this.replayId = nN, this.playbackMark = eN, this.listeners = new FN.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
```

#### 60. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L461) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L461)

```diff
-         null !== Ut && Rt > (null !== (ht = null === (Lt = this.settled) || void 0 === Lt ? void 0 : Lt.open) && void 0 !== ht ? ht : this.shownOpen) && (this.settled = {
+         null !== KN && ON > (null !== (eN = null === (tN = this.settled) || void 0 === tN ? void 0 : tN.open) && void 0 !== eN ? eN : this.shownOpen) && (this.settled = {
```

#### 61. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L528) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L528)

```diff
-           const Lt = tt.moments.filter((tt => tt.Pm >= pt && tt.Pm <= ht)).map((tt => ({
+           const tN = NN.moments.filter((NN => NN.kr >= nN && NN.kr <= eN)).map((NN => ({
```

#### 62. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L530)

```diff
-             Pm: tt.Pm - pt
+             kr: NN.kr - nN
```

#### 63. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L552)

```diff
-       if (tt.byteLength > (null !== (Lt = (0, At.c)().maxBytes) && void 0 !== Lt ? Lt : 1 / 0)) return null;
+       if (NN.byteLength > (null !== (tN = (0, VN.c)().maxBytes) && void 0 !== tN ? tN : 1 / 0)) return null;
```

#### 64. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L554)

```diff
-         bt = await ht.e(271).then((() => ht(45998)));
+         uN = await eN.e(271).then((() => eN(45910)));
```

#### 65. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L563)

```diff
-           Ut.terminate(), ht(new Error(`Reading the replay's moments failed: ${tt.message}`))
+           KN.terminate(), eN(new Error(`Reading the replay's moments failed: ${NN.message}`))
```

#### 66. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L568` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L568)

```diff
-       return null !== (tt = null === (pt = Rt.gameBridge.latest("replay")) || void 0 === pt ? void 0 : pt.id) && void 0 !== tt ? tt : null
+       return null !== (NN = null === (nN = ON.gameBridge.latest("replay")) || void 0 === nN ? void 0 : nN.id) && void 0 !== NN ? NN : null
```

#### 67. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L571)

```diff
-       return null !== (tt = null === (pt = Rt.gameBridge.latest("replayEdits")) || void 0 === pt ? void 0 : pt.playbackMark) && void 0 !== tt ? tt : null
+       return null !== (NN = null === (nN = ON.gameBridge.latest("replayEdits")) || void 0 === nN ? void 0 : nN.playbackMark) && void 0 !== NN ? NN : null
```

#### 68. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L590)

```diff
-         bt = null === ht || null === ht.me ? "all" : null !== At && void 0 !== At ? At : ht.ownRecording ? "me" : "all",
+         uN = null === eN || null === eN.me ? "all" : null !== VN && void 0 !== VN ? VN : eN.ownRecording ? "me" : "all",
```

#### 69. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L612)

```diff
-   37559: (tt, pt, ht) => {
+   37557: (NN, nN, eN) => {
```

#### 70. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L614)

```diff
-       b: () => At
+       e: () => VN
```

#### 71. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L616-L617` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L616-L617) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L616-L617)

```diff
-     var Lt = ht(2444),
-       Rt = ht(6026);
+     var tN = eN(2502),
+       ON = eN(6131);
```

#### 72. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L621)

```diff
-         pt = (0, Lt.h)("replay", (tt => null !== tt));
+         nN = (0, tN.g)("replay", (NN => null !== NN));
```

#### 73. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L625)

```diff
-   37567: (tt, pt, ht) => {
+   37566: (NN, nN, eN) => {
```

#### 74. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L628) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L628)

```diff
-       f: () => ft,
+       e: () => jN,
```

#### 75. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L631-L639` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L631-L639) · [Before (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L631-L639)

```diff
-     var Lt = ht(2391),
-       Rt = ht(2419),
-       At = ht(11618),
-       bt = ht(11620),
-       Ut = ht(6026),
-       Gt = ht(37575),
-       et = ht(37590),
-       kt = ht(37603),
-       mt = ht(1982);
+     var tN = eN(2428),
+       ON = eN(2468),
+       VN = eN(11803),
+       uN = eN(11812),
+       KN = eN(6131),
+       HN = eN(37572),
+       FN = eN(37578),
+       fN = eN(37587),
+       rN = eN(2004);
```

#### 76. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L653) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L653)

```diff
-           if (!await (0, et.e)() || !it(tt)) return;
+           if (!await (0, FN.b)() || !hN(NN)) return;
```

#### 77. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L656) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L656)

```diff
-             pt instanceof Error && pt.message === bt.b.matchNotKept.text && (Ot.add(tt), (null === (ht = Rt.d.values.matchReplay) || void 0 === ht ? void 0 : ht.key) === tt && Rt.d.apply({
+             nN instanceof Error && nN.message === uN.e.matchNotKept.text && (LN.add(NN), (null === (eN = ON.e.values.matchReplay) || void 0 === eN ? void 0 : eN.key) === NN && ON.e.apply({
```

#### 78. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L662)

```diff
-           (0, mt.d)();
+           (0, rN.g)();
```

#### 79. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L667) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L667)

```diff
-           Lt.startsWith("/play/") && (0, kt.i)(Lt + Ut);
+           tN.startsWith("/play/") && (0, fN.h)(tN + KN);
```

#### 80. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L671) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L671)

```diff
-             throw qt() && (0, kt.i)("/"), pt
+             throw RN() && (0, fN.h)("/"), nN
```

#### 81. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L681` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L681) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L681)

```diff
-       return (null === (pt = Rt.d.values.matchReplay) || void 0 === pt ? void 0 : pt.key) === tt && qt() && !(0, Ut.f)()
+       return (null === (nN = ON.e.values.matchReplay) || void 0 === nN ? void 0 : nN.key) === NN && RN() && !(0, KN.f)()
```

#### 82. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L692)

```diff
-       (0, Ut.g)(!0), await (0, Gt.d)(tt.bytes, tt.source), Lt.gameBridge.send("setReplayPlaying", !0)
+       (0, KN.g)(!0), await (0, HN.h)(NN.bytes, NN.source), tN.gameBridge.send("setReplayPlaying", !0)
```

#### 83. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L695) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L695)

```diff
-   37430: (tt, pt, ht) => {
+   37406: (NN, nN, eN) => {
```

#### 84. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L697` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L697) · [Before (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L697)

```diff
-       c: () => At
+       e: () => VN
```

#### 85. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L699-L700` → after: `L699-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L699-L700) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L699-L700)

```diff
-     var Lt = ht(6443),
-       Rt = ht(6450);
+     var tN = eN(6491),
+       ON = eN(6499);
```

#### 86. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L711)

```diff
-       return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
+       return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
```

#### 87. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L714` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L714) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L714)

```diff
-   37614: (tt, pt, ht) => {
+   37602: (NN, nN, eN) => {
```

#### 88. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L716` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L716) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L716)

```diff
-       c: () => Gt,
+       b: () => HN,
```

#### 89. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L718-L721` → after: `L718-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L718-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L718-L721) · [Before (L718-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L718-L721)

```diff
-       i: () => kt,
-       k: () => mt,
-       o: () => Tt,
-       r: () => ot
+       j: () => fN,
+       n: () => rN,
+       q: () => dN,
+       s: () => XN
```

#### 90. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L723-L727` → after: `L723-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L723-L727) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L723-L727)

```diff
-     var Lt = ht(64),
-       Rt = ht(4547),
-       At = ht(4079),
-       bt = ht(26),
-       Ut = ht(6046);
+     var tN = eN(77),
+       ON = eN(4651),
+       VN = eN(4130),
+       uN = eN(27),
+       KN = eN(6145);
```

#### 91. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L734) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L734)

```diff
-       const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
+       const [nN] = (0, ON.b)(), [eN, VN] = (0, tN.useState)(!1);
```

#### 92. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L737-L738` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L737-L738) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L737-L738)

```diff
-         const pt = document.querySelector(`.${et}`),
-           ht = document.querySelector(`.${kt}`),
+         const nN = document.querySelector(`.${FN}`),
+           eN = document.querySelector(`.${fN}`),
```

#### 93. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L754` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L754) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L754)

```diff
-     const Ot = `.InGameUi .${et}`,
+     const LN = `.InGameUi .${FN}`,
```

#### 94. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L756-L757` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L756-L757) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L756-L757)

```diff
-       ft = `.InGameUi .${kt}`,
-       Kt = `${ft} .${Ut.c}`,
+       jN = `.InGameUi .${fN}`,
+       TN = `${jN} .${KN.b}`,
```

#### 95. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L780)

```diff
-           et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
+           FN((tN => tN.top === NN && tN.bottom === nN && tN.belowToasts === eN ? tN : {
```

#### 96. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L789) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L789)

```diff
-           const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
+           const ON = null !== (eN = null === nN || void 0 === nN || null === (tN = nN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : 0;
```

#### 97. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L802) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L802)

```diff
-                 bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
+                 uN = null === (nN = dN) || void 0 === nN ? void 0 : nN.closest(`.${rN}`),
```

#### 98. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L822)

```diff
-           qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
+           RN(XN(Math.max(null !== (nN = null === YN || void 0 === YN ? void 0 : YN.getBoundingClientRect().bottom) && void 0 !== nN ? nN : 0, ...hN.map((NN => NN.getBoundingClientRect().bottom)))), uN, fN)
```

#### 99. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L827)

```diff
-         const Yt = (0, bt.o)(At.f, It);
+         const JN = (0, uN.l)(VN.f, YN);
```

#### 100. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L837` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L837) · [Before (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L837)

```diff
-   11618: (tt, pt, ht) => {
+   11803: (NN, nN, eN) => {
```

#### 101. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L840-L842` → after: `L840-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L840-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L840-L842) · [Before (L840-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L840-L842)

```diff
-       e: () => rt,
-       g: () => Ot,
-       i: () => Tt
+       h: () => BN,
+       k: () => LN,
+       l: () => dN
```

#### 102. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L849-L854` → after: `L849-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L849-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L849-L854) · [Before (L849-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L849-L854)

```diff
-       bt = new RegExp(`^${Rt.replace(/\//g,"\\/")}\\d{8}\\/[${At}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var Ut = ht(707),
-       Gt = ht(1823),
-       et = ht(111),
-       kt = ht(1348),
-       mt = ht(11620);
+       uN = new RegExp(`^${ON.replace(/\//g,"\\/")}\\d{8}\\/[${VN}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var KN = eN(730),
+       HN = eN(1862),
+       FN = eN(133),
+       fN = eN(1375),
+       rN = eN(11812);
```

#### 103. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L860)

```diff
-       }(tt) ? tt : null)
+       }(NN) ? NN : null)
```

#### 104. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L874) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L874)

```diff
-       (0, mt.d)(mt.b.matchDownloading);
+       (0, rN.h)(rN.e.matchDownloading);
```

#### 105. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L883) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L883)

```diff
-         const tt = ht instanceof Ut.b && 435 === ht.httpCode && ("object" === typeof(pt = ht.responseBody) && null !== pt && pt.reason === Lt.reason) ? mt.b.matchNotKept : mt.b.matchDownloadFailed;
+         const NN = eN instanceof KN.e && 435 === eN.httpCode && ("object" === typeof(nN = eN.responseBody) && null !== nN && nN.reason === tN.reason) ? rN.e.matchNotKept : rN.e.matchDownloadFailed;
```

#### 106. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L888)

```diff
-         (0, mt.c)(mt.b.matchDownloading)
+         (0, rN.f)(rN.e.matchDownloading)
```

#### 107. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L893) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L893)

```diff
-   37603: (tt, pt, ht) => {
+   37587: (NN, nN, eN) => {
```

#### 108. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L895) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L895)

```diff
-       b: () => Ut,
+       c: () => KN,
```

#### 109. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L897)

```diff
-       i: () => Rt
+       h: () => ON
```

#### 110. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L917)

```diff
-           }] = await Promise.all([Promise.resolve().then((() => ht(2169))), Promise.resolve().then((() => ht(1631)))]);
+           }] = await Promise.all([Promise.resolve().then((() => eN(2152))), Promise.resolve().then((() => eN(1666)))]);
```

#### 111. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L933)

```diff
-   37594: (tt, pt, ht) => {
+   37581: (NN, nN, eN) => {
```

#### 112. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L935-L936` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L935-L936) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L935-L936)

```diff
-       c: () => At,
-       f: () => bt
+       b: () => VN,
+       e: () => uN
```

#### 113. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L938-L939` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/196.js#L938-L939) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/196.js#L938-L939)

```diff
-     var Lt = ht(2391),
-       Rt = ht(1631);
+     var tN = eN(2428),
+       ON = eN(1666);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (1382 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L8-L10)

```diff
-     var Lt = ht(64),
-       Rt = ht(77),
-       At = ht(1330),
+     var tN = eN(77),
+       ON = eN(99),
+       VN = eN(1354),
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L12-L17` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L12-L17) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L12-L17)

```diff
-       Ut = ht(1679),
-       Gt = ht(1418),
-       et = ht(2566),
-       kt = ht(1762),
-       mt = ht(1339),
-       Tt = ht(1504);
+       KN = eN(1709),
+       HN = eN(1441),
+       FN = eN(2644),
+       fN = eN(1797),
+       rN = eN(1368),
+       dN = eN(1521);
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L34)

```diff
-       } = (0, Gt.A)(), Kt = (0, mt.t)(), it = [];
+       } = (0, HN.D)(), TN = (0, rN.n)(), hN = [];
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L39)

```diff
-         if (tt && tt.title === (null !== (qt = bt.section) && void 0 !== qt ? qt : null)) tt.items.push(bt);
+         if (NN && NN.title === (null !== (RN = uN.section) && void 0 !== RN ? RN : null)) NN.items.push(uN);
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L41)

```diff
-           title: null !== (ot = bt.section) && void 0 !== ot ? ot : null,
+           title: null !== (XN = uN.section) && void 0 !== XN ? XN : null,
```

#### 6. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L71)

```diff
-                   children: null !== (pt = tt.iconElement) && void 0 !== pt ? pt : (0, Tt.jsx)(Ut.e, {
+                   children: null !== (nN = NN.iconElement) && void 0 !== nN ? nN : (0, dN.jsx)(KN.d, {
```

#### 7. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L76)

```diff
-                 }), tt.redDot && (0, Tt.jsx)(et.e, {
+                 }), NN.redDot && (0, dN.jsx)(FN.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L82)

```diff
-           }, null !== (ht = tt.title) && void 0 !== ht ? ht : pt)
+           }, null !== (eN = NN.title) && void 0 !== eN ? eN : nN)
```

#### 9. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L84)

```diff
-           ...(0, kt._)(),
+           ...(0, fN.kb)(),
```

#### 10. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L92)

```diff
-             children: (0, Tt.jsx)(Ut.e, {
+             children: (0, dN.jsx)(KN.d, {
```

#### 11. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L97)

```diff
-           }), !It && (0, Tt.jsx)(Ut.e, {
+           }), !YN && (0, dN.jsx)(KN.d, {
```

#### 12. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L104)

```diff
-     var ft = ht(6501);
+     var jN = eN(6550);
```

#### 13. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L116)

```diff
-         } = (0, ft.e)(At, "y");
+         } = (0, jN.g)(VN, "y");
```

#### 14. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L140)

```diff
-           children: (0, Tt.jsx)(Ut.e, {
+           children: (0, dN.jsx)(KN.d, {
```

#### 15. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L146-L158` → after: `L146-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L146-L158) · [Before (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L146-L158)

```diff
-     var it = ht(3686),
-       qt = ht(1345),
-       ot = ht(3941),
-       It = ht(4547),
-       Qt = ht(97),
-       Yt = ht(2391),
-       Bt = ht(3853),
-       Dt = ht(3858),
-       Mt = ht(2084),
-       Ct = ht(1771),
-       jt = ht(7327),
-       lt = ht(22),
-       Xt = ht(37269);
+     var hN = eN(3745),
+       RN = eN(1373),
+       XN = eN(4004),
+       YN = eN(4651),
+       gN = eN(125),
+       JN = eN(2428),
+       iN = eN(3914),
+       wN = eN(3916),
+       ZN = eN(2092),
+       bN = eN(1811),
+       GN = eN(7421),
+       sN = eN(21),
+       cN = eN(37270);
```

#### 16. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L166)

```diff
-       } = (0, lt.l)(["clientEscMenuOptions"]), [Rt, At] = (0, Lt.useState)(!1), [bt, Ut] = (0, Lt.useState)(!1), [Gt, et] = (0, Lt.useState)(6400), [mt, Ot] = (0, Lt.useState)(3600), [rt, ft] = (0, Lt.useState)(!1), [Kt, it] = (0, Lt.useState)(!1);
+       } = (0, sN.s)(["clientEscMenuOptions"]), [ON, VN] = (0, tN.useState)(!1), [uN, KN] = (0, tN.useState)(!1), [HN, FN] = (0, tN.useState)(6400), [rN, LN] = (0, tN.useState)(3600), [BN, jN] = (0, tN.useState)(!1), [TN, hN] = (0, tN.useState)(!1);
```

#### 17. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L169)

```diff
-         const pt = "screenshot" === tt ? Ut : At;
+         const nN = "screenshot" === NN ? KN : VN;
```

#### 18. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L184) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L184)

```diff
-         children: [(0, Tt.jsx)(jt.c, {
+         children: [(0, dN.jsx)(GN.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L188)

```diff
-             lt.b.setClientEscMenuOptions({
+             sN.d.setClientEscMenuOptions({
```

#### 20. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L190)

```diff
-             }), pt((() => jt.n))
+             }), nN((() => GN.m))
```

#### 21. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L193)

```diff
-         }), Xt.devTools.supports("ambientLight") && (0, Tt.jsx)(jt.j, {
+         }), cN.devTools.supports("ambientLight") && (0, dN.jsx)(GN.i, {
```

#### 22. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L201)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 23. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L209)

```diff
-         }), Xt.devTools.supports("weaponRaycasts") && (0, Tt.jsx)(jt.c, {
+         }), cN.devTools.supports("weaponRaycasts") && (0, dN.jsx)(GN.e, {
```

#### 24. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L213)

```diff
-             lt.b.setClientEscMenuOptions({
+             sN.d.setClientEscMenuOptions({
```

#### 25. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L222)

```diff
-             children: [(0, Tt.jsx)(jt.c, {
+             children: [(0, dN.jsx)(GN.e, {
```

#### 26. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L229)

```diff
-             }), (0, Tt.jsx)(jt.c, {
+             }), (0, dN.jsx)(GN.e, {
```

#### 27. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L241)

```diff
-               }), (0, Tt.jsx)(Mt.b, {
+               }), (0, dN.jsx)(ZN.d, {
```

#### 28. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L252)

```diff
-               }), (0, Tt.jsx)(Mt.b, {
+               }), (0, dN.jsx)(ZN.d, {
```

#### 29. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L264)

```diff
-               children: [(0, Tt.jsxs)(kt.e, {
+               children: [(0, dN.jsxs)(fN.f, {
```

#### 30. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L269-L270` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L269-L270) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L269-L270)

```diff
-                 children: [bt && (0, Tt.jsx)(Ct.b, {}), "Download Screenshot"]
-               }), (0, Tt.jsxs)(kt.e, {
+                 children: [uN && (0, dN.jsx)(bN.c, {}), "Download Screenshot"]
+               }), (0, dN.jsxs)(fN.f, {
```

#### 31. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L275)

```diff
-                 children: [Rt && (0, Tt.jsx)(Ct.b, {}), "Download GLB"]
+                 children: [ON && (0, dN.jsx)(bN.c, {}), "Download GLB"]
```

#### 32. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L285-L301` → after: `L285-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L285-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L285-L301) · [Before (L285-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L285-L301)

```diff
-     var dt = ht(5152),
-       Wt = ht(781),
-       ut = ht(1348),
-       Pt = ht(6654),
-       gt = ht(37277),
-       Ft = ht(4423),
-       nt = ht(4441),
-       vt = ht(1847),
-       Zt = ht(1479),
-       yt = ht(750),
-       Nt = ht(2532),
-       wt = ht(2634),
-       xt = ht(1823),
-       Ht = ht(432),
-       Vt = ht(696),
-       ct = ht(3864),
- ... (1 more removed lines; see GitHub link above)
+     var yN = eN(5236),
+       CN = eN(817),
+       MN = eN(1375),
+       DN = eN(6693),
+       pN = eN(37276),
+       vN = eN(4506),
+       IN = eN(4527),
+       SN = eN(1875),
+       kN = eN(1496),
+       UN = eN(766),
+       QN = eN(2602),
+       lN = eN(2718),
+       xN = eN(1862),
+       aN = eN(448),
+       PN = eN(717),
+       EN = eN(3921),
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L312)

```diff
-       } = (0, Gt.A)(), At = new Date(pt).toLocaleDateString((0, Gt.p)(Rt.code, Et), {
+       } = (0, HN.D)(), VN = new Date(nN).toLocaleDateString((0, HN.l)(ON.code, WN), {
```

#### 34. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L324-L329` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L324-L329) · [Before (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L324-L329)

```diff
-     var Jt = ht(1441),
-       tp = ht(707),
-       pp = ht(4331),
-       hp = ht(1631),
-       Lp = ht(4269),
-       Rp = ht(4617);
+     var qN = eN(1465),
+       AN = eN(730),
+       Nn = eN(4406),
+       nn = eN(1666),
+       en = eN(4334),
+       tn = eN(4722);
```

#### 35. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L337)

```diff
-       } = (0, Gt.A)(), Lt = (0, Rp.i)(pt, "store:retiredRankRefundText"), Rt = pt.premiumCurrency.toLocaleString();
+       } = (0, HN.D)(), tN = (0, tn.i)(nN, "store:retiredRankRefundText"), ON = nN.premiumCurrency.toLocaleString();
```

#### 36. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L342-L343) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L342-L343)

```diff
-           superFriendLimit: (0, Jt.d)([Vt.q.rank]),
-           friendLimit: (0, Jt.d)([])
+           superFriendLimit: (0, qN.b)([PN.q.rank]),
+           friendLimit: (0, qN.b)([])
```

#### 37. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L358-L359` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L358-L359) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L358-L359)

```diff
-       const Lt = pt instanceof tp.b ? pt.errorMessageForUser : null;
-       null === Lt && console.error(`Retired rank refund: ${tt} failed:`, pt), bp(null !== Lt && void 0 !== Lt ? Lt : ht)
+       const tN = nN instanceof AN.e ? nN.errorMessageForUser : null;
+       null === tN && console.error(`Retired rank refund: ${NN} failed:`, nN), Vn(null !== tN && void 0 !== tN ? tN : eN)
```

#### 38. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L368)

```diff
-       } = (0, Gt.A)(), [Rt, At] = (0, Lt.useState)(!1);
+       } = (0, HN.D)(), [ON, VN] = (0, tN.useState)(!1);
```

#### 39. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L379)

```diff
-               tt = await (0, pp.f)()
+               NN = await (0, Nn.g)()
```

#### 40. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L392)

```diff
-               const tt = await (0, pp.l)();
+               const NN = await (0, Nn.k)();
```

#### 41. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L408-L413` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L408-L413) · [Before (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L408-L413)

```diff
-     var ep = ht(4429),
-       kp = ht(2477),
-       mp = ht(4366),
-       Tp = ht(2486),
-       Op = ht(1166),
-       rp = ht(4354);
+     var Hn = eN(4514),
+       Fn = eN(2534),
+       fn = eN(4435),
+       rn = eN(2542),
+       dn = eN(1211),
+       Ln = eN(4428);
```

#### 42. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L421)

```diff
-       return null !== pt && void 0 !== pt ? pt : mp.k[tt]
+       return null !== nN && void 0 !== nN ? nN : fn.p[NN]
```

#### 43. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L429)

```diff
-       if (!(0, mp.g)(ht)) return null;
+       if (!(0, fn.k)(eN)) return null;
```

#### 44. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L445)

```diff
-             of Object.values(tt.subscriptions)) !(0, mp.g)(ht) || (0, mp.h)(Lt) || "willNotRenew" === Rt || pt.has(ht) || pt.set(ht, Kp(ht, At));
+             of Object.values(NN.subscriptions)) !(0, fn.k)(eN) || (0, fn.m)(tN) || "willNotRenew" === ON || nN.has(eN) || nN.set(eN, jn(eN, VN));
```

#### 45. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L453)

```diff
-         }(await (0, Op.l)((0, rp.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
+         }(await (0, dn.k)((0, Ln.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
```

#### 46. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L458-L464` → after: `L458-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L458-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L458-L464) · [Before (L458-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L458-L464)

```diff
-     var op = ht(4372),
-       Ip = ht(131),
-       Qp = ht(2623),
-       Yp = ht(1994),
-       Bp = ht(1460),
-       Dp = ht(4149),
-       Mp = ht(4390);
+     var Rn = eN(4442),
+       Xn = eN(145),
+       Yn = eN(2707),
+       gn = eN(2015),
+       Jn = eN(1485),
+       wn = eN(4199),
+       Zn = eN(4462);
```

#### 47. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L467-L469` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L467-L469) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L467-L469)

```diff
-       const Lt = Vt.m[(0, Vt.i)(Vt.m, pt)],
-         Rt = void 0 === Lt ? void 0 : (0, Ip.b)(tt.entitlements, Lt.entitlementId);
-       return void 0 === Rt || null === Rt.expiresAt || (0, mp.f)(Rt) <= ht ? null : Rt.willRenew && null === Rt.billingIssueDetectedAt ? {
+       const tN = PN.n[(0, PN.l)(PN.n, nN)],
+         ON = void 0 === tN ? void 0 : (0, Xn.c)(NN.entitlements, tN.entitlementId);
+       return void 0 === ON || null === ON.expiresAt || (0, fn.i)(ON) <= eN ? null : ON.willRenew && null === ON.billingIssueDetectedAt ? {
```

#### 48. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L474)

```diff
-         at: (0, mp.f)(Rt)
+         at: (0, fn.i)(ON)
```

#### 49. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L477)

```diff
-     var jp = ht(4346);
+     var Gn = eN(4422);
```

#### 50. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L494-L495) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L494-L495)

```diff
-         } = await (0, rp.getBillingClient)().getOfferings((0, ct.l)(Vt.d.id).placementId);
-         return null !== (tt = null === pt || void 0 === pt ? void 0 : pt.packages.find(jp.isPricedPackage)) && void 0 !== tt ? tt : null
+         } = await (0, Ln.getBillingClient)().getOfferings((0, EN.n)(PN.f.id).placementId);
+         return null !== (NN = null === nN || void 0 === nN ? void 0 : nN.packages.find(Gn.isPricedPackage)) && void 0 !== NN ? NN : null
```

#### 51. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L504)

```diff
-       } = (0, qt.d)(), {
+       } = (0, RN.b)(), {
```

#### 52. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L506) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L506)

```diff
-       } = pt, Rt = (0, kp.usePurchasesAllowed)(), At = (0, Ht.Oc)(ht), bt = tt && Rt && (At || pt.ranksMayChange), [Ut, Gt] = (0, Lt.useState)(null), [et, kt] = (0, Lt.useState)(!1), [mt, Tt] = (0, Lt.useState)(!1), [Ot, rt] = (0, Lt.useState)(null);
+       } = nN, ON = (0, Fn.usePurchasesAllowed)(), VN = (0, aN.fd)(eN), uN = NN && ON && (VN || nN.ranksMayChange), [KN, HN] = (0, tN.useState)(null), [FN, fN] = (0, tN.useState)(!1), [rN, dN] = (0, tN.useState)(!1), [LN, BN] = (0, tN.useState)(null);
```

#### 53. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L523)

```diff
-         const Lt = Yp.c.addRefetchListener("billing", ht);
+         const tN = gn.d.addRefetchListener("billing", eN);
```

#### 54. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L533` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L533) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L533)

```diff
-         } = tt, Ut = Vt.m[(0, Vt.i)(Vt.m, pt)], Gt = void 0 === Ut ? void 0 : (0, Ip.b)(At.entitlements, Ut.entitlementId), et = Cp(At, pt, Lt);
+         } = NN, KN = PN.n[(0, PN.l)(PN.n, nN)], HN = void 0 === KN ? void 0 : (0, Xn.c)(VN.entitlements, KN.entitlementId), FN = bn(VN, nN, tN);
```

#### 55. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L537)

```diff
-           return pt.productId === Gt.productId && pt.store === Gt.store && !(0, mp.h)(pt.status)
+           return nN.productId === HN.productId && nN.store === HN.store && !(0, fn.m)(nN.status)
```

#### 56. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L545)

```diff
-           actions: null !== (Rt = (0, Ip.b)(bt, mt)) && void 0 !== Rt ? Rt : lp,
+           actions: null !== (ON = (0, Xn.c)(uN, rN)) && void 0 !== ON ? ON : sn,
```

#### 57. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L547)

```diff
-           pkg: rt ? ht : null,
+           pkg: BN ? eN : null,
```

#### 58. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L557-L558` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L557-L558) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L557-L558)

```diff
-         tt instanceof op.d && "loginRequired" === tt.code ? Xp() : rt(function(tt) {
-           return tt instanceof op.d && "storeUnavailable" === tt.code ? (console.warn("Billing: the store didn't take a subscription change:", tt), "store:subscriptionStoreUnavailable") : tt instanceof op.d && "subscriptionActionUnavailable" === tt.code ? (console.warn("Billing:  … [truncated]
+         NN instanceof Rn.b && "loginRequired" === NN.code ? cn() : BN(function(NN) {
+           return NN instanceof Rn.b && "storeUnavailable" === NN.code ? (console.warn("Billing: the store didn't take a subscription change:", NN), "store:subscriptionStoreUnavailable") : NN instanceof Rn.b && "subscriptionActionUnavailable" === NN.code ? (console.warn("Billing:  … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L577)

```diff
-             }), (0, Mp.f)()
+             }), (0, Zn.g)()
```

#### 60. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L590)

```diff
-             null === tt ? await (0, Dp.j)(pt) : (tt.opener = null, tt.location.href = pt)
+             null === NN ? await (0, wn.f)(nN) : (NN.opener = null, NN.location.href = nN)
```

#### 61. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L599)

```diff
-     var Wp = ht(4559);
+     var Mn = eN(4660);
```

#### 62. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L618)

```diff
-       } = (0, Gt.A)(), {
+       } = (0, HN.D)(), {
```

#### 63. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L637) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L637)

```diff
-       } = et, Yt = it.renews ? "store:renewsOn" : "store:endsOn", Bt = Pp(it.at, (0, Gt.p)(At.code, Yt)), Dt = Rt((0, ct.l)(et.tierId).nameKey), Mt = null !== qt.billingIssueDetectedAt, Ct = null === Qt ? null : Rt("store:manageInStore", {
+       } = FN, JN = hN.renews ? "store:renewsOn" : "store:endsOn", iN = Dn(hN.at, (0, HN.l)(VN.code, JN)), wN = ON((0, EN.n)(FN.tierId).nameKey), ZN = null !== RN.billingIssueDetectedAt, bN = null === gN ? null : ON("store:manageInStore", {
```

#### 64. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L639)

```diff
-       }), jt = null !== (pt = null === Qt || void 0 === Qt ? void 0 : Qt.url) && void 0 !== pt ? pt : null;
+       }), GN = null !== (nN = null === gN || void 0 === gN ? void 0 : gN.url) && void 0 !== nN ? nN : null;
```

#### 65. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L648)

```diff
-               price: (0, Wp.g)(It)
+               price: (0, Mn.f)(YN)
```

#### 66. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L653) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L653)

```diff
-           children: [(0, Tt.jsx)(Ut.e, {
+           children: [(0, dN.jsx)(KN.d, {
```

#### 67. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L665)

```diff
-               (0, Dp.j)(jt).catch((() => {}))
+               (0, wn.f)(GN).catch((() => {}))
```

#### 68. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L674)

```diff
-           }), ot.resume && (0, Tt.jsx)(kt.e, {
+           }), XN.resume && (0, dN.jsx)(fN.f, {
```

#### 69. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L680)

```diff
-           }), ot.cancel && (0, Tt.jsx)(kt.J, {
+           }), XN.cancel && (0, dN.jsx)(fN.T, {
```

#### 70. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L704)

```diff
-               }(et, Dt, Pp(qt.currentPeriodEnd, (0, Gt.p)(At.code, "store:cancelKeepsUntil")))))
+               }(FN, wN, Dn(RN.currentPeriodEnd, (0, HN.l)(VN.code, "store:cancelKeepsUntil")))))
```

#### 71. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L714-L716` → after: `L714-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L714-L716) · [Before (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L714-L716)

```diff
-     var Fp = ht(2876),
-       np = ht(4304),
-       vp = ht(4276);
+     var vn = eN(2987),
+       In = eN(4374),
+       Sn = eN(4341);
```

#### 72. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L722` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L722) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L722)

```diff
-       } = (0, Gt.A)(), {
+       } = (0, HN.D)(), {
```

#### 73. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L724) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L724)

```diff
-       } = (0, qt.d)(), {
+       } = (0, RN.b)(), {
```

#### 74. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L726)

```diff
-       } = Rt, bt = (0, kp.usePurchasesAllowed)(), Ut = tt && ((0, Ht.Oc)(At) || Rt.ranksMayChange) && bt, {
+       } = ON, uN = (0, Fn.usePurchasesAllowed)(), KN = NN && ((0, aN.fd)(VN) || ON.ranksMayChange) && uN, {
```

#### 75. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L729)

```diff
-       } = (0, vp.f)(Mp.d, Ut);
+       } = (0, Sn.e)(Zn.e, KN);
```

#### 76. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L731-L732` → after: `L731-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L731-L732) · [Before (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L731-L732)

```diff
-           if (Ut) return Mp.d.watchAccount(), Yp.c.addRefetchListener("billing", ((tt, pt) => {
-             "reconnected" === tt ? Mp.d.refreshAfterReconnect(pt) : Mp.d.refresh()
+           if (KN) return Zn.e.watchAccount(), gn.d.addRefetchListener("billing", ((NN, nN) => {
+             "reconnected" === NN ? Zn.e.refreshAfterReconnect(nN) : Zn.e.refresh()
```

#### 77. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L734) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L734)

```diff
-         }), [Ut]), !Ut || !(0, Ht.Oc)(At) || null === kt || et !== Rt.whamm) return null;
+         }), [KN]), !KN || !(0, aN.fd)(VN) || null === fN || FN !== ON.whamm) return null;
```

#### 78. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L738)

```diff
-         Ot = (0, Gt.i)(ht.code, Tt, mt.at, {
+         LN = (0, HN.c)(eN.code, dN, rN.at, {
```

#### 79. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L744-L745` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L744-L745) · [Before (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L744-L745)

```diff
-         ft = null !== rt && (0, mp.g)(rt) ? function(tt, pt) {
-           const ht = Object.values(tt.subscriptions).find((tt => tt.store === pt && !(0, mp.h)(tt.status)));
+         jN = null !== BN && (0, fn.k)(BN) ? function(NN, nN) {
+           const eN = Object.values(NN.subscriptions).find((NN => NN.store === nN && !(0, fn.m)(NN.status)));
```

#### 80. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L755-L756` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L755-L756) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L755-L756)

```diff
-     var yp = ht(4705),
-       Np = ht(4771);
+     var Un = eN(4813),
+       Qn = eN(4866);
```

#### 81. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L768) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L768)

```diff
-       } = (0, Gt.A)(), [et, mt] = (0, Lt.useState)(kp.subscriptionsSold), Ot = pt && et;
+       } = (0, HN.D)(), [FN, rN] = (0, tN.useState)(Fn.subscriptionsSold), LN = nN && FN;
```

#### 82. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L772` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L772) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L772)

```diff
-           children: (0, Tt.jsx)(Np.c, {
+           children: (0, dN.jsx)(Qn.e, {
```

#### 83. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L776)

```diff
-         }), Ot && (0, Tt.jsx)(yp.c, {
+         }), LN && (0, dN.jsx)(Un.d, {
```

#### 84. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L785)

```diff
-           children: [(0, Tt.jsx)(ct.g, {}), Ut("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
+           children: [(0, dN.jsx)(EN.h, {}), KN("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
```

#### 85. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L792-L795` → after: `L792-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L792-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L792-L795) · [Before (L792-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L792-L795)

```diff
-     var xp = ht(37285),
-       Hp = ht(1797),
-       Vp = ht(5079),
-       cp = ht(3905);
+     var an = eN(37283),
+       Pn = eN(1842),
+       En = eN(5169),
+       mn = eN(3955);
```

#### 86. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L803)

```diff
-       } = (0, Gt.A)(), {
+       } = (0, HN.D)(), {
```

#### 87. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L806` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L806) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L806)

```diff
-       } = (0, vp.f)(Vp.f, pt);
+       } = (0, Sn.e)(En.d, nN);
```

#### 88. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L824)

```diff
-                 children: (0, cp.h)(ht, tt)
+                 children: (0, mn.i)(eN, NN)
```

#### 89. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L827)

```diff
-                 children: [new Date(tt.at).toLocaleDateString(), "number" === typeof tt.orderId && ` \xb7 ${ht("paymentHistory:order",{orderId:tt.orderId})}`]
+                 children: [new Date(NN.at).toLocaleDateString(), "number" === typeof NN.orderId && ` \xb7 ${eN("paymentHistory:order",{orderId:NN.orderId})}`]
```

#### 90. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L830)

```diff
-           }, (0, Vp.b)(tt))))
+           }, (0, En.c)(NN))))
```

#### 91. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L834-L839` → after: `L834-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L834-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L834-L839) · [Before (L834-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L834-L839)

```diff
-     var ap = ht(4774),
-       Ep = ht(1452),
-       Sp = ht(1429),
-       Jp = ht(1605),
-       th = ht(424),
-       ph = ht(4094);
+     var zn = eN(4872),
+       qn = eN(1478),
+       An = eN(1448),
+       Ne = eN(1635),
+       ne = eN(435),
+       ee = eN(4150);
```

#### 92. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L843) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L843)

```diff
-         ...th.dc.appStore
+         ...ne._b.appStore
```

#### 93. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L847` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L847) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L847)

```diff
-         ...th.dc.googlePlay
+         ...ne._b.googlePlay
```

#### 94. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L851` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L851) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L851)

```diff
-         ...th.dc.discord
+         ...ne._b.discord
```

#### 95. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L862` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L862) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L862)

```diff
-       } = (0, Gt.A)();
+       } = (0, HN.D)();
```

#### 96. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L874) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L874)

```diff
-           }), (0, Tt.jsx)(ph.e, {
+           }), (0, dN.jsx)(ee.d, {
```

#### 97. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L898)

```diff
-       } = (0, Gt.A)(), Rt = tt => null === tt ? "" : (0, Gt.i)(Lt.code, pt.message, tt, {
+       } = (0, HN.D)(), ON = NN => null === NN ? "" : (0, HN.c)(tN.code, nN.message, NN, {
```

#### 98. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L913)

```diff
-     var Ah = ht(6672);
+     var ue = eN(6716);
```

#### 99. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L922` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L922) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L922)

```diff
-       } = (0, qt.d)(), {
+       } = (0, RN.b)(), {
```

#### 100. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L924)

```diff
-       } = (0, Gt.A)(), [bt, Ut] = (0, Lt.useState)(!1), [et, mt] = (0, Lt.useState)(null), [Ot, rt] = (0, Lt.useState)(null), ft = (0, Lt.useRef)(pt);
+       } = (0, HN.D)(), [uN, KN] = (0, tN.useState)(!1), [FN, rN] = (0, tN.useState)(null), [LN, BN] = (0, tN.useState)(null), jN = (0, tN.useRef)(nN);
```

#### 101. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L932` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L932) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L932)

```diff
-         children: [(0, Tt.jsxs)(kt.J, {
+         children: [(0, dN.jsxs)(fN.T, {
```

#### 102. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L939` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L939) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L939)

```diff
-                   if (!ft.current) return Ep.d.ok();
+                   if (!jN.current) return qn.c.ok();
```

#### 103. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L960-L962` → after: `L960-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L960-L962) · [Before (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L960-L962)

```diff
-                     }).getResult()) return Ep.d.ok();
-                   const Rt = await (0, ut.postJsonWithMetricsCookiesAndJsonResponse)(`${Sp.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
-                     gameState: lt.b.get("gameState")
+                     }).getResult()) return qn.c.ok();
+                   const ON = await (0, MN.postJsonWithMetricsCookiesAndJsonResponse)(`${An.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
+                     gameState: sN.d.get("gameState")
```

#### 104. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L966` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L966) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L966)

```diff
-                   if (Rt.error) return Ep.d.error(Rt.error);
+                   if (ON.error) return qn.c.error(ON.error);
```

#### 105. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L977` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L977) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L977)

```diff
-                   return Ah.d.stopRecordingHere("the player deleted their account", {
+                   return ue.c.stopRecordingHere("the player deleted their account", {
```

#### 106. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L983)

```diff
-                   }), Ep.d.ok()
+                   }), qn.c.ok()
```

#### 107. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L996` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L996) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L996)

```diff
-             children: (0, Tt.jsx)(Ct.b, {})
+             children: (0, dN.jsx)(bN.c, {})
```

#### 108. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1012)

```diff
-         } = await (0, Op.l)(xt.d.getPlayerProfile(tt, {
+         } = await (0, dn.k)(xN.d.getPlayerProfile(NN, {
```

#### 109. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1015` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1015) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1015)

```diff
-         return null !== pt && Date.now() - pt >= 7 * Ht.g
+         return null !== nN && Date.now() - nN >= 7 * aN.j
```

#### 110. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1020-L1022` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1020-L1022) · [Before (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1020-L1022)

```diff
-     var eh = ht(4878),
-       kh = ht(6004),
-       mh = ht(5997);
+     var fe = eN(4959),
+       re = eN(6104),
+       de = eN(6097);
```

#### 111. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1030` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1030) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1030)

```diff
-       } = (0, Gt.A)(), {
+       } = (0, HN.D)(), {
```

#### 112. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1033)

```diff
-       } = (0, vp.f)(eh.c, pt), At = null === Lt ? null : (0, eh.d)(Lt);
+       } = (0, Sn.e)(fe.b, nN), VN = null === tN ? null : (0, fe.c)(tN);
```

#### 113. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1039` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1039) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1039)

```diff
-         }), null === At && !Rt && (0, Tt.jsx)(Ct.b, {}), null === At && Rt && (0, Tt.jsxs)("div", {
+         }), null === VN && !ON && (0, dN.jsx)(bN.c, {}), null === VN && ON && (0, dN.jsxs)("div", {
```

#### 114. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1041)

```diff
-           children: [ht("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Tt.jsx)(kt.e, {
+           children: [eN("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, dN.jsx)(fN.f, {
```

#### 115. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1044) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1044)

```diff
-               eh.c.refresh()
+               fe.b.refresh()
```

#### 116. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1058)

```diff
-             const Rt = mh.f[Lt];
+             const ON = de.d[tN];
```

#### 117. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1067` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1067) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1067)

```diff
-                   (0, kh.g)(Rt, pt, {
+                   (0, re.e)(ON, nN, {
```

#### 118. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1071) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1071)

```diff
-                 children: ht(mh.j[Rt].text)
+                 children: eN(de.g[ON].text)
```

#### 119. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1087` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1087) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1087)

```diff
-       } = (0, Gt.A)(), {
+       } = (0, HN.D)(), {
```

#### 120. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1089-L1091` → after: `L1089-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1089-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1089-L1091) · [Before (L1089-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1089-L1091)

```diff
-       } = (0, lt.l)(["hideSocialLocationFrom"]), rt = (0, kp.usePurchasesAllowed)(), ft = (0, ap.g)();
-       (0, ep.f)();
-       const Kt = (0, it.e)(),
+       } = (0, sN.s)(["hideSocialLocationFrom"]), BN = (0, Fn.usePurchasesAllowed)(), jN = (0, zn.j)();
+       (0, Hn.h)();
+       const TN = (0, hN.c)(),
```

#### 121. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1095-L1096` → after: `L1095-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1095-L1096) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1095-L1096)

```diff
-         } = (0, qt.d)(),
-         [Yt, Bt] = (0, Lt.useState)(null !== (pt = ot.getPlayerName()) && void 0 !== pt ? pt : ""),
+         } = (0, RN.b)(),
+         [JN, iN] = (0, tN.useState)(null !== (nN = XN.getPlayerName()) && void 0 !== nN ? nN : ""),
```

#### 122. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1098)

```diff
-         st = (0, Ht.uc)((0, Gt.p)(mt.code, "general:timeLeft"), ot.superRankInfo),
+         oN = (0, aN.Kc)((0, HN.l)(rN.code, "general:timeLeft"), XN.superRankInfo),
```

#### 123. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1101-L1104` → after: `L1101-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1101-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1101-L1104) · [Before (L1101-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1101-L1104)

```diff
-         pp = (0, zt.g)(tp),
-         hp = (0, ct.t)(tp),
-         Lp = (0, zt.d)(tp),
-         Rp = (0, ct.l)(pp.id),
+         Nn = (0, mN.m)(AN),
+         nn = (0, EN.u)(AN),
+         en = (0, mN.i)(AN),
+         tn = (0, EN.n)(Nn.id),
```

#### 124. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1109` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1109) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1109)

```diff
-         } = (0, Ft.c)(nt.c),
+         } = (0, vN.d)(IN.d),
```

#### 125. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1113)

```diff
-             (0, np.b)({
+             (0, In.e)({
```

#### 126. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1119` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1119) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1119)

```diff
-           children: [(0, Tt.jsx)(ct.g, {}), et(Rp.giftKey)]
+           children: [(0, dN.jsx)(EN.h, {}), FN(tn.giftKey)]
```

#### 127. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1121-L1124` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1121-L1124) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1121-L1124)

```diff
-         Tp = (0, ct.i)(ot.getPlayerRanks(), tp),
-         Op = (0, ct.o)(ot.superRankInfo, tp),
-         rp = pp.id !== Vt.q.id || (0, Ht.Oc)(ot.superRankInfo),
-         fp = rp && !Tp && (0, Ht.Oc)(ot.superRankInfo) ? ot.superRankInfo : null,
+         rn = (0, EN.k)(XN.getPlayerRanks(), AN),
+         dn = (0, EN.p)(XN.superRankInfo, AN),
+         Ln = Nn.id !== PN.q.id || (0, aN.fd)(XN.superRankInfo),
+         Bn = Ln && !rn && (0, aN.fd)(XN.superRankInfo) ? XN.superRankInfo : null,
```

#### 128. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1134` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1134) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1134)

```diff
-         Dp = (0, Nt.h)({
+         wn = (0, QN.f)({
```

#### 129. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1153)

```diff
-         tt !== Yt && ((0, Zt.f)(tt) ? (tt = (0, Zt.g)(tt), Xt(et("homePage:nameCharacters"))) : Xt(null), Qp.current && (Qp.current.value = tt), Bt(tt))
+         NN !== JN && ((0, kN.m)(NN) ? (NN = (0, kN.n)(NN), cN(FN("homePage:nameCharacters"))) : cN(null), Yn.current && (Yn.current.value = NN), iN(NN))
```

#### 130. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1159` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1159) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1159)

```diff
-         Bt(null !== (tt = ot.getPlayerName()) && void 0 !== tt ? tt : "")
+         iN(null !== (NN = XN.getPlayerName()) && void 0 !== NN ? NN : "")
```

#### 131. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1191)

```diff
-                 to: (0, yt.k)({
+                 to: (0, UN.i)({
```

#### 132. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1195` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1195) · [Before (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1195)

```diff
-                   lt.b.set({
+                   sN.d.set({
```

#### 133. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1199` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1199) · [Before (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1199)

```diff
-                 children: [(0, Tt.jsx)(Ut.e, {
+                 children: [(0, dN.jsx)(KN.d, {
```

#### 134. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1208` → after: `L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1208) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1208)

```diff
-                 children: [Qt.featureFlags.canChangeName && (0, Tt.jsx)(Mt.b, {
+                 children: [gN.featureFlags.canChangeName && (0, dN.jsx)(ZN.d, {
```

#### 135. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1211` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1211) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1211)

```diff
-                   maxLength: Zt.d,
+                   maxLength: kN.h,
```

#### 136. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1216)

```diff
-                   forcedText: ip || !Qt.featureFlags.canChangeName ? Yt : null,
+                   forcedText: Tn || !gN.featureFlags.canChangeName ? JN : null,
```

#### 137. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1219)

```diff
-                 }), (0, Tt.jsx)(kt.e, {
+                 }), (0, dN.jsx)(fN.f, {
```

#### 138. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1222` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1222) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1222)

```diff
-                     vp((0, Zt.c)())
+                     Sn((0, kN.f)())
```

#### 139. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1224) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1224)

```diff
-                   children: (0, Tt.jsx)(Ut.e, {
+                   children: (0, dN.jsx)(KN.d, {
```

#### 140. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1232` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1232) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1232)

```diff
-               }), (0, Tt.jsx)(kt.e, {
+               }), (0, dN.jsx)(fN.f, {
```

#### 141. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1236-L1241` → after: `L1236-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1236-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1236-L1241) · [Before (L1236-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1236-L1241)

```diff
-                   Yt.length < Zt.e ? Xt(et("homePage:changeNameMinLengthError", {
-                     length: Zt.e
-                   })) : Yt.length > Zt.d ? Xt(et("homePage:changeNameMaxLengthError", {
-                     length: Zt.d
-                   })) : (qp(!0), Xt(null), (0, gt.e)(ot, Yt).then((tt => {
-                     qp(!1), "taken" === tt.outcome ? Xt(et("homePage:nameTaken")) : "refused" === tt.outcome ? Xt(tt.message) : "failed" === tt.outcome && Xt(et((0, gt.d)(tt.failure)))
+                   JN.length < kN.i ? cN(FN("homePage:changeNameMinLengthError", {
+                     length: kN.i
+                   })) : JN.length > kN.h ? cN(FN("homePage:changeNameMaxLengthError", {
+                     length: kN.h
+                   })) : (hn(!0), cN(null), (0, pN.i)(XN, JN).then((NN => {
+                     hn(!1), "taken" === NN.outcome ? cN(FN("homePage:nameTaken")) : "refused" === NN.outcome ? cN(NN.message) : "failed" === NN.outcome && cN(FN((0, pN.f)(NN.failure)))
```

#### 142. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1250` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1250) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1250)

```diff
-           }), (0, Tt.jsx)(jt.c, {
+           }), (0, dN.jsx)(GN.e, {
```

#### 143. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1252-L1255` → after: `L1252-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1252-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1252-L1255) · [Before (L1252-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1252-L1255)

```diff
-               if ((0, Jt.q)(Ot)) {
-                 const tt = (0, Gt.p)(mt.code, "general:timeLeft"),
-                   pt = (0, Ht.ib)(tt, Date.now(), Ot + Jt.o);
-                 return `${et("settingsMenu:hideSocialLocation")} (${et("general:timeLeft",{time:pt})})`
+               if ((0, qN.m)(LN)) {
+                 const NN = (0, HN.l)(rN.code, "general:timeLeft"),
+                   nN = (0, aN.qb)(NN, Date.now(), LN + qN.k);
+                 return `${FN("settingsMenu:hideSocialLocation")} (${FN("general:timeLeft",{time:nN})})`
```

#### 144. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1260` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1260) · [Before (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1260)

```diff
-               const tt = !(0, Jt.q)(Ot);
+               const NN = !(0, qN.m)(LN);
```

#### 145. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1265` → after: `L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1265) · [Before (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1265)

```diff
-                 lt.b.set({
+                 sN.d.set({
```

#### 146. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1272` → after: `L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1272) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1272)

```diff
-             checked: (0, Jt.q)(Ot),
+             checked: (0, qN.m)(LN),
```

#### 147. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1279` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1279) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1279)

```diff
-             }), sp && (0, Tt.jsx)(Ct.b, {}), !sp && (0, Tt.jsx)(xp.b, {
+             }), yn && (0, dN.jsx)(bN.c, {}), !yn && (0, dN.jsx)(an.e, {
```

#### 148. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1290` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1290) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1290)

```diff
-             }), (0, Tt.jsx)(wt.e, {
+             }), (0, dN.jsx)(lN.b, {
```

#### 149. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1297` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1297) · [Before (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1297)

```diff
-               }), (0, Tt.jsxs)(kt.J, {
+               }), (0, dN.jsxs)(fN.T, {
```

#### 150. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1306) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1306)

```diff
-                 children: [(0, Tt.jsx)(Ut.e, {
+                 children: [(0, dN.jsx)(KN.d, {
```

#### 151. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1315` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1315) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1315)

```diff
-               children: (0, Tt.jsx)(ct.e, {
+               children: (0, dN.jsx)(EN.d, {
```

#### 152. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1325)

```diff
-               children: (0, Tt.jsx)(ct.e, {
+               children: (0, dN.jsx)(EN.d, {
```

#### 153. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1336` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1336) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1336)

```diff
-                   (0, Fp.s)({
+                   (0, vn.m)({
```

#### 154. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1342) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1342)

```diff
-                 children: [(0, Tt.jsx)(ct.g, {}), et(null !== Op ? "store:upgradeToHyperRank" : Rp.getKey)]
+                 children: [(0, dN.jsx)(EN.h, {}), FN(null !== dn ? "store:upgradeToHyperRank" : tn.getKey)]
```

#### 155. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1346) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1346)

```diff
-             }), (0, Tt.jsx)(ap.b, {
+             }), (0, dN.jsx)(zn.e, {
```

#### 156. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1353` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1353) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1353)

```diff
-               children: [(0, Tt.jsx)(ct.e, {
+               children: [(0, dN.jsx)(EN.d, {
```

#### 157. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1363-L1364` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1363-L1364) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1363-L1364)

```diff
-               children: [!(0, Ht.Oc)(ot.superRankInfo) && (0, Tt.jsx)(wp, {
-                 subscribable: pp.id === Vt.d.id,
+               children: [!(0, aN.fd)(XN.superRankInfo) && (0, dN.jsx)(xn, {
+                 subscribable: Nn.id === PN.f.id,
```

#### 158. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1375` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1375) · [Before (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1375)

```diff
-             }), (0, Tt.jsx)(ap.b, {
+             }), (0, dN.jsx)(zn.e, {
```

#### 159. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1407-L1412` → after: `L1407-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1407-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1407-L1412) · [Before (L1407-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1407-L1412)

```diff
-     var fh = ht(37293),
-       Kh = ht(5494),
-       ih = ht(1750),
-       qh = ht(2444),
-       oh = ht(11531),
-       Ih = ht(37309);
+     var Te = eN(37289),
+       he = eN(5573),
+       Re = eN(1783),
+       Xe = eN(2502),
+       Ye = eN(11711),
+       ge = eN(37305);
```

#### 160. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1417-L1418` → after: `L1417-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1417-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1417-L1418) · [Before (L1417-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1417-L1418)

```diff
-       } = (0, Gt.A)();
-       return (0, qh.i)("localPlayerAlive") ? (0, Tt.jsx)(oh.c, {
+       } = (0, HN.D)();
+       return (0, Xe.k)("localPlayerAlive") ? (0, dN.jsx)(Ye.b, {
```

#### 161. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1422` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1422) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1422)

```diff
-         onClick: Ih.h
+         onClick: ge.e
```

#### 162. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1425` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1425) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1425)

```diff
-     var Yh = ht(37331);
+     var ie = eN(37313);
```

#### 163. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1433` → after: `L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1433) · [Before (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1433)

```diff
-         } = (0, Gt.A)(), {
+         } = (0, HN.D)(), {
```

#### 164. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1437` → after: `L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1437) · [Before (L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1437)

```diff
-         } = (0, lt.l)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Ut = (0, ot.j)("hideCoordinates");
+         } = (0, sN.s)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), KN = (0, XN.k)("hideCoordinates");
```

#### 165. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1454` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1454) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1454)

```diff
-             }), (0, Tt.jsx)(fh.g, {})]
+             }), (0, dN.jsx)(Te.f, {})]
```

#### 166. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1464` → after: `L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1464) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1464)

```diff
-               options: Object.entries(Gt.k).map((tt => {
+               options: Object.entries(HN.j).map((NN => {
```

#### 167. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1487` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1487) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1487)

```diff
-           }), pt && bt && (0, Yh.d)() && (0, Tt.jsx)(Qh, {}), !(0, Qt.isMobileApp)() && (0, ih.m)() && Qt.featureFlags.useForceRotateForceFullscreenOverlay && (0, Tt.jsx)(jt.c, {
+           }), nN && uN && (0, ie.e)() && (0, dN.jsx)(Je, {}), !(0, gN.isMobileApp)() && (0, Re.f)() && gN.featureFlags.useForceRotateForceFullscreenOverlay && (0, dN.jsx)(GN.e, {
```

#### 168. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1491` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1491) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1491)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 169. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1495` → after: `L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1495) · [Before (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1495)

```diff
-           }), (0, Tt.jsx)(jt.c, {
+           }), (0, dN.jsx)(GN.e, {
```

#### 170. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1499) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1499)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 171. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1504` → after: `L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1504) · [Before (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1504)

```diff
-           }), (0, Tt.jsx)(jt.c, {
+           }), (0, dN.jsx)(GN.e, {
```

#### 172. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1508` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1508) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1508)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 173. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1513` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1513) · [Before (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1513)

```diff
-           }), (0, Tt.jsx)(jt.c, {
+           }), (0, dN.jsx)(GN.e, {
```

#### 174. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1517` → after: `L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1517) · [Before (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1517)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 175. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1521` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1521) · [Before (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1521)

```diff
-           }), (0, Tt.jsx)(jt.c, {
+           }), (0, dN.jsx)(GN.e, {
```

#### 176. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1525` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1525) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1525)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 177. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1529` → after: `L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1529) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1529)

```diff
-           }), (0, Jp.v)() && (0, Tt.jsx)(jt.c, {
+           }), (0, Ne.u)() && (0, dN.jsx)(GN.e, {
```

#### 178. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1533` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1533) · [Before (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1533)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 179. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1537` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1537) · [Before (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1537)

```diff
-           }), (0, Tt.jsx)(jt.c, {
+           }), (0, dN.jsx)(GN.e, {
```

#### 180. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1541` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1541) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1541)

```diff
-               lt.b.set({
+               sN.d.set({
```

#### 181. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1545` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1545) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1545)

```diff
-           }), Qt.featureFlags.useSocialFeatures && (0, Tt.jsx)(jt.c, {
+           }), gN.featureFlags.useSocialFeatures && (0, dN.jsx)(GN.e, {
```

#### 182. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1549` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1549) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1549)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 183. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1553` → after: `L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1553) · [Before (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1553)

```diff
-           }), (0, Tt.jsx)(jt.c, {
+           }), (0, dN.jsx)(GN.e, {
```

#### 184. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1557` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1557) · [Before (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1557)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 185. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1561` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1561) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1561)

```diff
-           }), (0, Tt.jsx)(jt.c, {
+           }), (0, dN.jsx)(GN.e, {
```

#### 186. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1565` → after: `L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1565) · [Before (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1565)

```diff
-               lt.b.setClientEscMenuOptions({
+               sN.d.setClientEscMenuOptions({
```

#### 187. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1576` → after: `L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1576) · [Before (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1576)

```diff
-         } = (0, Gt.A)(), {
+         } = (0, HN.D)(), {
```

#### 188. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1580)

```diff
-         } = (0, lt.l)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
+         } = (0, sN.s)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
```

#### 189. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1583` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1583) · [Before (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1583)

```diff
-           children: [(0, Tt.jsx)(jt.j, {
+           children: [(0, dN.jsx)(GN.i, {
```

#### 190. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1590` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1590) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1590)

```diff
-               lt.b.set({
+               sN.d.set({
```

#### 191. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1595` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1595) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1595)

```diff
-           }), (0, Tt.jsx)(jt.j, {
+           }), (0, dN.jsx)(GN.i, {
```

#### 192. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1602) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1602)

```diff
-               lt.b.set({
+               sN.d.set({
```

#### 193. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/197.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/197.js#L1607)

```diff
-           }), (0, Tt.jsx)(jt.c, {
+           }), (0, dN.jsx)(GN.e, {
```
