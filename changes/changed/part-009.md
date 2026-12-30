# Changed — Bundle Modifications Report (Part 009 / 135)

- **Updated at**: `2026-12-30T17:22 JST`
- **Part**: `9 / 135` (**387** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (2015 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1384. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16263-L16266` → after: `L16519-L16524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16519-L16524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16519-L16524) · [Before (L16263-L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16263-L16266)

```diff
-       return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-         for (Vc(KK[wc[12]] = wc[2], KK[wc[5]] = 'HCnBs2iTWU&`DluS^vgMrh/oLz,PJA+@3<_;Zq16f$8jdXEw~cR9x50m:OeI[NQ|.*%4bF(#)="{?y!t7}V]aK>GYkp', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[0]].length, KK[-wc[10]] = [], KK[wc[8]] = wc[1], KK[-wc[9]] = wc[1], KK[wc[7]] = -w … [truncated]
-           if (KK[wc[6]] = KK[wc[5]].indexOf(KK[wc[0]][KK[wc[3]]]), KK[wc[6]] !== -wc[2])
-             if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[6]];
+       return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(ww) {
+         var dw, xw, sw, Kw, ow, vw, Ow;
+         for (Cc(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = Kc[0], ow = Kc[0], vw = -Kc[1]), Ow = Kc[0]; Ow < xw; Ow++) {
+           var Ww = 'UuJjmBeSLWDGcoi#0P^XThF3+R%9pQ~qv7d&.,*wk_lrnY)t1!:A]MZN>;`ay=I${52HKCV"bx8}|@4Eg/(6Oz<[fs?'.indexOf(dw[Ow]);
+           if (Ww !== -Kc[1])
+             if (vw < Kc[0]) vw = Ww;
```

#### 1385. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16268` → after: `L16526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16526) · [Before (L16268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16268)

```diff
-               Vc(KK[wc[7]] += KK[wc[6]] * wc[30], KK[wc[8]] |= KK[wc[7]] << KK[-wc[9]], KK[-wc[9]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+               Cc(vw += Ww * Kc[26], Kw |= vw << ow, ow += (vw & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1386. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16270-L16274` → after: `L16528-L16534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16528-L16534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16528-L16534) · [Before (L16270-L16274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16270-L16274)

```diff
-                 Vc(KK[-wc[10]].push(KK[wc[8]] & wc[11]), KK[wc[8]] >>= wc[3], KK[-wc[9]] -= wc[3])
-               } while (KK[-wc[9]] > wc[23]);
-               KK[wc[7]] = -wc[2]
-             } return KK[wc[7]] > -wc[2] && KK[-wc[10]].push((KK[wc[8]] | KK[wc[7]] << KK[-wc[9]]) & wc[11]), pc(KK[-wc[10]])
-       }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+                 Cc(sw.push(Kw & Kc[3]), Kw >>= Kc[2], ow -= Kc[2])
+               } while (ow > Kc[20]);
+               vw = -Kc[1]
+             }
+         }
+         return vw > -Kc[1] && sw.push((Kw | vw << ow) & Kc[3]), vc(sw)
+       }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1387. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16278` → after: `L16538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16538) · [Before (L16278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16278)

```diff
-       return KK[wc[12]] = wc[2], typeof TR !== wc[17] && TR ? (new TR).decode(new GR(KK[wc[1]])) : typeof ER !== wc[17] && ER ? ER.from(KK[wc[1]]).toString("utf-8") : nR(KK[wc[1]])
+       return ww[Kc[4]] = Kc[1], typeof Xt !== Kc[10] && Xt ? (new Xt).decode(new Bt(ww[Kc[0]])) : typeof Lt !== Kc[10] && Lt ? Lt.from(ww[Kc[0]]).toString("utf-8") : dc(ww[Kc[0]])
```

#### 1388. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16282-L16295` → after: `L16542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16542) · [Before (L16282-L16295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16282-L16295)

```diff
-       if (KK[wc[12]] = wc[14], KK[wc[1]] === function(...KK) {
-           return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-             for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = '!rXbdAmiv6E~UpjTBM80,CG(2N=%fg:4xD"kIP$?@a7>.]}L5OoJ#uF)en_Q[1/htY&R9|zZsWH;*3SlKyw{V^qc`+<', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[-wc[26]] = KK[wc[0]].length, KK[wc[37]] = [], KK[wc[31]] = wc[1], KK[-wc[32]] = wc[1], KK[-wc … [truncated]
-               if (KK[-wc[28]] = KK[wc[27]].indexOf(KK[wc[0]][KK[wc[3]]]), KK[-wc[28]] !== -wc[2])
-                 if (KK[-wc[29]] < wc[1]) KK[-wc[29]] = KK[-wc[28]];
-                 else {
-                   Vc(KK[-wc[29]] += KK[-wc[28]] * wc[30], KK[wc[31]] |= KK[-wc[29]] << KK[-wc[32]], KK[-wc[32]] += (KK[-wc[29]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
-                   do {
-                     Vc(KK[wc[37]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[-wc[32]] -= wc[3])
-                   } while (KK[-wc[32]] > wc[23]);
-                   KK[-wc[29]] = -wc[2]
-                 } return KK[-wc[29]] > -wc[2] && KK[wc[37]].push((KK[wc[31]] | KK[-wc[29]] << KK[-wc[32]]) & wc[11]), pc(KK[wc[37]])
-           }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
-         }(101) + wc[75]) return KK[wc[2]] + KK[wc[38]]
+       if (ww[Kc[4]] = Kc[15], ww[Kc[0]] === oc(118) + Kc[78]) return ww[Kc[1]] + ww[Kc[16]]
```

#### 1389. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16300` → after: `L16547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16547) · [Before (L16300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16300)

```diff
-     function Xc(KK, wK, iK, pK = {}, aK, AK, XK, VK) {
+     function Sc(ww, dw, xw, sw = {}, Kw, ow, vw, Ow, Ww) {
```

#### 1390. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16302` → after: `L16549-L16593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16549-L16593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16549-L16593) · [Before (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16302)

```diff
-           return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = aK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+           function dw(ww) {
+             return typeof Gt[ww] === Kc[10] ? Gt[ww] = function(...ww) {
+               for (Cc(ww[Kc[4]] = Kc[1], ww[-Kc[34]] = '}<~zA=_NnDSoObGKXQFxi@7e`!,j#&]TEBZk)c|LHPvC[YdR"5hu(9+U;^/m6y*1rJ0IV>ta8MlswWp$2{q.3:?%f4g', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[16]].length, ww[Kc[27]] = [], ww[Kc[5]] = Kc[0], ww[Kc[28]] = Kc[0], ww[Kc … [truncated]
+                 if (ww[Kc[24]] = ww[-Kc[34]].indexOf(ww[Kc[16]][ww[-Kc[33]]]), ww[Kc[24]] !== -Kc[1])
+                   if (ww[Kc[20]] < Kc[0]) ww[Kc[20]] = ww[Kc[24]];
+                   else {
+                     Cc(ww[Kc[20]] += ww[Kc[24]] * Kc[26], ww[Kc[5]] |= ww[Kc[20]] << ww[Kc[28]], ww[Kc[28]] += (ww[Kc[20]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
+                     do {
+                       Cc(ww[Kc[27]].push(ww[Kc[5]] & Kc[3]), ww[Kc[5]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
+                     } while (ww[Kc[28]] > Kc[20]);
+                     ww[Kc[20]] = -Kc[1]
+                   } return ww[Kc[20]] > -Kc[1] && ww[Kc[27]].push((ww[Kc[5]] | ww[Kc[20]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[27]])
+             }(Ft[ww]) : Gt[ww]
+           }
+ 
+           function xw(...ww) {
+ ... (29 more added lines; see GitHub link above)
```

#### 1391. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16304-L16306` → after: `L16595-L16597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16595-L16597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16595-L16597) · [Before (L16304-L16306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16304-L16306)

```diff
-           for (Vc(KK[wc[12]] = wc[2], KK[-wc[40]] = 'Zmow/9vY^"X<t+1qAS_aQf#b~Plh3r@cuOECx=L|WUMJ.>7p50Bn$FRkGIV]K&g)!?d8*H}z`y;N{6j4es,2Di([:%T', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[38]].length, KK[wc[42]] = [], KK[wc[31]] = wc[1], KK[wc[21]] = wc[1], KK[wc[7] … [truncated]
-             if (KK[wc[41]] = KK[-wc[40]].indexOf(KK[wc[38]][KK[-wc[39]]]), KK[wc[41]] !== -wc[2])
-               if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[41]];
+           for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'z#~%=6@q5ENyPCjVIr^/7&{Q<n>b_MOkLU(oBHi)]hG!`$S*8ueasA:c;}?2Xv"f4D3,dxW+p0[9ZYFRg1TKJwt.|lm', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[23]].length, ww[Kc[8]] = [], ww[Kc[27]] = Kc[0], ww[Kc[28]] = Kc[0], ww[-Kc[25] … [truncated]
+             if (ww[Kc[24]] = ww[Kc[11]].indexOf(ww[Kc[23]][ww[Kc[9]]]), ww[Kc[24]] !== -Kc[1])
+               if (ww[-Kc[25]] < Kc[0]) ww[-Kc[25]] = ww[Kc[24]];
```

#### 1392. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16308` → after: `L16599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16599) · [Before (L16308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16308)

```diff
-                 Vc(KK[wc[7]] += KK[wc[41]] * wc[30], KK[wc[31]] |= KK[wc[7]] << KK[wc[21]], KK[wc[21]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                 Cc(ww[-Kc[25]] += ww[Kc[24]] * Kc[26], ww[Kc[27]] |= ww[-Kc[25]] << ww[Kc[28]], ww[Kc[28]] += (ww[-Kc[25]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1393. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16310-L16315` → after: `L16601-L16606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16601-L16606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16601-L16606) · [Before (L16310-L16315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16310-L16315)

```diff
-                   Vc(KK[wc[42]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[21]] -= wc[3])
-                 } while (KK[wc[21]] > wc[23]);
-                 KK[wc[7]] = -wc[2]
-               } return KK[wc[7]] > -wc[2] && KK[wc[42]].push((KK[wc[31]] | KK[wc[7]] << KK[wc[21]]) & wc[11]), pc(KK[wc[42]])
-         }), Vc(XK = void 0, VK = {
-           [ic(103)]: function(...KK) {
+                   Cc(ww[Kc[8]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
+                 } while (ww[Kc[28]] > Kc[20]);
+                 ww[-Kc[25]] = -Kc[1]
+               } return ww[-Kc[25]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[27]] | ww[-Kc[25]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[8]])
+         }), oc(120) + "3" in Wc && vw(), Cc(Ow = void 0, Ww = {
+           [oc(Kc[92])]: function(...ww) {
```

#### 1394. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16317-L16320` → after: `L16608-L16611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16608-L16611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16608-L16611) · [Before (L16317-L16320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16317-L16320)

```diff
-               return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-                 for (Vc(KK[wc[12]] = wc[2], KK[-wc[47]] = 'tmnXieuH5oq6&l9WF%$gUv*@fRc},<Y8QP.rOhGAwBsKMT#~NJ204C=ZSVk{x!z^|L":DaIbdp;E/+)`([_]y>31?7j', KK[-wc[43]] = "" + (KK[wc[1]] || ""), KK[wc[46]] = KK[-wc[43]].length, KK[wc[42]] = [], KK[wc[44]] = wc[1], KK[-wc[49]] = wc[1] … [truncated]
-                   if (KK[wc[48]] = KK[-wc[47]].indexOf(KK[-wc[43]][KK[wc[45]]]), KK[wc[48]] !== -wc[2])
-                     if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[48]];
+               return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
+                 for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'IabSw%q/z$?+.DE(U4Vh|2o>NsWv]Tx@LFe&dJZ,Q*tR{)K:"gH89YCP<OiB_=^!A}y#Gfljm;MnX0p5k6r~7`u13[c', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[23]].length, ww[Kc[14]] = [], ww[Kc[37]] = Kc[0], ww[Kc[28]] = Kc[0], ww[ … [truncated]
+                   if (ww[Kc[24]] = ww[Kc[11]].indexOf(ww[Kc[23]][ww[Kc[2]]]), ww[Kc[24]] !== -Kc[1])
+                     if (ww[Kc[36]] < Kc[0]) ww[Kc[36]] = ww[Kc[24]];
```

#### 1395. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16322` → after: `L16613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16613) · [Before (L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16322)

```diff
-                       Vc(KK[wc[23]] += KK[wc[48]] * wc[30], KK[wc[44]] |= KK[wc[23]] << KK[-wc[49]], KK[-wc[49]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                       Cc(ww[Kc[36]] += ww[Kc[24]] * Kc[26], ww[Kc[37]] |= ww[Kc[36]] << ww[Kc[28]], ww[Kc[28]] += (ww[Kc[36]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1396. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16324-L16328` → after: `L16615-L16619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16615-L16619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16615-L16619) · [Before (L16324-L16328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16324-L16328)

```diff
-                         Vc(KK[wc[42]].push(KK[wc[44]] & wc[11]), KK[wc[44]] >>= wc[3], KK[-wc[49]] -= wc[3])
-                       } while (KK[-wc[49]] > wc[23]);
-                       KK[wc[23]] = -wc[2]
-                     } return KK[wc[23]] > -wc[2] && KK[wc[42]].push((KK[wc[44]] | KK[wc[23]] << KK[-wc[49]]) & wc[11]), pc(KK[wc[42]])
-               }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+                         Cc(ww[Kc[14]].push(ww[Kc[37]] & Kc[3]), ww[Kc[37]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
+                       } while (ww[Kc[28]] > Kc[20]);
+                       ww[Kc[36]] = -Kc[1]
+                     } return ww[Kc[36]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[37]] | ww[Kc[36]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[14]])
+               }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1397. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16331-L16332` → after: `L16622-L16623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16622-L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16622-L16623) · [Before (L16331-L16332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16331-L16332)

```diff
-               [KK[wc[27]], KK[wc[50]], KK[wc[4]]], KK[wc[53]]
-             ] = Kc, console[wK(wc[29])]("" + KK[wc[27]][wK(105)](".") + (wK(wc[101]) + wK(107)) + KK[wc[4]][wK(wc[9]) + "me"] + wK(wc[105]) + KK[wc[50]]))
+               [ww[Kc[38]], ww[Kc[1]], ww[Kc[13]]], ww[Kc[15]]
+             ] = sc, console[dw(125)]("" + ww[Kc[38]][dw(126)](".") + (dw(Kc[39]) + dw(Kc[40])) + ww[Kc[13]][dw(Kc[101]) + "me"] + dw(Kc[37]) + ww[Kc[1]]))
```

#### 1398. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16334` → after: `L16625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16625) · [Before (L16334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16334)

```diff
-         }), wK === AK(110) + AK(111)) {
+         }), dw === oc(Kc[215]) + ow(Kc[99])) {
```

#### 1399. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16337-L16340` → after: `L16628-L16631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16628-L16631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16628-L16631) · [Before (L16337-L16340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16337-L16340)

```diff
-             return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-               for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = 'Nct)2{A1V_>,"d`F}(5|48=0?nUXh[@/DB*e3Tmq7rzgSIj.yH$#:&MCE9~i%p^<;6xLJskw+KGRlv!u]fbZWQoaPOY', KK[-wc[51]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[-wc[51]].length, KK[wc[42]] = [], KK[wc[8]] = wc[1], KK[wc[52]] = wc[1], KK[ … [truncated]
-                 if (KK[wc[41]] = KK[wc[27]].indexOf(KK[-wc[51]][KK[wc[3]]]), KK[wc[41]] !== -wc[2])
-                   if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[41]];
+             return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
+               for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = ':rfAqFKmHZocLGBaMWOi$V[y^*(X@5n~g&;Ip+)2Cl,QD!9]7vkJRU?S.8#t=j1>|u3x`N{6Ee4Ph"}_%wz0/<sTbYd', ww[Kc[41]] = "" + (ww[Kc[0]] || ""), ww[-Kc[42]] = ww[Kc[41]].length, ww[Kc[14]] = [], ww[Kc[27]] = Kc[0], ww[Kc[37]] = Kc[0], ww[- … [truncated]
+                 if (ww[Kc[43]] = ww[Kc[11]].indexOf(ww[Kc[41]][ww[Kc[9]]]), ww[Kc[43]] !== -Kc[1])
+                   if (ww[-Kc[30]] < Kc[0]) ww[-Kc[30]] = ww[Kc[43]];
```

#### 1400. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16342` → after: `L16633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16633) · [Before (L16342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16342)

```diff
-                     Vc(KK[wc[23]] += KK[wc[41]] * wc[30], KK[wc[8]] |= KK[wc[23]] << KK[wc[52]], KK[wc[52]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                     Cc(ww[-Kc[30]] += ww[Kc[43]] * Kc[26], ww[Kc[27]] |= ww[-Kc[30]] << ww[Kc[37]], ww[Kc[37]] += (ww[-Kc[30]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1401. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16344-L16348` → after: `L16635-L16639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16635-L16639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16635-L16639) · [Before (L16344-L16348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16344-L16348)

```diff
-                       Vc(KK[wc[42]].push(KK[wc[8]] & wc[11]), KK[wc[8]] >>= wc[3], KK[wc[52]] -= wc[3])
-                     } while (KK[wc[52]] > wc[23]);
-                     KK[wc[23]] = -wc[2]
-                   } return KK[wc[23]] > -wc[2] && KK[wc[42]].push((KK[wc[8]] | KK[wc[23]] << KK[wc[52]]) & wc[11]), pc(KK[wc[42]])
-             }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+                       Cc(ww[Kc[14]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[Kc[37]] -= Kc[2])
+                     } while (ww[Kc[37]] > Kc[20]);
+                     ww[-Kc[30]] = -Kc[1]
+                   } return ww[-Kc[30]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[27]] | ww[-Kc[30]] << ww[Kc[37]]) & Kc[3]), vc(ww[Kc[14]])
+             }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1402. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16350` → after: `L16641-L16804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16641-L16804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16641-L16804) · [Before (L16350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16350)

```diff
-           KK[wc[12]] = wc[1], Vc(KK[wc[0]] = wK(113) + wK(wc[53]) + wK(115) + wK(116) + wK(117) + wK(118) + "om", KK[-wc[56]] = wK(wc[84]) + wK(120) + wK(121) + wK(122) + wK(wc[120]) + "?", KK[wc[57]] = wK(124) + wK(wc[16]) + wK(126) + wK(wc[54]) + wK(wc[55]) + wK(129), KK[wc[0]] … [truncated]
+           ww[Kc[4]] = Kc[0],
+             function(...ww) {
+               function dw(...ww) {
+                 for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[31]] = [], ww[-Kc[38]] = Kc[0], ww[Kc[15]] = ww[Kc[0]].length, ww[Kc[14]] = Kc[12], ww[Kc[5]] = Kc[12]); ww[-Kc[38]] < ww[Kc[15]];) Cc(ww[Kc[14]] = ww[Kc[0]].charCodeAt(ww[-Kc[38]]++), ww[Kc[14]] >= Kc[47] && ww[Kc[14]] <= Kc[88] & … [truncated]
+                 return ww[Kc[31]]
+               }
+ 
+               function xw(...ww) {
+                 if (ww[Kc[4]] = Kc[1], ww[Kc[0]] >= Kc[47] && ww[Kc[0]] <= Kc[89]) {
+                   function dw(ww) {
+                     var dw, xw, sw, Kw, ow, vw, Ow;
+                     for (Cc(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = Kc[0], ow = Kc[0], vw = -Kc[1]), Ow = Kc[0]; Ow < xw; Ow++) {
+                       var Ww = '/bZgiktPTD3dhBF5a6^&2,]EoQMOU:%y[}s4@?xcremwKvX#)$l`1=~f7"NA9L!<jHpuz{>CVn+S;G|.J_YW*Rq(08I'.indexOf(dw[Ow]);
+                       if (Ww !== -Kc[1])
+                         if (vw < Kc[0]) vw = Ww;
+                         else {
+ ... (148 more added lines; see GitHub link above)
```

#### 1403. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16352` → after: `L16806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16806) · [Before (L16352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16352)

```diff
-         AK(112) in Ac && rK(), Kc = []
+         ow(133) in Wc && Sw(), sc = []
```

#### 1404. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16354` → after: `L16808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16808) · [Before (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16354)

```diff
-       if (wK === AK(130) + AK(wc[52])) {
+       if (dw === ow(Kc[42]) + ow(Kc[94])) {
```

#### 1405. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16356-L16358` → after: `L16810-L16812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16810-L16812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16810-L16812) · [Before (L16356-L16358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16356-L16358)

```diff
-           for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = 'N6uH#K,%1mO>aWi!|Z<`LI${.QrFJ@gq5DtbAP[CdfVck:Spn3^vR~9wx_l8U]B7+j0(h"MXoY2ETe4G=*)/y?;z&}s', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[38]].length, KK[wc[59]] = [], KK[wc[31]] = wc[1], KK[-wc[30]] = wc[1], KK[wc[7 … [truncated]
-             if (KK[wc[58]] = KK[wc[27]].indexOf(KK[wc[38]][KK[wc[3]]]), KK[wc[58]] !== -wc[2])
-               if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[58]];
+           for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = '"%62xGaAT1qg#{PftrMW)lUYLw>~:vj!sX0mz8I.dni^KB<[@&yb+C;S3FRDN(eZc=$_,VuE4O*p5k?/Q9J]|`H7}ho', ww[-Kc[71]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[-Kc[71]].length, ww[Kc[14]] = [], ww[-Kc[39]] = Kc[0], ww[Kc[38]] = Kc[0], ww[Kc[ … [truncated]
+             if (ww[-Kc[72]] = ww[Kc[11]].indexOf(ww[-Kc[71]][ww[Kc[2]]]), ww[-Kc[72]] !== -Kc[1])
+               if (ww[Kc[20]] < Kc[0]) ww[Kc[20]] = ww[-Kc[72]];
```

#### 1406. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16360` → after: `L16814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16814) · [Before (L16360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16360)

```diff
-                 Vc(KK[wc[7]] += KK[wc[58]] * wc[30], KK[wc[31]] |= KK[wc[7]] << KK[-wc[30]], KK[-wc[30]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                 Cc(ww[Kc[20]] += ww[-Kc[72]] * Kc[26], ww[-Kc[39]] |= ww[Kc[20]] << ww[Kc[38]], ww[Kc[38]] += (ww[Kc[20]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1407. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16362-L16365` → after: `L16816-L16819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16816-L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16816-L16819) · [Before (L16362-L16365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16362-L16365)

```diff
-                   Vc(KK[wc[59]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[-wc[30]] -= wc[3])
-                 } while (KK[-wc[30]] > wc[23]);
-                 KK[wc[7]] = -wc[2]
-               } return KK[wc[7]] > -wc[2] && KK[wc[59]].push((KK[wc[31]] | KK[wc[7]] << KK[-wc[30]]) & wc[11]), pc(KK[wc[59]])
+                   Cc(ww[Kc[14]].push(ww[-Kc[39]] & Kc[3]), ww[-Kc[39]] >>= Kc[2], ww[Kc[38]] -= Kc[2])
+                 } while (ww[Kc[38]] > Kc[20]);
+                 ww[Kc[20]] = -Kc[1]
+               } return ww[Kc[20]] > -Kc[1] && ww[Kc[14]].push((ww[-Kc[39]] | ww[Kc[20]] << ww[Kc[38]]) & Kc[3]), vc(ww[Kc[14]])
```

#### 1408. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16369` → after: `L16823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16823) · [Before (L16369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16369)

```diff
-           return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = QK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+           return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = Cw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1409. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16373-L16377` → after: `L16827-L16997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR16827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L16827-L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L16827-L16997) · [Before (L16373-L16377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16373-L16377)

```diff
-           Vc(KK[wc[12]] = wc[1], KK[wc[27]] = function(...wK) {
-             return Vc(wK[wc[12]] = wc[14], wK[wc[14]] = {}), wK[wc[38]].length !== wK[wc[1]].length + wK[wc[2]].length ? wc[60] : KK[wc[0]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wc[1], wc[1], wc[1], wK[wc[14]])
-           }, KK[wc[0]] = function(...wK) {
-             return Vc(wK[wc[12]] = wc[23], wK[wc[61]] = wc[60]), wK[wc[8]] >= wK[wc[38]].length ? wc[104] : wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] !== wc[18] ? wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] : (wK[wc[38]][wK[wc[8]]] === wK[wc[1]][wK[wc[14]]] && … [truncated]
-           }, console.log(KK[wc[27]]))
+           Cc(ww[Kc[4]] = Kc[0], ww[Kc[11]] = function(...ww) {
+             function dw(...ww) {
+               return ww[Kc[4]] = Kc[16], ow(sw(vw(ww[Kc[0]]), vw(ww[Kc[1]])))
+             }
+ 
+             function xw(...ww) {
+               return ww[Kc[4]] = Kc[15],
+                 function(...ww) {
+                   var dw, xw, sw, Kw;
+                   for (Cc(ww[Kc[4]] = Kc[16], ww[Kc[87]] = ww[Kc[1]].length, ww[Kc[59]] = Array()), ww[Kc[13]] = Array(Math.ceil(ww[Kc[0]].length / Kc[16])), dw = Kc[0]; dw < ww[Kc[13]].length; dw++) ww[Kc[13]][dw] = ww[Kc[0]].charCodeAt(dw * Kc[16]) << Kc[2] | ww[Kc[0]].charCode … [truncated]
+                   for (; ww[Kc[13]].length > Kc[0];) {
+                     for (Cc(Kw = Array(), sw = Kc[0]), dw = Kc[0]; dw < ww[Kc[13]].length; dw++) Cc(sw = (sw << Kc[77]) + ww[Kc[13]][dw], xw = Math.floor(sw / ww[Kc[87]]), sw -= xw * ww[Kc[87]]), (Kw.length > Kc[0] || xw > Kc[0]) && (Kw[Kw.length] = xw);
+                     Cc(ww[Kc[59]][ww[Kc[59]].length] = sw, ww[Kc[13]] = Kw)
+                   }
+                   for (ww[Kc[8]] = "", dw = ww[Kc[59]].length - Kc[1]; dw >= Kc[0]; dw--) ww[Kc[8]] += ww[Kc[1]].charAt(ww[Kc[59]][dw]);
+                   for (ww[Kc[18]] = Math.ceil(ww[Kc[0]].length * Kc[2] / (Math.log(ww[Kc[1]].length) / Math.log(Kc[16]))), dw = ww[Kc[8]].length; dw < ww[Kc[18]]; dw++) ww[Kc[8]] = ww[Kc[1]][Kc[0]] + ww[Kc[8]];
+ ... (155 more added lines; see GitHub link above)
```

#### 1410. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16382-L16397` → after: `L17002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17002) · [Before (L16382-L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16382-L16397)

```diff
-           if (wK[wc[12]] = wc[1], function(...KK) {
-               return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-                 for (Vc(KK[wc[12]] = wc[2], KK[-wc[46]] = 'fAP")/xe:2S|uQ{M6X]@t3V>dH7=bzy};g[Ia%0^WR9N5_$mB*Ur+1KJ&F.v`kCY4Z8O?ih,nc~!(p#sTwL<DlEGoqj', KK[-wc[15]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[-wc[15]].length, KK[-wc[65]] = [], KK[-wc[51]] = wc[1], KK[wc[64]] = wc[1] … [truncated]
-                   if (KK[-wc[63]] = KK[-wc[46]].indexOf(KK[-wc[15]][KK[wc[62]]]), KK[-wc[63]] !== -wc[2])
-                     if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[-wc[63]];
-                     else {
-                       Vc(KK[wc[23]] += KK[-wc[63]] * wc[30], KK[-wc[51]] |= KK[wc[23]] << KK[wc[64]], KK[wc[64]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
-                       do {
-                         Vc(KK[-wc[65]].push(KK[-wc[51]] & wc[11]), KK[-wc[51]] >>= wc[3], KK[wc[64]] -= wc[3])
-                       } while (KK[wc[64]] > wc[23]);
-                       KK[wc[23]] = -wc[2]
-                     } return KK[wc[23]] > -wc[2] && KK[-wc[65]].push((KK[-wc[51]] | KK[wc[23]] << KK[wc[64]]) & wc[11]), pc(KK[-wc[65]])
-               }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
-             }(wc[110]) in Ac && function(...KK) {
-               KK[wc[12]] = wc[1]
-             }(), Vc(iK = function(...wK) {
+           if (Cc(dw[Kc[4]] = Kc[0], xw = function(...dw) {
```

#### 1411. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16399` → after: `L17004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17004) · [Before (L16399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16399)

```diff
-             }, wK[wc[67]] = pK[KK]), wK[wc[67]]) {
+             }, dw[Kc[11]] = sw[ww]), dw[Kc[11]]) {
```

#### 1412. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16401-L16403` → after: `L17006-L17008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17006-L17008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17006-L17008) · [Before (L16401-L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16401-L16403)

```diff
-               for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = '+ACemJckhpbfNWFnDGBotgKQqw}u)x$[_T@>S*7iO(|{~4,^=Mz%`5avdXIZEY91/8H2#j:V.;yP3s&LR<0?Ur!6"l]', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[0]].length, KK[wc[57]] = [], KK[wc[8]] = wc[1], KK[wc[68]] = wc[1], KK[wc[4 … [truncated]
-                 if (KK[wc[41]] = KK[wc[27]].indexOf(KK[wc[0]][KK[wc[45]]]), KK[wc[41]] !== -wc[2])
-                   if (KK[wc[44]] < wc[1]) KK[wc[44]] = KK[wc[41]];
+               for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'ywx3C1cLY!7fh895"PD6VrHz=eS^N%@Itgj(2MU+i]mXv#W[JlO>kK){Z4:/d}*FQ&`$<?u;0aq.|EbBRTos~G,_pnA', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[-Kc[101]] = ww[Kc[16]].length, ww[Kc[102]] = [], ww[Kc[5]] = Kc[0], ww[Kc[106]] = Kc[0], ww[ … [truncated]
+                 if (ww[-Kc[105]] = ww[Kc[1]].indexOf(ww[Kc[16]][ww[-Kc[104]]]), ww[-Kc[105]] !== -Kc[1])
+                   if (ww[Kc[103]] < Kc[0]) ww[Kc[103]] = ww[-Kc[105]];
```

#### 1413. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16405` → after: `L17010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17010) · [Before (L16405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16405)

```diff
-                     Vc(KK[wc[44]] += KK[wc[41]] * wc[30], KK[wc[8]] |= KK[wc[44]] << KK[wc[68]], KK[wc[68]] += (KK[wc[44]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                     Cc(ww[Kc[103]] += ww[-Kc[105]] * Kc[26], ww[Kc[5]] |= ww[Kc[103]] << ww[Kc[106]], ww[Kc[106]] += (ww[Kc[103]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1414. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16407-L16410` → after: `L17012-L17015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17012-L17015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17012-L17015) · [Before (L16407-L16410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16407-L16410)

```diff
-                       Vc(KK[wc[57]].push(KK[wc[8]] & wc[11]), KK[wc[8]] >>= wc[3], KK[wc[68]] -= wc[3])
-                     } while (KK[wc[68]] > wc[23]);
-                     KK[wc[44]] = -wc[2]
-                   } return KK[wc[44]] > -wc[2] && KK[wc[57]].push((KK[wc[8]] | KK[wc[44]] << KK[wc[68]]) & wc[11]), pc(KK[wc[57]])
+                       Cc(ww[Kc[102]].push(ww[Kc[5]] & Kc[3]), ww[Kc[5]] >>= Kc[2], ww[Kc[106]] -= Kc[2])
+                     } while (ww[Kc[106]] > Kc[20]);
+                     ww[Kc[103]] = -Kc[1]
+                   } return ww[Kc[103]] > -Kc[1] && ww[Kc[102]].push((ww[Kc[5]] | ww[Kc[103]] << ww[Kc[106]]) & Kc[3]), vc(ww[Kc[102]])
```

#### 1415. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16414` → after: `L17019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17019) · [Before (L16414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16414)

```diff
-               return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = AK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+               return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = Kw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1416. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16417-L16418` → after: `L17022-L17023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17022-L17023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17022-L17023) · [Before (L16417-L16418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16417-L16418)

```diff
-             function rK(...KK) {
-               Vc(KK[wc[12]] = wc[1], KK[wc[0]] = function(...KK) {
+             function vw() {
+               var ww = function(...ww) {
```

#### 1417. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16420` → after: `L17025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17025) · [Before (L16420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16420)

```diff
-                   return KK[wc[12]] = wc[38], VK(pK(rK(KK[wc[1]]), rK(KK[wc[2]])))
+                   return ww[Kc[4]] = Kc[16], vw(sw(Ow(ww[Kc[0]]), Ow(ww[Kc[1]])))
```

#### 1418. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16424-L16430` → after: `L17029-L17035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17029-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17029-L17035) · [Before (L16424-L16430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16424-L16430)

```diff
-                   return KK[wc[12]] = wc[14],
-                     function(...KK) {
-                       var wK, iK, pK, aK;
-                       for (Vc(KK[wc[12]] = wc[38], KK[wc[38]] = KK[wc[2]].length, KK[wc[0]] = Array()), KK[wc[42]] = Array(Math.ceil(KK[wc[1]].length / wc[38])), wK = wc[1]; wK < KK[wc[42]].length; wK++) KK[wc[42]][wK] = KK[wc[1]].charCodeAt(wK * wc[38]) << wc[3] | KK[wc[1]].char … [truncated]
-                       for (; KK[wc[42]].length > wc[1];) {
-                         for (Vc(aK = Array(), pK = wc[1]), wK = wc[1]; wK < KK[wc[42]].length; wK++) Vc(pK = (pK << wc[74]) + KK[wc[42]][wK], iK = Math.floor(pK / KK[wc[38]]), pK -= iK * KK[wc[38]]), (aK.length > wc[1] || iK > wc[1]) && (aK[aK.length] = iK);
-                         Vc(KK[wc[0]][KK[wc[0]].length] = pK, KK[wc[42]] = aK)
+                   return ww[Kc[4]] = Kc[15],
+                     function(ww, dw) {
+                       var xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw = dw.length;
+                       for (xw = Array(), sw = Array(Math.ceil(ww.length / Kc[16])), vw = Kc[0]; vw < sw.length; vw++) sw[vw] = ww.charCodeAt(vw * Kc[16]) << Kc[2] | ww.charCodeAt(vw * Kc[16] + Kc[1]);
+                       for (; sw.length > Kc[0];) {
+                         for (Cc(Sw = Array(), Ww = Kc[0]), vw = Kc[0]; vw < sw.length; vw++) Cc(Ww = (Ww << Kc[77]) + sw[vw], Ow = Math.floor(Ww / Cw), Ww -= Ow * Cw), (Sw.length > Kc[0] || Ow > Kc[0]) && (Sw[Sw.length] = Ow);
+                         Cc(xw[xw.length] = Ww, sw = Sw)
```

#### 1419. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16432-L16435` → after: `L17037-L17040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17037-L17040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17037-L17040) · [Before (L16432-L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16432-L16435)

```diff
-                       for (KK[wc[57]] = "", wK = KK[wc[0]].length - wc[2]; wK >= wc[1]; wK--) KK[wc[57]] += KK[wc[2]].charAt(KK[wc[0]][wK]);
-                       for (KK[wc[31]] = Math.ceil(KK[wc[1]].length * wc[3] / (Math.log(KK[wc[2]].length) / Math.log(wc[38]))), wK = KK[wc[57]].length; wK < KK[wc[31]]; wK++) KK[wc[57]] = KK[wc[2]][wc[1]] + KK[wc[57]];
-                       return KK[wc[57]]
-                     }(pK(rK(KK[wc[1]]), rK(KK[wc[2]])), KK[wc[38]])
+                       for (Kw = "", vw = xw.length - Kc[1]; vw >= Kc[0]; vw--) Kw += dw.charAt(xw[vw]);
+                       for (ow = Math.ceil(ww.length * Kc[2] / (Math.log(dw.length) / Math.log(Kc[16]))), vw = Kw.length; vw < ow; vw++) Kw = dw[Kc[0]] + Kw;
+                       return Kw
+                     }(sw(Ow(ww[Kc[0]]), Ow(ww[Kc[1]])), ww[Kc[16]])
```

#### 1420. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16439-L16447` → after: `L17044-L17052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17044-L17052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17044-L17052) · [Before (L16439-L16447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16439-L16447)

```diff
-                   KK[wc[12]] = wc[38], KK[wc[38]] = QK(KK[wc[1]]), KK[wc[38]].length > wc[74] && (KK[wc[38]] = uK(KK[wc[38]], KK[wc[1]].length * wc[3]));
-                   var wK = Array(wc[74]),
-                     iK = Array(wc[74]);
-                   for (KK[wc[0]] = wc[1]; KK[wc[0]] < wc[74]; KK[wc[0]]++) Vc(wK[KK[wc[0]]] = 909522486 ^ KK[wc[38]][KK[wc[0]]], iK[KK[wc[0]]] = 1549556828 ^ KK[wc[38]][KK[wc[0]]]);
-                   return KK[wc[42]] = uK(wK.concat(QK(KK[wc[2]])), wc[76] + KK[wc[2]].length * wc[3]), WK(uK(iK.concat(KK[wc[42]]), ac(function(...KK) {
-                     return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-                       for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = '|rKEIjMFA61w2.]#5=BQi9adNq[k`Y}>Hf+L!<P$RbD%g/_WcTyUpzOh~n"8tC7Vl?m&xv,^){Z3oe;0*Su(@4sJ:GX', KK[wc[70]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[70]].length, KK[wc[42]] = [], KK[wc[31]] = wc[1], KK[wc[73]] = wc[ … [truncated]
-                         if (KK[wc[71]] = KK[wc[27]].indexOf(KK[wc[70]][KK[wc[45]]]), KK[wc[71]] !== -wc[2])
-                           if (KK[wc[72]] < wc[1]) KK[wc[72]] = KK[wc[71]];
+                   ww[Kc[4]] = Kc[16], ww[Kc[31]] = Ww(ww[Kc[0]]), ww[Kc[31]].length > Kc[77] && (ww[Kc[31]] = nw(ww[Kc[31]], ww[Kc[0]].length * Kc[2]));
+                   var dw = Array(Kc[77]),
+                     xw = Array(Kc[77]);
+                   for (ww[Kc[23]] = Kc[0]; ww[Kc[23]] < Kc[77]; ww[Kc[23]]++) Cc(dw[ww[Kc[23]]] = ww[Kc[31]][ww[Kc[23]]] ^ Kc[110], xw[ww[Kc[23]]] = ww[Kc[31]][ww[Kc[23]]] ^ Kc[111]);
+                   return ww[Kc[21]] = nw(dw.concat(Ww(ww[Kc[1]])), Kc[79] + ww[Kc[1]].length * Kc[2]), Sw(nw(xw.concat(ww[Kc[21]]), Oc(function(...ww) {
+                     return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
+                       for (Cc(ww[Kc[4]] = Kc[1], ww[-Kc[109]] = 'Pqe^A)7;azj9?vf.TZ=hn&3,mBC~1]_IGDoUHJ:b[rVL#<+Oi}yl|%*uK(k"4`EsxdQtYRMFp!gWS$0c>@2{X/5w68N', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[23]].length, ww[Kc[14]] = [], ww[Kc[17]] = Kc[0], ww[Kc[18]] = Kc … [truncated]
+                         if (ww[Kc[43]] = ww[-Kc[109]].indexOf(ww[Kc[23]][ww[Kc[2]]]), ww[Kc[43]] !== -Kc[1])
+                           if (ww[Kc[107]] < Kc[0]) ww[Kc[107]] = ww[Kc[43]];
```

#### 1421. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16449` → after: `L17054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17054) · [Before (L16449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16449)

```diff
-                             Vc(KK[wc[72]] += KK[wc[71]] * wc[30], KK[wc[31]] |= KK[wc[72]] << KK[wc[73]], KK[wc[73]] += (KK[wc[72]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                             Cc(ww[Kc[107]] += ww[Kc[43]] * Kc[26], ww[Kc[17]] |= ww[Kc[107]] << ww[Kc[18]], ww[Kc[18]] += (ww[Kc[107]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1422. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16451-L16456` → after: `L17056-L17061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17056-L17061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17056-L17061) · [Before (L16451-L16456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16451-L16456)

```diff
-                               Vc(KK[wc[42]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[73]] -= wc[3])
-                             } while (KK[wc[73]] > wc[23]);
-                             KK[wc[72]] = -wc[2]
-                           } return KK[wc[72]] > -wc[2] && KK[wc[42]].push((KK[wc[31]] | KK[wc[72]] << KK[wc[73]]) & wc[11]), pc(KK[wc[42]])
-                     }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
-                   }(143) + wc[75], wc[76], 256)))
+                               Cc(ww[Kc[14]].push(ww[Kc[17]] & Kc[3]), ww[Kc[17]] >>= Kc[2], ww[Kc[18]] -= Kc[2])
+                             } while (ww[Kc[18]] > Kc[20]);
+                             ww[Kc[107]] = -Kc[1]
+                           } return ww[Kc[107]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[17]] | ww[Kc[107]] << ww[Kc[18]]) & Kc[3]), vc(ww[Kc[14]])
+                     }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
+                   }(Kc[53]) + Kc[78], Kc[79], Kc[112])))
```

#### 1423. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16459` → after: `L17064-L17066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17064-L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17064-L17066) · [Before (L16459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16459)

```diff
-                 function AK(...wK) {
+                 function Kw(dw) {
+                   var xw, sw, Kw, Ow;
+ 
```

#### 1424. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16461-L16464` → after: `L17068-L17071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17068-L17071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17068-L17071) · [Before (L16461-L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16461-L16464)

```diff
-                     return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-                       for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = '~4@<ywx`9("QHvTLAXI#D*C36%u:rZh2{?PfM}G^m!|BRtbE,>&ocN)Oj/7g;F8qdl]$50sS=YiJ.apK1[ne+zWU_kV', KK[-wc[77]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[-wc[77]].length, KK[wc[57]] = [], KK[wc[31]] = wc[1], KK[wc[68]] = wc … [truncated]
-                         if (KK[-wc[38]] = KK[wc[2]].indexOf(KK[-wc[77]][KK[wc[78]]]), KK[-wc[38]] !== -wc[2])
-                           if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[-wc[38]];
+                     return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
+                       for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'i:FEmVfYAPkSqspIhDeu0vnr|*wURl2]b/a?}4O$9+d>1=`jc(Z"L7!gtN<Q&.J6BC3MK@,xH5^{yzW#X~%)[8Go_T;', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[16]].length, ww[Kc[8]] = [], ww[Kc[27]] = Kc[0], ww[Kc[28]] = Kc[0], … [truncated]
+                         if (ww[Kc[114]] = ww[Kc[1]].indexOf(ww[Kc[16]][ww[Kc[9]]]), ww[Kc[114]] !== -Kc[1])
+                           if (ww[-Kc[113]] < Kc[0]) ww[-Kc[113]] = ww[Kc[114]];
```

#### 1425. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16466` → after: `L17073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17073) · [Before (L16466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16466)

```diff
-                             Vc(KK[wc[7]] += KK[-wc[38]] * wc[30], KK[wc[31]] |= KK[wc[7]] << KK[wc[68]], KK[wc[68]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                             Cc(ww[-Kc[113]] += ww[Kc[114]] * Kc[26], ww[Kc[27]] |= ww[-Kc[113]] << ww[Kc[28]], ww[Kc[28]] += (ww[-Kc[113]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1426. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16468-L16472` → after: `L17075-L17079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17075-L17079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17075-L17079) · [Before (L16468-L16472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16468-L16472)

```diff
-                               Vc(KK[wc[57]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[68]] -= wc[3])
-                             } while (KK[wc[68]] > wc[23]);
-                             KK[wc[7]] = -wc[2]
-                           } return KK[wc[7]] > -wc[2] && KK[wc[57]].push((KK[wc[31]] | KK[wc[7]] << KK[wc[68]]) & wc[11]), pc(KK[wc[57]])
-                     }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+                               Cc(ww[Kc[8]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
+                             } while (ww[Kc[28]] > Kc[20]);
+                             ww[-Kc[113]] = -Kc[1]
+                           } return ww[-Kc[113]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[27]] | ww[-Kc[113]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[8]])
+                     }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1427. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16476` → after: `L17082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17082) · [Before (L16476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16476)

```diff
-                     KK[wc[0]]
+                     ww[Kc[11]]
```

#### 1428. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16478` → after: `L17084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17084) · [Before (L16478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16478)

```diff
-                     KK[wc[0]] = wc[1]
+                     ww[Kc[11]] = Kc[0]
```

#### 1429. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16480-L16481` → after: `L17086-L17087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17086-L17087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17086-L17087) · [Before (L16480-L16481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16480-L16481)

```diff
-                   for (Vc(wK[wc[2]] = KK[wc[0]] ? pK(wc[73]) + pK(wc[62]) + pK(146) : pK(wc[73]) + pK(147) + pK(148), wK[wc[81]] = "", wK[wc[80]] = wc[18]), wK[wc[79]] = wc[1]; wK[wc[79]] < wK[wc[1]].length; wK[wc[79]]++) Vc(wK[wc[80]] = wK[wc[1]].charCodeAt(wK[wc[79]]), wK[wc[81 … [truncated]
-                   return wK[wc[81]]
+                   for (Cc(xw = ww[Kc[11]] ? ow(Kc[41]) + ow(180) + ow(181) : ow(Kc[41]) + Ww(182) + Ww(183), sw = "", Kw = void 0), Ow = Kc[0]; Ow < dw.length; Ow++) Cc(Kw = dw.charCodeAt(Ow), sw += xw.charAt(Kw >>> Kc[14] & Kc[51]) + xw.charAt(Kw & Kc[51]));
+                   return sw
```

#### 1430. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16485` → after: `L17091-L17105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17091-L17105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17091-L17105) · [Before (L16485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16485)

```diff
-                   wK[wc[12]] = wc[2];
+                   function sw(...ww) {
+                     return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
+                       for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'x]/%1:z|$!>;JkC#V{S&aML*pjY6?X7Bw0Qb+5ETc,yhR)=^v<eoD~f3}9@P2`rmgNAi4Z_qlItOFHKu[8n(U".sGWd', ww[Kc[90]] = "" + (ww[Kc[0]] || ""), ww[-Kc[98]] = ww[Kc[90]].length, ww[Kc[8]] = [], ww[Kc[116]] = Kc[0], ww[Kc[117]] = Kc[ … [truncated]
+                         if (ww[Kc[24]] = ww[Kc[1]].indexOf(ww[Kc[90]][ww[Kc[115]]]), ww[Kc[24]] !== -Kc[1])
+                           if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[24]];
+                           else {
+                             Cc(ww[Kc[54]] += ww[Kc[24]] * Kc[26], ww[Kc[116]] |= ww[Kc[54]] << ww[Kc[117]], ww[Kc[117]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
+                             do {
+                               Cc(ww[Kc[8]].push(ww[Kc[116]] & Kc[3]), ww[Kc[116]] >>= Kc[2], ww[Kc[117]] -= Kc[2])
+                             } while (ww[Kc[117]] > Kc[20]);
+                             ww[Kc[54]] = -Kc[1]
+                           } return ww[Kc[54]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[116]] | ww[Kc[54]] << ww[Kc[117]]) & Kc[3]), vc(ww[Kc[8]])
+                     }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
+                   }
+                   dw[Kc[4]] = Kc[1];
```

#### 1431. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16487` → after: `L17107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17107) · [Before (L16487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16487)

```diff
-                     KK[wc[83]]
+                     ww[Kc[23]]
```

#### 1432. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16489` → after: `L17109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17109) · [Before (L16489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16489)

```diff
-                     KK[wc[83]] = ""
+                     ww[Kc[23]] = ""
```

#### 1433. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16491-L16493` → after: `L17111-L17113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17111-L17113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17111-L17113) · [Before (L16491-L16493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16491-L16493)

```diff
-                   for (Vc(wK[-wc[85]] = XK(149) + XK(wc[71]) + XK(151) + XK(wc[95]), wK[wc[38]] = "", wK[wc[4]] = wK[wc[1]].length), wK[wc[84]] = wc[1]; wK[wc[84]] < wK[wc[4]]; wK[wc[84]] += wc[14])
-                     for (wK[wc[31]] = wK[wc[1]].charCodeAt(wK[wc[84]]) << wc[74] | (wK[wc[84]] + wc[2] < wK[wc[4]] ? wK[wc[1]].charCodeAt(wK[wc[84]] + wc[2]) << wc[3] : wc[1]) | (wK[wc[84]] + wc[38] < wK[wc[4]] ? wK[wc[1]].charCodeAt(wK[wc[84]] + wc[38]) : wc[1]), wK[wc[68]] = wc … [truncated]
-                   return wK[wc[38]]
+                   for (Cc(dw[Kc[11]] = sw(184) + sw(Kc[106]) + sw(Kc[7]) + Kc[118], dw[Kc[106]] = "", dw[Kc[13]] = dw[Kc[0]].length), dw[Kc[119]] = Kc[0]; dw[Kc[119]] < dw[Kc[13]]; dw[Kc[119]] += Kc[15])
+                     for (dw[Kc[27]] = dw[Kc[0]].charCodeAt(dw[Kc[119]]) << Kc[77] | (dw[Kc[119]] + Kc[1] < dw[Kc[13]] ? dw[Kc[0]].charCodeAt(dw[Kc[119]] + Kc[1]) << Kc[2] : Kc[0]) | (dw[Kc[119]] + Kc[16] < dw[Kc[13]] ? dw[Kc[0]].charCodeAt(dw[Kc[119]] + Kc[16]) : Kc[0]), dw[Kc[18 … [truncated]
+                   return dw[Kc[106]]
```

#### 1434. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16498-L16499` → after: `L17118-L17119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17118-L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17118-L17119) · [Before (L16498-L16499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16498-L16499)

```diff
-                   for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = "", KK[wc[46]] = -wc[2]); ++KK[wc[46]] < KK[wc[1]].length;) Vc(wK = KK[wc[1]].charCodeAt(KK[wc[46]]), iK = KK[wc[46]] + wc[2] < KK[wc[1]].length ? KK[wc[1]].charCodeAt(KK[wc[46]] + wc[2]) : wc[1]), 55296 <= wK && wK <= 563 … [truncated]
-                   return KK[wc[2]]
+                   for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = "", ww[Kc[23]] = -Kc[1]); ++ww[Kc[23]] < ww[Kc[0]].length;) Cc(dw = ww[Kc[0]].charCodeAt(ww[Kc[23]]), xw = ww[Kc[23]] + Kc[1] < ww[Kc[0]].length ? ww[Kc[0]].charCodeAt(ww[Kc[23]] + Kc[1]) : Kc[0]), Kc[47] <= dw && dw <= Kc … [truncated]
+                   return ww[Kc[11]]
```

#### 1435. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16503-L16505` → after: `L17123-L17125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17123-L17125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17123-L17125) · [Before (L16503-L16505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16503-L16505)

```diff
-                   for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = Array(KK[wc[1]].length >> wc[38])), KK[wc[0]] = wc[1]; KK[wc[0]] < KK[wc[2]].length; KK[wc[0]]++) KK[wc[2]][KK[wc[0]]] = wc[1];
-                   for (KK[wc[0]] = wc[1]; KK[wc[0]] < KK[wc[1]].length * wc[3]; KK[wc[0]] += wc[3]) KK[wc[2]][KK[wc[0]] >> wc[8]] |= (KK[wc[1]].charCodeAt(KK[wc[0]] / wc[3]) & wc[11]) << wc[39] - KK[wc[0]] % wc[26];
-                   return KK[wc[2]]
+                   for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = Array(ww[Kc[0]].length >> Kc[16])), ww[Kc[23]] = Kc[0]; ww[Kc[23]] < ww[Kc[1]].length; ww[Kc[23]]++) ww[Kc[1]][ww[Kc[23]]] = Kc[0];
+                   for (ww[Kc[23]] = Kc[0]; ww[Kc[23]] < ww[Kc[0]].length * Kc[2]; ww[Kc[23]] += Kc[2]) ww[Kc[1]][ww[Kc[23]] >> Kc[27]] |= (ww[Kc[0]].charCodeAt(ww[Kc[23]] / Kc[2]) & Kc[3]) << Kc[65] - ww[Kc[23]] % Kc[95];
+                   return ww[Kc[1]]
```

#### 1436. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16509-L16510` → after: `L17129-L17130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17129-L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17129-L17130) · [Before (L16509-L16510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16509-L16510)

```diff
-                   for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = ""), KK[wc[90]] = wc[1]; KK[wc[90]] < KK[wc[1]].length * wc[26]; KK[wc[90]] += wc[3]) KK[wc[27]] += String.fromCharCode(KK[wc[1]][KK[wc[90]] >> wc[8]] >>> wc[39] - KK[wc[90]] % wc[26] & wc[11]);
-                   return KK[wc[27]]
+                   for (Cc(ww[Kc[4]] = Kc[1], ww[-Kc[124]] = ""), ww[-Kc[123]] = Kc[0]; ww[-Kc[123]] < ww[Kc[0]].length * Kc[95]; ww[-Kc[123]] += Kc[2]) ww[-Kc[124]] += String.fromCharCode(ww[Kc[0]][ww[-Kc[123]] >> Kc[27]] >>> Kc[65] - ww[-Kc[123]] % Kc[95] & Kc[3]);
+                   return ww[-Kc[124]]
```

#### 1437. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16514` → after: `L17134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17134) · [Before (L16514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16514)

```diff
-                   return KK[wc[12]] = wc[38], KK[wc[1]] >>> KK[wc[2]] | KK[wc[1]] << wc[26] - KK[wc[2]]
+                   return ww[Kc[4]] = Kc[16], ww[Kc[0]] >>> ww[Kc[1]] | ww[Kc[0]] << Kc[95] - ww[Kc[1]]
```

#### 1438. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16518` → after: `L17138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17138) · [Before (L16518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16518)

```diff
-                   return KK[wc[12]] = wc[38], KK[wc[1]] >>> KK[wc[2]]
+                   return ww[Kc[4]] = Kc[16], ww[Kc[0]] >>> ww[Kc[1]]
```

#### 1439. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16522` → after: `L17142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17142) · [Before (L16522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16522)

```diff
-                   return KK[wc[12]] = wc[14], KK[wc[1]] & KK[wc[2]] ^ ~KK[wc[1]] & KK[wc[38]]
+                   return ww[Kc[4]] = Kc[15], ww[Kc[0]] & ww[Kc[1]] ^ ~ww[Kc[0]] & ww[Kc[16]]
```

#### 1440. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16526` → after: `L17146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17146) · [Before (L16526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16526)

```diff
-                   return KK[wc[12]] = wc[14], KK[wc[1]] & KK[wc[2]] ^ KK[wc[1]] & KK[wc[38]] ^ KK[wc[2]] & KK[wc[38]]
+                   return ww[Kc[4]] = Kc[15], ww[Kc[0]] & ww[Kc[1]] ^ ww[Kc[0]] & ww[Kc[16]] ^ ww[Kc[1]] & ww[Kc[16]]
```

#### 1441. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16529-L16530` → after: `L17149-L17150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17149-L17150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17149-L17150) · [Before (L16529-L16530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16529-L16530)

```diff
-                 function tK(...KK) {
-                   return KK[wc[12]] = wc[2], UK(KK[wc[1]], wc[38]) ^ UK(KK[wc[1]], wc[35]) ^ UK(KK[wc[1]], wc[46])
+                 function Dw(ww) {
+                   return Cw(ww, Kc[16]) ^ Cw(ww, Kc[31]) ^ Cw(ww, Kc[125])
```

#### 1442. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16534` → after: `L17154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17154) · [Before (L16534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16534)

```diff
-                   return KK[wc[12]] = wc[2], UK(KK[wc[1]], wc[21]) ^ UK(KK[wc[1]], 11) ^ UK(KK[wc[1]], 25)
+                   return ww[Kc[4]] = Kc[1], Cw(ww[Kc[0]], Kc[18]) ^ Cw(ww[Kc[0]], Kc[119]) ^ Cw(ww[Kc[0]], Kc[126])
```

#### 1443. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16537-L16538` → after: `L17157-L17158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17157-L17158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17157-L17158) · [Before (L16537-L16538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16537-L16538)

```diff
-                 function cK(...KK) {
-                   return KK[wc[12]] = wc[2], UK(KK[wc[1]], wc[23]) ^ UK(KK[wc[1]], wc[88]) ^ vK(KK[wc[1]], wc[14])
+                 function tw(ww) {
+                   return Cw(ww, Kc[20]) ^ Cw(ww, Kc[52]) ^ Hw(ww, Kc[15])
```

#### 1444. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16542` → after: `L17162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17162) · [Before (L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16542)

```diff
-                   return KK[wc[12]] = wc[2], UK(KK[wc[1]], wc[64]) ^ UK(KK[wc[1]], wc[92]) ^ vK(KK[wc[1]], wc[91])
+                   return ww[Kc[4]] = Kc[1], Cw(ww[Kc[0]], Kc[127]) ^ Cw(ww[Kc[0]], Kc[96]) ^ Hw(ww[Kc[0]], Kc[46])
```

#### 1445. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16547-L16549` → after: `L17167-L17169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17167-L17169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17167-L17169) · [Before (L16547-L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16547-L16549)

```diff
-                   for (Vc(wK[wc[12]] = wc[38], wK[wc[27]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), wK[wc[0]] = new Array(wc[93])), Vc(wK[wc[1]][wK[wc[2]] >> wc[8]] |= wc[55] << wc[39] - wK[wc[2]] % wc[26], wK[w … [truncated]
-                     for (Vc(iK = wK[wc[27]][wc[1]], pK = wK[wc[27]][wc[2]], aK = wK[wc[27]][wc[38]], AK = wK[wc[27]][wc[14]], XK = wK[wc[27]][wc[42]], VK = wK[wc[27]][wc[8]], rK = wK[wc[27]][wc[21]], QK = wK[wc[27]][wc[23]]), UK = wc[1]; UK < wc[93]; UK++) Vc(UK < wc[74] ? wK[wc[ … [truncated]
-                     Vc(wK[wc[27]][wc[1]] = YK(iK, wK[wc[27]][wc[1]]), wK[wc[27]][wc[2]] = YK(pK, wK[wc[27]][wc[2]]), wK[wc[27]][wc[38]] = YK(aK, wK[wc[27]][wc[38]]), wK[wc[27]][wc[14]] = YK(AK, wK[wc[27]][wc[14]]), wK[wc[27]][wc[42]] = YK(XK, wK[wc[27]][wc[42]]), wK[wc[27]][wc[8] … [truncated]
+                   for (Cc(dw[Kc[4]] = Kc[16], dw[Kc[196]] = new Array(Kc[197], -Kc[198], Kc[199], -Kc[200], Kc[201], -Kc[202], Kc[203], Kc[204]), dw[Kc[15]] = new Array(Kc[98])), Cc(dw[Kc[0]][dw[Kc[1]] >> Kc[27]] |= Kc[40] << Kc[65] - dw[Kc[1]] % Kc[95], dw[Kc[0]][(dw[Kc[1]] + Kc … [truncated]
+                     for (Cc(xw = dw[Kc[196]][Kc[0]], sw = dw[Kc[196]][Kc[1]], Kw = dw[Kc[196]][Kc[16]], ow = dw[Kc[196]][Kc[15]], vw = dw[Kc[196]][Kc[14]], Ow = dw[Kc[196]][Kc[27]], Ww = dw[Kc[196]][Kc[18]], Sw = dw[Kc[196]][Kc[20]]), Hw = Kc[0]; Hw < Kc[98]; Hw++) Cc(Hw < Kc[77] … [truncated]
+                     Cc(dw[Kc[196]][Kc[0]] = Vw(xw, dw[Kc[196]][Kc[0]]), dw[Kc[196]][Kc[1]] = Vw(sw, dw[Kc[196]][Kc[1]]), dw[Kc[196]][Kc[16]] = Vw(Kw, dw[Kc[196]][Kc[16]]), dw[Kc[196]][Kc[15]] = Vw(ow, dw[Kc[196]][Kc[15]]), dw[Kc[196]][Kc[14]] = Vw(vw, dw[Kc[196]][Kc[14]]), dw[Kc[ … [truncated]
```

#### 1446. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16551` → after: `L17171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17171) · [Before (L16551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16551)

```diff
-                   return wK[wc[27]]
+                   return dw[Kc[196]]
```

#### 1447. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16555` → after: `L17175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17175) · [Before (L16555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16555)

```diff
-                   return Vc(KK[wc[12]] = wc[38], KK[wc[38]] = (KK[wc[1]] & wc[94]) + (KK[wc[2]] & wc[94]), KK[wc[14]] = (KK[wc[1]] >> wc[74]) + (KK[wc[2]] >> wc[74]) + (KK[wc[38]] >> wc[74])), KK[wc[14]] << wc[74] | KK[wc[38]] & wc[94]
+                   return Cc(ww[Kc[4]] = Kc[16], ww[-Kc[205]] = (ww[Kc[0]] & Kc[91]) + (ww[Kc[1]] & Kc[91]), ww[Kc[23]] = (ww[Kc[0]] >> Kc[77]) + (ww[Kc[1]] >> Kc[77]) + (ww[-Kc[205]] >> Kc[77])), ww[Kc[23]] << Kc[77] | ww[-Kc[205]] & Kc[91]
```

#### 1448. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16557` → after: `L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17177) · [Before (L16557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16557)

```diff
-                 return Vc(KK[wc[12]] = wc[1], KK[wc[0]] = wc[1], KK[wc[83]] = ""), KK[wc[38]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680 … [truncated]
+                 return Cc(ww[Kc[4]] = Kc[0], ww[Kc[11]] = Kc[0], ww[Kc[23]] = ""), ww[Kc[13]] = new Array(Kc[132], Kc[133], -Kc[134], -Kc[135], Kc[136], Kc[137], -Kc[138], -Kc[139], -Kc[140], Kc[141], Kc[142], Kc[143], Kc[144], -Kc[145], -Kc[146], -Kc[147], -Kc[148], -Kc[149], Kc … [truncated]
```

#### 1449. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16559-L16561` → after: `L17179-L17181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17179-L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17179-L17181) · [Before (L16559-L16561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16559-L16561)

```diff
-                     return KK[wc[12]] = wc[2], AK(function(...KK) {
-                       return KK[wc[12]] = wc[2], WK(uK(QK(KK[wc[1]]), KK[wc[1]].length * wc[3]))
-                     }(rK(KK[wc[1]])))
+                     return ww[Kc[4]] = Kc[1], Kw(function(...ww) {
+                       return ww[Kc[4]] = Kc[1], Sw(nw(Ww(ww[Kc[0]]), ww[Kc[0]].length * Kc[2]))
+                     }(Ow(ww[Kc[0]])))
```

#### 1450. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16566` → after: `L17186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17186) · [Before (L16566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16566)

```diff
-                     return KK[wc[12]] = wc[38], AK(pK(rK(KK[wc[1]]), rK(KK[wc[2]])))
+                     return ww[Kc[4]] = Kc[16], Kw(sw(Ow(ww[Kc[0]]), Ow(ww[Kc[1]])))
```

#### 1451. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16571` → after: `L17191-L17192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17191-L17192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17191-L17192) · [Before (L16571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16571)

```diff
-               }(), console.log(KK[wc[0]]))
+               }();
+               console.log(ww)
```

#### 1452. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16573` → after: `L17194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17194) · [Before (L16573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16573)

```diff
-             XK(wc[116]) + "l" in Ac && rK(), wK[wc[67]]
+             ow(169) + "P" in Wc && vw(), dw[Kc[11]]
```

#### 1453. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16577-L16601` → after: `L17198-L17200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17198-L17200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17198-L17200) · [Before (L16577-L16601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16577-L16601)

```diff
-         WK(132) in Ac && UK(), XK = BR[KK] || (BR[KK] = vK())
-       } else {
-         function sK(...KK) {
-           for (Vc(KK[wc[12]] = wc[2], KK[-wc[97]] = 'P>g.jxw/+fVAu@cE|#}_=n!,Lq*kl82oR3;m"5pF%h$7N^Sy~Ub){HO[(BdG`X:WQsC4KYI?1e0D&<Mz9TiJatrZv6]', KK[-wc[96]] = "" + (KK[wc[1]] || ""), KK[-wc[95]] = KK[-wc[96]].length, KK[wc[42]] = [], KK[-wc[99]] = wc[1], KK[wc[21]] = wc[1], KK[ … [truncated]
-             if (KK[wc[98]] = KK[-wc[97]].indexOf(KK[-wc[96]][KK[wc[45]]]), KK[wc[98]] !== -wc[2])
-               if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[98]];
-               else {
-                 Vc(KK[wc[7]] += KK[wc[98]] * wc[30], KK[-wc[99]] |= KK[wc[7]] << KK[wc[21]], KK[wc[21]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
-                 do {
-                   Vc(KK[wc[42]].push(KK[-wc[99]] & wc[11]), KK[-wc[99]] >>= wc[3], KK[wc[21]] -= wc[3])
-                 } while (KK[wc[21]] > wc[23]);
-                 KK[wc[7]] = -wc[2]
-               } return KK[wc[7]] > -wc[2] && KK[wc[42]].push((KK[-wc[99]] | KK[wc[7]] << KK[wc[21]]) & wc[11]), pc(KK[wc[42]])
-         }
- 
-         function jK(...KK) {
- ... (9 more removed lines; see GitHub link above)
+         Hw(Kc[97]) + Kc[23] in Wc && bw(), Ow = xc[ww] || (xc[ww] = mw())
+       } else Ow = Ww[ww]();
+       if (xw === ow(Kc[100]) + ow(188)) {
```

#### 1454. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16603-L16605` → after: `L17202-L17204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17202-L17204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17202-L17204) · [Before (L16603-L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16603-L16605)

```diff
-           for (Vc(KK[wc[12]] = wc[2], KK[wc[101]] = 'A/PZnMGhlIQSB,L*[`}6q($Vd1NH?vu{c<:%CtR"zs9~_82fy.7T=ie+Ep!U05xX3kYb)4^|>aoWm&;]OgJw#FjDKr@', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[0]].length, KK[wc[42]] = [], KK[wc[31]] = wc[1], KK[wc[68]] = wc[1], KK[wc[23] … [truncated]
-             if (KK[wc[102]] = KK[wc[101]].indexOf(KK[wc[0]][KK[wc[45]]]), KK[wc[102]] !== -wc[2])
-               if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[102]];
+           for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[27]] = 'w>/z2CKcL7Q.Pilg`|*){;qR}:Ad<&,h51F36xYvbjI0pGmHZXy4kE[tWNon!9r8O@Se+B#a$%f(s~JT="?D^_MV]uU', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[206]] = ww[Kc[16]].length, ww[Kc[210]] = [], ww[Kc[209]] = Kc[0], ww[Kc[107]] = Kc[0], ww[-K … [truncated]
+             if (ww[Kc[24]] = ww[Kc[27]].indexOf(ww[Kc[16]][ww[Kc[208]]]), ww[Kc[24]] !== -Kc[1])
+               if (ww[-Kc[207]] < Kc[0]) ww[-Kc[207]] = ww[Kc[24]];
```

#### 1455. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16607` → after: `L17206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17206) · [Before (L16607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16607)

```diff
-                 Vc(KK[wc[23]] += KK[wc[102]] * wc[30], KK[wc[31]] |= KK[wc[23]] << KK[wc[68]], KK[wc[68]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                 Cc(ww[-Kc[207]] += ww[Kc[24]] * Kc[26], ww[Kc[209]] |= ww[-Kc[207]] << ww[Kc[107]], ww[Kc[107]] += (ww[-Kc[207]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1456. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16609-L16612` → after: `L17208-L17211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17208-L17211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17208-L17211) · [Before (L16609-L16612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16609-L16612)

```diff
-                   Vc(KK[wc[42]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[68]] -= wc[3])
-                 } while (KK[wc[68]] > wc[23]);
-                 KK[wc[23]] = -wc[2]
-               } return KK[wc[23]] > -wc[2] && KK[wc[42]].push((KK[wc[31]] | KK[wc[23]] << KK[wc[68]]) & wc[11]), pc(KK[wc[42]])
+                   Cc(ww[Kc[210]].push(ww[Kc[209]] & Kc[3]), ww[Kc[209]] >>= Kc[2], ww[Kc[107]] -= Kc[2])
+                 } while (ww[Kc[107]] > Kc[20]);
+                 ww[-Kc[207]] = -Kc[1]
+               } return ww[-Kc[207]] > -Kc[1] && ww[Kc[210]].push((ww[Kc[209]] | ww[-Kc[207]] << ww[Kc[107]]) & Kc[3]), vc(ww[Kc[210]])
```

#### 1457. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16616` → after: `L17215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17215) · [Before (L16616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16616)

```diff
-           return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = RK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+           return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = Dw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1458. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16618-L16619` → after: `L17217-L17274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17217-L17274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17217-L17274) · [Before (L16618-L16619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16618-L16619)

```diff
-         return {
-           [cK(158) + cK(wc[77])]: XK
+         return Yw(189) + "L" in Wc && (module.exports = async (ww = (...ww) => {
+           throw ww[Kc[4]] = Kc[0], new Error(function(...ww) {
+             if (ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10]) return Gt[ww[Kc[0]]] = function(...ww) {
+               for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'Ou52tB$rh.c7"A>%&lI1+3XJ8mk(<USF?}b|[p_^fvTVRwYxy`!zsC~GgdEo)4,#j06ia9q=H:DenQKMNP{Z]@/;LW*', ww[Kc[16]] = "" + (ww[Kc[0]] || ""), ww[Kc[122]] = ww[Kc[16]].length, ww[Kc[14]] = [], ww[-Kc[106]] = Kc[0], ww[-Kc[65]] = Kc[0], ww … [truncated]
+                 if (ww[Kc[43]] = ww[Kc[1]].indexOf(ww[Kc[16]][ww[Kc[2]]]), ww[Kc[43]] !== -Kc[1])
+                   if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[43]];
+                   else {
+                     Cc(ww[Kc[54]] += ww[Kc[43]] * Kc[26], ww[-Kc[106]] |= ww[Kc[54]] << ww[-Kc[65]], ww[-Kc[65]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
+                     do {
+                       Cc(ww[Kc[14]].push(ww[-Kc[106]] & Kc[3]), ww[-Kc[106]] >>= Kc[2], ww[-Kc[65]] -= Kc[2])
+                     } while (ww[-Kc[65]] > Kc[20]);
+                     ww[Kc[54]] = -Kc[1]
+                   } ww[Kc[54]] > -Kc[1] && ww[Kc[14]].push((ww[-Kc[106]] | ww[Kc[54]] << ww[-Kc[65]]) & Kc[3]);
+               return vc(ww[Kc[14]])
+             }(Ft[ww[Kc[0]]]);
+             return Gt[ww[Kc[0]]]
+ ... (42 more added lines; see GitHub link above)
```

#### 1459. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16623-L16625` → after: `L17278-L17280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17278-L17280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17278-L17280) · [Before (L16623-L16625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16623-L16625)

```diff
-           for (Vc(KK[wc[12]] = wc[2], KK[wc[27]] = 'A#LhBjlceNDVPaqtpidosbnXgfGSIkOmFrHQJUMEYKZTCWR/1u2zy_({[x+}?`.*v]|;&,49<806=")~5w$>!:^%3@7', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[0]].length, KK[wc[42]] = [], KK[wc[31]] = wc[1], KK[wc[68]] = wc[1], KK[wc[7]] = … [truncated]
-             if (KK[wc[48]] = KK[wc[27]].indexOf(KK[wc[0]][KK[wc[45]]]), KK[wc[48]] !== -wc[2])
-               if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[wc[48]];
+           for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[214]] = 'iwV.uX_mINxRS}2;?^z:vk+lK4[jeDy6QJHtf(Z071W@#Uo5h>`n8TCY{dF<qc9B!s|3*,a]EM$A%gG"P)&r~b=O/Lp', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[23]].length, ww[Kc[8]] = [], ww[Kc[27]] = Kc[0], ww[Kc[101]] = Kc[0], ww[Kc[54 … [truncated]
+             if (ww[Kc[43]] = ww[Kc[214]].indexOf(ww[Kc[23]][ww[Kc[2]]]), ww[Kc[43]] !== -Kc[1])
+               if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[43]];
```

#### 1460. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16627` → after: `L17282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17282) · [Before (L16627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16627)

```diff
-                 Vc(KK[wc[7]] += KK[wc[48]] * wc[30], KK[wc[31]] |= KK[wc[7]] << KK[wc[68]], KK[wc[68]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                 Cc(ww[Kc[54]] += ww[Kc[43]] * Kc[26], ww[Kc[27]] |= ww[Kc[54]] << ww[Kc[101]], ww[Kc[101]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1461. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16629-L16632` → after: `L17284-L17287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17284-L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17284-L17287) · [Before (L16629-L16632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16629-L16632)

```diff
-                   Vc(KK[wc[42]].push(KK[wc[31]] & wc[11]), KK[wc[31]] >>= wc[3], KK[wc[68]] -= wc[3])
-                 } while (KK[wc[68]] > wc[23]);
-                 KK[wc[7]] = -wc[2]
-               } return KK[wc[7]] > -wc[2] && KK[wc[42]].push((KK[wc[31]] | KK[wc[7]] << KK[wc[68]]) & wc[11]), pc(KK[wc[42]])
+                   Cc(ww[Kc[8]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[Kc[101]] -= Kc[2])
+                 } while (ww[Kc[101]] > Kc[20]);
+                 ww[Kc[54]] = -Kc[1]
+               } return ww[Kc[54]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[27]] | ww[Kc[54]] << ww[Kc[101]]) & Kc[3]), vc(ww[Kc[8]])
```

#### 1462. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16636` → after: `L17291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17291) · [Before (L16636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16636)

```diff
-           return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = PK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+           return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = tw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1463. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16640-L16644` → after: `L17295-L17299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17295-L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17295-L17299) · [Before (L16640-L16644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16640-L16644)

```diff
-           Vc(KK[wc[12]] = wc[1], KK[-wc[61]] = function(...wK) {
-             return Vc(wK[wc[12]] = wc[14], wK[wc[103]] = {}), wK[wc[38]].length !== wK[wc[1]].length + wK[wc[2]].length ? wc[60] : KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wc[1], wc[1], wc[1], wK[wc[103]])
-           }, KK[wc[2]] = function(...wK) {
-             return Vc(wK[wc[12]] = wc[23], wK[wc[27]] = wc[60]), wK[wc[8]] >= wK[wc[38]].length ? wc[104] : wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] !== wc[18] ? wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] : (wK[wc[38]][wK[wc[8]]] === wK[wc[1]][wK[wc[14]]] && … [truncated]
-           }, console.log(KK[-wc[61]]))
+           Cc(ww[Kc[4]] = Kc[0], ww[Kc[11]] = function(...ww) {
+             for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = ww[Kc[0]].length, ww[-Kc[215]] = [], ww[Kc[13]] = Kc[0]), ww[Kc[8]] = Kc[0]; ww[Kc[8]] < ww[Kc[1]]; ww[Kc[8]]++) ww[-Kc[215]].push(ww[Kc[8]] !== Kc[0] && ww[Kc[0]][ww[Kc[8]]] > ww[Kc[0]][ww[Kc[8]] - Kc[1]] ? ww[-Kc[215]][ww[Kc[8] … [truncated]
+             for (ww[Kc[5]] = ww[Kc[1]] - Kc[1]; ww[Kc[5]] >= Kc[0]; ww[Kc[5]]--) ww[Kc[5]] !== ww[Kc[1]] - Kc[1] && ww[Kc[0]][ww[Kc[5]]] > ww[Kc[0]][ww[Kc[5]] + Kc[1]] && (ww[-Kc[215]][ww[Kc[5]]] = Math.max(ww[-Kc[215]][ww[Kc[5]]], ww[-Kc[215]][ww[Kc[5]] + Kc[1]] + Kc[1])), ww[Kc … [truncated]
+             return ww[Kc[13]]
+           }, console.log(ww[Kc[11]]))
```

#### 1464. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16646` → after: `L17301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17301) · [Before (L16646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16646)

```diff
-         return uK(160) in Ac && YK(), XK
+         return Mw(Kc[6]) + "k" in Wc && nw(), Ow
```

#### 1465. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16653-L16654` → after: `L17308-L17309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17308-L17309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17308-L17309) · [Before (L16653-L16654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16653-L16654)

```diff
-     Vc(zR = {}, SR = [",*2@e5)LNWGD.]%gsjTU;7G;Q5rrSV~_<on3<0ZggOswj(t,{_#xWQ}Oi", ":_^U:9gZ4O:IyZK$5*8P<#dE|:pyqcD", "soaAL1u.@|U*;uD11#n", "~*IAf{q;U*_%F~bg&AGJk]ie~%#JS,JoDoq@>!(xnS>zI(5$$AA@i>~>eua2C", 'jA@?@#`|Q:o&;R6g$Ay@/Fo5H%6J%FY/A"lm@=9C', 'j"iT?1rEUvhFIP/PIq^i3;ue:eP&] … [truncated]
-       Vc(KK[wc[12]] = wc[1], KK[wc[15]] = [function() {
+     Cc(Gt = {}, Ft = ["%))pJyB/Di]h|j", "nPt]8.O+$^UKe*h_yK^QJ1lJ", '0e79](3S&c9Cz!?p0%>!X"s_^$}gA((pL)0}Ta8+|Pj=u', "mZ~SPIp.=M+AKjspy%NW~=&;FoG}T0nX6ASeVdkcB", 'BKtx_>@_i$G~IogddAxA3".~g$u=&VcT!1Q]$)e.7ygmq*!w9"@:H)I+e', "sw@:Nw[P!#|8/C3d,c&@RzVcQ^;VQBv~[e04Zd+86WeEkt]k~5&D)>^J … [truncated]
+       Cc(ww[Kc[4]] = Kc[0], ww[Kc[8]] = [function() {
```

#### 1466. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16662` → after: `L17317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17317) · [Before (L16662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16662)

```diff
-       }], KK[-wc[13]] = wc[18], KK[wc[4]] = []);
+       }], ww[Kc[5]] = Kc[12], ww[-Kc[6]] = []);
```

#### 1467. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16664` → after: `L17319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17319) · [Before (L16664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16664)

```diff
-         Vc(KK[-wc[13]] = Object, KK[wc[4]][wc[25]]("".__proto__.constructor.name))
+         Cc(ww[Kc[5]] = Object, ww[-Kc[6]][Kc[22]]("".__proto__.constructor.name))
```

#### 1468. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16666-L16669` → after: `L17321-L17324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17321-L17324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17321-L17324) · [Before (L16666-L16669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16666-L16669)

```diff
-       KK: for (KK[wc[14]] = wc[1]; KK[wc[14]] < KK[wc[15]][wc[12]]; KK[wc[14]]++) try {
-         for (KK[-wc[13]] = KK[wc[15]][KK[wc[14]]](), KK[-wc[16]] = wc[1]; KK[-wc[16]] < KK[wc[4]][wc[12]]; KK[-wc[16]]++)
-           if (typeof KK[-wc[13]][KK[wc[4]][KK[-wc[16]]]] === wc[17]) continue KK;
-         return KK[-wc[13]]
+       ww: for (ww[Kc[7]] = Kc[0]; ww[Kc[7]] < ww[Kc[8]][Kc[4]]; ww[Kc[7]]++) try {
+         for (ww[Kc[5]] = ww[Kc[8]][ww[Kc[7]]](), ww[Kc[9]] = Kc[0]; ww[Kc[9]] < ww[-Kc[6]][Kc[4]]; ww[Kc[9]]++)
+           if (typeof ww[Kc[5]][ww[-Kc[6]][ww[Kc[9]]]] === Kc[10]) continue ww;
+         return ww[Kc[5]]
```

#### 1469. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16671-L16673` → after: `L17326-L17328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17326-L17328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17326-L17328) · [Before (L16671-L16673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16671-L16673)

```diff
-       return KK[-wc[13]] || this
-     }() || {}, TR = mR.TextDecoder, GR = mR.Uint8Array, ER = mR[wc[119]], kR = mR.String || String, lR = mR.Array || Array, nR = function(...KK) {
-       return Vc(KK[wc[12]] = wc[1], KK[wc[0]] = new lR(wc[55]), KK[wc[2]] = kR[wc[22]] || kR.fromCharCode, KK[-wc[13]] = []),
+       return ww[Kc[5]] || this
+     }() || {}, Xt = Zt.TextDecoder, Bt = Zt.Uint8Array, Lt = Zt[Kc[230]], gt = Zt.String || String, wc = Zt.Array || Array, dc = function(...ww) {
+       return Cc(ww[Kc[4]] = Kc[0], ww[Kc[11]] = new wc(Kc[40]), ww[Kc[1]] = gt[Kc[19]] || gt.fromCharCode, ww[Kc[13]] = []),
```

#### 1470. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16675-L16676` → after: `L17330-L17331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17330-L17331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17330-L17331) · [Before (L16675-L16676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16675-L16676)

```diff
-           for (Vc(wK[wc[12]] = wc[2], wK[-wc[20]] = wc[18], wK[wc[0]] = wc[18], wK[wc[4]] = wK[wc[1]][wc[12]], KK[-wc[13]][wc[12]] = wc[1]), wK[-wc[19]] = wc[1]; wK[-wc[19]] < wK[wc[4]];) Vc(wK[wc[0]] = wK[wc[1]][wK[-wc[19]]++], wK[wc[0]] <= wc[54] ? wK[-wc[20]] = wK[wc[0]] : wK[ … [truncated]
-           return KK[-wc[13]].join("")
+           for (Cc(dw[Kc[4]] = Kc[1], dw[Kc[11]] = Kc[12], dw[Kc[16]] = Kc[12], dw[Kc[15]] = dw[Kc[0]][Kc[4]], ww[Kc[13]][Kc[4]] = Kc[0]), dw[Kc[14]] = Kc[0]; dw[Kc[14]] < dw[Kc[15]];) Cc(dw[Kc[16]] = dw[Kc[0]][dw[Kc[14]]++], dw[Kc[16]] <= Kc[39] ? dw[Kc[11]] = dw[Kc[16]] : dw[Kc[ … [truncated]
+           return ww[Kc[13]].join("")
```

#### 1471. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16678-L16683` → after: `L17333-L17334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17333-L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17333-L17334) · [Before (L16678-L16683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16678-L16683)

```diff
-     }()), Vc(BR = Object[ic(102)](wc[66]), Kc = void 0), [][wc[12]] = wc[1], ic(161) + "H" in Ac && function(...KK) {
-       Vc(KK[wc[12]] = wc[1], KK[wc[0]] = function(...wK) {
-         return Vc(wK[wc[12]] = wc[14], wK[wc[27]] = {}), wK[wc[38]].length !== wK[wc[1]].length + wK[wc[2]].length ? wc[60] : KK[wc[2]](wK[wc[1]], wK[wc[2]], wK[wc[38]], wc[1], wc[1], wc[1], wK[wc[27]])
-       }, KK[wc[2]] = function(...wK) {
-         return Vc(wK[wc[12]] = wc[23], wK[wc[27]] = wc[60]), wK[wc[8]] >= wK[wc[38]].length ? wc[104] : wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] !== wc[18] ? wK[wc[21]]["" + wK[wc[14]] + wK[wc[42]] + wK[wc[8]]] : (wK[wc[38]][wK[wc[8]]] === wK[wc[1]][wK[wc[14]]] && wK[ … [truncated]
-       }, console.log(KK[wc[0]]))
+     }()), Cc(xc = Object[oc(119)](null), sc = void 0), [][Kc[4]] = Kc[0], oc(Kc[62]) + "F" in Wc && function(...ww) {
+       ww[Kc[4]] = Kc[0]
```

#### 1472. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16685-L16689` → after: `L17336-L17340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17336-L17340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17336-L17340) · [Before (L16685-L16689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16685-L16689)

```diff
-       function wK(...KK) {
-         return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-           for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = '1AhCFBPnqXVTEYQsWiZftjkl>Rwx.%0})&83#$mdg]y("Uer[I`+JoDpzM;2NH<|_v:c?{=S!@/64^KLaObGu~957*,', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[38]].length, KK[wc[57]] = [], KK[wc[106]] = wc[1], KK[wc[107]] = wc[1], KK[wc[7] … [truncated]
-             if (KK[-wc[105]] = KK[wc[2]].indexOf(KK[wc[38]][KK[wc[3]]]), KK[-wc[105]] !== -wc[2])
-               if (KK[wc[7]] < wc[1]) KK[wc[7]] = KK[-wc[105]];
+       function dw(ww) {
+         return typeof Gt[ww] === Kc[10] ? Gt[ww] = function(...ww) {
+           for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = '!wuysYZ|"%1pP{cGtCXhl~o>rN`+kOdR@<mzV.b^K?_$Qe=7Uv*B2W/qJA#EHiFg94xL&[I}:a]63fj0M8,5TDn);(S', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[15]] = ww[Kc[23]].length, ww[Kc[8]] = [], ww[Kc[5]] = Kc[0], ww[Kc[28]] = Kc[0], ww[-Kc[219] … [truncated]
+             if (ww[Kc[218]] = ww[Kc[11]].indexOf(ww[Kc[23]][ww[Kc[42]]]), ww[Kc[218]] !== -Kc[1])
+               if (ww[-Kc[219]] < Kc[0]) ww[-Kc[219]] = ww[Kc[218]];
```

#### 1473. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16691` → after: `L17342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17342) · [Before (L16691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16691)

```diff
-                 Vc(KK[wc[7]] += KK[-wc[105]] * wc[30], KK[wc[106]] |= KK[wc[7]] << KK[wc[107]], KK[wc[107]] += (KK[wc[7]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                 Cc(ww[-Kc[219]] += ww[Kc[218]] * Kc[26], ww[Kc[5]] |= ww[-Kc[219]] << ww[Kc[28]], ww[Kc[28]] += (ww[-Kc[219]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1474. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16693-L16697` → after: `L17344-L17348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17344-L17348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17344-L17348) · [Before (L16693-L16697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16693-L16697)

```diff
-                   Vc(KK[wc[57]].push(KK[wc[106]] & wc[11]), KK[wc[106]] >>= wc[3], KK[wc[107]] -= wc[3])
-                 } while (KK[wc[107]] > wc[23]);
-                 KK[wc[7]] = -wc[2]
-               } return KK[wc[7]] > -wc[2] && KK[wc[57]].push((KK[wc[106]] | KK[wc[7]] << KK[wc[107]]) & wc[11]), pc(KK[wc[57]])
-         }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+                   Cc(ww[Kc[8]].push(ww[Kc[5]] & Kc[3]), ww[Kc[5]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
+                 } while (ww[Kc[28]] > Kc[20]);
+                 ww[-Kc[219]] = -Kc[1]
+               } return ww[-Kc[219]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[5]] | ww[-Kc[219]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[8]])
+         }(Ft[ww]) : Gt[ww]
```

#### 1475. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16699-L16717` → after: `L17350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17350) · [Before (L16699-L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16699-L16717)

```diff
-       KK[wc[12]] = wc[2], wK(162) in Ac && function(...KK) {
-         function wK(...KK) {
-           return KK[wc[12]] = wc[2], KK[wc[1]][wc[2]] * wc[109] + (KK[wc[1]][wc[1]] < wc[1] ? wc[108] | KK[wc[1]][wc[1]] : KK[wc[1]][wc[1]])
-         }
- 
-         function iK(...KK) {
-           switch (KK[wc[12]] = wc[2], ((KK[wc[1]] & wc[108]) !== wc[1]) * wc[2] + (KK[wc[1]] < wc[1]) * wc[38]) {
-             case wc[1]:
-               return [KK[wc[1]] % wc[108], Math.trunc(KK[wc[1]] / wc[109])];
-             case wc[2]:
-               return [KK[wc[1]] % wc[108] - wc[108], Math.trunc(KK[wc[1]] / wc[109]) + wc[2]];
-             case wc[38]:
-               return [((KK[wc[1]] + wc[108]) % wc[108] + wc[108]) % wc[108], Math.round(KK[wc[1]] / wc[109])];
-             case wc[14]:
-               return [KK[wc[1]] % wc[108], Math.trunc(KK[wc[1]] / wc[109])]
-           }
- ... (3 more removed lines; see GitHub link above)
+       ww[Kc[4]] = Kc[1];
```

#### 1476. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16724` → after: `L17357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17357) · [Before (L16724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16724)

```diff
-               variation: null !== (wK = KK.meta.variation) && void 0 !== wK ? wK : null
+               variation: null !== (dw = ww.meta.variation) && void 0 !== dw ? dw : null
```

#### 1477. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16734` → after: `L17367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17367) · [Before (L16734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16734)

```diff
-         }(KK[wc[1]]),
+         }(ww[Kc[0]]),
```

#### 1478. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16736` → after: `L17369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17369) · [Before (L16736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16736)

```diff
-       KK[wc[27]] = wc[18];
+       ww[Kc[220]] = Kc[12];
```

#### 1479. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16738-L16758` → after: `L17371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17371) · [Before (L16738-L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16738-L16758)

```diff
-         function XK(...KK) {
-           for (Vc(KK[wc[12]] = wc[2], KK[wc[111]] = '5_{R#~,ae4P8Jq<jH`U3]^b)u7TCD0oN.tgY9>:=Zdz;BAX&SIfn1!WE?kvF2l6w@}sxhy"K/+|$VGiQ[(%LrMO*cpm', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[wc[4]] = KK[wc[38]].length, KK[wc[81]] = [], KK[wc[112]] = wc[1], KK[wc[113]] = wc[1], KK[wc[ … [truncated]
-             if (KK[wc[110]] = KK[wc[111]].indexOf(KK[wc[38]][KK[wc[45]]]), KK[wc[110]] !== -wc[2])
-               if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[110]];
-               else {
-                 Vc(KK[wc[23]] += KK[wc[110]] * wc[30], KK[wc[112]] |= KK[wc[23]] << KK[wc[113]], KK[wc[113]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
-                 do {
-                   Vc(KK[wc[81]].push(KK[wc[112]] & wc[11]), KK[wc[112]] >>= wc[3], KK[wc[113]] -= wc[3])
-                 } while (KK[wc[113]] > wc[23]);
-                 KK[wc[23]] = -wc[2]
-               } return KK[wc[23]] > -wc[2] && KK[wc[81]].push((KK[wc[112]] | KK[wc[23]] << KK[wc[113]]) & wc[11]), pc(KK[wc[81]])
-         }
- 
-         function VK(...KK) {
-           return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = XK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
-         }
- ... (5 more removed lines; see GitHub link above)
+         ww[Kc[220]] = sw[oc(Kc[214])](xw)
```

#### 1480. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16760-L16783` → after: `L17373-L17374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17373-L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17373-L17374) · [Before (L16760-L16783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16760-L16783)

```diff
-         function WK(...KK) {
-           for (Vc(KK[wc[12]] = wc[2], KK[wc[2]] = ':u?ef+g;vFNalYLcHb(&`1*<"K.PA39_p]Cn@6G>}DX~5#%q8TwI{R|xk2^hr[$m/!EdyiJjtZB=sVz)o,WU7MOS4Q0', KK[wc[91]] = "" + (KK[wc[1]] || ""), KK[wc[98]] = KK[wc[91]].length, KK[wc[42]] = [], KK[-wc[110]] = wc[1], KK[wc[21]] = wc[1], KK[-wc[ … [truncated]
-             if (KK[wc[48]] = KK[wc[2]].indexOf(KK[wc[91]][KK[wc[3]]]), KK[wc[48]] !== -wc[2])
-               if (KK[-wc[115]] < wc[1]) KK[-wc[115]] = KK[wc[48]];
-               else {
-                 Vc(KK[-wc[115]] += KK[wc[48]] * wc[30], KK[-wc[110]] |= KK[-wc[115]] << KK[wc[21]], KK[wc[21]] += (KK[-wc[115]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
-                 do {
-                   Vc(KK[wc[42]].push(KK[-wc[110]] & wc[11]), KK[-wc[110]] >>= wc[3], KK[wc[21]] -= wc[3])
-                 } while (KK[wc[21]] > wc[23]);
-                 KK[-wc[115]] = -wc[2]
-               } return KK[-wc[115]] > -wc[2] && KK[wc[42]].push((KK[-wc[110]] | KK[-wc[115]] << KK[wc[21]]) & wc[11]), pc(KK[wc[42]])
-         }
- 
-         function UK(...KK) {
-           return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = WK(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
-         }
- ... (8 more removed lines; see GitHub link above)
+         throw Cc(console[oc(Kc[86])](xw), sw[oc(203)](xw, {
+           [oc(204) + oc(Kc[87])](...ww) {
```

#### 1481. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16785-L16788` → after: `L17376-L17379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17376-L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17376-L17379) · [Before (L16785-L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16785-L16788)

```diff
-               return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-                 for (Vc(KK[wc[12]] = wc[2], KK[wc[20]] = 'VHE[xu;5.KfjdBznTI=J"N_YZ`mb>1+Sp?8i!rLwa]&G%(4)WlAP}<$qR#F@/^7~32*ygvt0o9X6|{,:ehDckMOUCsQ', KK[wc[0]] = "" + (KK[wc[1]] || ""), KK[wc[14]] = KK[wc[0]].length, KK[wc[42]] = [], KK[wc[111]] = wc[1], KK[wc[21]] = wc[1], KK[ … [truncated]
-                   if (KK[wc[41]] = KK[wc[20]].indexOf(KK[wc[0]][KK[wc[45]]]), KK[wc[41]] !== -wc[2])
-                     if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[41]];
+               return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(...ww) {
+                 for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'PTAGrHgWXZpNOIdFBlsMDEmifjSnKCJLeUVckbQRtao8Y(h+735>)%6|2w*_],&{;?4}@9x1v.`"~uy:<0!$=^[#z/q', ww[Kc[94]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[94]].length, ww[Kc[8]] = [], ww[Kc[27]] = Kc[0], ww[-Kc[221]] = Kc[0], ww[ … [truncated]
+                   if (ww[Kc[43]] = ww[Kc[1]].indexOf(ww[Kc[94]][ww[Kc[2]]]), ww[Kc[43]] !== -Kc[1])
+                     if (ww[Kc[115]] < Kc[0]) ww[Kc[115]] = ww[Kc[43]];
```

#### 1482. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16790` → after: `L17381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17381) · [Before (L16790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16790)

```diff
-                       Vc(KK[wc[23]] += KK[wc[41]] * wc[30], KK[wc[111]] |= KK[wc[23]] << KK[wc[21]], KK[wc[21]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                       Cc(ww[Kc[115]] += ww[Kc[43]] * Kc[26], ww[Kc[27]] |= ww[Kc[115]] << ww[-Kc[221]], ww[-Kc[221]] += (ww[Kc[115]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1483. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16792-L16796` → after: `L17383-L17387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17383-L17387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17383-L17387) · [Before (L16792-L16796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16792-L16796)

```diff
-                         Vc(KK[wc[42]].push(KK[wc[111]] & wc[11]), KK[wc[111]] >>= wc[3], KK[wc[21]] -= wc[3])
-                       } while (KK[wc[21]] > wc[23]);
-                       KK[wc[23]] = -wc[2]
-                     } return KK[wc[23]] > -wc[2] && KK[wc[42]].push((KK[wc[111]] | KK[wc[23]] << KK[wc[21]]) & wc[11]), pc(KK[wc[42]])
-               }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+                         Cc(ww[Kc[8]].push(ww[Kc[27]] & Kc[3]), ww[Kc[27]] >>= Kc[2], ww[-Kc[221]] -= Kc[2])
+                       } while (ww[-Kc[221]] > Kc[20]);
+                       ww[Kc[115]] = -Kc[1]
+                     } return ww[Kc[115]] > -Kc[1] && ww[Kc[8]].push((ww[Kc[27]] | ww[Kc[115]] << ww[-Kc[221]]) & Kc[3]), vc(ww[Kc[8]])
+               }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1484. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16798-L16804` → after: `L17389-L17428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17389-L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17389-L17428) · [Before (L16798-L16804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16798-L16804)

```diff
-             return wK(wc[10]) + "U" in Ac && function(...KK) {
-               Vc(KK[wc[12]] = wc[1], KK[wc[118]] = function(...wK) {
-                 return Vc(wK[wc[12]] = wc[38], wK[wc[27]] = [], wK[-wc[65]] = wK[wc[1]].length, wK[wc[1]].sort(((KK, wK) => KK - wK)), KK[wc[117]](wK[wc[27]], [], wc[1], wK[-wc[65]], wK[wc[1]], wK[wc[2]])), wK[wc[27]]
-               }, KK[wc[117]] = function(...wK) {
-                 if (Vc(wK[wc[12]] = wc[21], wK[wc[27]] = wc[66]), !(wK[wc[8]] < wc[1])) {
-                   if (wK[wc[8]] === wc[1]) return wK[wc[1]].push(wK[wc[2]]);
-                   for (wK[wc[0]] = wK[wc[38]]; wK[wc[0]] < wK[wc[14]] && !(wK[wc[42]][wK[wc[0]]] > wK[wc[8]]); wK[wc[0]]++) wK[wc[0]] > wK[wc[38]] && wK[wc[42]][wK[wc[0]]] === wK[wc[42]][wK[wc[0]] - wc[2]] || Vc(wK[wc[27]] = Array.from(wK[wc[2]]), wK[wc[27]].push(wK[wc[42]][wK[wc … [truncated]
+             return dw(Kc[55]) + Kc[23] in Wc && (module.exports = async (ww = (...ww) => {
+               function dw(...ww) {
+                 for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[11]] = 'G,KV^wE<duN7W]Dj:g|9r2Y3lo8$"5`sQnJOLeC%M}.[~6!pyR=v;z@amqix_BH>(/tA&Sh0b#FI+kX)4f*{UZT?P1c', ww[-Kc[222]] = "" + (ww[Kc[0]] || ""), ww[-Kc[83]] = ww[-Kc[222]].length, ww[Kc[14]] = [], ww[Kc[100]] = Kc[0], ww[Kc[28]] = Kc[0 … [truncated]
+                   if (ww[Kc[43]] = ww[Kc[11]].indexOf(ww[-Kc[222]][ww[-Kc[223]]]), ww[Kc[43]] !== -Kc[1])
+                     if (ww[-Kc[65]] < Kc[0]) ww[-Kc[65]] = ww[Kc[43]];
+                     else {
+                       Cc(ww[-Kc[65]] += ww[Kc[43]] * Kc[26], ww[Kc[100]] |= ww[-Kc[65]] << ww[Kc[28]], ww[Kc[28]] += (ww[-Kc[65]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
+                       do {
+                         Cc(ww[Kc[14]].push(ww[Kc[100]] & Kc[3]), ww[Kc[100]] >>= Kc[2], ww[Kc[28]] -= Kc[2])
+                       } while (ww[Kc[28]] > Kc[20]);
+                       ww[-Kc[65]] = -Kc[1]
+                     } return ww[-Kc[65]] > -Kc[1] && ww[Kc[14]].push((ww[Kc[100]] | ww[-Kc[65]] << ww[Kc[28]]) & Kc[3]), vc(ww[Kc[14]])
+               }
+ 
+               function xw(ww) {
+                 return typeof Gt[ww] === Kc[10] ? Gt[ww] = dw(Ft[ww]) : Gt[ww]
+ ... (24 more added lines; see GitHub link above)
```

#### 1485. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16806-L16807` → after: `L17430-L17432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17430-L17432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17430-L17432) · [Before (L16806-L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16806-L16807)

```diff
-               }, console.log(KK[wc[118]]))
-             }(), Kc = [KK, {}], Xc(wK(wc[118]), wK(172) + wK(wc[20]), wK(wc[97]) + wK(wc[107]))[wK(176) + wK(wc[69])]
+                 return xw === await ww() ? Kw(Kc[116]) + Kc[229] : ""
+               })(), Kc[213]
+             }), sc = [ww, {}], Sc(dw(212), dw(Kc[67]) + dw(214), dw(215) + dw(216))[dw(Kc[109]) + dw(218)]
```

#### 1486. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16811-L16813` → after: `L17436-L17438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17436-L17438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17436-L17438) · [Before (L16811-L16813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16811-L16813)

```diff
-       const aK = dt(9, KK[wc[27]]),
-         AK = Mj[wc[119]][wK(178)](wc[42]);
-       return AK[wK(179) + wK(180) + "E"](9), Mj[wc[119]].concat([AK, aK])
+       const Kw = hY(9, ww[Kc[220]]),
+         ow = jD[Kc[230]][oc(219)](Kc[14]);
+       return ow[dw(Kc[123]) + dw(Kc[211]) + "E"](9), jD[Kc[230]].concat([ow, Kw])
```

#### 1487. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16816-L16819` → after: `L17441-L17446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17441-L17446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17441-L17446) · [Before (L16816-L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16816-L16819)

```diff
-         return KK[wc[12]] = wc[2], typeof zR[KK[wc[1]]] === wc[17] ? zR[KK[wc[1]]] = function(...KK) {
-           for (Vc(KK[wc[12]] = wc[2], KK[wc[121]] = '$hKsVajBZiGlTWrmoMtD%#RzI_p,HFSC"5=LAve^>NEO?YkfU31*|&Q6x:X@dnbPgJ+qcw({`!}42]<9).u78y;0/[~', KK[wc[38]] = "" + (KK[wc[1]] || ""), KK[-wc[30]] = KK[wc[38]].length, KK[wc[57]] = [], KK[wc[122]] = wc[1], KK[-wc[120]] = wc[1], KK[ … [truncated]
-             if (KK[wc[48]] = KK[wc[121]].indexOf(KK[wc[38]][KK[-wc[89]]]), KK[wc[48]] !== -wc[2])
-               if (KK[wc[23]] < wc[1]) KK[wc[23]] = KK[wc[48]];
+         return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = function(ww) {
+           var dw, xw, sw, Kw, ow, vw, Ow;
+           for (Cc(dw = "" + (ww || ""), xw = dw.length, sw = [], Kw = Kc[0], ow = Kc[0], vw = -Kc[1]), Ow = Kc[0]; Ow < xw; Ow++) {
+             var Ww = 'JuLfPFhVZqloSjGcdkNYXsR!vt|8@BwT+U/}p~I^=D(CH,[x6*yAr<E9:`$Q7#Oze_aW%&m0ni;34)1g25.]?KM">b{'.indexOf(dw[Ow]);
+             if (Ww !== -Kc[1])
+               if (vw < Kc[0]) vw = Ww;
```

#### 1488. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16821` → after: `L17448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17448) · [Before (L16821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16821)

```diff
-                 Vc(KK[wc[23]] += KK[wc[48]] * wc[30], KK[wc[122]] |= KK[wc[23]] << KK[-wc[120]], KK[-wc[120]] += (KK[wc[23]] & wc[33]) > wc[34] ? wc[35] : wc[36]);
+                 Cc(vw += Ww * Kc[26], Kw |= vw << ow, ow += (vw & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
```

#### 1489. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16823-L16827` → after: `L17450-L17456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17450-L17456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17450-L17456) · [Before (L16823-L16827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16823-L16827)

```diff
-                   Vc(KK[wc[57]].push(KK[wc[122]] & wc[11]), KK[wc[122]] >>= wc[3], KK[-wc[120]] -= wc[3])
-                 } while (KK[-wc[120]] > wc[23]);
-                 KK[wc[23]] = -wc[2]
-               } return KK[wc[23]] > -wc[2] && KK[wc[57]].push((KK[wc[122]] | KK[wc[23]] << KK[-wc[120]]) & wc[11]), pc(KK[wc[57]])
-         }(SR[KK[wc[1]]]) : zR[KK[wc[1]]]
+                   Cc(sw.push(Kw & Kc[3]), Kw >>= Kc[2], ow -= Kc[2])
+                 } while (ow > Kc[20]);
+                 vw = -Kc[1]
+               }
+           }
+           return vw > -Kc[1] && sw.push((Kw | vw << ow) & Kc[3]), vc(sw)
+         }(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
```

#### 1490. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16829-L16831` → after: `L17458-L17460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17458-L17460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17458-L17460) · [Before (L16829-L16831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16829-L16831)

```diff
-       KK[wc[12]] = wc[2];
-       const iK = KR(KK[wc[1]]);
-       if (iK[wK(181) + wK(wc[15])]) {
+       ww[Kc[4]] = Kc[1];
+       const xw = dt(ww[Kc[0]]);
+       if (xw[oc(222) + dw(Kc[83])]) {
```

#### 1491. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16833-L16840` → after: `L17462-L17471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17462-L17471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17462-L17471) · [Before (L16833-L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16833-L16840)

```diff
-           Vc(KK[wc[12]] = wc[1], KK[wc[27]] = function(...wK) {
-             return Vc(wK[wc[12]] = wc[38], wK[-wc[123]] = [], wK[wc[0]] = wK[wc[1]].length, wK[wc[1]].sort(((KK, wK) => KK - wK)), KK[wc[100]](wK[-wc[123]], [], wc[1], wK[wc[0]], wK[wc[1]], wK[wc[2]])), wK[-wc[123]]
-           }, KK[wc[100]] = function(...wK) {
-             if (Vc(wK[wc[12]] = wc[21], wK[wc[27]] = wc[66]), !(wK[wc[8]] < wc[1])) {
-               if (wK[wc[8]] === wc[1]) return wK[wc[1]].push(wK[wc[2]]);
-               for (wK[wc[23]] = wK[wc[38]]; wK[wc[23]] < wK[wc[14]] && !(wK[wc[42]][wK[wc[23]]] > wK[wc[8]]); wK[wc[23]]++) wK[wc[23]] > wK[wc[38]] && wK[wc[42]][wK[wc[23]]] === wK[wc[42]][wK[wc[23]] - wc[2]] || Vc(wK[wc[27]] = Array.from(wK[wc[2]]), wK[wc[27]].push(wK[wc[42]][wK … [truncated]
-             }
-           }, console.log(KK[wc[27]]))
+           for (Cc(ww[Kc[4]] = Kc[1], ww[Kc[1]] = 'uFJrqAtECHKYVBODWfg0_^c`sL@(#R8TXexy[h;M/?=+6Z*]v.7491k"GNd~>Pow&Q}lj%5|S$I{,z!nma23i)Ub:p<', ww[Kc[23]] = "" + (ww[Kc[0]] || ""), ww[Kc[13]] = ww[Kc[23]].length, ww[Kc[215]] = [], ww[Kc[231]] = Kc[0], ww[Kc[232]] = Kc[0], ww[Kc[5 … [truncated]
+             if (ww[Kc[24]] = ww[Kc[1]].indexOf(ww[Kc[23]][ww[Kc[9]]]), ww[Kc[24]] !== -Kc[1])
+               if (ww[Kc[54]] < Kc[0]) ww[Kc[54]] = ww[Kc[24]];
+               else {
+                 Cc(ww[Kc[54]] += ww[Kc[24]] * Kc[26], ww[Kc[231]] |= ww[Kc[54]] << ww[Kc[232]], ww[Kc[232]] += (ww[Kc[54]] & Kc[29]) > Kc[30] ? Kc[31] : Kc[32]);
+                 do {
+                   Cc(ww[Kc[215]].push(ww[Kc[231]] & Kc[3]), ww[Kc[231]] >>= Kc[2], ww[Kc[232]] -= Kc[2])
+                 } while (ww[Kc[232]] > Kc[20]);
+                 ww[Kc[54]] = -Kc[1]
+               } return ww[Kc[54]] > -Kc[1] && ww[Kc[215]].push((ww[Kc[231]] | ww[Kc[54]] << ww[Kc[232]]) & Kc[3]), vc(ww[Kc[215]])
```

#### 1492. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16842-L16866` → after: `L17473-L17494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17473-L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17473-L17494) · [Before (L16842-L16866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16842-L16866)

```diff
-         return wK(183) + "Q" in Ac && pK(),
-           function(KK) {
-             var wK, iK, pK, aK, AK;
-             const XK = null === (wK = KK.meta) || void 0 === wK ? void 0 : wK.formatVersion;
-             if (!(0, Bt.i)(XK)) throw new Error(`Unsupported recording format version: ${XK}`);
-             if (!Array.isArray(KK.initialChunks) || !Array.isArray(KK.ticks)) throw new Error("Recording is missing initialChunks or ticks");
-             for (const rK of KK.ticks)
-               if (!Array.isArray(rK.structuralEvents) || !Array.isArray(rK.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
-             const VK = {
-               ...KK.meta
-             };
-             return VK.formatVersion = 9, (0, Uw.K)(VK.variation) && delete VK.variation, {
-               meta: VK,
-               initialChunks: KK.initialChunks.map((KK => {
-                 var wK;
-                 return {
- ... (9 more removed lines; see GitHub link above)
+ 
+         function Kw(...ww) {
+           return ww[Kc[4]] = Kc[1], typeof Gt[ww[Kc[0]]] === Kc[10] ? Gt[ww[Kc[0]]] = sw(Ft[ww[Kc[0]]]) : Gt[ww[Kc[0]]]
+         }
+         return function(ww) {
+           var dw, xw, sw, Kw, ow;
+           const vw = null === (dw = ww.meta) || void 0 === dw ? void 0 : dw.formatVersion;
+           if (!(0, wt.j)(vw)) throw new Error(`Unsupported recording format version: ${vw}`);
+           if (!Array.isArray(ww.initialChunks) || !Array.isArray(ww.ticks)) throw new Error("Recording is missing initialChunks or ticks");
+           for (const Ww of ww.ticks)
+             if (!Array.isArray(Ww.structuralEvents) || !Array.isArray(Ww.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
+           const Ow = {
+             ...ww.meta
+           };
+           return Ow.formatVersion = 9, (0, bd.J)(Ow.variation) && delete Ow.variation, {
+             meta: Ow,
+ ... (6 more added lines; see GitHub link above)
```

#### 1493. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16869` → after: `L17502-L17503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17502-L17503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17502-L17503) · [Before (L16869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16869)

```diff
-           }(Jt(iK[wc[124]])[wK(184)](iK[wK(185) + wK(186)]))
+           }
+         }(aY(xw[Kc[233]])[dw(Kc[63])](xw[dw(Kc[205]) + Kw(Kc[220])]))
```

#### 1494. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16871` → after: `L17505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17505) · [Before (L16871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16871)

```diff
-       throw new rR(iK[wc[124]])
+       throw new Ct(xw[Kc[233]])
```

#### 1495. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16873` → after: `L17507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17507) · [Before (L16873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16873)

```diff
-     var rc = iK(808);
+     var Hc = xw(903);
```

#### 1496. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16877` → after: `L17511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17511) · [Before (L16877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16877)

```diff
-         [Dj.i]: Dj.e
+         [aD.h]: aD.d
```

#### 1497. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16882` → after: `L17516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17516) · [Before (L16882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16882)

```diff
-       return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, rc.e)()
+       return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, Hc.b)()
```

#### 1498. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16897` → after: `L17531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17531) · [Before (L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16897)

```diff
-           suggestedName: (0, Dj.r)(),
+           suggestedName: (0, aD.p)(),
```

#### 1499. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16908` → after: `L17542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17542) · [Before (L16908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16908)

```diff
-         type: Dj.i
+         type: aD.h
```

#### 1500. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16911` → after: `L17545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17545) · [Before (L16911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16911)

```diff
-     var jc = iK(11001);
+     var cc = xw(10795);
```

#### 1501. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16919-L16920` → after: `L17553-L17554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17553-L17554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17553-L17554) · [Before (L16919-L16920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16919-L16920)

```diff
-       if (tc) throw new Error(jc.d.saveBusy.text);
-       const XK = null !== (iK = null === (pK = aK.saveRefusal) || void 0 === pK ? void 0 : pK.call(aK)) && void 0 !== iK ? iK : null;
+       if (Mc) throw new Error(cc.c.saveBusy.text);
+       const vw = null !== (xw = null === (sw = Kw.saveRefusal) || void 0 === sw ? void 0 : sw.call(Kw)) && void 0 !== xw ? xw : null;
```

#### 1502. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16922` → after: `L17556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17556) · [Before (L16922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16922)

```diff
-       if (!wK.pickerSupported() && !wK.downloadSupported()) throw new Error(jc.d.appCantSave.text);
+       if (!dw.pickerSupported() && !dw.downloadSupported()) throw new Error(cc.c.appCantSave.text);
```

#### 1503. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16934` → after: `L17568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17568) · [Before (L16934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16934)

```diff
-               if (XK = await wK.chooseFile(KK ? null : pK.fileHandle()), null === XK) return "VK"
+               if (vw = await dw.chooseFile(ww ? null : sw.fileHandle()), null === vw) return "Sw"
```

#### 1504. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16938` → after: `L17572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17572) · [Before (L16938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16938)

```diff
-             if (!aK()) throw new Error(jc.d.saveClosed.text)
+             if (!Kw()) throw new Error(cc.c.saveClosed.text)
```

#### 1505. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16942` → after: `L17576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17576) · [Before (L16942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16942)

```diff
-             if (null !== XK) throw new Error(jc.d.saveClosed.text);
+             if (null !== vw) throw new Error(cc.c.saveClosed.text);
```

#### 1506. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16956-L16959` → after: `L17590-L17593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17590-L17593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17590-L17593) · [Before (L16956-L16959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16956-L16959)

```diff
-     var cc = iK(43114),
-       Pc = iK(10993),
-       uc = iK(11020),
-       Yc = iK(43123);
+     var Vc = xw(43162),
+       Ic = xw(10790),
+       Nc = xw(10827),
+       Pc = xw(43166);
```

#### 1507. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16962` → after: `L17596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17596) · [Before (L16962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16962)

```diff
-         easing: Yc.i
+         easing: Pc.n
```

#### 1508. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16968` → after: `L17602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17602) · [Before (L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16968)

```diff
-         easing: Yc.c
+         easing: Pc.h
```

#### 1509. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16971` → after: `L17605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17605) · [Before (L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16971)

```diff
-         easing: Yc.g
+         easing: Pc.k
```

#### 1510. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16974` → after: `L17608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17608) · [Before (L16974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16974)

```diff
-         easing: Yc.b
+         easing: Pc.e
```

#### 1511. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16981` → after: `L17615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17615) · [Before (L16981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16981)

```diff
-       return `cubic-bezier(${wK(KK[0])}, ${wK(KK[1])}, ${wK(KK[2])}, ${wK(KK[3])})`
+       return `cubic-bezier(${dw(ww[0])}, ${dw(ww[1])}, ${dw(ww[2])}, ${dw(ww[3])})`
```

#### 1512. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16995-L16996` → after: `L17629-L17630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17629-L17630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17629-L17630) · [Before (L16995-L16996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L16995-L16996)

```diff
-         x: zK.b.clamp((pK - 25) / Ic, 0, 1),
-         y: zK.b.clamp(1 - (aK - 25) / Ic, -1, 2)
+         x: zw.d.clamp((sw - 25) / fc, 0, 1),
+         y: zw.d.clamp(1 - (Kw - 25) / fc, -1, 2)
```

#### 1513. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17002-L17003` → after: `L17636-L17637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17636-L17637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17636-L17637) · [Before (L17002-L17003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17002-L17003)

```diff
-         x: (0, Yc.r)(KK, iK, aK),
-         y: (0, Yc.r)(wK, pK, aK)
+         x: (0, Pc.w)(ww, xw, Kw),
+         y: (0, Pc.w)(dw, sw, Kw)
```

#### 1514. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17059-L17061` → after: `L17693-L17695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17693-L17695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17693-L17695) · [Before (L17059-L17061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17059-L17061)

```diff
-             XK = zK.b.clamp(XK, 0, 1), rK = zK.b.clamp(rK, 0, 1);
-             const [WK, UK, vK, sK] = wK.map((KK => zK.b.clamp(KK, 0, 1))), jK = Math.hypot(XK - WK, rK - UK), tK = Math.hypot(XK - vK, rK - sK), RK = jK <= tK ? "p1" : "p2";
-             ("p1" === RK ? jK : tK) > .12 || (aK.current = RK, VK(RK), iK.setPointerCapture(KK.pointerId), QK(KK.clientX, KK.clientY))
+             vw = zw.d.clamp(vw, 0, 1), Ww = zw.d.clamp(Ww, 0, 1);
+             const [Cw, Hw, bw, mw] = dw.map((ww => zw.d.clamp(ww, 0, 1))), Dw = Math.hypot(vw - Cw, Ww - Hw), Yw = Math.hypot(vw - bw, Ww - mw), tw = Dw <= Yw ? "p1" : "p2";
+             ("p1" === tw ? Dw : Yw) > .12 || (Kw.current = tw, Ow(tw), xw.setPointerCapture(ww.pointerId), Sw(ww.clientX, ww.clientY))
```

#### 1515. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17127` → after: `L17761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17761) · [Before (L17127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17127)

```diff
-       (0, AK.useEffect)((() => (0, JW.e)("pointerdown", (pK => {
+       (0, ow.useEffect)((() => (0, hC.b)("pointerdown", (sw => {
```

#### 1516. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17130` → after: `L17764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17764) · [Before (L17130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17130)

```diff
-         XK instanceof Node && (null !== (aK = KK.current) && void 0 !== aK && aK.contains(XK) || null !== iK && void 0 !== iK && null !== (AK = iK.current) && void 0 !== AK && AK.contains(XK) || (0, Wi.l)(XK) || wK())
+         vw instanceof Node && (null !== (Kw = ww.current) && void 0 !== Kw && Kw.contains(vw) || null !== xw && void 0 !== xw && null !== (ow = xw.current) && void 0 !== ow && ow.contains(vw) || (0, Hx.m)(vw) || dw())
```

#### 1517. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17187` → after: `L17821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17821) · [Before (L17187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17187)

```diff
-               wv: aK.wv,
+               rb: Kw.rb,
```

#### 1518. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17192` → after: `L17826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17826) · [Before (L17192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17192)

```diff
-           }), [PK, YK, aK.wv, WK, QK, RK]),
+           }), [nw, Iw, Kw.rb, Cw, Sw, tw]),
```

#### 1519. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17194-L17195` → after: `L17828-L17829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17828-L17829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17828-L17829) · [Before (L17194-L17195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17194-L17195)

```diff
-             vK(aK.wv), QK()
-           }), [aK.wv, vK, QK]),
+             bw(Kw.rb), Sw()
+           }), [Kw.rb, bw, Sw]),
```

#### 1520. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17201` → after: `L17835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17835) · [Before (L17201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17201)

```diff
-         return (0, UK.jsxs)(Ca.d, {
+         return (0, Hw.jsxs)(iK.e, {
```

#### 1521. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17209-L17210` → after: `L17843-L17844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17843-L17844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17843-L17844) · [Before (L17209-L17210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17209-L17210)

```diff
-             left: `${null!==(iK=null===tK||void 0===tK?void 0:tK.left)&&void 0!==iK?iK:HK.left}px`,
-             top: `${null!==(pK=null===tK||void 0===tK?void 0:tK.top)&&void 0!==pK?pK:HK.top}px`
+             left: `${null!==(xw=null===Yw||void 0===Yw?void 0:Yw.left)&&void 0!==xw?xw:fw.left}px`,
+             top: `${null!==(sw=null===Yw||void 0===Yw?void 0:Yw.top)&&void 0!==sw?sw:fw.top}px`
```

#### 1522. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17222` → after: `L17856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17856) · [Before (L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17222)

```diff
-               children: ["Tick ", XK.wv]
+               children: ["Tick ", vw.rb]
```

#### 1523. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17242` → after: `L17876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17876) · [Before (L17242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17242)

```diff
-                 return (0, UK.jsx)(Ja._, {
+                 return (0, Hw.jsx)(AK.Y, {
```

#### 1524. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17262` → after: `L17896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17896) · [Before (L17262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17262)

```diff
-             }), (0, UK.jsx)(Ja.k, {
+             }), (0, Hw.jsx)(AK.m, {
```

#### 1525. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17266` → after: `L17900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17900) · [Before (L17266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17266)

```diff
-             }), (0, UK.jsx)(Ja.R, {
+             }), (0, Hw.jsx)(AK.P, {
```

#### 1526. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17294` → after: `L17928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17928) · [Before (L17294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17294)

```diff
-         return Mc(tK, rK), (0, UK.jsx)(Ca.d, {
+         return hc(Yw, Ww), (0, Hw.jsx)(iK.e, {
```

#### 1527. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17302-L17303` → after: `L17936-L17937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17936-L17937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17936-L17937) · [Before (L17302-L17303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17302-L17303)

```diff
-             left: `${null!==(iK=null===RK||void 0===RK?void 0:RK.left)&&void 0!==iK?iK:cK.left}px`,
-             top: `${null!==(pK=null===RK||void 0===RK?void 0:RK.top)&&void 0!==pK?pK:cK.top}px`
+             left: `${null!==(xw=null===tw||void 0===tw?void 0:tw.left)&&void 0!==xw?xw:Mw.left}px`,
+             top: `${null!==(sw=null===tw||void 0===tw?void 0:tw.top)&&void 0!==sw?sw:Mw.top}px`
```

#### 1528. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17310` → after: `L17944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17944) · [Before (L17310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17310)

```diff
-             children: [(0, UK.jsx)(Ja.k, {
+             children: [(0, Hw.jsx)(AK.m, {
```

#### 1529. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17327` → after: `L17961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17961) · [Before (L17327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17327)

```diff
-             }), (0, UK.jsx)(Ja._, {
+             }), (0, Hw.jsx)(AK.Y, {
```

#### 1530. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17336` → after: `L17970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17970) · [Before (L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17336)

```diff
-             }), (0, UK.jsx)(Ja._, {
+             }), (0, Hw.jsx)(AK.Y, {
```

#### 1531. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17344` → after: `L17978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17978) · [Before (L17344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17344)

```diff
-             }), XK && (0, UK.jsx)(Ja._, {
+             }), vw && (0, Hw.jsx)(AK.Y, {
```

#### 1532. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17356` → after: `L17990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17990) · [Before (L17356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17356)

```diff
-     var ec = iK(5819);
+     var lc = xw(5756);
```

#### 1533. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17365` → after: `L17999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L17999) · [Before (L17365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17365)

```diff
-         Ov: iK,
+         gb: xw,
```

#### 1534. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17369` → after: `L18003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18003) · [Before (L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17369)

```diff
-       return (0, UK.jsx)(Gr.d, {
+       return (0, Hw.jsx)(LW.g, {
```

#### 1535. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17377` → after: `L18011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18011) · [Before (L17377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17377)

```diff
-               children: (0, uc.p)(KK.wv, iK)
+               children: (0, Nc.l)(ww.rb, xw)
```

#### 1536. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17386` → after: `L18020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18020) · [Before (L17386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17386)

```diff
-             left: `${wK.left}%`
+             left: `${dw.left}%`
```

#### 1537. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17390` → after: `L18024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18024) · [Before (L17390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17390)

```diff
-             pK(aK.wv)
+             sw(Kw.rb)
```

#### 1538. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17392` → after: `L18026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18026) · [Before (L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17392)

```diff
-           "aria-label": 1 === AK ? aK.label : `${AK} moments, the first: ${aK.label}`,
+           "aria-label": 1 === ow ? Kw.label : `${ow} moments, the first: ${Kw.label}`,
```

#### 1539. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17404` → after: `L18038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18038) · [Before (L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17404)

```diff
-           Ov: aK,
+           gb: Kw,
```

#### 1540. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17430` → after: `L18064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18064) · [Before (L17430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17430)

```diff
-             const KK = (0, uc.M)(XK.wv, wK, iK),
+             const ww = (0, Nc.N)(vw.rb, dw, xw),
```

#### 1541. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17438-L17439` → after: `L18072-L18073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18072-L18073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18072-L18073) · [Before (L17438-L17439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17438-L17439)

```diff
-             const pK = KK.markers.filter((KK => KK.wv >= wK)),
-               aK = 0 === pK.length ? -1 : (0, uc.M)(pK[0].wv, wK, iK);
+             const sw = ww.markers.filter((ww => ww.rb >= dw)),
+               Kw = 0 === sw.length ? -1 : (0, Nc.N)(sw[0].rb, dw, xw);
```

#### 1542. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17451` → after: `L18085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18085) · [Before (L17451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17451)

```diff
-             Ov: aK,
+             gb: Kw,
```

#### 1543. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17453` → after: `L18087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18087) · [Before (L17453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17453)

```diff
-           }, KK.markers[0].wv)))
+           }, ww.markers[0].rb)))
```

#### 1544. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17460` → after: `L18094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18094) · [Before (L17460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17460)

```diff
-         return null === wK.followed ? null : (0, UK.jsx)(ec.e, {
+         return null === dw.followed ? null : (0, Hw.jsx)(lc.b, {
```

#### 1545. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17483` → after: `L18117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18117) · [Before (L17483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17483)

```diff
-           Ov: XK,
+           gb: vw,
```

#### 1546. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17516-L17517` → after: `L18150-L18151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18150-L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18150-L18151) · [Before (L17516-L17517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17516-L17517)

```diff
-           GK = (0, AK.useMemo)((() => rK.map((KK => KK.wv))), [rK]),
-           EK = null !== dK && void 0 !== dK ? dK : aK,
+           Zw = (0, ow.useMemo)((() => Ww.map((ww => ww.rb))), [Ww]),
+           Xw = null !== hw && void 0 !== hw ? hw : Kw,
```

#### 1547. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17521` → after: `L18155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18155) · [Before (L17521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17521)

```diff
-           } = (0, AK.useMemo)((() => (0, uc.m)({
+           } = (0, ow.useMemo)((() => (0, Nc.k)({
```

#### 1548. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17534` → after: `L18168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18168) · [Before (L17534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17534)

```diff
-             let wK = (0, uc.l)(KK, pK);
+             let dw = (0, Nc.i)(ww, sw);
```

#### 1549. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17539-L17540` → after: `L18173-L18174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18173-L18174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18173-L18174) · [Before (L17539-L17540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17539-L17540)

```diff
-             const iK = (0, uc.J)(KK, XK, QK, null !== (wK = null === WK || void 0 === WK ? void 0 : WK.gameMark) && void 0 !== wK ? wK : null);
-             iK.clearMark && gK(), iK.pastMark ? (sK(), vK(iK.wv, {
+             const xw = (0, Nc.I)(ww, vw, Sw, null !== (dw = null === Cw || void 0 === Cw ? void 0 : Cw.gameMark) && void 0 !== dw ? dw : null);
+             xw.clearMark && Pw(), xw.pastMark ? (mw(), bw(xw.rb, {
```

#### 1550. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17542` → after: `L18176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18176) · [Before (L17542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17542)

```diff
-             })) : vK(iK.wv)
+             })) : bw(xw.rb)
```

#### 1551. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17561-L17562` → after: `L18195-L18196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18195-L18196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18195-L18196) · [Before (L17561-L17562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17561-L17562)

```diff
-             const iK = (0, uc.v)(KK, wK);
-             return (0, uc.l)((0, uc.I)(iK, kK, lK), pK)
+             const xw = (0, Nc.t)(ww, dw);
+             return (0, Nc.i)((0, Nc.E)(xw, Bw, Lw), sw)
```

#### 1552. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17567-L17568` → after: `L18201-L18202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18201-L18202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18201-L18202) · [Before (L17567-L17568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17567-L17568)

```diff
-             const iK = (0, uc.v)(KK, wK);
-             return (0, uc.l)((0, uc.I)(iK, 0, pK), pK)
+             const xw = (0, Nc.t)(ww, dw);
+             return (0, Nc.i)((0, Nc.E)(xw, 0, sw), sw)
```

#### 1553. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17577` → after: `L18211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18211) · [Before (L17577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17577)

```diff
-             return xK && null !== (KK = rK.find((KK => KK.wv === xK.wv))) && void 0 !== KK ? KK : null
+             return Qw && null !== (ww = Ww.find((ww => ww.rb === Qw.rb))) && void 0 !== ww ? ww : null
```

#### 1554. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17579` → after: `L18213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18213) · [Before (L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17579)

```diff
-           rw = (0, AK.useMemo)((() => !!Vw && rK.some((KK => KK.wv > Vw.wv))), [rK, Vw]);
+           Sd = (0, ow.useMemo)((() => !!Wd && Ww.some((ww => ww.rb > Wd.rb))), [Ww, Wd]);
```

#### 1555. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17595` → after: `L18229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18229) · [Before (L17595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17595)

```diff
-               wv: KK,
+               rb: ww,
```

#### 1556. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17619` → after: `L18253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18253) · [Before (L17619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17619)

```diff
-               Math.hypot(iK, pK) > uc.e && (wK.didDrag = !0, (0, Hw.r)())
+               Math.hypot(xw, sw) > Nc.c && (dw.didDrag = !0, (0, Ed.x)())
```

#### 1557. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17654` → after: `L18288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18288) · [Before (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17654)

```diff
-               if (Math.hypot(iK, pK) <= uc.e) return;
+               if (Math.hypot(xw, sw) <= Nc.c) return;
```

#### 1558. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17679-L17680` → after: `L18313-L18314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18313-L18314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18313-L18314) · [Before (L17679-L17680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17679-L17680)

```diff
-               rK = (0, uc.M)(pK, kK, lK) / 100,
-               QK = (0, uc.M)(aK, kK, lK) / 100,
+               Ww = (0, Nc.N)(sw, Bw, Lw) / 100,
+               Sw = (0, Nc.N)(Kw, Bw, Lw) / 100,
```

#### 1559. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17727` → after: `L18361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18361) · [Before (L17727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17727)

```diff
-             bK.current = !0, CK.current = aK, oK((0, uc.l)(XK, pK)), LK(aK), pw()
+             Tw.current = !0, Uw.current = Kw, rw((0, Nc.i)(vw, sw)), Ew(Kw), Kd()
```

#### 1560. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17746-L17747` → after: `L18380-L18381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18380-L18381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18380-L18381) · [Before (L17746-L17747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17746-L17747)

```diff
-             const iK = (0, uc.v)(wK.clientX, KK),
-               aK = (0, uc.l)((0, uc.I)(iK, kK, lK), pK),
+             const xw = (0, Nc.t)(dw.clientX, ww),
+               Kw = (0, Nc.i)((0, Nc.E)(xw, Bw, Lw), sw),
```

#### 1561. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17749` → after: `L18383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18383) · [Before (L17749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17749)

```diff
-               XK = (0, uc.K)(IK, AK);
+               vw = (0, Nc.L)(yw, ow);
```

#### 1562. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17758-L17761` → after: `L18392-L18395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18392-L18395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18392-L18395) · [Before (L17758-L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17758-L17761)

```diff
-         const Cw = (0, uc.M)(EK, kK, lK),
-           Dw = (0, uc.G)(EK, pK),
-           Jw = (0, uc.G)(kK, pK),
-           Mw = pK > 0 ? (0, uc.G)(lK, pK) : 100,
+         const Td = (0, Nc.N)(Xw, Bw, Lw),
+           Ud = (0, Nc.C)(Xw, sw),
+           Ad = (0, Nc.C)(Bw, sw),
+           jd = sw > 0 ? (0, Nc.C)(Lw, sw) : 100,
```

#### 1563. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17763-L17768` → after: `L18397-L18402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18397-L18402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18397-L18402) · [Before (L17763-L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17763-L17768)

```diff
-           dw = null !== (wK = null === QK || void 0 === QK ? void 0 : QK.inTick) && void 0 !== wK ? wK : 0,
-           fw = null !== (iK = null === QK || void 0 === QK ? void 0 : QK.outTick) && void 0 !== iK ? iK : pK,
-           ew = (0, uc.G)(dw, pK),
-           ow = Math.max((0, uc.G)(fw, pK) - ew, 0),
-           Fw = (0, uc.M)(Math.max(dw, kK), kK, lK),
-           Zw = (0, uc.M)(Math.min(fw, lK), kK, lK),
+           qd = null !== (dw = null === Sw || void 0 === Sw ? void 0 : Sw.inTick) && void 0 !== dw ? dw : 0,
+           ud = null !== (xw = null === Sw || void 0 === Sw ? void 0 : Sw.outTick) && void 0 !== xw ? xw : sw,
+           rd = (0, Nc.C)(qd, sw),
+           ld = Math.max((0, Nc.C)(ud, sw) - rd, 0),
+           kd = (0, Nc.N)(Math.max(qd, Bw), Bw, Lw),
+           Qd = (0, Nc.N)(Math.min(ud, Lw), Bw, Lw),
```

#### 1564. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17771-L17772` → after: `L18405-L18406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18405-L18406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18405-L18406) · [Before (L17771-L17772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17771-L17772)

```diff
-           zw = (0, uc.M)(dw, kK, lK),
-           Sw = (0, uc.M)(fw, kK, lK),
+           ed = (0, Nc.N)(qd, Bw, Lw),
+           Gd = (0, Nc.N)(ud, Bw, Lw),
```

#### 1565. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17775-L17777` → after: `L18409-L18411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18409-L18411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18409-L18411) · [Before (L17775-L17777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17775-L17777)

```diff
-           Gw = (0, uc.G)(dw, pK),
-           Ew = (0, uc.G)(fw, pK),
-           kw = null !== zK && void 0 !== zK ? zK : mK ? {
+           Xd = (0, Nc.C)(qd, sw),
+           Bd = (0, Nc.C)(ud, sw),
+           Ld = null !== zw && void 0 !== zw ? zw : Gw ? {
```

#### 1566. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17781-L17782` → after: `L18415-L18416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18415-L18416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18415-L18416) · [Before (L17781-L17782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17781-L17782)

```diff
-           lw = kw ? (0, uc.M)(Math.max(kw.startTick, kK), kK, lK) : 0,
-           nw = kw ? (0, uc.M)(Math.min(kw.endTick, lK), kK, lK) : 0,
+           gd = Ld ? (0, Nc.N)(Math.max(Ld.startTick, Bw), Bw, Lw) : 0,
+           wx = Ld ? (0, Nc.N)(Math.min(Ld.endTick, Lw), Bw, Lw) : 0,
```

#### 1567. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17785-L17786` → after: `L18419-L18420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18419-L18420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18419-L18420) · [Before (L17785-L17786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17785-L17786)

```diff
-           wi = (0, AK.useMemo)((() => (0, uc.z)(0, pK, XK)), [pK, XK]),
-           ii = (0, AK.useMemo)((() => (0, uc.z)(kK, lK, XK)), [kK, lK, XK]),
+           sx = (0, ow.useMemo)((() => (0, Nc.x)(0, sw, vw)), [sw, vw]),
+           Kx = (0, ow.useMemo)((() => (0, Nc.x)(Bw, Lw, vw)), [Bw, Lw, vw]),
```

#### 1568. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17789` → after: `L18423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18423) · [Before (L17789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17789)

```diff
-             const aK = "detail" === wK ? (0, uc.M)(KK, kK, lK) : (0, uc.G)(KK, pK),
+             const Kw = "detail" === dw ? (0, Nc.N)(ww, Bw, Lw) : (0, Nc.C)(ww, sw),
```

#### 1569. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17791` → after: `L18425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18425) · [Before (L17791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17791)

```diff
-               XK = null !== xK && xK.wv === iK;
+               vw = null !== Qw && Qw.rb === xw;
```

#### 1570. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17799` → after: `L18433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18433) · [Before (L17799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17799)

```diff
-                 left: `${aK}%`
+                 left: `${Kw}%`
```

#### 1571. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17805-L17806` → after: `L18439-L18440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18439-L18440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18439-L18440) · [Before (L17805-L17806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17805-L17806)

```diff
-               "aria-label": `Camera keyframe at tick ${iK}`
-             }, `cam-${wK}-${iK}`)
+               "aria-label": `Camera keyframe at tick ${xw}`
+             }, `cam-${dw}-${xw}`)
```

#### 1572. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17821` → after: `L18455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18455) · [Before (L17821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17821)

```diff
-           }), (0, tr.f)()), mK && (0, Vr.createPortal)((0, UK.jsx)(fc, {
+           }), (0, nW.d)()), Gw && (0, HW.createPortal)((0, Hw.jsx)(rc, {
```

#### 1573. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17830` → after: `L18464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18464) · [Before (L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17830)

```diff
-           }), (0, tr.f)()), (0, UK.jsxs)("div", {
+           }), (0, nW.d)()), (0, Hw.jsxs)("div", {
```

#### 1574. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17851` → after: `L18485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18485) · [Before (L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17851)

```diff
-                 const wK = (0, uc.G)(KK, pK);
+                 const dw = (0, Nc.C)(ww, sw);
```

#### 1575. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17855` → after: `L18489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18489) · [Before (L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17855)

```diff
-                     left: `${wK}%`
+                     left: `${dw}%`
```

#### 1576. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17862-L17863` → after: `L18496-L18497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18496-L18497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18496-L18497) · [Before (L17862-L17863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17862-L17863)

```diff
-                     left: `${ew}%`,
-                     width: `${ow}%`
+                     left: `${rd}%`,
+                     width: `${ld}%`
```

#### 1577. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17868` → after: `L18502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18502) · [Before (L17868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17868)

```diff
-                     left: `${Gw}%`
+                     left: `${Xd}%`
```

#### 1578. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17874` → after: `L18508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18508) · [Before (L17874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17874)

```diff
-                     left: `${Ew}%`
+                     left: `${Bd}%`
```

#### 1579. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17881-L17882` → after: `L18515-L18516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18515-L18516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18515-L18516) · [Before (L17881-L17882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17881-L17882)

```diff
-                   left: `${Jw}%`,
-                   width: `${Math.max(Mw-Jw,.5)}%`
+                   left: `${Ad}%`,
+                   width: `${Math.max(jd-Ad,.5)}%`
```

#### 1580. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17891` → after: `L18525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18525) · [Before (L17891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17891)

```diff
-                   left: `${Dw}%`
+                   left: `${Ud}%`
```

#### 1581. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17911` → after: `L18545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18545) · [Before (L17911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17911)

```diff
-                 children: [(0, uc.p)(kK, XK), " \u2013 ", (0, uc.p)(lK, XK), IK > 1 && (0, UK.jsx)("span", {
+                 children: [(0, Nc.l)(Bw, vw), " \u2013 ", (0, Nc.l)(Lw, vw), yw > 1 && (0, Hw.jsx)("span", {
```

#### 1582. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17913` → after: `L18547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18547) · [Before (L17913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17913)

```diff
-                   children: (0, uc.t)(IK)
+                   children: (0, Nc.p)(yw)
```

#### 1583. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17930` → after: `L18564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18564) · [Before (L17930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17930)

```diff
-                 const wK = (0, uc.M)(KK, kK, lK);
+                 const dw = (0, Nc.N)(ww, Bw, Lw);
```

#### 1584. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17934` → after: `L18568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18568) · [Before (L17934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17934)

```diff
-                     left: `${wK}%`
+                     left: `${dw}%`
```

#### 1585. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17940-L17941` → after: `L18574-L18575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18574-L18575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18574-L18575) · [Before (L17940-L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17940-L17941)

```diff
-                   left: `${Fw}%`,
-                   width: `${xw}%`
+                   left: `${kd}%`,
+                   width: `${Rd}%`
```

#### 1586. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17946` → after: `L18580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18580) · [Before (L17946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17946)

```diff
-                   left: `${zw}%`
+                   left: `${ed}%`
```

#### 1587. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17948` → after: `L18582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18582) · [Before (L17948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17948)

```diff
-                 "aria-label": `Play range start at tick ${dw}`
+                 "aria-label": `Play range start at tick ${qd}`
```

#### 1588. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17952` → after: `L18586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18586) · [Before (L17952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17952)

```diff
-                   left: `${Sw}%`
+                   left: `${Gd}%`
```

#### 1589. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17954` → after: `L18588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18588) · [Before (L17954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17954)

```diff
-                 "aria-label": `Play range end at tick ${fw}`
+                 "aria-label": `Play range end at tick ${ud}`
```

#### 1590. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17958-L17959` → after: `L18592-L18593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18592-L18593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18592-L18593) · [Before (L17958-L17959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17958-L17959)

```diff
-                   left: `${lw}%`,
-                   width: `${Bw}%`
+                   left: `${gd}%`,
+                   width: `${dx}%`
```

#### 1591. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17965` → after: `L18599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18599) · [Before (L17965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17965)

```diff
-                 Ov: XK,
+                 gb: vw,
```

#### 1592. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17974` → after: `L18608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18608) · [Before (L17974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17974)

```diff
-                   left: `${Cw}%`
+                   left: `${Td}%`
```

#### 1593. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17992` → after: `L18626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18626) · [Before (L17992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L17992)

```diff
-     var zc = iK(11007);
+     var Gc = xw(10806);
```

#### 1594. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18032-L18034` → after: `L18666-L18668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18666-L18668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18666-L18668) · [Before (L18032-L18034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18032-L18034)

```diff
-     var mc = iK(7270),
-       Tc = iK(7263),
-       Gc = iK(7487);
+     var Zc = xw(7210),
+       Xc = xw(7206),
+       Bc = xw(7419);
```

#### 1595. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18044` → after: `L18678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18678) · [Before (L18044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18044)

```diff
-           [sK, jK] = (0, AK.useState)(Tc.d),
+           [mw, Dw] = (0, ow.useState)(Xc.c),
```

#### 1596. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18046-L18047` → after: `L18680-L18681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18680-L18681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18680-L18681) · [Before (L18046-L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18046-L18047)

```diff
-         (0, QK.f)("replayViewer|uiVisibilityChanged", (() => {
-           jK((0, Tc.d)())
+         (0, Sw.h)("replayViewer|uiVisibilityChanged", (() => {
+           Dw((0, Xc.c)())
```

#### 1597. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18050` → after: `L18684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18684) · [Before (L18050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18050)

```diff
-             (0, Tc.k)(KK, wK), jK((0, Tc.d)())
+             (0, Xc.f)(ww, dw), Dw((0, Xc.c)())
```

#### 1598. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18056-L18057` → after: `L18690-L18691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18690-L18691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18690-L18691) · [Before (L18056-L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18056-L18057)

```diff
-               of mc.e)(0, Tc.k)(wK, KK);
-             jK((0, Tc.d)())
+               of Zc.g)(0, Xc.f)(dw, ww);
+             Dw((0, Xc.c)())
```

#### 1599. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18060` → after: `L18694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18694) · [Before (L18060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18060)

```diff
-         return (0, Vr.createPortal)((0, UK.jsxs)(Ca.d, {
+         return (0, HW.createPortal)((0, Hw.jsxs)(iK.e, {
```

#### 1600. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18068-L18069` → after: `L18702-L18703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18702-L18703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18702-L18703) · [Before (L18068-L18069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18068-L18069)

```diff
-             left: `${null!==(iK=null===vK||void 0===vK?void 0:vK.left)&&void 0!==iK?iK:PK.left}px`,
-             top: `${null!==(pK=null===vK||void 0===vK?void 0:vK.top)&&void 0!==pK?pK:PK.top}px`
+             left: `${null!==(xw=null===bw||void 0===bw?void 0:bw.left)&&void 0!==xw?xw:nw.left}px`,
+             top: `${null!==(sw=null===bw||void 0===bw?void 0:bw.top)&&void 0!==sw?sw:nw.top}px`
```

#### 1601. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18084` → after: `L18718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18718) · [Before (L18084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18084)

```diff
-               children: [(0, UK.jsx)(Gc.d, {
+               children: [(0, Hw.jsx)(Bc.e, {
```

#### 1602. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18092` → after: `L18726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18726) · [Before (L18092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18092)

```diff
-             }), mc.e.map((KK => {
+             }), Zc.g.map((ww => {
```

#### 1603. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18099` → after: `L18733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18733) · [Before (L18099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18099)

```diff
-                 children: [(0, UK.jsx)(Gc.d, {
+                 children: [(0, Hw.jsx)(Bc.e, {
```

#### 1604. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18110` → after: `L18744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18744) · [Before (L18110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18110)

```diff
-         }), (0, tr.f)())
+         }), (0, nW.d)())
```

#### 1605. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18206-L18210` → after: `L18840-L18844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18840-L18844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18840-L18844) · [Before (L18206-L18210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18206-L18210)

```diff
-     var KP = iK(6709),
-       wP = iK(40027),
-       iP = iK(10985),
-       pP = iK(11029),
-       aP = iK(11045);
+     var sM = xw(6629),
+       KM = xw(40114),
+       oM = xw(10788),
+       vM = xw(10829),
+       OM = xw(10839);
```

#### 1606. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18213` → after: `L18847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18847) · [Before (L18213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18213)

```diff
-         const KK = (0, Dw.l)(),
+         const ww = (0, Ud.k)(),
```

#### 1607. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18216` → after: `L18850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18850) · [Before (L18216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18216)

```diff
-           } = (0, uK.t)(["gameState"]),
+           } = (0, Vw.o)(["gameState"]),
```

#### 1608. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18218-L18219` → after: `L18852-L18853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18852-L18853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18852-L18853) · [Before (L18218-L18219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18218-L18219)

```diff
-         return (0, TK.c)("replayViewerRequested", (KK => {
-           (0, Dw.h)("toggle" === KK ? !(0, Dw.e)() : "open" === KK)
+         return (0, Fw.e)("replayViewerRequested", (ww => {
+           (0, Ud.i)("toggle" === ww ? !(0, Ud.g)() : "open" === ww)
```

#### 1609. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18222-L18224` → after: `L18856-L18858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18856-L18858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18856-L18858) · [Before (L18222-L18224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18222-L18224)

```diff
-           const KK = (0, Pc.i)();
-           (0, cc.c)().then((wK => null !== wK ? (0, iP.d)(wK) : null === KK ? void 0 : (0, iP.k)(KK.key, KK.start))).catch((KK => {
-             (0, Dw.h)(!0), (0, wP.d)(KK)
+           const ww = (0, Ic.m)();
+           (0, Vc.f)().then((dw => null !== dw ? (0, oM.e)(dw) : null === ww ? void 0 : (0, oM.i)(ww.key, ww.start))).catch((ww => {
+             (0, Ud.i)(!0), (0, KM.h)(ww)
```

#### 1610. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18236` → after: `L18870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18870) · [Before (L18236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18236)

```diff
-           } = (0, uK.t)(["isTouchScreen"]),
+           } = (0, Vw.o)(["isTouchScreen"]),
```

#### 1611. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18240-L18241` → after: `L18874-L18875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18874-L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18874-L18875) · [Before (L18240-L18241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18240-L18241)

```diff
-           JK = null !== (KK = null === bK || void 0 === bK ? void 0 : bK.wv) && void 0 !== KK ? KK : 0,
-           MK = null !== (wK = null === bK || void 0 === bK ? void 0 : bK.totalTicks) && void 0 !== wK ? wK : 0,
+           aw = null !== (ww = null === Tw || void 0 === Tw ? void 0 : Tw.rb) && void 0 !== ww ? ww : 0,
+           Aw = null !== (dw = null === Tw || void 0 === Tw ? void 0 : Tw.totalTicks) && void 0 !== dw ? dw : 0,
```

#### 1612. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18244-L18246` → after: `L18878-L18880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18878-L18880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18878-L18880) · [Before (L18244-L18246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18244-L18246)

```diff
-           eK = null !== (pK = null === bK || void 0 === bK ? void 0 : bK.speed) && void 0 !== pK ? pK : 1,
-           oK = null !== (aK = null === bK || void 0 === bK ? void 0 : bK.Ov) && void 0 !== aK ? aK : 20,
-           FK = null !== IK && void 0 !== IK ? IK : JK,
+           uw = null !== (sw = null === Tw || void 0 === Tw ? void 0 : Tw.speed) && void 0 !== sw ? sw : 1,
+           rw = null !== (Kw = null === Tw || void 0 === Tw ? void 0 : Tw.gb) && void 0 !== Kw ? Kw : 20,
+           lw = null !== yw && void 0 !== yw ? yw : aw,
```

#### 1613. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18248-L18252` → after: `L18882-L18886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18882-L18886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18882-L18886) · [Before (L18248-L18252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18248-L18252)

```diff
-           xK = null !== (rK = null === bK || void 0 === bK ? void 0 : bK.cameraMode) && void 0 !== rK ? rK : "recording",
-           yK = null !== (QK = null === CK || void 0 === CK ? void 0 : CK.cameraKeyframes) && void 0 !== QK ? QK : AP,
-           zK = null !== (WK = null === CK || void 0 === CK ? void 0 : CK.playbackMark) && void 0 !== WK ? WK : null,
-           SK = (0, zc.h)(null !== (vK = null === bK || void 0 === bK ? void 0 : bK.id) && void 0 !== vK ? vK : null, zK),
-           mK = DK && (0, zc.b)() && (0, uc.C)(zK, null !== (sK = null === SK || void 0 === SK ? void 0 : SK.gameMark) && void 0 !== sK ? sK : null),
+           Qw = null !== (Ww = null === Tw || void 0 === Tw ? void 0 : Tw.cameraMode) && void 0 !== Ww ? Ww : "recording",
+           Rw = null !== (Sw = null === Uw || void 0 === Uw ? void 0 : Uw.cameraKeyframes) && void 0 !== Sw ? Sw : WM,
+           zw = null !== (Cw = null === Uw || void 0 === Uw ? void 0 : Uw.playbackMark) && void 0 !== Cw ? Cw : null,
+           ew = (0, Gc.m)(null !== (bw = null === Tw || void 0 === Tw ? void 0 : Tw.id) && void 0 !== bw ? bw : null, zw),
+           Gw = iw && (0, Gc.d)() && (0, Nc.z)(zw, null !== (mw = null === ew || void 0 === ew ? void 0 : ew.gameMark) && void 0 !== mw ? mw : null),
```

#### 1614. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18255-L18256` → after: `L18889-L18890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18889-L18890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18889-L18890) · [Before (L18255-L18256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18255-L18256)

```diff
-           } = (0, gK.C)(),
-           EK = null !== (tK = null === CK || void 0 === CK ? void 0 : CK.fileName) && void 0 !== tK ? tK : null,
+           } = (0, Pw.I)(),
+           Xw = null !== (Yw = null === Uw || void 0 === Uw ? void 0 : Uw.fileName) && void 0 !== Yw ? Yw : null,
```

#### 1615. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18262` → after: `L18896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18896) · [Before (L18262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18262)

```diff
-         (0, Xi.b)(!0, !0, "ReplayViewerOverlay"), (0, AK.useEffect)((() => {
+         (0, Ox.c)(!0, !0, "ReplayViewerOverlay"), (0, ow.useEffect)((() => {
```

#### 1616. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18267` → after: `L18901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18901) · [Before (L18267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18267)

```diff
-               wv: KK,
+               rb: ww,
```

#### 1617. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18325` → after: `L18959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18959) · [Before (L18325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18325)

```diff
-               }) && ((0, zc.c)(wK.id, iK, pK), LK(null), qK(1))
+               }) && ((0, Gc.h)(dw.id, xw, sw), Ew(null), Nw(1))
```

#### 1618. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18329` → after: `L18963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18963) · [Before (L18329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18329)

```diff
-             qK(1), LK(null), (0, zc.f)(KK, wK).catch(wP.d)
+             Nw(1), Ew(null), (0, Gc.i)(ww, dw).catch(KM.h)
```

#### 1619. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18332` → after: `L18966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18966) · [Before (L18332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18332)

```diff
-             (0, pP.c)().then((iK => {
+             (0, vM.e)().then((xw => {
```

#### 1620. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18346` → after: `L18980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18980) · [Before (L18346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18346)

```diff
-               (0, wP.d)(pK.error)
+               (0, KM.h)(sw.error)
```

#### 1621. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18351` → after: `L18985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR18985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L18985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L18985) · [Before (L18351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18351)

```diff
-               null !== PK.current && (0, KP.c)(PK.current)
+               null !== nw.current && (0, sM.g)(nw.current)
```

#### 1622. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18373` → after: `L19007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19007) · [Before (L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18373)

```diff
-                 title: wP.c,
+                 title: KM.d,
```

#### 1623. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18386` → after: `L19020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19020) · [Before (L18386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18386)

```diff
-                 files: (0, bj.b)(),
+                 files: (0, UD.d)(),
```

#### 1624. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18390-L18391` → after: `L19024-L19025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19024-L19025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19024-L19025) · [Before (L18390-L18391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18390-L18391)

```diff
-                 downloadSupported: Dj.l,
-                 download: Dj.o,
+                 downloadSupported: aD.k,
+                 download: aD.m,
```

#### 1625. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18395` → after: `L19029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19029) · [Before (L18395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18395)

```diff
-               return void(0, wP.f)("Failed to save recording", iK)
+               return void(0, KM.i)("Failed to save recording", xw)
```

#### 1626. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18411` → after: `L19045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19045) · [Before (L18411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18411)

```diff
-             qK((wK => (0, uc.K)(wK, KK)))
+             Nw((dw => (0, Nc.L)(dw, ww)))
```

#### 1627. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18431` → after: `L19065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19065) · [Before (L18431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18431)

```diff
-         (0, TK.c)("replayUiActionRequested", Yw);
+         (0, Fw.e)("replayUiActionRequested", Vd);
```

#### 1628. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18435-L18437` → after: `L19069-L19071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19069-L19071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19069-L19071) · [Before (L18435-L18437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18435-L18437)

```diff
-           gw = DK ? Ja.f : Ja.k,
-           Iw = kK && !lK ? Ja.k : Ja.f,
-           Lw = kK && lK ? Ja.k : Ja.f;
+           Nd = iw ? AK.f : AK.m,
+           Pd = Bw && !Lw ? AK.m : AK.f,
+           yd = Bw && Lw ? AK.m : AK.f;
```

#### 1629. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18445` → after: `L19079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19079) · [Before (L18445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18445)

```diff
-             accept: Dj.e,
+             accept: aD.d,
```

#### 1630. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18461` → after: `L19095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19095) · [Before (L18461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18461)

```diff
-                 HK ? hK(!1) : DK ? hK(!0) : (0, Dw.d)()
+                 fw ? Jw(!1) : iw ? Jw(!0) : (0, Ud.e)()
```

#### 1631. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18473` → after: `L19107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19107) · [Before (L18473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18473)

```diff
-                 Ov: oK,
+                 gb: rw,
```

#### 1632. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18498` → after: `L19132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19132) · [Before (L18498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18498)

```diff
-                       children: [null !== EK && void 0 !== EK ? EK : "Unsaved recording", kK ? " *" : ""]
+                       children: [null !== Xw && void 0 !== Xw ? Xw : "Unsaved recording", Bw ? " *" : ""]
```

#### 1633. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18504` → after: `L19138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19138) · [Before (L18504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18504)

```diff
-                       children: [(0, UK.jsx)(Ts.c, {
+                       children: [(0, Hw.jsx)(Zm.e, {
```

#### 1634. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18512-L18513` → after: `L19146-L19147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19146-L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19146-L19147) · [Before (L18512-L18513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18512-L18513)

```diff
-                       onClick: Dw.d,
-                       children: [(0, UK.jsx)(Ts.c, {
+                       onClick: Ud.e,
+                       children: [(0, Hw.jsx)(Zm.e, {
```

#### 1635. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18525` → after: `L19159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19159) · [Before (L18525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18525)

```diff
-                       children: [(0, UK.jsx)(Ts.c, {
+                       children: [(0, Hw.jsx)(Zm.e, {
```

#### 1636. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18535` → after: `L19169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19169) · [Before (L18535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18535)

```diff
-                           reloadPath: (0, aP.e)()
+                           reloadPath: (0, OM.f)()
```

#### 1637. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18539` → after: `L19173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19173) · [Before (L18539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18539)

```diff
-                       children: [(0, UK.jsx)(Ts.c, {
+                       children: [(0, Hw.jsx)(Zm.e, {
```

#### 1638. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18551` → after: `L19185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19185) · [Before (L18551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18551)

```diff
-                       children: [(0, UK.jsx)(Ts.c, {
+                       children: [(0, Hw.jsx)(Zm.e, {
```

#### 1639. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18563` → after: `L19197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19197) · [Before (L18563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18563)

```diff
-                       children: [(0, UK.jsx)(Ts.c, {
+                       children: [(0, Hw.jsx)(Zm.e, {
```

#### 1640. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18576` → after: `L19210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19210) · [Before (L18576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18576)

```diff
-                       }), (0, UK.jsx)(Ts.c, {
+                       }), (0, Hw.jsx)(Zm.e, {
```

#### 1641. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18582` → after: `L19216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19216) · [Before (L18582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18582)

```diff
-                       children: [(0, UK.jsx)(Gr.d, {
+                       children: [(0, Hw.jsx)(LW.g, {
```

#### 1642. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18587` → after: `L19221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19221) · [Before (L18587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18587)

```diff
-                         children: (0, UK.jsxs)(Ja._, {
+                         children: (0, Hw.jsxs)(AK.Y, {
```

#### 1643. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18598` → after: `L19232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19232) · [Before (L18598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18598)

```diff
-                       }), (0, UK.jsx)(Gr.d, {
+                       }), (0, Hw.jsx)(LW.g, {
```

#### 1644. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18603` → after: `L19237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19237) · [Before (L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18603)

```diff
-                         children: (0, UK.jsxs)(Ja._, {
+                         children: (0, Hw.jsxs)(AK.Y, {
```

#### 1645. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18614` → after: `L19248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19248) · [Before (L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18614)

```diff
-                       }), (0, UK.jsx)(Gr.d, {
+                       }), (0, Hw.jsx)(LW.g, {
```

#### 1646. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18619` → after: `L19253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19253) · [Before (L18619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18619)

```diff
-                         children: (0, UK.jsxs)(Ja._, {
+                         children: (0, Hw.jsxs)(AK.Y, {
```

#### 1647. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18641` → after: `L19275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19275) · [Before (L18641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18641)

```diff
-                         children: (0, uc.p)(FK, oK)
+                         children: (0, Nc.l)(lw, rw)
```

#### 1648. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18647` → after: `L19281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19281) · [Before (L18647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18647)

```diff
-                         children: (0, uc.p)(OK, oK)
+                         children: (0, Nc.l)(jw, rw)
```

#### 1649. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18665` → after: `L19299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19299) · [Before (L18665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18665)

```diff
-                       }), (0, UK.jsx)(Ts.c, {
+                       }), (0, Hw.jsx)(Zm.e, {
```

#### 1650. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18669` → after: `L19303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19303) · [Before (L18669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18669)

```diff
-                     }), (0, UK.jsxs)(Ja.k, {
+                     }), (0, Hw.jsxs)(AK.m, {
```

#### 1651. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18681` → after: `L19315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19315) · [Before (L18681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18681)

```diff
-                       }), (0, UK.jsx)(Ts.c, {
+                       }), (0, Hw.jsx)(Zm.e, {
```

#### 1652. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18695` → after: `L19329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19329) · [Before (L18695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18695)

```diff
-                       }), (0, UK.jsx)(Ts.c, {
+                       }), (0, Hw.jsx)(Zm.e, {
```

#### 1653. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18705` → after: `L19339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19339) · [Before (L18705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18705)

```diff
-                     children: [(0, UK.jsxs)(Ja.k, {
+                     children: [(0, Hw.jsxs)(AK.m, {
```

#### 1654. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18711` → after: `L19345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19345) · [Before (L18711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18711)

```diff
-                       children: [(0, UK.jsx)(Ts.c, {
+                       children: [(0, Hw.jsx)(Zm.e, {
```

#### 1655. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18719` → after: `L19353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19353) · [Before (L18719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18719)

```diff
-                     }), zK && (0, UK.jsx)(Ja._, {
+                     }), zw && (0, Hw.jsx)(AK.Y, {
```

#### 1656. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18769` → after: `L19403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19403) · [Before (L18769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18769)

```diff
-                         disabled: !DK || YK <= uc.h[0],
+                         disabled: !iw || Iw <= Nc.f[0],
```

#### 1657. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18772` → after: `L19406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19406) · [Before (L18772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18772)

```diff
-                         }), (0, UK.jsx)(Ts.c, {
+                         }), (0, Hw.jsx)(Zm.e, {
```

#### 1658. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18778` → after: `L19412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19412) · [Before (L18778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18778)

```diff
-                         children: (0, uc.t)(YK)
+                         children: (0, Nc.p)(Iw)
```

#### 1659. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18784` → after: `L19418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19418) · [Before (L18784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18784)

```diff
-                         disabled: !DK || YK >= uc.h[uc.h.length - 1],
+                         disabled: !iw || Iw >= Nc.f[Nc.f.length - 1],
```

#### 1660. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18787` → after: `L19421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19421) · [Before (L18787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18787)

```diff
-                         }), (0, UK.jsx)(Ts.c, {
+                         }), (0, Hw.jsx)(Zm.e, {
```

#### 1661. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18803-L18806` → after: `L19437-L19440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19437-L19440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19437-L19440) · [Before (L18803-L18806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18803-L18806)

```diff
-     var rP = iK(7260),
-       QP = iK(39752),
-       WP = iK(13751);
-     const UP = new Set(Object.values(SK.t));
+     var HM = xw(7203),
+       bM = xw(39843),
+       mM = xw(13507);
+     const DM = new Set(Object.values(ew.u));
```

#### 1662. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18817` → after: `L19451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19451) · [Before (L18817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18817)

```diff
-     var sP = iK(13739);
+     var tM = xw(13499);
```

#### 1663. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18820-L18821` → after: `L19454-L19455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19454-L19455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19454-L19455) · [Before (L18820-L18821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18820-L18821)

```diff
-       const pK = (0, YK.h)("customButtons");
-       (0, AK.useEffect)((() => pK ? (jK.gameBridge.send("bindCustomButtonKeys", pK.filter(WP.d).map((KK => {
+       const sw = (0, Iw.l)("customButtons");
+       (0, ow.useEffect)((() => sw ? (Dw.gameBridge.send("bindCustomButtonKeys", sw.filter(mM.f).map((ww => {
```

#### 1664. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18833` → after: `L19467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19467) · [Before (L18833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18833)

```diff
-       const aK = (0, yK.i)(),
+       const Kw = (0, Rw.f)(),
```

#### 1665. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18835` → after: `L19469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19469) · [Before (L18835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18835)

```diff
-           return (0, WP.d)(KK) && !(aK && (wK = KK.id, UP.has(wK)));
+           return (0, mM.f)(ww) && !(Kw && (dw = ww.id, DM.has(dw)));
```

#### 1666. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18837-L18839` → after: `L19471-L19473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19471-L19473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19471-L19473) · [Before (L18837-L18839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18837-L18839)

```diff
-         }))) && void 0 !== KK ? KK : [],
-         VK = (0, sP.g)(),
-         rK = null !== (wK = null === (iK = (0, vi.b)()) || void 0 === iK ? void 0 : iK.hideButtonHints) && void 0 !== wK && wK,
+         }))) && void 0 !== ww ? ww : [],
+         Ow = (0, tM.i)(),
+         Ww = null !== (dw = null === (xw = (0, mx.c)()) || void 0 === xw ? void 0 : xw.hideButtonHints) && void 0 !== dw && dw,
```

#### 1667. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18848` → after: `L19482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19482) · [Before (L18848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18848)

```diff
-             wK.style.setProperty("--custom-buttons-top", `${KK.offsetTop}px`)
+             dw.style.setProperty("--custom-buttons-top", `${ww.offsetTop}px`)
```

#### 1668. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18862` → after: `L19496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19496) · [Before (L18862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18862)

```diff
-             padGlyph: KK.id === QK && null !== (wK = null === (iK = (0, Gw.f)()) || void 0 === iK ? void 0 : iK.getBoundButton("actionButton")) && void 0 !== wK ? wK : null
+             padGlyph: ww.id === Sw && null !== (dw = null === (xw = (0, Xd.g)()) || void 0 === xw ? void 0 : xw.getBoundButton("actionButton")) && void 0 !== dw ? dw : null
```

#### 1669. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18891` → after: `L19525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19525) · [Before (L18891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18891)

```diff
-         children: [(0, UK.jsx)(ZK.d, {
+         children: [(0, Hw.jsx)(kw.e, {
```

#### 1670. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18893` → after: `L19527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19527) · [Before (L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18893)

```diff
-           keyboardHint: (0, WP.c)(wK.keycode),
+           keyboardHint: (0, mM.b)(dw.keycode),
```

#### 1671. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18917-L18922` → after: `L19551-L19556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19551-L19556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19551-L19556) · [Before (L18917-L18922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18917-L18922)

```diff
-         [SK.t.previous]: "sessionBasedGame:spectatorPreviousPlayer",
-         [SK.t.next]: "sessionBasedGame:spectatorNextPlayer",
-         [SK.t.swapView]: "sessionBasedGame:spectatorSwapView",
-         [SK.t.flyFree]: "sessionBasedGame:spectatorFreecam",
-         [SK.t.watch]: "sessionBasedGame:spectatorWatchPlayers",
-         [SK.t.playAgain]: "sessionBasedGame:spectatorPlayAgain"
+         [ew.u.previous]: "sessionBasedGame:spectatorPreviousPlayer",
+         [ew.u.next]: "sessionBasedGame:spectatorNextPlayer",
+         [ew.u.swapView]: "sessionBasedGame:spectatorSwapView",
+         [ew.u.flyFree]: "sessionBasedGame:spectatorFreecam",
+         [ew.u.watch]: "sessionBasedGame:spectatorWatchPlayers",
+         [ew.u.playAgain]: "sessionBasedGame:spectatorPlayAgain"
```

#### 1672. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18924` → after: `L19558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19558) · [Before (L18924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18924)

```diff
-       cP = new Set([SK.t.previous, SK.t.next, SK.t.swapView]);
+       VM = new Set([ew.u.previous, ew.u.next, ew.u.swapView]);
```

#### 1673. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18938` → after: `L19572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19572) · [Before (L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18938)

```diff
-       const KK = (0, YK.h)("_spectatorHud"),
+       const ww = (0, Iw.l)("_spectatorHud"),
```

#### 1674. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18941` → after: `L19575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19575) · [Before (L18941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18941)

```diff
-         } = (0, uK.t)(["deathScreenShown"]);
+         } = (0, Vw.o)(["deathScreenShown"]);
```

#### 1675. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18948` → after: `L19582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19582) · [Before (L18948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18948)

```diff
-           } = (0, gK.C)();
+           } = (0, Pw.I)();
```

#### 1676. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18965` → after: `L19599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19599) · [Before (L18965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18965)

```diff
-           wK = (0, YK.h)("customButtons"),
+           dw = (0, Iw.l)("customButtons"),
```

#### 1677. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18968` → after: `L19602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19602) · [Before (L18968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18968)

```diff
-           } = (0, gK.C)();
+           } = (0, Pw.I)();
```

#### 1678. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18970` → after: `L19604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19604) · [Before (L18970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18970)

```diff
-         const pK = (null !== wK && void 0 !== wK ? wK : []).filter((KK => void 0 !== RP[KK.id]));
+         const sw = (null !== dw && void 0 !== dw ? dw : []).filter((ww => void 0 !== nM[ww.id]));
```

#### 1679. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18986` → after: `L19620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19620) · [Before (L18986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18986)

```diff
-         } = (0, uK.t)(["isTouchScreen"]),
+         } = (0, Vw.o)(["isTouchScreen"]),
```

#### 1680. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18988` → after: `L19622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19622) · [Before (L18988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18988)

```diff
-       return (0, QK.f)(tw.d, (() => {
+       return (0, Sw.h)(td.b, (() => {
```

#### 1681. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18998` → after: `L19632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19632) · [Before (L18998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L18998)

```diff
-             pK = (0, tw.n)(wK.left, wK.right, -1 / 0);
+             sw = (0, td.j)(dw.left, dw.right, -1 / 0);
```

#### 1682. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19008` → after: `L19642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19642) · [Before (L19008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19008)

```diff
-           aK > 0 && KK.style.setProperty("translate", `0 ${-Math.ceil(aK)}px`)
+           Kw > 0 && ww.style.setProperty("translate", `0 ${-Math.ceil(Kw)}px`)
```

#### 1683. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19027` → after: `L19661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19661) · [Before (L19027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19027)

```diff
-       const pK = wK.id === SK.t.playAgain,
+       const sw = dw.id === ew.u.playAgain,
```

#### 1684. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19029-L19030` → after: `L19663-L19664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19663-L19664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19663-L19664) · [Before (L19029-L19030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19029-L19030)

```diff
-         AK = pK ? Ja.k : Ja.f,
-         XK = (0, WP.c)(wK.keycode);
+         ow = sw ? AK.m : AK.f,
+         vw = (0, mM.b)(dw.keycode);
```

#### 1685. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19041-L19042` → after: `L19675-L19676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19675-L19676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19675-L19676) · [Before (L19041-L19042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19041-L19042)

```diff
-         ariaLabel: aK ? iK : void 0,
-         title: aK ? void 0 === XK ? iK : `${iK} (${XK})` : void 0,
+         ariaLabel: Kw ? xw : void 0,
+         title: Kw ? void 0 === vw ? xw : `${xw} (${vw})` : void 0,
```

#### 1686. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19051` → after: `L19685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19685) · [Before (L19051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19051)

```diff
-             }), (0, UK.jsx)(Ts.c, {
+             }), (0, Hw.jsx)(Zm.e, {
```

#### 1687. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19060-L19061` → after: `L19694-L19695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19694-L19695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19694-L19695) · [Before (L19060-L19061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19060-L19061)

```diff
-     var HP = iK(43128),
-       hP = iK(1130);
+     var pM = xw(43171),
+       TM = xw(1183);
```

#### 1688. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19064-L19065` → after: `L19698-L19699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19698-L19699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19698-L19699) · [Before (L19064-L19065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19064-L19065)

```diff
-       const wK = uK.e.get("clientEscMenuOptions");
-       return "mouse" === KK ? wK.mouseSensitivity : (0, hP.t)(wK)
+       const dw = Vw.c.get("clientEscMenuOptions");
+       return "mouse" === ww ? dw.mouseSensitivity : (0, TM.v)(dw)
```

#### 1689. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19068` → after: `L19702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19702) · [Before (L19068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19068)

```diff
-       const KK = (0, YK.h)("_spectatorHud");
+       const ww = (0, Iw.l)("_spectatorHud");
```

#### 1690. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19076` → after: `L19710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19710) · [Before (L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19076)

```diff
-           iK = (0, ti.l)(wK);
+           xw = (0, tx.t)(dw);
```

#### 1691. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19110` → after: `L19744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19744) · [Before (L19110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19110)

```diff
-             pK = null, iK.dragging ? AK(iK, KK) : iK.button === KK.button && Math.hypot(KK.clientX - iK.x, KK.clientY - iK.y) <= 12 && vP(2 === iK.button ? SK.t.previous : SK.t.view)
+             sw = null, xw.dragging ? ow(xw, ww) : xw.button === ww.button && Math.hypot(ww.clientX - xw.x, ww.clientY - xw.y) <= 12 && YM(2 === xw.button ? ew.u.previous : ew.u.view)
```

#### 1692. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19117` → after: `L19751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19751) · [Before (L19117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19117)

```diff
-           iK(), wK.removeEventListener("pointerdown", aK), wK.removeEventListener("pointermove", XK), wK.removeEventListener("pointerup", VK), wK.removeEventListener("pointercancel", rK), wK.removeEventListener("lostpointercapture", rK), (0, HP.h)()
+           xw(), dw.removeEventListener("pointerdown", Kw), dw.removeEventListener("pointermove", vw), dw.removeEventListener("pointerup", Ow), dw.removeEventListener("pointercancel", Ww), dw.removeEventListener("lostpointercapture", Ww), (0, pM.j)()
```

#### 1693. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19126` → after: `L19760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19760) · [Before (L19126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19126)

```diff
-       return "zero" === wK || "near" === wK ? wK : null
+       return "zero" === dw || "near" === dw ? dw : null
```

#### 1694. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19130` → after: `L19764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19764) · [Before (L19130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19130)

```diff
-       null !== DP && console.log(`[prepaint] ${KK} at ${Math.round(performance.now())} ms`)
+       null !== AM && console.log(`[prepaint] ${ww} at ${Math.round(performance.now())} ms`)
```

#### 1695. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19132-L19133` → after: `L19766-L19767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19766-L19767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19766-L19767) · [Before (L19132-L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19132-L19133)

```diff
-     var MP = iK(43137),
-       OP = iK(13840);
+     var hM = xw(43179),
+       qM = xw(13597);
```

#### 1696. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19154` → after: `L19788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19788) · [Before (L19154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19154)

```diff
-         JP(`starting what waited for the show (${wK})`), (0, Vr.unstable_batchedUpdates)(KK)
+         jM(`starting what waited for the show (${dw})`), (0, HW.unstable_batchedUpdates)(ww)
```

#### 1697. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19161-L19163` → after: `L19795-L19797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19795-L19797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19795-L19797) · [Before (L19161-L19163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19161-L19163)

```diff
-     var eP = iK(5217),
-       oP = iK(7595);
-     const FP = (0, eP.c)() ? (0, AK.lazy)((() => Promise.all([iK.e(319), iK.e(314), iK.e(317), iK.e(299)]).then((() => iK(55250))))) : null,
+     var lM = xw(5192),
+       kM = xw(7529);
+     const QM = (0, lM.d)() ? (0, ow.lazy)((() => Promise.all([xw.e(319), xw.e(314), xw.e(317), xw.e(299)]).then((() => xw(55108))))) : null,
```

#### 1698. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19169` → after: `L19803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19803) · [Before (L19169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19169)

```diff
-             const [wK] = (0, AK.useState)((() => new RK.h(KK, null === DP || KK ? null : dP)));
+             const [dw] = (0, ow.useState)((() => new tw.f(ww, null === AM || ww ? null : uM)));
```

#### 1699. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19174-L19175` → after: `L19808-L19809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19808-L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19808-L19809) · [Before (L19174-L19175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19174-L19175)

```diff
-           [aK] = (0, AK.useState)((() => wK ? null : new MP.g(void 0, void 0, (KK => {
-             pK.c.noteWorkDuringAdmissionWait(KK)
+           [Kw] = (0, ow.useState)((() => dw ? null : new hM.h(void 0, void 0, (ww => {
+             sw.e.noteWorkDuringAdmissionWait(ww)
```

#### 1700. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19177` → after: `L19811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19811) · [Before (L19177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19177)

```diff
-         return (0, AK.useEffect)((() => null === aK ? void 0 : (0, MP.r)(aK)), [aK]), (0, AK.useLayoutEffect)((() => {
+         return (0, ow.useEffect)((() => null === Kw ? void 0 : (0, hM.o)(Kw)), [Kw]), (0, ow.useLayoutEffect)((() => {
```

#### 1701. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19179` → after: `L19813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19813) · [Before (L19179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19179)

```diff
-         }), [wK, iK, aK]), (0, UK.jsx)(RK.d.Provider, {
+         }), [dw, xw, Kw]), (0, Hw.jsx)(tw.c.Provider, {
```

#### 1702. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19195` → after: `L19829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19829) · [Before (L19195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19195)

```diff
-         } = (0, uK.t)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), QK = (0, ts.i)(), WK = (0, fi.b)("experimentalNewHud"), vK = (0, rP.c)(), sK = (0, RK.p)(), jK = (0, AK.useRef)(null), tK = (0, YK.h) … [truncated]
+         } = (0, Vw.o)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), Sw = (0, Mm.g)(), Cw = (0, hx.b)("experimentalNewHud"), bw = (0, HM.e)(), mw = (0, tw.j)(), Dw = (0, ow.useRef)(null), Yw = (0, Iw.l) … [truncated]
```

#### 1703. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19197` → after: `L19831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19831) · [Before (L19197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19197)

```diff
-             const KK = (0, RK.p)();
+             const ww = (0, tw.j)();
```

#### 1704. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19201` → after: `L19835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19835) · [Before (L19201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19201)

```diff
-             const KK = (0, YK.h)("inventoryColourOverride");
+             const ww = (0, Iw.l)("inventoryColourOverride");
```

#### 1705. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19214` → after: `L19848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19848) · [Before (L19214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19214)

```diff
-           }(), ii(), (0, ts.m)(), (0, AK.useLayoutEffect)((() => sK.atShow((() => {
+           }(), Kx(), (0, Mm.i)(), (0, ow.useLayoutEffect)((() => mw.atShow((() => {
```

#### 1706. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19231` → after: `L19865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19865) · [Before (L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19231)

```diff
-                   null === wK || uK.e.get("isAppSkipped") ? JP(null === wK ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (aK = !0, wK.setAttribute("inert", ""), wK.classList.add(fP[pK]), JP(`drawing ${pK}`), AK = (0, OP.i)((() => {
+                   null === dw || Vw.c.get("isAppSkipped") ? jM(null === dw ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (Kw = !0, dw.setAttribute("inert", ""), dw.classList.add(rM[sw]), jM(`drawing ${sw}`), ow = (0, qM.e)((() => {
```

#### 1707. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19262` → after: `L19896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19896) · [Before (L19262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19262)

```diff
-               }), (0, UK.jsx)(RK.l, {
+               }), (0, Hw.jsx)(tw.g, {
```

#### 1708. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19268` → after: `L19902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19902) · [Before (L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19268)

```diff
-               }), (0, UK.jsx)(RK.l, {
+               }), (0, Hw.jsx)(tw.g, {
```

#### 1709. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19272` → after: `L19906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19906) · [Before (L19272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19272)

```diff
-               }), (0, UK.jsx)(RK.l, {
+               }), (0, Hw.jsx)(tw.g, {
```

#### 1710. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19275` → after: `L19909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19909) · [Before (L19275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19275)

```diff
-                 children: [(0, UK.jsx)(Ss.c, {}), (0, UK.jsx)(XP, {})]
+                 children: [(0, Hw.jsx)(Gm.d, {}), (0, Hw.jsx)(SM, {})]
```

#### 1711. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19277` → after: `L19911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19911) · [Before (L19277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19277)

```diff
-                 children: [(0, UK.jsx)(rj.c, {}), (0, UK.jsx)(Qj.g, {})]
+                 children: [(0, Hw.jsx)(CD.e, {}), (0, Hw.jsx)(HD.f, {})]
```

#### 1712. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19279` → after: `L19913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19913) · [Before (L19279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19279)

```diff
-                 children: (0, UK.jsx)(ga.o, {})
+                 children: (0, Hw.jsx)(yK.q, {})
```

#### 1713. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19287` → after: `L19921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19921) · [Before (L19287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19287)

```diff
-                 children: [(0, UK.jsx)(Uj, {}), (0, UK.jsx)(zs, {}), (0, UK.jsx)(qP, {}), (0, UK.jsx)(ga.k, {})]
+                 children: [(0, Hw.jsx)(mD, {}), (0, Hw.jsx)(em, {}), (0, Hw.jsx)(yM, {}), (0, Hw.jsx)(yK.m, {})]
```

#### 1714. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19296` → after: `L19930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19930) · [Before (L19296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19296)

```diff
-                   className: UA.C,
+                   className: Do.F,
```

#### 1715. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19302` → after: `L19936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19936) · [Before (L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19302)

```diff
-                       children: !WK && (0, UK.jsx)(Os.c, {})
+                       children: !Cw && (0, Hw.jsx)(hm.e, {})
```

#### 1716. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19304` → after: `L19938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19938) · [Before (L19304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19304)

```diff
-                       className: UA.G,
+                       className: Do.I,
```

#### 1717. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19307-L19308` → after: `L19941-L19942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19941-L19942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19941-L19942) · [Before (L19307-L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19307-L19308)

```diff
-                         children: (0, UK.jsx)(EV.b, {})
-                       }), Vi.featureFlags.useSocialFeatures && (0, UK.jsx)(RK.l, {
+                         children: (0, Hw.jsx)(gO.d, {})
+                       }), Wx.featureFlags.useSocialFeatures && (0, Hw.jsx)(tw.g, {
```

#### 1718. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19315` → after: `L19949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19949) · [Before (L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19315)

```diff
-                     }), Vi.featureFlags.useSocialFeatures && (0, UK.jsx)(RK.l, {
+                     }), Wx.featureFlags.useSocialFeatures && (0, Hw.jsx)(tw.g, {
```

#### 1719. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19317` → after: `L19951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19951) · [Before (L19317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19317)

```diff
-                     }), Vi.featureFlags.useSocialFeatures && (0, UK.jsx)(RK.l, {
+                     }), Wx.featureFlags.useSocialFeatures && (0, Hw.jsx)(tw.g, {
```

#### 1720. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19319` → after: `L19953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19953) · [Before (L19319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19319)

```diff
-                     }), tK && (0, UK.jsx)(RK.l, {
+                     }), Yw && (0, Hw.jsx)(tw.g, {
```

#### 1721. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19327` → after: `L19961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19961) · [Before (L19327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19327)

```diff
-                       children: (0, UK.jsx)(os.e, {})
+                       children: (0, Hw.jsx)(lm.b, {})
```

#### 1722. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19331` → after: `L19965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19965) · [Before (L19331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19331)

```diff
-                   children: [(0, UK.jsx)(ga.c, {
+                   children: [(0, Hw.jsx)(yK.e, {
```

#### 1723. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19346-L19347` → after: `L19980-L19981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR19980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L19980-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L19980-L19981) · [Before (L19346-L19347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19346-L19347)

```diff
-                 children: [(0, UK.jsxs)(RK.l, {
-                   children: [(0, UK.jsx)(PK.h, {}), (0, UK.jsx)(JK, {})]
+                 children: [(0, Hw.jsxs)(tw.g, {
+                   children: [(0, Hw.jsx)(nw.f, {}), (0, Hw.jsx)(aw, {})]
```

#### 1724. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19378` → after: `L20012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20012) · [Before (L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19378)

```diff
-                 ref: ti.j
+                 ref: tx.q
```

#### 1725. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19380-L19382` → after: `L20014-L20016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20014-L20016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20014-L20016) · [Before (L19380-L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19380-L19382)

```diff
-             }), (0, UK.jsx)(RK.l, {
-               children: (0, UK.jsx)(hj.d, {})
-             }), (0, UK.jsx)(RK.l, {
+             }), (0, Hw.jsx)(tw.g, {
+               children: (0, Hw.jsx)(pD.c, {})
+             }), (0, Hw.jsx)(tw.g, {
```

#### 1726. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19389-L19390` → after: `L20023-L20024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20023-L20024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20023-L20024) · [Before (L19389-L19390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19389-L19390)

```diff
-               children: (0, UK.jsx)(Nj.d, {})
-             }), (0, UK.jsx)(RK.l, {
+               children: (0, Hw.jsx)(TD.f, {})
+             }), (0, Hw.jsx)(tw.g, {
```

#### 1727. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19399` → after: `L20033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20033) · [Before (L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19399)

```diff
-           (0, sK.j)()
+           (0, mw.i)()
```

#### 1728. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19409-L19412` → after: `L20043-L20046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20043-L20046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20043-L20046) · [Before (L19409-L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19409-L19412)

```diff
-         } = (0, uK.t)(["isTouchScreen"]), wK = (0, YK.h)("canCrouch"), iK = (0, QK.i)("aimingOverlay", "none");
-         (0, hK.b)();
-         const pK = (0, YK.l)("middleTextUpper"),
-           aK = (0, YK.l)("middleTextLower"),
+         } = (0, Vw.o)(["isTouchScreen"]), dw = (0, Iw.l)("canCrouch"), xw = (0, Sw.j)("aimingOverlay", "none");
+         (0, Jw.d)();
+         const sw = (0, Iw.o)("middleTextUpper"),
+           Kw = (0, Iw.o)("middleTextLower"),
```

#### 1729. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19462` → after: `L20096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20096) · [Before (L19462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19462)

```diff
-                   VK(wK) <= KK ? iK = wK : pK = wK
+                   Ow(dw) <= ww ? xw = dw : sw = dw
```

#### 1730. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19484` → after: `L20118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20118) · [Before (L19484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19484)

```diff
-       }(rK, QK, aK, wK.content), (0, va.e)(XK && wK.hasText, QK, wK.content), (0, UK.jsx)("div", {
+       }(Ww, Sw, Kw, dw.content), (0, DK.g)(vw && dw.hasText, Sw, dw.content), (0, Hw.jsx)("div", {
```

#### 1731. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19498-L19501` → after: `L20132-L20135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20132-L20135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20132-L20135) · [Before (L19498-L19501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19498-L19501)

```diff
-         const iK = (0, QK.i)("aimingOverlay", "none");
-         (0, hK.b)();
-         const pK = (0, YK.h)("useInventory"),
-           aK = wK ? 1 : Tw.c.scale();
+         const xw = (0, Sw.j)("aimingOverlay", "none");
+         (0, Jw.d)();
+         const sw = (0, Iw.l)("useInventory"),
+           Kw = dw ? 1 : Zd.d.scale();
```

#### 1732. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19508` → after: `L20142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20142) · [Before (L19508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19508)

```diff
-           children: [(0, UK.jsx)(vK, {}), (0, UK.jsx)(ga.c, {}), (0, UK.jsx)(gP, {}), (0, UK.jsx)(Ia, {}), (0, UK.jsx)(RK.l, {
+           children: [(0, Hw.jsx)(bw, {}), (0, Hw.jsx)(yK.e, {}), (0, Hw.jsx)(EM, {}), (0, Hw.jsx)(EK, {}), (0, Hw.jsx)(tw.g, {
```

#### 1733. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19526-L19528` → after: `L20160-L20162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20160-L20162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20160-L20162) · [Before (L19526-L19528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19526-L19528)

```diff
-         } = (0, uK.t)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
-         (0, hK.b)();
-         const XK = (0, YK.h)("hideCoordinates"),
+         } = (0, Vw.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
+         (0, Jw.d)();
+         const vw = (0, Iw.l)("hideCoordinates"),
```

#### 1734. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19530` → after: `L20164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20164) · [Before (L19530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19530)

```diff
-         return (0, AK.useLayoutEffect)((() => (0, UA.eb)(rK.current, document.documentElement, UA.i)), []), GV(rK), (0, UK.jsxs)(UK.Fragment, {
+         return (0, ow.useLayoutEffect)((() => (0, Do.cb)(Ww.current, document.documentElement, Do.h)), []), LO(Ww), (0, Hw.jsxs)(Hw.Fragment, {
```

#### 1735. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19532` → after: `L20166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20166) · [Before (L19532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19532)

```diff
-             className: VK()(UA.x, {
+             className: Ow()(Do.y, {
```

#### 1736. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19555-L19557` → after: `L20189-L20191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20189-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20189-L20191) · [Before (L19555-L19557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19555-L19557)

```diff
-         (0, hK.b)();
-         const pK = (0, YK.l)("RightInfoText"),
-           aK = null !== (KK = null === (wK = (0, YK.h)("survivalOnboarding")) || void 0 === wK ? void 0 : wK.goals) && void 0 !== KK ? KK : null,
+         (0, Jw.d)();
+         const sw = (0, Iw.o)("RightInfoText"),
+           Kw = null !== (ww = null === (dw = (0, Iw.l)("survivalOnboarding")) || void 0 === dw ? void 0 : dw.goals) && void 0 !== ww ? ww : null,
```

#### 1737. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19559` → after: `L20193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20193) · [Before (L19559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19559)

```diff
-         (0, tw.s)(XK, ".RightElements", ".RightInfoDivContainer");
+         (0, td.l)(vw, ".RightElements", ".RightInfoDivContainer");
```

#### 1738. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19565-L19566` → after: `L20199-L20200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20199-L20200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20199-L20200) · [Before (L19565-L19566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19565-L19566)

```diff
-         (0, tw.w)(vK, LX);
-         const tK = (0, uX.f)(QK, "y", String(pK.hasText)),
+         (0, td.n)(bw, pv);
+         const Yw = (0, Pv.e)(Sw, "y", String(sw.hasText)),
```

#### 1739. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19569` → after: `L20203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20203) · [Before (L19569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19569)

```diff
-           } = (0, uK.t)(["isTouchScreen"]),
+           } = (0, Vw.o)(["isTouchScreen"]),
```

#### 1740. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19573` → after: `L20207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20207) · [Before (L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19573)

```diff
-           PK = (0, Ea.c)().userContext.getPlayerName(),
+           nw = (0, BK.b)().userContext.getPlayerName(),
```

#### 1741. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19587` → after: `L20221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20221) · [Before (L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19587)

```diff
-           }))) && void 0 !== iK ? iK : -1;
+           }))) && void 0 !== xw ? xw : -1;
```

#### 1742. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19605` → after: `L20239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20239) · [Before (L19605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19605)

```diff
-                 children: null === IK ? (0, UK.jsx)(WK.b, {
+                 children: null === yw ? (0, Hw.jsx)(Cw.c, {
```

#### 1743. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19623` → after: `L20257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20257) · [Before (L19623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19623)

```diff
-                     children: [(0, UK.jsx)(WK.b, {
+                     children: [(0, Hw.jsx)(Cw.c, {
```

#### 1744. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19628` → after: `L20262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20262) · [Before (L19628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19628)

```diff
-                     }), QK && (0, UK.jsx)(WK.b, {
+                     }), Sw && (0, Hw.jsx)(Cw.c, {
```

#### 1745. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19639` → after: `L20273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20273) · [Before (L19639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19639)

```diff
-   8487: (KK, wK, iK) => {
+   8379: (ww, dw, xw) => {
```

#### 1746. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19641-L19643` → after: `L20275-L20277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20275-L20277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20275-L20277) · [Before (L19641-L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19641-L19643)

```diff
-       b: () => VK,
-       e: () => QK,
-       g: () => rK
+       d: () => Ow,
+       g: () => Sw,
+       j: () => Ww
```

#### 1747. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19645-L19648` → after: `L20279-L20282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20279-L20282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20279-L20282) · [Before (L19645-L19648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19645-L19648)

```diff
-     var pK = iK(59),
-       aK = iK(29),
-       AK = iK(7056),
-       XK = iK(7061);
+     var sw = xw(66),
+       Kw = xw(17),
+       ow = xw(6988),
+       vw = xw(6990);
```

#### 1748. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19653-L19654` → after: `L20287-L20288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20287-L20288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20287-L20288) · [Before (L19653-L19654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19653-L19654)

```diff
-         return KK && (pK.add("TouchHotbar"), pK.toggle("TouchHotbarKeysAbove", "above" === wK), pK.toggle("TouchHotbarBagOnly", "bagOnly" === wK), pK.toggle("TouchHotbarHasBag", iK)), (0, AK.f)(), aK.m.OU(XK.d), () => {
-           pK.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, AK.f)(), (0, XK.o)()
+         return ww && (sw.add("TouchHotbar"), sw.toggle("TouchHotbarKeysAbove", "above" === dw), sw.toggle("TouchHotbarBagOnly", "bagOnly" === dw), sw.toggle("TouchHotbarHasBag", xw)), (0, ow.i)(), Kw.m.Mb(vw.b), () => {
+           sw.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, ow.i)(), (0, vw.k)()
```

#### 1749. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19665` → after: `L20299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20299) · [Before (L19665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19665)

```diff
-       (0, pK.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", wK), aK.m.OU(XK.d), () => {
+       (0, sw.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", dw), Kw.m.Mb(vw.b), () => {
```

#### 1750. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19675` → after: `L20309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20309) · [Before (L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19675)

```diff
-   43155: (KK, wK, iK) => {
+   43205: (ww, dw, xw) => {
```

#### 1751. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19677` → after: `L20311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20311) · [Before (L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19677)

```diff
-       d: () => LK
+       c: () => Ew
```

#### 1752. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19679-L19681` → after: `L20313-L20315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20313-L20315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20313-L20315) · [Before (L19679-L19681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19679-L19681)

```diff
-     var pK = iK(59),
-       aK = iK(78),
-       AK = iK(1340),
+     var sw = xw(66),
+       Kw = xw(77),
+       ow = xw(1412),
```

#### 1753. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19683-L19699` → after: `L20317-L20333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20317-L20333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20317-L20333) · [Before (L19683-L19699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19683-L19699)

```diff
-       VK = iK(26),
-       rK = iK(6776),
-       QK = iK(29),
-       WK = iK(1496),
-       UK = iK(42679),
-       vK = iK(2373),
-       sK = iK(13844),
-       jK = iK(1397),
-       tK = iK(5373),
-       RK = iK(13804),
-       cK = iK(13827),
-       PK = iK(43094),
-       uK = iK(3493),
-       YK = iK(13840),
-       qK = iK(5740),
-       gK = (iK(13857), iK(1969)),
- ... (1 more removed lines; see GitHub link above)
+       Ow = xw(14),
+       Ww = xw(6703),
+       Sw = xw(17),
+       Cw = xw(1567),
+       Hw = xw(42757),
+       bw = xw(2482),
+       mw = xw(13603),
+       Dw = xw(1473),
+       Yw = xw(5330),
+       tw = xw(13552),
+       Mw = xw(13588),
+       nw = xw(43144),
+       Vw = xw(3528),
+       Iw = xw(13597),
+       Nw = xw(5666),
+       Pw = (xw(13618), xw(2044)),
+ ... (1 more added lines; see GitHub link above)
```

#### 1754. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19704` → after: `L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20338) · [Before (L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19704)

```diff
-       } = (0, WK.C)(), {
+       } = (0, Cw.I)(), {
```

#### 1755. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19706` → after: `L20340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20340) · [Before (L19706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19706)

```diff
-       } = (0, jK.c)(), iK = (0, pK.useMemo)((() => (0, RK.p)((0, tK.v)(wK))), [wK, wK.getOwnedCosmeticPacks(), wK.dailyDrop]), AK = (0, pK.useRef)(iK);
+       } = (0, Dw.b)(), xw = (0, sw.useMemo)((() => (0, tw.q)((0, Yw.v)(dw))), [dw, dw.getOwnedCosmeticPacks(), dw.dailyDrop]), ow = (0, sw.useRef)(xw);
```

#### 1756. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19710-L19711` → after: `L20344-L20345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20344-L20345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20344-L20345) · [Before (L19710-L19711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19710-L19711)

```diff
-         if ((0, qK.i)(), "off" === (0, vK.m)("joinWarm")) return void(0, sK.D)();
-         const KK = "nearZero" === (0, cK.c)();
+         if ((0, Nw.k)(), "off" === (0, bw.l)("joinWarm")) return void(0, mw.z)();
+         const ww = "nearZero" === (0, Mw.h)();
```

#### 1757. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19719` → after: `L20353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20353) · [Before (L19719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19719)

```diff
-         const gK = () => !iK && (0, UK.g)() && !VK.e.get("isAppSkipped"),
+         const Pw = () => !xw && (0, Hw.j)() && !Ow.c.get("isAppSkipped"),
```

#### 1758. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19721` → after: `L20355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20355) · [Before (L19721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19721)

```diff
-             const KK = (0, RK.i)(AK.current),
+             const ww = (0, tw.g)(ow.current),
```

#### 1759. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19728` → after: `L20362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20362) · [Before (L19728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19728)

```diff
-               tK = iK, (0, YK.m)(KK, YK.e, {
+               Yw = xw, (0, Iw.i)(ww, Iw.c, {
```

#### 1760. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19739-L19741` → after: `L20373-L20375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20373-L20375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20373-L20375) · [Before (L19739-L19741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19739-L19741)

```diff
-               const KK = (0, RK.m)(AK.current),
-                 pK = KK >= 0 && !(0, qK.j)("emote wheel highlight");
-               if (!(0, qK.j)("emote wheel closed") || pK && !WK) return {
+               const ww = (0, tw.o)(ow.current),
+                 sw = ww >= 0 && !(0, Nw.n)("emote wheel highlight");
+               if (!(0, Nw.n)("emote wheel closed") || sw && !Cw) return {
```

#### 1761. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19756-L19757` → after: `L20390-L20391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20390-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20390-L20391) · [Before (L19756-L19757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19756-L19757)

```diff
-             const pK = (0, PK.j)("all"),
-               aK = void 0 !== pK ? (0, PK.f)(pK) : (0, PK.l)();
+             const sw = (0, nw.l)("all"),
+               Kw = void 0 !== sw ? (0, nw.j)(sw) : (0, nw.p)();
```

#### 1762. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19770` → after: `L20404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20404) · [Before (L19770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19770)

```diff
-               VK = (0, qK.k)(KK.look),
+               Ow = (0, Nw.q)(ww.look),
```

#### 1763. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19773` → after: `L20407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20407) · [Before (L19773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19773)

```diff
-                   lU: !1,
+                   jb: !1,
```

#### 1764. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19775` → after: `L20409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20409) · [Before (L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19775)

```diff
-                 })), aK && VK(), (0, sK.A)(KK.look, aK ? "drawn" : "cut short as the join's waits closed", performance.now() - AK), wK(), pK = !1
+                 })), Kw && Ow(), (0, mw.w)(ww.look, Kw ? "drawn" : "cut short as the join's waits closed", performance.now() - ow), dw(), sw = !1
```

#### 1765. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19780` → after: `L20414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20414) · [Before (L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19780)

```diff
-               lU: !0,
+               jb: !0,
```

#### 1766. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19782` → after: `L20416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20416) · [Before (L19782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19782)

```diff
-             })), aK = (0, YK.i)((() => {
+             })), Kw = (0, Iw.e)((() => {
```

#### 1767. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19786` → after: `L20420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20420) · [Before (L19786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19786)

```diff
-               }), cK.b);
+               }), Mw.e);
```

#### 1768. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19798` → after: `L20432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20432) · [Before (L19798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19798)

```diff
-             pK = !0, aK = (0, YK.v)(YK.p, (KK => {
+             sw = !0, Kw = (0, Iw.r)(Iw.o, (ww => {
```

#### 1769. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19811` → after: `L20445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20445) · [Before (L19811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19811)

```diff
-         (0, uK.o)(), (0, YK.m)(Object.values(uK.e), PK.b, {
+         (0, Vw.l)(), (0, Iw.i)(Object.values(Vw.c), nw.b, {
```

#### 1770. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19816-L19818` → after: `L20450-L20452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20450-L20452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/112.js#L20450-L20452) · [Before (L19816-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/112.js#L19816-L19818)

```diff
-         const JK = (0, UK.j)((() => {
-             clearTimeout(wK), (0, UK.g)() ? bK() : wK = setTimeout((() => {
-               (0, UK.g)() || DK()
+         const aw = (0, Hw.m)((() => {
+             clearTimeout(dw), (0, Hw.j)() ? Tw() : dw = setTimeout((() => {
+               (0, Hw.j)() || iw()
```
