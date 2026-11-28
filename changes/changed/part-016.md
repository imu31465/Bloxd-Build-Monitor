# Changed — Bundle Modifications Report (Part 016 / 155)

- **Updated at**: `2026-11-29T03:52 JST`
- **Part**: `16 / 155` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (2ftl9.b431fc5e → 75ii39.2d2d305d · continued)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (4005 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 2595. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L23764-L23766` → after: `L23764-L23766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23764-L23766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23764-L23766) · [Before (L23764-L23766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L23764-L23766)

```diff
-         PU: function(tt, jt) {},
-         vN: function(jt, bt) {
-           for (const dt of bt) dt.uZ === tt.xG && (dt.targetRotationOffset[0] = dt.frontFacing ? Math.PI : 0, dt.targetRotationOffset[1] = 0, dt.targetRotationOffset[2] = dt.frontFacing ? Math.PI : 0, dt.shakeTime > 0 && (dt.targetRotationOffset[0] += .2 * dt.shakePower * Math.co … [truncated]
+         wG: function(JJ, ZJ) {},
+         QE: function(ZJ, cJ) {
+           for (const eJ of cJ) eJ.EY === JJ.Yk && (eJ.targetRotationOffset[0] = eJ.frontFacing ? Math.PI : 0, eJ.targetRotationOffset[1] = 0, eJ.targetRotationOffset[2] = eJ.frontFacing ? Math.PI : 0, eJ.shakeTime > 0 && (eJ.targetRotationOffset[0] += .2 * eJ.shakePower * Math.co … [truncated]
```

#### 2596. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L23770-L23789` → after: `L23770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23770) · [Before (L23770-L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L23770-L23789)

```diff
-     const Rt = [0, 1, 8, 255, "length", "undefined", void 0, 58, 3, "b", 63, 6, "fromCodePoint", 7, 12, "push", 33554432, 67108864, 2, 75, 93, 170, 171, 147, 222, "c", "a", 9, 91, "e", 8191, 88, 13, 14, "d", 191, 90, "h", 156, 178, 213, 139, 190, 148, 4, 105, 99, 5, 135, 32, 150, … [truncated]
- 
-     function zt(tt) {
-       return typeof dt[tt] === Rt[5] ? dt[tt] = function(tt) {
-         var jt, bt, dt, qt, Kt, Wt, Dt;
-         for (Yt(jt = "" + (tt || ""), bt = jt.length, dt = [], qt = Rt[0], Kt = Rt[0], Wt = -Rt[1]), Dt = Rt[0]; Dt < bt; Dt++) {
-           var Qt = '7{<u,vw0$5%89/(1z"F^K;TfPx`o_Di>hXB&G*jSy+gq~L}C6AEOt)RMIkWn]@#!J.ep32Zr:dQUsHcmaYV=[l|?4Nb'.indexOf(jt[Dt]);
-           if (Qt !== -Rt[1])
-             if (Wt < Rt[0]) Wt = Qt;
-             else {
-               Yt(Wt += Qt * Rt[28], qt |= Wt << Kt, Kt += (Wt & Rt[30]) > Rt[31] ? Rt[32] : Rt[33]);
-               do {
-                 Yt(dt.push(qt & Rt[3]), qt >>= Rt[2], Kt -= Rt[2])
-               } while (Kt > Rt[13]);
-               Wt = -Rt[1]
-             }
- ... (4 more removed lines; see GitHub link above)
+     const jJ = [102, 0, 1, 40, 3, 55, "i", 52, 5, 111, 172, 8, 255, "length", 177, 247, 93, "a", "e", "undefined", void 0, "d", 4, 190, 63, 6, "fromCodePoint", 7, 12, "push", "b", 2, "c", 67, null, 81, 10, 42, "h", 230, 91, 8191, 88, 13, 14, 9, "f", 33, 100, 140, "g", 186, 161, 2 … [truncated]
```

#### 2597. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L23792` → after: `L23773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23773) · [Before (L23792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L23792)

```diff
-       return tt[Rt[4]] = Rt[1], typeof Wt !== Rt[5] && Wt ? (new Wt).decode(new Dt(tt[Rt[0]])) : typeof Qt !== Rt[5] && Qt ? Qt.from(tt[Rt[0]]).toString("utf-8") : Vt(tt[Rt[0]])
+       return JJ[jJ[13]] = jJ[2], typeof WJ !== jJ[19] && WJ ? (new WJ).decode(new PJ(JJ[jJ[1]])) : typeof xJ !== jJ[19] && xJ ? xJ.from(JJ[jJ[1]]).toString("utf-8") : hJ(JJ[jJ[1]])
```

#### 2598. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L23800-L23851` → after: `L23781-L23811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23781-L23811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23781-L23811) · [Before (L23800-L23851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L23800-L23851)

```diff
-     Yt(dt = {}, qt = ["Q*hRC3}9m9X", "ZwYOe}fCH)VQA:nD(!!wK", "nRBH,6z$<!KmPG;oALBO}Zo^i1K%K1LSUI#M@Br{", "J_uD!WpO=9VDzofD", "=.uQL3&U|Wk&]1ZF33)_WWVWC;.)yoVSSD2r7]t}^]7*[rjP", 'Y66w"jT<', "bdAOBa8+!$", 'ThLQvMdDm)g"g/<F5Q+w4CI<}!UA,SyF^w?A$B_G{!QZ1`{g!uR_&@FJh9', "BD2`XcsB3/`", … [truncated]
-       var tt, jt, bt, dt = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }];
-       Yt(tt = void 0, jt = []);
-       try {
-         Yt(tt = Object, jt[Rt[15]]("".__proto__.constructor.name))
-       } catch (Dt) {}
-       tt: for (bt = Rt[0]; bt < dt[Rt[4]]; bt++) try {
-         var qt;
- ... (36 more removed lines; see GitHub link above)
+     LJ(eJ = {}, sJ = ["sz+)syjMx?", "GM|.$X?%BZ#Rir#GVKCUt}<Fw+j]l19tSUC`5QMi?xliIT|Tp]8XNod?^", "*HW(};jkq1mSMy%0su`%FsIF:1BeT^v]R$wL=hum3vEBX|", "ujsUTT@?K036~GHzpuh)Gm&%sHYLE", "7GIK.Px%_?X<I5Q0MK9UWqIi_+)X3|(T~]e2,Z&C606^^WI4`GK(", "=$:2sPE", 'M4PK0PD&X(YZ)>?],sr%Ei^Id")XNrra … [truncated]
+         LJ(JJ[jJ[13]] = jJ[1], JJ[jJ[17]] = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+           return new Function("return this")()
+         }], JJ[jJ[14]] = jJ[20], JJ[-jJ[15]] = []);
+         try {
+           LJ(JJ[jJ[14]] = Object, JJ[-jJ[15]][jJ[29]]("".__proto__.constructor.name))
+         } catch (sJ) {}
+         JJ: for (JJ[jJ[16]] = jJ[1]; JJ[jJ[16]] < JJ[jJ[17]][jJ[13]]; JJ[jJ[16]]++) try {
+           for (JJ[jJ[14]] = JJ[jJ[17]][JJ[jJ[16]]](), JJ[jJ[18]] = jJ[1]; JJ[jJ[18]] < JJ[-jJ[15]][jJ[13]]; JJ[jJ[18]]++)
+             if (typeof JJ[jJ[14]][JJ[-jJ[15]][JJ[jJ[18]]]] === jJ[19]) continue JJ;
+ ... (15 more added lines; see GitHub link above)
```

#### 2599. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L23853` → after: `L23813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23813) · [Before (L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L23853)

```diff
-                 Yt(tt[Rt[13]] += tt[Rt[27]] * Rt[28], tt[Rt[29]] |= tt[Rt[13]] << tt[-Rt[11]], tt[-Rt[11]] += (tt[Rt[13]] & Rt[30]) > Rt[31] ? Rt[32] : Rt[33]);
+                 LJ(JJ[-jJ[7]] += JJ[jJ[6]] * jJ[40], JJ[jJ[8]] |= JJ[-jJ[7]] << JJ[-jJ[9]], JJ[-jJ[9]] += (JJ[-jJ[7]] & jJ[41]) > jJ[42] ? jJ[43] : jJ[44]);
```

#### 2600. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L23855-L23906` → after: `L23815-L23833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23815-L23833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23815-L23833) · [Before (L23855-L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L23855-L23906)

```diff
-                   Yt(tt[Rt[34]].push(tt[Rt[29]] & Rt[3]), tt[Rt[29]] >>= Rt[2], tt[-Rt[11]] -= Rt[2])
-                 } while (tt[-Rt[11]] > Rt[13]);
-                 tt[Rt[13]] = -Rt[1]
-               } return tt[Rt[13]] > -Rt[1] && tt[Rt[34]].push((tt[Rt[29]] | tt[Rt[13]] << tt[-Rt[11]]) & Rt[3]), lt(tt[Rt[34]])
-         }(qt[tt[Rt[0]]]) : dt[tt[Rt[0]]]
-       }
-       const jt = Date[zt(77)]() < new Date(tt(78) + tt(79) + tt(80) + "0Z")[tt(81) + Rt[29]](),
-         bt = tt(82) + tt(83) + tt(84),
-         Kt = tt(85) + "I=",
-         Wt = tt(86) + "s=",
-         Dt = tt(87) + tt(Rt[31]),
-         Qt = tt(89) + tt(Rt[36]),
-         Ct = tt(Rt[28]) + "Zl",
-         Jt = atob(Wt),
-         Vt = atob(Dt),
-         pt = atob(bt),
- ... (36 more removed lines; see GitHub link above)
+                   LJ(JJ[-jJ[10]].push(JJ[jJ[8]] & jJ[12]), JJ[jJ[8]] >>= jJ[11], JJ[-jJ[9]] -= jJ[11])
+                 } while (JJ[-jJ[9]] > jJ[27]);
+                 JJ[-jJ[7]] = -jJ[2]
+               } return JJ[-jJ[7]] > -jJ[2] && JJ[-jJ[10]].push((JJ[jJ[8]] | JJ[-jJ[7]] << JJ[-jJ[9]]) & jJ[12]), IJ(JJ[-jJ[10]])
+         }(sJ[JJ[jJ[1]]]) : eJ[JJ[jJ[1]]]
+       }(98) in wJ && function(...JJ) {
+         function ZJ() {}
+         JJ[jJ[13]] = jJ[1], LJ(JJ[jJ[37]] = function(...JJ) {
+           for (LJ(JJ[jJ[13]] = jJ[31], JJ[jJ[31]] = jJ[1], JJ[jJ[30]] = jJ[1], JJ[jJ[32]] = new ZJ(jJ[1]), JJ[jJ[35]] = JJ[jJ[32]], JJ[jJ[18]] = JJ[jJ[1]], JJ[jJ[33]] = JJ[jJ[2]]); JJ[jJ[18]] !== jJ[34] || JJ[jJ[33]] !== jJ[34];) LJ(JJ[jJ[30]] = (JJ[jJ[18]] ? JJ[jJ[18]].val : jJ[ … [truncated]
+           return JJ[jJ[31]] && (JJ[jJ[35]].next = new ZJ(JJ[jJ[31]])), JJ[jJ[32]].next
+         }, console.log(JJ[jJ[37]]))
+       }(), (() => {
+         function JJ(...JJ) {
+           return JJ[jJ[13]] = jJ[2], typeof eJ[JJ[jJ[1]]] === jJ[19] ? eJ[JJ[jJ[1]]] = function(...JJ) {
+             for (LJ(JJ[jJ[13]] = jJ[2], JJ[-jJ[39]] = ':XpMZ5HC48.gt{]*^}2Tn(eQv%Im=G&y!bz`Bwx+UE;RO7Ar1$<S#Pa?k_@)NVL3dcsqlDiK~f6h,9Y>uFW"0|J/o[j', JJ[jJ[31]] = "" + (JJ[jJ[1]] || ""), JJ[jJ[4]] = JJ[jJ[31]].length, JJ[jJ[22]] = [], JJ[jJ[18]] = jJ[1], JJ[jJ[25]] = jJ[1], JJ[jJ[ … [truncated]
+               if (JJ[jJ[6]] = JJ[-jJ[39]].indexOf(JJ[jJ[31]][JJ[jJ[38]]]), JJ[jJ[6]] !== -jJ[2])
+ ... (3 more added lines; see GitHub link above)
```

#### 2601. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L23908-L23996` → after: `L23835-L23862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23835-L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23835-L23862) · [Before (L23908-L23996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L23908-L23996)

```diff
-                     Yt(dt = this.randomPrime(tt[Rt[0]] / Rt[18]), qt = this.randomPrime(tt[Rt[0]] / Rt[18]), tt[Rt[26]] = jt.lcm(dt.prev(), qt.prev()))
-                   } while (jt.gcd(bt, tt[Rt[26]]).notEquals(Rt[1]) || dt.minus(qt).abs().shiftRight(tt[Rt[0]] / Rt[18] - 100).isZero());
-                   return {
-                     e: bt,
-                     n: dt.multiply(qt),
-                     d: bt.modInv(tt[Rt[26]])
-                   }
-                 }
-                 static encrypt(...tt) {
-                   return tt[Rt[4]] = Rt[8], jt(tt[Rt[0]]).modPow(tt[Rt[18]], tt[Rt[1]])
-                 }
-                 static decrypt(...tt) {
-                   return tt[Rt[4]] = Rt[8], jt(tt[Rt[0]]).modPow(tt[Rt[1]], tt[Rt[18]])
-                 }
-                 static encode(...tt) {
-                   tt[Rt[4]] = Rt[1];
- ... (73 more removed lines; see GitHub link above)
+                     LJ(JJ[jJ[22]].push(JJ[jJ[18]] & jJ[12]), JJ[jJ[18]] >>= jJ[11], JJ[jJ[25]] -= jJ[11])
+                   } while (JJ[jJ[25]] > jJ[27]);
+                   JJ[jJ[27]] = -jJ[2]
+                 } return JJ[jJ[27]] > -jJ[2] && JJ[jJ[22]].push((JJ[jJ[18]] | JJ[jJ[27]] << JJ[jJ[25]]) & jJ[12]), IJ(JJ[jJ[22]])
+           }(sJ[JJ[jJ[1]]]) : eJ[JJ[jJ[1]]]
+         }
+         JJ(99) in wJ && function(...JJ) {
+           JJ[jJ[13]] = jJ[1]
+         }();
+         const ZJ = Date[JJ(jJ[48])]() < new Date(JJ(101) + JJ(jJ[0]) + JJ(103) + "0Z")[JJ(104) + jJ[18]](),
+           cJ = JJ(105) + JJ(106) + JJ(107),
+           nJ = JJ(108) + "I=",
+           WJ = JJ(109) + "s=",
+           PJ = JJ(110) + JJ(jJ[9]),
+           xJ = JJ(112) + JJ(113),
+           FJ = JJ(114) + "Zl",
+ ... (12 more added lines; see GitHub link above)
```

#### 2602. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L23998` → after: `L23864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23864) · [Before (L23998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L23998)

```diff
-                       Yt(Wt += Qt * Rt[28], qt |= Wt << Kt, Kt += (Wt & Rt[30]) > Rt[31] ? Rt[32] : Rt[33]);
+                       LJ(JJ[jJ[27]] += JJ[jJ[45]] * jJ[40], JJ[jJ[18]] |= JJ[jJ[27]] << JJ[jJ[46]], JJ[jJ[46]] += (JJ[jJ[27]] & jJ[41]) > jJ[42] ? jJ[43] : jJ[44]);
```

#### 2603. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24000-L24005` → after: `L23866-L23869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23866-L23869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23866-L23869) · [Before (L24000-L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24000-L24005)

```diff
-                         Yt(dt.push(qt & Rt[3]), qt >>= Rt[2], Kt -= Rt[2])
-                       } while (Kt > Rt[13]);
-                       Wt = -Rt[1]
-                     }
-                 }
-                 return Wt > -Rt[1] && dt.push((qt | Wt << Kt) & Rt[3]), lt(dt)
+                         LJ(JJ[jJ[21]].push(JJ[jJ[18]] & jJ[12]), JJ[jJ[18]] >>= jJ[11], JJ[jJ[46]] -= jJ[11])
+                       } while (JJ[jJ[46]] > jJ[27]);
+                       JJ[jJ[27]] = -jJ[2]
+                     } return JJ[jJ[27]] > -jJ[2] && JJ[jJ[21]].push((JJ[jJ[18]] | JJ[jJ[27]] << JJ[jJ[46]]) & jJ[12]), IJ(JJ[jJ[21]])
```

#### 2604. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24009-L24025` → after: `L23873-L23888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23873-L23888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23873-L23888) · [Before (L24009-L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24009-L24025)

```diff
-                 return tt[Rt[4]] = Rt[1], typeof dt[tt[Rt[0]]] === Rt[5] ? dt[tt[Rt[0]]] = Nt(qt[tt[Rt[0]]]) : dt[tt[Rt[0]]]
-               }(0, ot[vt(95) + "op"])("es" + (jt ? "||" + Dt[Jt] : ""))
-             }
-           }
-           if (!window[It][rt]()[Vt](it)) {
-             function Ot(...tt) {
-               for (Yt(tt[Rt[4]] = Rt[1], tt[-Rt[56]] = 'CMAQYmKtaVv?e2d`1E(R*;Dk)lN>X:<u~#"W^j9T7[=J0%.G5|}H46+wIz_@$i!Py]/rxpq&b3fFosS,{Lg8UZhcnOB', tt[-Rt[53]] = "" + (tt[Rt[0]] || ""), tt[-Rt[55]] = tt[-Rt[53]].length, tt[Rt[44]] = [], tt[Rt[47]] = Rt[0], tt[Rt[54]] = Rt[0], t … [truncated]
-                 if (tt[-Rt[57]] = tt[-Rt[56]].indexOf(tt[-Rt[53]][tt[Rt[37]]]), tt[-Rt[57]] !== -Rt[1])
-                   if (tt[Rt[58]] < Rt[0]) tt[Rt[58]] = tt[-Rt[57]];
-                   else {
-                     Yt(tt[Rt[58]] += tt[-Rt[57]] * Rt[28], tt[Rt[47]] |= tt[Rt[58]] << tt[Rt[54]], tt[Rt[54]] += (tt[Rt[58]] & Rt[30]) > Rt[31] ? Rt[32] : Rt[33]);
-                     do {
-                       Yt(tt[Rt[44]].push(tt[Rt[47]] & Rt[3]), tt[Rt[47]] >>= Rt[2], tt[Rt[54]] -= Rt[2])
-                     } while (tt[Rt[54]] > Rt[13]);
-                     tt[Rt[58]] = -Rt[1]
-                   } return tt[Rt[58]] > -Rt[1] && tt[Rt[44]].push((tt[Rt[47]] | tt[Rt[58]] << tt[Rt[54]]) & Rt[3]), lt(tt[Rt[44]])
- ... (1 more removed lines; see GitHub link above)
+                 return JJ[jJ[13]] = jJ[2], typeof eJ[JJ[jJ[1]]] === jJ[19] ? eJ[JJ[jJ[1]]] = cJ(sJ[JJ[jJ[1]]]) : eJ[JJ[jJ[1]]]
+               }(0, tJ[nJ(115)])()
+             } catch (JJ) {
+               if (!JJ[iJ][hJ](SJ)) {
+                 function PJ(...JJ) {
+                   for (LJ(JJ[jJ[13]] = jJ[2], JJ[jJ[2]] = '8DWHoLREOaX!&);x#Bh<cF{|bA=wz@69v,^ep7nj*du}YKS>%Ntl~2TV1J[Irg?:.UC_(ZQ5ks$/4`imMq"3]y0fG+P', JJ[jJ[47]] = "" + (JJ[jJ[1]] || ""), JJ[-jJ[49]] = JJ[jJ[47]].length, JJ[jJ[22]] = [], JJ[-jJ[51]] = jJ[1], JJ[jJ[46]] = jJ[1], … [truncated]
+                     if (JJ[jJ[45]] = JJ[jJ[2]].indexOf(JJ[jJ[47]][JJ[jJ[48]]]), JJ[jJ[45]] !== -jJ[2])
+                       if (JJ[jJ[50]] < jJ[1]) JJ[jJ[50]] = JJ[jJ[45]];
+                       else {
+                         LJ(JJ[jJ[50]] += JJ[jJ[45]] * jJ[40], JJ[-jJ[51]] |= JJ[jJ[50]] << JJ[jJ[46]], JJ[jJ[46]] += (JJ[jJ[50]] & jJ[41]) > jJ[42] ? jJ[43] : jJ[44]);
+                         do {
+                           LJ(JJ[jJ[22]].push(JJ[-jJ[51]] & jJ[12]), JJ[-jJ[51]] >>= jJ[11], JJ[jJ[46]] -= jJ[11])
+                         } while (JJ[jJ[46]] > jJ[27]);
+                         JJ[jJ[50]] = -jJ[2]
+                       } return JJ[jJ[50]] > -jJ[2] && JJ[jJ[22]].push((JJ[-jJ[51]] | JJ[jJ[50]] << JJ[jJ[46]]) & jJ[12]), IJ(JJ[jJ[22]])
+                 }
```

#### 2605. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24027-L24029` → after: `L23890-L23892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23890-L23892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23890-L23892) · [Before (L24027-L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24027-L24029)

```diff
-             function St(...tt) {
-               return tt[Rt[4]] = Rt[1], typeof dt[tt[Rt[0]]] === Rt[5] ? dt[tt[Rt[0]]] = Ot(qt[tt[Rt[0]]]) : dt[tt[Rt[0]]]
-             }
+                 function xJ(...JJ) {
+                   return JJ[jJ[13]] = jJ[2], typeof eJ[JJ[jJ[1]]] === jJ[19] ? eJ[JJ[jJ[1]]] = PJ(sJ[JJ[jJ[1]]]) : eJ[JJ[jJ[1]]]
+                 }
```

#### 2606. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24031-L24041` → after: `L23894-L23895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23894-L23895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23894-L23895) · [Before (L24031-L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24031-L24041)

```diff
-             function Mt(...tt) {
-               Yt(tt[Rt[4]] = Rt[0], tt[Rt[26]] = function(...tt) {
-                 for (Yt(tt[Rt[4]] = Rt[1], tt[Rt[1]] = tt[Rt[0]].length, tt[Rt[9]] = [], tt[Rt[25]] = Rt[0], tt[Rt[44]] = Rt[0], tt[Rt[0]].sort(((tt, jt) => tt - jt))), tt[Rt[47]] = Rt[0]; tt[Rt[47]] < tt[Rt[1]]; tt[Rt[47]]++)
-                   if (!(tt[Rt[47]] > Rt[0] && tt[Rt[0]][tt[Rt[47]]] === tt[Rt[0]][tt[Rt[47]] - Rt[1]]))
-                     for (Yt(tt[Rt[25]] = tt[Rt[47]] + Rt[1], tt[Rt[44]] = tt[Rt[1]] - Rt[1]); tt[Rt[25]] < tt[Rt[44]];)
-                       if (tt[Rt[0]][tt[Rt[47]]] + tt[Rt[0]][tt[Rt[25]]] + tt[Rt[0]][tt[Rt[44]]] < Rt[0]) tt[Rt[25]]++;
-                       else if (tt[Rt[0]][tt[Rt[47]]] + tt[Rt[0]][tt[Rt[25]]] + tt[Rt[0]][tt[Rt[44]]] > Rt[0]) tt[Rt[44]]--;
-                 else {
-                   for (tt[Rt[9]].push([tt[Rt[0]][tt[Rt[47]]], tt[Rt[0]][tt[Rt[25]]], tt[Rt[0]][tt[Rt[44]]]]); tt[Rt[25]] < tt[Rt[44]] && tt[Rt[0]][tt[Rt[25]]] === tt[Rt[0]][tt[Rt[25]] + Rt[1]];) tt[Rt[25]]++;
-                   for (; tt[Rt[25]] < tt[Rt[44]] && tt[Rt[0]][tt[Rt[44]]] === tt[Rt[0]][tt[Rt[44]] - Rt[1]];) tt[Rt[44]]--;
-                   Yt(tt[Rt[25]]++, tt[Rt[44]]--)
+                 function FJ(...JJ) {
+                   JJ[jJ[13]] = jJ[1]
```

#### 2607. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24043-L24061` → after: `L23897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23897) · [Before (L24043-L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24043-L24061)

```diff
-                 return tt[Rt[9]]
-               }, console.log(tt[Rt[26]]))
-             }
-             St(96) in Bt && Mt(), (0, Tt[Rt[29]])("en")
-           }
-           if (!window[It][rt][rt]()[Vt](it)) {
-             function Ht(tt) {
-               var jt, bt, dt, qt, Kt, Wt, Dt;
-               for (Yt(jt = "" + (tt || ""), bt = jt.length, dt = [], qt = Rt[0], Kt = Rt[0], Wt = -Rt[1]), Dt = Rt[0]; Dt < bt; Dt++) {
-                 var Qt = '7`,@u;&y:{~d+z}C*)|xrKHnl(I=/%j0$E8JhiZg#cGO!LYMPe_2bkRQ<F?[]BS>oDm19aT4A^"VN5p6Uvs3WqXtf.w'.indexOf(jt[Dt]);
-                 if (Qt !== -Rt[1])
-                   if (Wt < Rt[0]) Wt = Qt;
-                   else {
-                     Yt(Wt += Qt * Rt[28], qt |= Wt << Kt, Kt += (Wt & Rt[30]) > Rt[31] ? Rt[32] : Rt[33]);
-                     do {
-                       Yt(dt.push(qt & Rt[3]), qt >>= Rt[2], Kt -= Rt[2])
- ... (3 more removed lines; see GitHub link above)
+                 xJ(116) + "V" in wJ && FJ(), (0, gJ[xJ(jJ[54]) + "op"])("es" + (ZJ ? "||" + JJ[iJ] : ""))
```

#### 2608. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24066-L24068` → after: `L23914-L23916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23914-L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23914-L23916) · [Before (L24066-L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24066-L24068)

```diff
-             function ct(tt) {
-               return typeof dt[tt] === Rt[5] ? dt[tt] = Ht(qt[tt]) : dt[tt]
-             }
+               function bJ(...JJ) {
+                 return JJ[jJ[13]] = jJ[2], typeof eJ[JJ[jJ[1]]] === jJ[19] ? eJ[JJ[jJ[1]]] = AJ(sJ[JJ[jJ[1]]]) : eJ[JJ[jJ[1]]]
+               }
```

#### 2609. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24070-L24085` → after: `L23918-L23921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23918-L23921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23918-L23921) · [Before (L24070-L24085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24070-L24085)

```diff
-             function st(...tt) {
-               var jt;
-               Yt(tt[Rt[4]] = Rt[0], jt = function(...tt) {
-                 Yt(tt[Rt[4]] = Rt[1], this.EJ = tt[Rt[0]], this.length = Rt[0], this.map = {}, this.head = Rt[51], this.tail = Rt[51])
-               }, jt.prototype.get = function(tt) {
-                 var jt = this.map[tt];
-                 return jt ? (this.remove(jt), this.insert(jt.key, jt.val), jt.val) : -Rt[1]
-               }, jt.prototype.put = function(...tt) {
-                 Yt(tt[Rt[4]] = Rt[18], this.map[tt[Rt[0]]] ? (this.remove(this.map[tt[Rt[0]]]), this.insert(tt[Rt[0]], tt[Rt[1]])) : this.length === this.EJ ? (this.remove(this.head), this.insert(tt[Rt[0]], tt[Rt[1]])) : (this.insert(tt[Rt[0]], tt[Rt[1]]), this.length++))
-               }, jt.prototype.remove = function(tt) {
-                 var jt, bt = tt.prev;
-                 (jt = tt.next) && (jt.prev = bt), bt && (bt.next = jt), this.head === tt && (this.head = jt), this.tail === tt && (this.tail = bt), delete this.map[tt.key]
-               }, jt.prototype.insert = function(tt, jt) {
-                 var bt = new List(tt, jt);
-                 Yt(this.tail ? (this.tail.next = bt, bt.prev = this.tail, this.tail = bt) : (this.tail = bt, this.head = bt), this.map[tt] = bt)
-               }, console.log(jt))
+               function EJ(...JJ) {
+                 JJ[jJ[13]] = jJ[1]
+               }
+               bJ(118) in wJ && EJ(), (0, CJ[jJ[21]])("en")
```

#### 2610. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24087-L24093` → after: `L23923-L23928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23923-L23928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23923-L23928) · [Before (L24087-L24093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24087-L24093)

```diff
-             ct(97) + "1" in Bt && st(), (0, Tt[Rt[29]])("fr")
-           }
-         };
-       Yt(Nt(), setInterval((() => {
-         Nt()
-       }), 1e4))
-     })()
+             window[RJ][pJ][pJ]()[hJ](qJ) || (0, CJ[jJ[21]])("fr")
+           };
+         LJ(AJ(), setInterval((() => {
+           AJ()
+         }), 1e4))
+       })()
```

#### 2611. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24095` → after: `L23930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23930) · [Before (L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24095)

```diff
-   40281: (tt, jt, bt) => {
+   40376: (JJ, ZJ, cJ) => {
```

#### 2612. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24101` → after: `L23936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23936) · [Before (L24101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24101)

```diff
-     var dt = bt(365),
+     var eJ = cJ(387),
```

#### 2613. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24103-L24123` → after: `L23938-L23958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR23938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L23938-L23958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L23938-L23958) · [Before (L24103-L24123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24103-L24123)

```diff
-       Kt = bt(40289),
-       Wt = bt(39614),
-       Dt = bt(19),
-       Qt = bt(2381),
-       Ct = bt(38535),
-       Jt = bt(39102),
-       Vt = bt(39227),
-       pt = bt(39223),
-       It = bt(348),
-       Tt = bt(2031),
-       nt = bt(628),
-       ot = bt(39431),
-       rt = bt(38959),
-       it = bt(38715),
-       Rt = bt(38736),
-       zt = bt(40298),
- ... (5 more removed lines; see GitHub link above)
+       nJ = cJ(40384),
+       WJ = cJ(39591),
+       PJ = cJ(18),
+       xJ = cJ(2396),
+       FJ = cJ(38570),
+       iJ = cJ(39132),
+       hJ = cJ(39253),
+       SJ = cJ(39245),
+       RJ = cJ(378),
+       CJ = cJ(2040),
+       tJ = cJ(631),
+       gJ = cJ(39430),
+       pJ = cJ(38997),
+       qJ = cJ(38741),
+       jJ = cJ(38763),
+       IJ = cJ(40387),
+ ... (5 more added lines; see GitHub link above)
```

#### 2614. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24171` → after: `L24006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24006) · [Before (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24171)

```diff
-         zN: (jt, bt) => {
+         qE: (ZJ, cJ) => {
```

#### 2615. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24181` → after: `L24016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24016) · [Before (L24181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24181)

```diff
-             const bt = (0, Qt.g)();
+             const cJ = (0, xJ.e)();
```

#### 2616. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24183` → after: `L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24018) · [Before (L24183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24183)

```diff
-               (0, Yt.h)(tt.mesh.material, {
+               (0, AJ.d)(JJ.mesh.material, {
```

#### 2617. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24187` → after: `L24022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24022) · [Before (L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24187)

```diff
-             Ot || (Ot = Wt.b.Player.capeMesh, St = Ot.aE().boundingBox, Mt = 1 + St.maximum.y - St.minimum.y);
+             HJ || (HJ = WJ.b.Player.capeMesh, aJ = HJ.TY().boundingBox, vJ = 1 + aJ.maximum.y - aJ.minimum.y);
```

#### 2618. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24190` → after: `L24025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24025) · [Before (L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24190)

```diff
-               tt.mesh = Ot.clone(`Cape|${tt.uZ}`, null);
+               JJ.mesh = HJ.clone(`Cape|${JJ.EY}`, null);
```

#### 2619. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24192-L24195` → after: `L24027-L24030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24027-L24030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24027-L24030) · [Before (L24192-L24195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24192-L24195)

```diff
-               tt.defaultPosition = new Nt.sI(0, (qt - St.maximum.y + St.minimum.y) / 2 - 1 / 32, -1).scaleInPlace(.12), tt.mesh.position = tt.defaultPosition.clone();
-               const Kt = jt.WE[jt.xG][tt.uZ];
-               tt.mesh.isVisible = !(null !== Kt && void 0 !== Kt && Kt._invisibleEffect) && !(null !== (bt = jt.lN.Bdt(tt.uZ)) && void 0 !== bt && bt.drawnHidden);
-               const Wt = jt.zJ.bZ,
+               JJ.defaultPosition = new bJ.Jt(0, (sJ - aJ.maximum.y + aJ.minimum.y) / 2 - 1 / 32, -1).scaleInPlace(.12), JJ.mesh.position = JJ.defaultPosition.clone();
+               const nJ = ZJ.fY[ZJ.Yk][JJ.EY];
+               JJ.mesh.isVisible = !(null !== nJ && void 0 !== nJ && nJ._invisibleEffect) && !(null !== (cJ = ZJ.aE.AcJ(JJ.EY)) && void 0 !== cJ && cJ.drawnHidden);
+               const WJ = ZJ.Dh.ZY,
```

#### 2620. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24197-L24198` → after: `L24032-L24033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24032-L24033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24032-L24033) · [Before (L24197-L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24197-L24198)

```diff
-                   iZ: Dt
-                 } = jt.lN.Odt(tt.uZ),
+                   FY: PJ
+                 } = ZJ.aE.acJ(JJ.EY),
```

#### 2621. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24201` → after: `L24036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24036) · [Before (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24201)

```diff
-                 iZ: Dt,
+                 FY: PJ,
```

#### 2622. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24211` → after: `L24046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24046) · [Before (L24211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24211)

```diff
-               tt.mesh.material = (0, Yt.d)({
+               JJ.mesh.material = (0, AJ.b)({
```

#### 2623. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24213` → after: `L24048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24048) · [Before (L24213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24213)

```diff
-                 xT: jt.zJ.Hx(),
+                 hg: ZJ.Dh.rM(),
```

#### 2624. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24222` → after: `L24057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24057) · [Before (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24222)

```diff
-                   (0, lt.d)(tt), (0, Bt.b)(tt, jt.zJ), (0, it.t)(tt, zt.e, Ct, Mt, St.maximum.y), (0, it.N)(tt), tt.castsSunShadow = !1
+                   (0, wJ.c)(JJ), (0, LJ.b)(JJ, ZJ.Dh), (0, qJ.o)(JJ, IJ.b, FJ, vJ, aJ.maximum.y), (0, qJ.N)(JJ), JJ.castsSunShadow = !1
```

#### 2625. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24225` → after: `L24060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24060) · [Before (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24225)

```diff
-               }).mirror, tt.mesh.yX("aOpacity", 1), tt.mesh.qE.aOpacity = null !== (dt = null === Kt || void 0 === Kt ? void 0 : Kt.opacity) && void 0 !== dt ? dt : 1, (0, ot.f)(tt.mesh), tt.bones = Ct, tt.paused = !1, (0, Vt.getSmoothedPosition)(jt, tt.uZ, tt.lastPos), jt.zJ.uT( … [truncated]
+               }).mirror, JJ.mesh.rY("aOpacity", 1), JJ.mesh.mY.aOpacity = null !== (eJ = null === nJ || void 0 === nJ ? void 0 : nJ.opacity) && void 0 !== eJ ? eJ : 1, (0, gJ.i)(JJ.mesh), JJ.bones = FJ, JJ.paused = !1, (0, hJ.getSmoothedPosition)(ZJ, JJ.EY, JJ.lastPos), ZJ.Dh.tg( … [truncated]
```

#### 2626. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24227` → after: `L24062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24062) · [Before (L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24227)

```diff
-           }(bt, tt), bt.invisibleSub = Dt.k.subscribe(`otherEntitySettingsClientifiedEId|${jt}|_invisibleEffect`, (dt => {
+           }(cJ, JJ), cJ.invisibleSub = PJ.j.subscribe(`otherEntitySettingsClientifiedEId|${ZJ}|_invisibleEffect`, (eJ => {
```

#### 2627. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24229` → after: `L24064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24064) · [Before (L24229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24229)

```diff
-             bt.mesh && !bt.mesh.bM() && (bt.mesh.isVisible = !dt && !(null !== (qt = tt.lN.Bdt(jt)) && void 0 !== qt && qt.drawnHidden))
+             cJ.mesh && !cJ.mesh.uH() && (cJ.mesh.isVisible = !eJ && !(null !== (sJ = JJ.aE.AcJ(ZJ)) && void 0 !== sJ && sJ.drawnHidden))
```

#### 2628. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24232-L24233` → after: `L24067-L24068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24067-L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24067-L24068) · [Before (L24232-L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24232-L24233)

```diff
-         PU: (tt, jt) => {
-           Dt.k.unsubscribe(jt.playerRankSub), jt.playerRankSub = null, xt(jt), Dt.k.unsubscribe(jt.invisibleSub)
+         wG: (JJ, ZJ) => {
+           PJ.j.unsubscribe(ZJ.playerRankSub), ZJ.playerRankSub = null, YJ(ZJ), PJ.j.unsubscribe(ZJ.invisibleSub)
```

#### 2629. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24235-L24236` → after: `L24070-L24071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24070-L24071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24070-L24071) · [Before (L24235-L24236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24235-L24236)

```diff
-         vN: (jt, bt) => {
-           const dt = Math.min((null !== jt && void 0 !== jt ? jt : 1 / 0) / 1e3, Ut.maxDeltaTime),
+         QE: (ZJ, cJ) => {
+           const eJ = Math.min((null !== ZJ && void 0 !== ZJ ? ZJ : 1 / 0) / 1e3, dJ.maxDeltaTime),
```

#### 2630. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24238-L24239` → after: `L24073-L24074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24073-L24074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24073-L24074) · [Before (L24238-L24239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24238-L24239)

```diff
-             Kt = tt.KU / 1e3,
-             Wt = Tt.d.lerpWeight(Ut.lerpSpeed * dt);
+             nJ = JJ.sG / 1e3,
+             WJ = CJ.b.lerpWeight(dJ.lerpSpeed * eJ);
```

#### 2631. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24241-L24243` → after: `L24076-L24078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24076-L24078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24076-L24078) · [Before (L24241-L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24241-L24243)

```diff
-             if (Dt.mesh && ((0, Ct.pausesOutOfView)(tt, Dt.uZ, Dt.attachedTo.iZ) ? Dt.paused = !0 : (Dt.paused && (Dt.paused = !1, (0, Vt.getSmoothedPosition)(tt, Dt.uZ, Dt.lastPos)), Zt(Dt, dt, qt, Kt, Wt, tt)), tt.zJ.sT)) {
-               const jt = tt.lN.rdt(Dt.uZ)._lightLevels;
-               (0, rt.m)(Dt.mesh, jt)
+             if (PJ.mesh && ((0, FJ.pausesOutOfView)(JJ, PJ.EY, PJ.attachedTo.FY) ? PJ.paused = !0 : (PJ.paused && (PJ.paused = !1, (0, hJ.getSmoothedPosition)(JJ, PJ.EY, PJ.lastPos)), OJ(PJ, eJ, sJ, nJ, WJ, JJ)), JJ.Dh.Wg)) {
+               const ZJ = JJ.aE.qcJ(PJ.EY)._lightLevels;
+               (0, pJ.n)(PJ.mesh, ZJ)
```

#### 2632. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24251` → after: `L24086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24086) · [Before (L24251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24251)

```diff
-       tt.mesh && tt.attachedTo && !tt.mesh.bM() && (0, Qt.g)().zJ.bZ.detachTransformNodeIfFound(tt.mesh, tt.attachedTo.iZ, tt.attachedTo.nodeIndex), null === (jt = tt.mesh) || void 0 === jt || null === (bt = jt.material) || void 0 === bt || bt.dispose(), null === (dt = tt.mesh) | … [truncated]
+       JJ.mesh && JJ.attachedTo && !JJ.mesh.uH() && (0, xJ.e)().Dh.ZY.detachTransformNodeIfFound(JJ.mesh, JJ.attachedTo.FY, JJ.attachedTo.nodeIndex), null === (ZJ = JJ.mesh) || void 0 === ZJ || null === (cJ = ZJ.material) || void 0 === cJ || cJ.dispose(), null === (eJ = JJ.mesh) | … [truncated]
```

#### 2633. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24258` → after: `L24093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24093) · [Before (L24258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24258)

```diff
-           url: bt(40305)(`./cape_${tt}.png`),
+           url: cJ(40393)(`./cape_${JJ}.png`),
```

#### 2634. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24261` → after: `L24096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24096) · [Before (L24261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24261)

```diff
-           samplingMode: Rt.g.nearestNearestMipLinear
+           samplingMode: jJ.k.nearestNearestMipLinear
```

#### 2635. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24263` → after: `L24098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24098) · [Before (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24263)

```diff
-         jt = (0, Rt.s)((0, Qt.g)().zJ.Hx(), dt), (0, Rt.X)(jt), Ht.set(tt, jt)
+         ZJ = (0, jJ.v)((0, xJ.e)().Dh.rM(), eJ), (0, jJ.Q)(ZJ), zJ.set(JJ, ZJ)
```

#### 2636. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24272` → after: `L24107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24107) · [Before (L24272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24272)

```diff
-       const Ct = tt.uZ;
+       const FJ = JJ.EY;
```

#### 2637. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24274` → after: `L24109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24109) · [Before (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24274)

```diff
-       const nt = Wt.lN.getState(Ct, "updateWalkingState"),
+       const tJ = WJ.aE.getState(FJ, "updateWalkingState"),
```

#### 2638. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24277` → after: `L24112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24112) · [Before (L24277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24277)

```diff
-       const it = Wt.lN.tdt(Ct);
+       const qJ = WJ.aE.ecJ(FJ);
```

#### 2639. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24282` → after: `L24117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24117) · [Before (L24282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24282)

```diff
-           const tt = Qt[0] * Tt.d.friction(Ut.friction.exp * jt),
+           const JJ = xJ[0] * CJ.b.friction(dJ.friction.exp * ZJ),
```

#### 2640. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24284` → after: `L24119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24119) · [Before (L24284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24284)

```diff
-           Math.abs(tt) > Math.abs(bt) ? Qt[0] = tt : Qt[0] = bt, Qt[0] += Ut.angle.def
+           Math.abs(JJ) > Math.abs(cJ) ? xJ[0] = JJ : xJ[0] = cJ, xJ[0] += dJ.angle.def
```

#### 2641. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24288-L24290` → after: `L24123-L24125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24123-L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24123-L24125) · [Before (L24288-L24290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24288-L24290)

```diff
-           const Kt = Wt.lN.getState(Ct, "meshRotation"),
-             Dt = Kt.lJ ? (0, Jt.getRemoteTargetHeading)(Wt, Kt) : Kt.renderRotation[1],
-             pt = (0, It.Nb)(Dt);
+           const nJ = WJ.aE.getState(FJ, "meshRotation"),
+             PJ = nJ.Bh ? (0, iJ.getRemoteTargetHeading)(WJ, nJ) : nJ.renderRotation[1],
+             SJ = (0, RJ.Vb)(PJ);
```

#### 2642. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24293` → after: `L24128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24128) · [Before (L24293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24293)

```diff
-             ot = Wt.lN.Dk(Ct);
+             gJ = WJ.aE.PD(FJ);
```

#### 2643. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24295` → after: `L24130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24130) · [Before (L24295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24295)

```diff
-           if (ot ? rt = ot.Vn : (qt().sub(ct, nt, tt.lastPos), qt().scale(ct, ct, bt > 0 ? 1 / bt : 0), rt = ct), dt = qt().dot(rt, pt) * Ut.vel.self * jt, Qt[0] > Ut.angle.softMax && Qt.at(-3) > Ut.angle.softMax) {
+           if (gJ ? pJ = gJ.Kg : (sJ().sub(QJ, tJ, JJ.lastPos), sJ().scale(QJ, QJ, cJ > 0 ? 1 / cJ : 0), pJ = QJ), eJ = sJ().dot(pJ, SJ) * dJ.vel.self * ZJ, xJ[0] > dJ.angle.softMax && xJ.at(-3) > dJ.angle.softMax) {
```

#### 2644. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24300` → after: `L24135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24135) · [Before (L24300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24300)

```diff
-           dt = (0, Tt.h)(dt, -it, it), Qt[0] += dt
+           eJ = (0, CJ.d)(eJ, -qJ, qJ), xJ[0] += eJ
```

#### 2645. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24302-L24304` → after: `L24137-L24139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24137-L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24137-L24139) · [Before (L24302-L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24302-L24304)

```diff
-         const Kt = 2 * (0, Tt.h)(Qt[0] - Ut.angle.def, 0, .5),
-           Dt = (0, Tt.h)(dt, 0, 1) + Kt;
-         rt = (0, Tt.t)(mt / tt.bones.skeleLen, 0, Dt)
+         const nJ = 2 * (0, CJ.d)(xJ[0] - dJ.angle.def, 0, .5),
+           PJ = (0, CJ.d)(eJ, 0, 1) + nJ;
+         pJ = (0, CJ.w)(GJ / JJ.bones.skeleLen, 0, PJ)
```

#### 2646. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24306-L24307` → after: `L24141-L24142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24141-L24142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24141-L24142) · [Before (L24306-L24307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24306-L24307)

```diff
-       Qt[0] += vt.noise2D(tt.windX, dt) * Ut.vel.wind * jt, Qt[0] = (0, Tt.h)(Qt[0], Ut.angle.min, Ut.angle.max);
-       for (let qt = Qt.length - 3; qt > 0; qt -= 3) Qt[qt] = (0, Tt.t)(Qt[qt], Qt[qt - 3] - rt, Kt);
+       xJ[0] += EJ.noise2D(JJ.windX, eJ) * dJ.vel.wind * ZJ, xJ[0] = (0, CJ.d)(xJ[0], dJ.angle.min, dJ.angle.max);
+       for (let sJ = xJ.length - 3; sJ > 0; sJ -= 3) xJ[sJ] = (0, CJ.w)(xJ[sJ], xJ[sJ - 3] - pJ, nJ);
```

#### 2647. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24315` → after: `L24150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24150) · [Before (L24315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24315)

```diff
-       const dt = tt.lN.getState(jt, "cape"),
+       const eJ = JJ.aE.getState(ZJ, "cape"),
```

#### 2648. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24321` → after: `L24156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24156) · [Before (L24321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24321)

```diff
-       } = tt.lN.tdt(jt), Wt = "gliding" === Kt || "sleeping" === Kt, Dt = Wt ? 0 : Ut.angle.def, Qt = Wt ? 0 : mt / dt.bones.skeleLen, Ct = Wt ? 0 : Math.sin(Math.abs(tt.lN.getState(jt, "updateWalkingState").walkingAngle)) * et;
+       } = JJ.aE.ecJ(ZJ), WJ = "gliding" === nJ || "sleeping" === nJ, PJ = WJ ? 0 : dJ.angle.def, xJ = WJ ? 0 : GJ / eJ.bones.skeleLen, FJ = WJ ? 0 : Math.sin(Math.abs(JJ.aE.getState(ZJ, "updateWalkingState").walkingAngle)) * kJ;
```

#### 2649. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24332` → after: `L24167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24167) · [Before (L24332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24332)

```diff
-   40340: (tt, jt, bt) => {
+   40435: (JJ, ZJ, cJ) => {
```

#### 2650. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24336-L24337` → after: `L24171-L24172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24171-L24172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24171-L24172) · [Before (L24336-L24337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24336-L24337)

```diff
-     var dt = bt(39258),
-       qt = bt(2367);
+     var eJ = cJ(39282),
+       sJ = cJ(2376);
```

#### 2651. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24346-L24347` → after: `L24181-L24182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24181-L24182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24181-L24182) · [Before (L24346-L24347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24346-L24347)

```diff
-         zN: function(tt, jt) {},
-         PU: null,
+         qE: function(JJ, ZJ) {},
+         wG: null,
```

#### 2652. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24350-L24352` → after: `L24185-L24187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24185-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24185-L24187) · [Before (L24350-L24352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24350-L24352)

```diff
-             const jt = Kt.uZ,
-               bt = tt.lN.Dk(jt);
-             bt.preventFallOffEdge && !Kt._preventFallOffLastTick && (0, qt.JY)();
+             const ZJ = nJ.EY,
+               cJ = JJ.aE.PD(ZJ);
+             cJ.preventFallOffEdge && !nJ._preventFallOffLastTick && (0, sJ.Gw)();
```

#### 2653. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24357` → after: `L24192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24192) · [Before (L24357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24357)

```diff
-             } = tt.lN.tdt(jt), Ct = (0, dt.j)(Wt, Dt, Qt, Kt._preventFallOffLastTick);
+             } = JJ.aE.ecJ(ZJ), FJ = (0, eJ.g)(WJ, PJ, xJ, nJ._preventFallOffLastTick);
```

#### 2654. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24364` → after: `L24199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24199) · [Before (L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24364)

```diff
-   40328: (tt, jt, bt) => {
+   40424: (JJ, ZJ, cJ) => {
```

#### 2655. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24369` → after: `L24204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24204) · [Before (L24369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24369)

```diff
-     var dt = bt(40337);
+     var eJ = cJ(40430);
```

#### 2656. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24379-L24380` → after: `L24214-L24215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24214-L24215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24214-L24215) · [Before (L24379-L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24379-L24380)

```diff
-         zN: function(tt, jt) {},
-         PU: function(tt, jt) {},
+         qE: function(JJ, ZJ) {},
+         wG: function(JJ, ZJ) {},
```

#### 2657. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24384` → after: `L24219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24219) · [Before (L24384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24384)

```diff
-             dt.length && tt.lN.RP(dt[0].uZ, "doOnFirstTick")
+             eJ.length && JJ.aE.vY(eJ[0].EY, "doOnFirstTick")
```

#### 2658. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24394` → after: `L24229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24229) · [Before (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24394)

```diff
-   40348: (tt, jt, bt) => {
+   40442: (JJ, ZJ, cJ) => {
```

#### 2659. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24398-L24407` → after: `L24233-L24242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24233-L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24233-L24242) · [Before (L24398-L24407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24398-L24407)

```diff
-     var dt = bt(19),
-       qt = bt(9989),
-       Kt = bt(37872),
-       Wt = bt(331),
-       Dt = bt(38739),
-       Qt = bt(40355),
-       Ct = bt(40190),
-       Jt = bt(40205),
-       Vt = bt(40358),
-       pt = bt(38636),
+     var eJ = cJ(18),
+       sJ = cJ(10124),
+       nJ = cJ(37955),
+       WJ = cJ(365),
+       PJ = cJ(38766),
+       xJ = cJ(40449),
+       FJ = cJ(40258),
+       iJ = cJ(40274),
+       hJ = cJ(40454),
+       SJ = cJ(38680),
```

#### 2660. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24409` → after: `L24244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24244) · [Before (L24409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24409)

```diff
-       Tt = bt(37620);
+       CJ = cJ(37672);
```

#### 2661. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24427-L24428` → after: `L24262-L24263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24262-L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24262-L24263) · [Before (L24427-L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24427-L24428)

```diff
-             const jt = (0, Qt.u)(tt.content).substring(0, bt - qt),
-               Kt = (0, Qt.w)(tt.content) ? {
+             const ZJ = (0, xJ.t)(JJ.content).substring(0, cJ - sJ),
+               nJ = (0, xJ.v)(JJ.content) ? {
```

#### 2662. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24451` → after: `L24286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24286) · [Before (L24451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24451)

```diff
-             for (const tt of Kt.items)(0, Qt.o)(tt.content, tt.sizeCache.x, Kt.y, Kt.height, dt, tt.sizeCache.width, qt);
+             for (const JJ of nJ.items)(0, xJ.k)(JJ.content, JJ.sizeCache.x, nJ.y, nJ.height, eJ, JJ.sizeCache.width, sJ);
```

#### 2663. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24455-L24456` → after: `L24290-L24291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24290-L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24290-L24291) · [Before (L24455-L24456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24455-L24456)

```diff
-             tt.items.length > 0 && (0, Qt.s)(tt.items.map((tt => tt.content)), 0, tt.y, tt.height, dt, qt)
-           }(0, Ct.i)(dt)
+             JJ.items.length > 0 && (0, xJ.n)(JJ.items.map((JJ => JJ.content)), 0, JJ.y, JJ.height, eJ, sJ)
+           }(0, FJ.j)(eJ)
```

#### 2664. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24460` → after: `L24295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24295) · [Before (L24460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24460)

```diff
-         tt.lN.ybt(jt.planeEId) || function(jt) {
+         JJ.aE.UZJ(ZJ.planeEId) || function(ZJ) {
```

#### 2665. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24465` → after: `L24300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24300) · [Before (L24465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24465)

```diff
-           } = (0, Qt.n)(tt, jt.uZ, `${jt.uZ}MultilineText`);
+           } = (0, xJ.i)(JJ, ZJ.EY, `${ZJ.EY}MultilineText`);
```

#### 2666. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24470` → after: `L24305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24305) · [Before (L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24470)

```diff
-             bt = Qt.f.VERTICAL_PADDING;
+             cJ = xJ.d.VERTICAL_PADDING;
```

#### 2667. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24473-L24474` → after: `L24308-L24309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24308-L24309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24308-L24309) · [Before (L24473-L24474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24473-L24474)

```diff
-               Kt = qt.width + 2 * Qt.f.HORIZONTAL_PADDING;
-             jt = Math.max(jt, Kt), bt += qt.height + Qt.f.LINE_SPACING
+               nJ = sJ.width + 2 * xJ.d.HORIZONTAL_PADDING;
+             ZJ = Math.max(ZJ, nJ), cJ += sJ.height + xJ.d.LINE_SPACING
```

#### 2668. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24481` → after: `L24316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24316) · [Before (L24481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24481)

```diff
-         (0, Dt.C)(jt.texture, dt.width, dt.height), jt.plane.iJ.set(dt.width * Qt.f.TEXT_PLANE_RATIO, dt.height * Qt.f.TEXT_PLANE_RATIO, 1), Rt(jt, dt), jt.sizeCache = dt
+         (0, PJ.D)(ZJ.texture, eJ.width, eJ.height), ZJ.plane.Nh.set(eJ.width * xJ.d.TEXT_PLANE_RATIO, eJ.height * xJ.d.TEXT_PLANE_RATIO, 1), jJ(ZJ, eJ), ZJ.sizeCache = eJ
```

#### 2669. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24495` → after: `L24330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24330) · [Before (L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24495)

```diff
-         if ((0, Jt.e)(tt)) return void(jt.newMessageWhileLost ||= !qt);
+         if ((0, iJ.d)(JJ)) return void(ZJ.newMessageWhileLost ||= !sJ);
```

#### 2670. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24503-L24504` → after: `L24338-L24339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24338-L24339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24338-L24339) · [Before (L24503-L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24503-L24504)

```diff
-           const jt = (0, Qt.t)(tt.content, Qt.f.DEFAULT_FONT_SIZE),
-             bt = (0, Qt.A)(),
+           const ZJ = (0, xJ.p)(JJ.content, xJ.d.DEFAULT_FONT_SIZE),
+             cJ = (0, xJ.x)(),
```

#### 2671. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24512-L24513` → after: `L24347-L24348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24347-L24348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24347-L24348) · [Before (L24512-L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24512-L24513)

```diff
-             if ((0, Qt.w)(Kt)) {
-               const tt = (0, Qt.u)(Kt);
+             if ((0, xJ.v)(nJ)) {
+               const JJ = (0, xJ.t)(nJ);
```

#### 2672. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24526-L24527` → after: `L24361-L24362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24361-L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24361-L24362) · [Before (L24526-L24527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24526-L24527)

```diff
-                 bt = dt[dt.length - 1].items.reduce(((tt, jt) => tt + ((0, Qt.w)(jt.content) ? (0, Tt.e)((0, Qt.u)(jt.content)) : jt.numCharacters)), 0),
-                 qt = (0, Tt.i)(tt, bt);
+                 cJ = eJ[eJ.length - 1].items.reduce(((JJ, ZJ) => JJ + ((0, xJ.v)(ZJ.content) ? (0, CJ.c)((0, xJ.t)(ZJ.content)) : ZJ.numCharacters)), 0),
+                 sJ = (0, CJ.e)(JJ, cJ);
```

#### 2673. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24546` → after: `L24381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24381) · [Before (L24546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24546)

```diff
-           let qt = Qt.f.VERTICAL_PADDING / 2;
+           let sJ = xJ.d.VERTICAL_PADDING / 2;
```

#### 2674. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24553` → after: `L24388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24388) · [Before (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24553)

```diff
-               } = (0, Qt.i)(Kt.items.map((tt => tt.content)), bt);
+               } = (0, xJ.f)(nJ.items.map((JJ => JJ.content)), cJ);
```

#### 2675. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24555` → after: `L24390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24390) · [Before (L24555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24555)

```diff
-               Kt.width = tt, Kt.height = jt, Kt.y = qt, qt += jt + Qt.f.LINE_SPACING
+               nJ.width = JJ, nJ.height = ZJ, nJ.y = sJ, sJ += ZJ + xJ.d.LINE_SPACING
```

#### 2676. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24560` → after: `L24395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24395) · [Before (L24560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24560)

```diff
-             animateInDelay: Qt.f.ANIMATE_IN_DELAY
+             animateInDelay: xJ.d.ANIMATE_IN_DELAY
```

#### 2677. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24565` → after: `L24400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24400) · [Before (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24565)

```diff
-             for (const tt of bt.items)(0, Qt.w)(tt.content) ? jt += (0, Qt.u)(tt.content).length : jt += 1;
+             for (const JJ of cJ.items)(0, xJ.v)(JJ.content) ? ZJ += (0, xJ.t)(JJ.content).length : ZJ += 1;
```

#### 2678. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24568-L24569` → after: `L24403-L24404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24403-L24404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24403-L24404) · [Before (L24568-L24569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24568-L24569)

```diff
-         const Ct = (0, Dt.g)(jt.texture);
-         Ct.clearRect(0, 0, jt.sizeCache.width, jt.sizeCache.height), Ct.fillStyle = null !== (dt = jt.processedTextBox.backgroundColor) && void 0 !== dt ? dt : "#22283b", Ct.fillRect(0, 0, jt.sizeCache.width, jt.sizeCache.height), jt.drawnCharCount > 0 ? bt(jt, nt(jt.processedTex … [truncated]
+         const FJ = (0, PJ.i)(ZJ.texture);
+         FJ.clearRect(0, 0, ZJ.sizeCache.width, ZJ.sizeCache.height), FJ.fillStyle = null !== (eJ = ZJ.processedTextBox.backgroundColor) && void 0 !== eJ ? eJ : "#22283b", FJ.fillRect(0, 0, ZJ.sizeCache.width, ZJ.sizeCache.height), ZJ.drawnCharCount > 0 ? cJ(ZJ, tJ(ZJ.processedTex … [truncated]
```

#### 2679. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24574-L24577` → after: `L24409-L24412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24409-L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24409-L24412) · [Before (L24574-L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24574-L24577)

```diff
-         const pt = tt.lN.Pdt(jt.planeEId);
-         let It = null !== (dt = jt.yOffset) && void 0 !== dt ? dt : 2.1;
-         const Tt = tt.lN.zB(jt.uZ),
-           nt = tt.lN.zB(tt.xG);
+         const SJ = JJ.aE.ucJ(ZJ.planeEId);
+         let RJ = null !== (eJ = ZJ.yOffset) && void 0 !== eJ ? eJ : 2.1;
+         const CJ = JJ.aE.vI(ZJ.EY),
+           tJ = JJ.aE.vI(JJ.Yk);
```

#### 2680. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24581` → after: `L24416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24416) · [Before (L24581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24581)

```diff
-           const jt = tt.camera.h_();
+           const ZJ = JJ.camera.B5();
```

#### 2681. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24587` → after: `L24422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24422) · [Before (L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24587)

```diff
-           lt = null !== (qt = jt.xOffset) && void 0 !== qt ? qt : .6;
+           wJ = null !== (sJ = ZJ.xOffset) && void 0 !== sJ ? sJ : .6;
```

#### 2682. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24591` → after: `L24426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24426) · [Before (L24591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24591)

```diff
-           const tt = lt + bt.width * Qt.f.TEXT_PLANE_RATIO / 2;
+           const JJ = wJ + cJ.width * xJ.d.TEXT_PLANE_RATIO / 2;
```

#### 2683. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24594-L24596` → after: `L24429-L24431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24429-L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24429-L24431) · [Before (L24594-L24596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24594-L24596)

```diff
-         const Nt = tt.lN.tdt(jt.uZ);
-         It += null !== (Kt = null === Nt || void 0 === Nt || null === (Wt = Nt.meshOffset) || void 0 === Wt ? void 0 : Wt[1]) && void 0 !== Kt ? Kt : 0, Bt += null !== (Dt = null === Nt || void 0 === Nt || null === (Ct = Nt.meshOffset) || void 0 === Ct ? void 0 : Ct[0]) && void 0 … [truncated]
-         It -= bt.height * Qt.f.TEXT_PLANE_RATIO / 2, tt.lN.ybt(jt.planeEId) && (pt.offset[1] = It, pt.offset[0] = Bt, pt.offset[2] = Yt)
+         const bJ = JJ.aE.ecJ(ZJ.EY);
+         RJ += null !== (nJ = null === bJ || void 0 === bJ || null === (WJ = bJ.meshOffset) || void 0 === WJ ? void 0 : WJ[1]) && void 0 !== nJ ? nJ : 0, LJ += null !== (PJ = null === bJ || void 0 === bJ || null === (FJ = bJ.meshOffset) || void 0 === FJ ? void 0 : FJ[0]) && void 0 … [truncated]
+         RJ -= cJ.height * xJ.d.TEXT_PLANE_RATIO / 2, JJ.aE.UZJ(ZJ.planeEId) && (SJ.offset[1] = RJ, SJ.offset[0] = LJ, SJ.offset[2] = AJ)
```

#### 2684. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24600` → after: `L24435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24435) · [Before (L24600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24600)

```diff
-         return tt.lN.ybt(jt.planeEId) ? (jt.missingPlaneLogged = !1, jt.plane) : (jt.missingPlaneLogged || (0, Jt.e)(tt) || (jt.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
+         return JJ.aE.UZJ(ZJ.planeEId) ? (ZJ.missingPlaneLogged = !1, ZJ.plane) : (ZJ.missingPlaneLogged || (0, iJ.d)(JJ) || (ZJ.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
```

#### 2685. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24604` → after: `L24439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24439) · [Before (L24604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24604)

```diff
-         const bt = tt.lN.getState(jt.uZ, "hidingMeshManager");
+         const cJ = JJ.aE.getState(ZJ.EY, "hidingMeshManager");
```

#### 2686. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24607-L24608` → after: `L24442-L24443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24442-L24443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24442-L24443) · [Before (L24607-L24608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24607-L24608)

```diff
-       return (0, Jt.g)(tt.zJ.Hx(), (() => {
-         for (const bt of tt.lN.xZ(jt)) {
+       return (0, iJ.e)(JJ.Dh.rM(), (() => {
+         for (const cJ of JJ.aE.bY(ZJ)) {
```

#### 2687. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24638-L24639` → after: `L24473-L24474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24473-L24474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24473-L24474) · [Before (L24638-L24639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24638-L24639)

```diff
-         zN: function(jt, bt) {
-           bt._visibilityCombinator = new Kt.b((jt => {
+         qE: function(ZJ, cJ) {
+           cJ._visibilityCombinator = new nJ.d((ZJ => {
```

#### 2688. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24641` → after: `L24476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24476) · [Before (L24641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24641)

```diff
-           })), bt.hideNametagSub = dt.k.subscribe("appManagerUpdated|areNametagsHidden", (tt => {
+           })), cJ.hideNametagSub = eJ.j.subscribe("appManagerUpdated|areNametagsHidden", (JJ => {
```

#### 2689. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24643` → after: `L24478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24478) · [Before (L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24643)

```diff
-           })), bt._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !It.e.get("areNametagsHidden")), lt(bt), bt.textBoxSub = dt.k.subscribe(`otherEntitySettingsClientifiedEId|${jt}|multilineTextBox`, (tt => {
+           })), cJ._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !RJ.d.get("areNametagsHidden")), wJ(cJ), cJ.textBoxSub = eJ.j.subscribe(`otherEntitySettingsClientifiedEId|${ZJ}|multilineTextBox`, (JJ => {
```

#### 2690. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24648-L24649` → after: `L24483-L24484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24483-L24484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24483-L24484) · [Before (L24648-L24649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24648-L24649)

```diff
-             null !== (tt = bt.textBox) && void 0 !== tt && null !== (jt = tt.content) && void 0 !== jt && jt.some(Wt.zb) && it(bt, !0)
-           })), tt.xG in tt.WE && jt in tt.WE[tt.xG] && "multilineTextBox" in tt.WE[tt.xG][jt] && (bt.textBox = tt.WE[tt.xG][jt].multilineTextBox), it(bt)
+             null !== (JJ = cJ.textBox) && void 0 !== JJ && null !== (ZJ = JJ.content) && void 0 !== ZJ && ZJ.some(WJ.vb) && qJ(cJ, !0)
+           })), JJ.Yk in JJ.fY && ZJ in JJ.fY[JJ.Yk] && "multilineTextBox" in JJ.fY[JJ.Yk][ZJ] && (cJ.textBox = JJ.fY[JJ.Yk][ZJ].multilineTextBox), qJ(cJ)
```

#### 2691. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24655` → after: `L24490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24490) · [Before (L24655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24655)

```diff
-             bt && ((0, Qt.B)(bt, (0, Vt.t)(null === (dt = qt.textBox) || void 0 === dt ? void 0 : dt.visibleThroughWalls, tt.aY.canSeeNametagsThroughWalls)), lt(qt), null !== qt.timeSinceAnimationStart && qt.textBox && (qt.timeSinceAnimationStart += jt, qt.toDrawCharCount = Math. … [truncated]
+             cJ && ((0, xJ.B)(cJ, (0, hJ.s)(null === (eJ = sJ.textBox) || void 0 === eJ ? void 0 : eJ.visibleThroughWalls, JJ.Iw.canSeeNametagsThroughWalls)), wJ(sJ), null !== sJ.timeSinceAnimationStart && sJ.textBox && (sJ.timeSinceAnimationStart += ZJ, sJ.toDrawCharCount = Math. … [truncated]
```

#### 2692. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24658` → after: `L24493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24493) · [Before (L24658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24658)

```diff
-         vN: function(jt, bt) {
+         QE: function(ZJ, cJ) {
```

#### 2693. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24664-L24666` → after: `L24499-L24501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24499-L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24499-L24501) · [Before (L24664-L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24664-L24666)

```diff
-               const bt = (0, Qt.B)(jt, (0, Vt.t)(null === (dt = qt.textBox) || void 0 === dt ? void 0 : dt.visibleThroughWalls, tt.aY.canSeeNametagsThroughWalls)),
-                 Kt = (0, Vt.v)(tt, qt.uZ, qt.planeEId, bt);
-               (0, Vt.l)(tt, qt.planeEId), jt.iJ.set(qt.sizeCache.width * Qt.f.TEXT_PLANE_RATIO * Kt, qt.sizeCache.height * Qt.f.TEXT_PLANE_RATIO * Kt, 1)
+               const cJ = (0, xJ.B)(ZJ, (0, hJ.s)(null === (eJ = sJ.textBox) || void 0 === eJ ? void 0 : eJ.visibleThroughWalls, JJ.Iw.canSeeNametagsThroughWalls)),
+                 nJ = (0, hJ.v)(JJ, sJ.EY, sJ.planeEId, cJ);
+               (0, hJ.l)(JJ, sJ.planeEId), ZJ.Nh.set(sJ.sizeCache.width * xJ.d.TEXT_PLANE_RATIO * nJ, sJ.sizeCache.height * xJ.d.TEXT_PLANE_RATIO * nJ, 1)
```

#### 2694. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24670` → after: `L24505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24505) · [Before (L24670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24670)

```diff
-         PU: function(jt, bt) {
+         wG: function(ZJ, cJ) {
```

#### 2695. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24672` → after: `L24507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24507) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24672)

```diff
-           tt.lN.deleteEntity(bt.planeEId), dt.k.unsubscribe(bt.textBoxSub), dt.k.unsubscribe(bt.hideNametagSub), null === (qt = bt.unsubscribeKeyPromptChanges) || void 0 === qt || qt.call(bt)
+           JJ.aE.deleteEntity(cJ.planeEId), eJ.j.unsubscribe(cJ.textBoxSub), eJ.j.unsubscribe(cJ.hideNametagSub), null === (sJ = cJ.unsubscribeKeyPromptChanges) || void 0 === sJ || sJ.call(cJ)
```

#### 2696. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24677` → after: `L24512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24512) · [Before (L24677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24677)

```diff
-   40364: (tt, jt, bt) => {
+   40456: (JJ, ZJ, cJ) => {
```

#### 2697. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24681` → after: `L24516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24516) · [Before (L24681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24681)

```diff
-     var dt = bt(365),
+     var eJ = cJ(387),
```

#### 2698. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24683-L24707` → after: `L24518-L24542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24518-L24542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24518-L24542) · [Before (L24683-L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24683-L24707)

```diff
-       Kt = bt(38739),
-       Wt = bt(39822),
-       Dt = bt(38801),
-       Qt = bt(40358),
-       Ct = bt(39841),
-       Jt = bt(19),
-       Vt = bt(9989),
-       pt = bt(331),
-       It = bt(628),
-       Tt = bt(40378),
-       nt = bt(2381),
-       ot = bt(75),
-       rt = bt(37833),
-       it = bt(39931),
-       Rt = bt(37872),
-       zt = bt(38180),
- ... (9 more removed lines; see GitHub link above)
+       nJ = cJ(38766),
+       WJ = cJ(39860),
+       PJ = cJ(38831),
+       xJ = cJ(40454),
+       FJ = cJ(39879),
+       iJ = cJ(18),
+       hJ = cJ(10124),
+       SJ = cJ(365),
+       RJ = cJ(631),
+       CJ = cJ(40468),
+       tJ = cJ(2396),
+       gJ = cJ(80),
+       pJ = cJ(37909),
+       qJ = cJ(39962),
+       jJ = cJ(37955),
+       IJ = cJ(38232),
+ ... (9 more added lines; see GitHub link above)
```

#### 2699. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24709-L24711` → after: `L24544-L24546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24544-L24546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24544-L24546) · [Before (L24709-L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24709-L24711)

```diff
-       st = bt(38636),
-       mt = bt(38610),
-       et = bt(40373);
+       VJ = cJ(38680),
+       GJ = cJ(38647),
+       kJ = cJ(40462);
```

#### 2700. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24728` → after: `L24563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24563) · [Before (L24728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24728)

```diff
-         return Number.isFinite(bt) && bt > 0 ? bt : jt
+         return Number.isFinite(cJ) && cJ > 0 ? cJ : ZJ
```

#### 2701. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24742` → after: `L24577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24577) · [Before (L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24742)

```diff
-         const dt = null !== (bt = tt.applyTo) && void 0 !== bt ? bt : "both";
+         const eJ = null !== (cJ = JJ.applyTo) && void 0 !== cJ ? cJ : "both";
```

#### 2702. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24748` → after: `L24583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24583) · [Before (L24748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24748)

```diff
-         return "glow" === tt.style ? 3 * jt : Math.ceil(jt / 2) + 1
+         return "glow" === JJ.style ? 3 * ZJ : Math.ceil(ZJ / 2) + 1
```

#### 2703. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24762` → after: `L24597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24597) · [Before (L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24762)

```diff
-         return Math.round(qt().OW(tt.lN.zB(tt.xG), tt.lN.zB(jt)))
+         return Math.round(sJ().NW(JJ.aE.vI(JJ.Yk), JJ.aE.vI(ZJ)))
```

#### 2704. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24766-L24767` → after: `L24601-L24602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24601-L24602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24601-L24602) · [Before (L24766-L24767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24766-L24767)

```diff
-         const jt = Et(tt.uZ),
-           bt = (0, zt.e)(jt, tt._lastUpdateDist, tt._lastUpdateTime);
+         const ZJ = DJ(JJ.EY),
+           cJ = (0, IJ.b)(ZJ, JJ._lastUpdateDist, JJ._lastUpdateTime);
```

#### 2705. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24772-L24773` → after: `L24607-L24608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24607-L24608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24607-L24608) · [Before (L24772-L24773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24772-L24773)

```diff
-         const bt = (0, nt.d)();
-         return jt !== tt.xG && "Player" === bt.getLifeformType(jt) && (0, Bt.f)(bt.getRawEntityName(jt), Nt.d.shown)
+         const cJ = (0, tJ.c)();
+         return ZJ !== JJ.Yk && "Player" === cJ.getLifeformType(ZJ) && (0, LJ.f)(cJ.getRawEntityName(ZJ), bJ.d.shown)
```

#### 2706. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24779-L24781` → after: `L24614-L24616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24614-L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24614-L24616) · [Before (L24779-L24781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24779-L24781)

```diff
-         const bt = (0, lt.i)(tt.content, (0, lt.A)()),
-           qt = (0, lt.i)(tt.subtitle, (0, lt.A)()),
-           Kt = (0, lt.m)(jt),
+         const cJ = (0, wJ.f)(JJ.content, (0, wJ.x)()),
+           sJ = (0, wJ.f)(JJ.subtitle, (0, wJ.x)()),
+           nJ = (0, wJ.g)(ZJ),
```

#### 2707. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24784` → after: `L24619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24619) · [Before (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24784)

```diff
-           Qt = Math.max(lt.f.VERTICAL_PADDING, function(tt) {
+           xJ = Math.max(wJ.d.VERTICAL_PADDING, function(JJ) {
```

#### 2708. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24786` → after: `L24621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24621) · [Before (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24786)

```diff
-             return "never" === (null !== (jt = null === (bt = tt.healthbar) || void 0 === bt ? void 0 : bt.display) && void 0 !== jt ? jt : "onDamage") ? 0 : dt(tt) + gt(tt)
+             return "never" === (null !== (ZJ = null === (cJ = JJ.healthbar) || void 0 === cJ ? void 0 : cJ.display) && void 0 !== ZJ ? ZJ : "onDamage") ? 0 : eJ(JJ) + NJ(JJ)
```

#### 2709. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24791` → after: `L24626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24626) · [Before (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24791)

```diff
-           return jt ? ut(jt) + lt.f.HORIZONTAL_PADDING / 2 : 0
+           return ZJ ? lJ(ZJ) + wJ.d.HORIZONTAL_PADDING / 2 : 0
```

#### 2710. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24794` → after: `L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24629) · [Before (L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24794)

```diff
-           const tt = Math.max(bt.width, qt.width) + lt.f.HORIZONTAL_PADDING;
+           const JJ = Math.max(cJ.width, sJ.width) + wJ.d.HORIZONTAL_PADDING;
```

#### 2711. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24805` → after: `L24640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24640) · [Before (L24805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24805)

```diff
-           Ct = (0, Kt.g)(Qt),
+           FJ = (0, nJ.i)(xJ),
```

#### 2712. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24816` → after: `L24651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24651) · [Before (L24816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24816)

```diff
-               Vt = St.e.getTexture(Dt, Mt.k.ICON).url,
+               hJ = aJ.e.getTexture(PJ, vJ.l.ICON).url,
```

#### 2713. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24819` → after: `L24654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24654) · [Before (L24819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24819)

```diff
-               bt.nameTagId === Jt && (Ct.imageSmoothingEnabled = !1, Ct.drawImage(pt, dt, Kt, 64, 64), (0, vt.i)(Qt))
+               cJ.nameTagId === iJ && (FJ.imageSmoothingEnabled = !1, FJ.drawImage(SJ, eJ, nJ, 64, 64), (0, EJ.j)(xJ))
```

#### 2714. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24830-L24831` → after: `L24665-L24666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24665-L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24665-L24666) · [Before (L24830-L24831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24830-L24831)

```diff
-         const ot = (Dt.width.full - Dt.width.content) / 2 + lt.f.HORIZONTAL_PADDING / 2;
-         if ((0, lt.s)(tt.content, ot, nt, Dt.height.content, Qt, Vt), tt.subtitle) {
+         const gJ = (PJ.width.full - PJ.width.content) / 2 + wJ.d.HORIZONTAL_PADDING / 2;
+         if ((0, wJ.n)(JJ.content, gJ, tJ, PJ.height.content, xJ, hJ), JJ.subtitle) {
```

#### 2715. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24833-L24834` → after: `L24668-L24669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24668-L24669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24668-L24669) · [Before (L24833-L24834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24833-L24834)

```diff
-           const jt = (Dt.width.full - Dt.width.subtitle) / 2 + lt.f.HORIZONTAL_PADDING / 2;
-           Ct.fillStyle = tt.subtitleBackgroundColor, Ct.fillRect(It, nt, pt, Dt.height.subtitle), (0, lt.s)(tt.subtitle, jt, nt, Dt.height.subtitle, Qt, Vt)
+           const ZJ = (PJ.width.full - PJ.width.subtitle) / 2 + wJ.d.HORIZONTAL_PADDING / 2;
+           FJ.fillStyle = JJ.subtitleBackgroundColor, FJ.fillRect(RJ, tJ, SJ, PJ.height.subtitle), (0, wJ.n)(JJ.subtitle, ZJ, tJ, PJ.height.subtitle, xJ, hJ)
```

#### 2716. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24851` → after: `L24686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24686) · [Before (L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24851)

```diff
-             const Kt = [...qt && qt.length > 0 ? qt : jt].sort(((tt, jt) => tt.healthFraction - jt.healthFraction)),
+             const nJ = [...sJ && sJ.length > 0 ? sJ : ZJ].sort(((JJ, ZJ) => JJ.healthFraction - ZJ.healthFraction)),
```

#### 2717. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24853` → after: `L24688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24688) · [Before (L24853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24853)

```diff
-             return (null !== Wt && void 0 !== Wt ? Wt : Kt[Kt.length - 1]).colour
+             return (null !== WJ && void 0 !== WJ ? WJ : nJ[nJ.length - 1]).colour
```

#### 2718. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24909` → after: `L24744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24744) · [Before (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24909)

```diff
-         }(0, vt.i)(Qt)
+         }(0, EJ.j)(xJ)
```

#### 2719. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24913` → after: `L24748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24748) · [Before (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24913)

```diff
-         null !== jt.planeEId && (tt.lN.deleteEntity(jt.planeEId), jt.planeEId = null, jt._planeMesh = null, jt._planeTexture = null, jt._lightState = null, jt._scaleX = NaN, jt._scaleY = NaN, jt._offsetY = NaN)
+         null !== ZJ.planeEId && (JJ.aE.deleteEntity(ZJ.planeEId), ZJ.planeEId = null, ZJ._planeMesh = null, ZJ._planeTexture = null, ZJ._lightState = null, ZJ._scaleX = NaN, ZJ._scaleY = NaN, ZJ._offsetY = NaN)
```

#### 2720. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24923-L24924` → after: `L24758-L24759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24758-L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24758-L24759) · [Before (L24923-L24924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24923-L24924)

```diff
-           } = (0, lt.n)(tt, jt.uZ, `${jt.uZ}NameTag`, 1, 1, !0);
-           jt.planeEId = bt, jt._planeMesh = dt, jt._planeTexture = Kt, jt._lightState = Wt, tt.lN.Pdt(bt).ydt = (bt, dt) => {
+           } = (0, wJ.i)(JJ, ZJ.EY, `${ZJ.EY}NameTag`, 1, 1, !0);
+           ZJ.planeEId = cJ, ZJ._planeMesh = eJ, ZJ._planeTexture = nJ, ZJ._lightState = WJ, JJ.aE.ucJ(cJ).DcJ = (cJ, eJ) => {
```

#### 2721. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24927` → after: `L24762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24762) · [Before (L24927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24927)

```diff
-               const Ct = null !== (bt = null === (dt = tt.WE[tt.xG][jt.uZ]) || void 0 === dt ? void 0 : dt.meshScaling) && void 0 !== bt ? bt : {},
+               const FJ = null !== (cJ = null === (eJ = JJ.fY[JJ.Yk][ZJ.EY]) || void 0 === eJ ? void 0 : eJ.meshScaling) && void 0 !== cJ ? cJ : {},
```

#### 2722. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24930-L24933` → after: `L24765-L24768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24765-L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24765-L24768) · [Before (L24930-L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24930-L24933)

```diff
-                 pt = pj(jt.uZ),
-                 It = (0, nt.d)().v_(jt.uZ);
-               let Tt = (null !== (Kt = jt.nameYOffset) && void 0 !== Kt ? Kt : et.d) * It;
-               const ot = tt.lN.tdt(jt.uZ);
+                 SJ = SZ(ZJ.EY),
+                 RJ = (0, tJ.c)().aT(ZJ.EY);
+               let CJ = (null !== (nJ = ZJ.nameYOffset) && void 0 !== nJ ? nJ : kJ.b) * RJ;
+               const gJ = JJ.aE.ecJ(ZJ.EY);
```

#### 2723. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24935` → after: `L24770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24770) · [Before (L24935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24935)

```diff
-                 const tt = (0, nt.d)().getLifeformType(jt.uZ);
+                 const JJ = (0, tJ.c)().getLifeformType(ZJ.EY);
```

#### 2724. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24937` → after: `L24772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24772) · [Before (L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24937)

```diff
-                 if (null !== tt) Tt += (null !== (rt = null === (Rt = (0, it.d)(tt).poseNameRise) || void 0 === Rt ? void 0 : Rt[ot.pose]) && void 0 !== rt ? rt : 0) * It
+                 if (null !== JJ) CJ += (null !== (pJ = null === (jJ = (0, qJ.b)(JJ).poseNameRise) || void 0 === jJ ? void 0 : jJ[gJ.pose]) && void 0 !== pJ ? pJ : 0) * RJ
```

#### 2725. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24939-L24940` → after: `L24774-L24775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24774-L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24774-L24775) · [Before (L24939-L24940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24939-L24940)

```diff
-               if (Tt += null !== (Wt = null === ot || void 0 === ot || null === (Dt = ot.meshOffset) || void 0 === Dt ? void 0 : Dt[1]) && void 0 !== Wt ? Wt : 0, pt) {
-                 const bt = .23 * (qt().OW(tt.lN.zB(tt.xG), tt.lN.zB(jt.uZ)) - Qt.h) / Qt.h;
+               if (CJ += null !== (WJ = null === gJ || void 0 === gJ || null === (PJ = gJ.meshOffset) || void 0 === PJ ? void 0 : PJ[1]) && void 0 !== WJ ? WJ : 0, SJ) {
+                 const cJ = .23 * (sJ().NW(JJ.aE.vI(JJ.Yk), JJ.aE.vI(ZJ.EY)) - xJ.e) / xJ.e;
```

#### 2726. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24949-L24952` → after: `L24784-L24787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24784-L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24784-L24787) · [Before (L24949-L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24949-L24952)

```diff
-         (0, Kt.C)(dt, Wt.width, Wt.height), bj(jt, lt.f.TEXT_PLANE_RATIO * Wt.width, lt.f.TEXT_PLANE_RATIO * Wt.height), jt._layoutHeight = lt.f.TEXT_PLANE_RATIO * Wt.height;
-         const Dt = (0, lt.i)(bt.content, (0, lt.A)()),
-           Ct = (0, lt.i)(bt.subtitle, (0, lt.A)()),
-           Jt = (0, lt.m)(jt.effects);
+         (0, nJ.D)(eJ, WJ.width, WJ.height), ZZ(ZJ, wJ.d.TEXT_PLANE_RATIO * WJ.width, wJ.d.TEXT_PLANE_RATIO * WJ.height), ZJ._layoutHeight = wJ.d.TEXT_PLANE_RATIO * WJ.height;
+         const PJ = (0, wJ.f)(cJ.content, (0, wJ.x)()),
+           FJ = (0, wJ.f)(cJ.subtitle, (0, wJ.x)()),
+           iJ = (0, wJ.g)(ZJ.effects);
```

#### 2727. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24956-L24957` → after: `L24791-L24792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24791-L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24791-L24792) · [Before (L24956-L24957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24956-L24957)

```diff
-             content: Dt.width + lt.f.HORIZONTAL_PADDING,
-             subtitle: Ct.width + lt.f.HORIZONTAL_PADDING,
+             content: PJ.width + wJ.d.HORIZONTAL_PADDING,
+             subtitle: FJ.width + wJ.d.HORIZONTAL_PADDING,
```

#### 2728. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24970` → after: `L24805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24805) · [Before (L24970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24970)

```diff
-         const dt = Tj(tt.uZ, jt),
+         const eJ = CZ(JJ.EY, ZJ),
```

#### 2729. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24974-L24975` → after: `L24809-L24810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24809-L24810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24809-L24810) · [Before (L24974-L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24974-L24975)

```diff
-           Kt = dt * lt.f.TEXT_PLANE_RATIO * qt.height.full;
-         return bj(tt, dt * lt.f.TEXT_PLANE_RATIO * qt.width.full * bt, Kt * bt), Kt
+           nJ = eJ * wJ.d.TEXT_PLANE_RATIO * sJ.height.full;
+         return ZZ(JJ, eJ * wJ.d.TEXT_PLANE_RATIO * sJ.width.full * cJ, nJ * cJ), nJ
```

#### 2730. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24979` → after: `L24814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24814) · [Before (L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24979)

```diff
-         tt._scaleX === jt && tt._scaleY === bt || (tt._scaleX = jt, tt._scaleY = bt, tt._planeMesh.iJ.set(jt, bt, 1))
+         JJ._scaleX === ZJ && JJ._scaleY === cJ || (JJ._scaleX = ZJ, JJ._scaleY = cJ, JJ._planeMesh.Nh.set(ZJ, cJ, 1))
```

#### 2731. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24984` → after: `L24819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24819) · [Before (L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24984)

```diff
-         return null !== (jt = tt.name) && void 0 !== jt ? jt : (0, nt.d)().getEntityName(tt.uZ, !ot.featureFlags.canSeeRealPlayerNames)
+         return null !== (ZJ = JJ.name) && void 0 !== ZJ ? ZJ : (0, tJ.c)().getEntityName(JJ.EY, !gJ.featureFlags.canSeeRealPlayerNames)
```

#### 2732. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24993` → after: `L24828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24828) · [Before (L24993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24993)

```diff
-         if ((0, Ot.e)(tt)) return;
+         if ((0, HJ.d)(JJ)) return;
```

#### 2733. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L24998` → after: `L24833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24833) · [Before (L24998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L24998)

```diff
-           (jt = jt ? JSON.parse(JSON.stringify(jt)) : {}).content ? jt.content = (0, lt.t)(jt.content, lt.f.DEFAULT_FONT_SIZE) : jt.content = [{
+           (ZJ = ZJ ? JSON.parse(JSON.stringify(ZJ)) : {}).content ? ZJ.content = (0, wJ.p)(ZJ.content, wJ.d.DEFAULT_FONT_SIZE) : ZJ.content = [{
```

#### 2734. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25001-L25002` → after: `L24836-L24837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24836-L24837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24836-L24837) · [Before (L25001-L25002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25001-L25002)

```diff
-           const Wt = (0, nt.d)().getPlayerRanks(tt).map((tt => It.k[tt])).filter((tt => tt.nameTag && tt.visible)),
-             Dt = "Player" === (0, nt.d)().getLifeformType(tt) ? (0, Yt.k)(jt.backgroundColor) : null;
+           const WJ = (0, tJ.c)().getPlayerRanks(JJ).map((JJ => RJ.l[JJ])).filter((JJ => JJ.nameTag && JJ.visible)),
+             PJ = "Player" === (0, tJ.c)().getLifeformType(JJ) ? (0, AJ.g)(ZJ.backgroundColor) : null;
```

#### 2735. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25004` → after: `L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24839) · [Before (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25004)

```diff
-           const Qt = It.w[dt];
+           const xJ = RJ.x[eJ];
```

#### 2736. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25006` → after: `L24841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24841) · [Before (L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25006)

```diff
-             for (const Ct of jt.content)(0, lt.w)(Ct) && (Ct.style ? (0, pt.fc)(Ct.style) || (Ct.style.color = Qt) : Ct.style = {
+             for (const FJ of ZJ.content)(0, wJ.v)(FJ) && (FJ.style ? (0, SJ.$b)(FJ.style) || (FJ.style.color = xJ) : FJ.style = {
```

#### 2737. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25009` → after: `L24844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24844) · [Before (L25009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25009)

```diff
-           if (yt(tt) ? (jt.content.push(lt.c), Lt.add(tt)) : Lt.delete(tt), pj(tt)) {
+           if (rJ(JJ) ? (ZJ.content.push(wJ.b), mJ.add(JJ)) : mJ.delete(JJ), SZ(JJ)) {
```

#### 2738. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25012` → after: `L24847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24847) · [Before (L25012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25012)

```diff
-               str: ` ${bt}m`,
+               str: ` ${cJ}m`,
```

#### 2739. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25018-L25019` → after: `L24853-L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24853-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24853-L24854) · [Before (L25018-L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25018-L25019)

```diff
-           return jt.subtitle && (jt.subtitle = (0, lt.t)(jt.subtitle, lt.f.DEFAULT_SUBTITLE_FONT_SIZE)), jt.backgroundColor = null !== (qt = jt.backgroundColor) && void 0 !== qt ? qt : "#22283b", jt.subtitleBackgroundColor = null !== (Kt = jt.subtitleBackgroundColor) && void 0 != … [truncated]
-         }(jt.uZ, jt.nameTagInfo, bt, jt.nameColour);
+           return ZJ.subtitle && (ZJ.subtitle = (0, wJ.p)(ZJ.subtitle, wJ.d.DEFAULT_SUBTITLE_FONT_SIZE)), ZJ.backgroundColor = null !== (sJ = ZJ.backgroundColor) && void 0 !== sJ ? sJ : "#22283b", ZJ.subtitleBackgroundColor = null !== (nJ = ZJ.subtitleBackgroundColor) && void 0 != … [truncated]
+         }(ZJ.EY, ZJ.nameTagInfo, cJ, ZJ.nameColour);
```

#### 2740. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25022` → after: `L24857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24857) · [Before (L25022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25022)

```diff
-             const bt = (0, Kt.g)(tt._planeTexture);
+             const cJ = (0, nJ.i)(JJ._planeTexture);
```

#### 2741. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25025-L25026` → after: `L24860-L24861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24860-L24861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24860-L24861) · [Before (L25025-L25026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25025-L25026)

```diff
-               const qt = null !== (bt = null === (dt = jt.healthbar) || void 0 === dt ? void 0 : dt.display) && void 0 !== bt ? bt : "onDamage";
-               return "never" === qt ? null : "always" === qt ? null !== (Kt = tt.Zq) && void 0 !== Kt ? Kt : 1 : tt.healthTimeout ? tt.Zq : null;
+               const sJ = null !== (cJ = null === (eJ = ZJ.healthbar) || void 0 === eJ ? void 0 : eJ.display) && void 0 !== cJ ? cJ : "onDamage";
+               return "never" === sJ ? null : "always" === sJ ? null !== (nJ = JJ.Bs) && void 0 !== nJ ? nJ : 1 : JJ.healthTimeout ? JJ.Bs : null;
```

#### 2742. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25030-L25032` → after: `L24865-L24867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24865-L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24865-L24867) · [Before (L25030-L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25030-L25032)

```diff
-       }(0, Bt.b)((() => {
-         for (const tt of kt) yt(tt.uZ) !== Lt.has(tt.uZ) && Dj(tt)
-       })), (0, Yt.n)((() => {
+       }(0, LJ.d)((() => {
+         for (const JJ of fJ) rJ(JJ.EY) !== mJ.has(JJ.EY) && WZ(JJ)
+       })), (0, AJ.j)((() => {
```

#### 2743. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25034` → after: `L24869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24869) · [Before (L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25034)

```diff
-       })), (0, Ot.g)(tt.zJ.Hx(), (() => {
+       })), (0, HJ.e)(JJ.Dh.rM(), (() => {
```

#### 2744. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25048` → after: `L24883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24883) · [Before (L25048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25048)

```diff
-         const dt = (0, nt.d)().getLifeformType(jt);
+         const eJ = (0, tJ.c)().getLifeformType(ZJ);
```

#### 2745. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25050` → after: `L24885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24885) · [Before (L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25050)

```diff
-         return !!(null === (bt = tt.lN.Pdt(jt)) || void 0 === bt ? void 0 : bt.pI)
+         return !!(null === (cJ = JJ.aE.ucJ(ZJ)) || void 0 === cJ ? void 0 : cJ.kC)
```

#### 2746. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25058` → after: `L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24893) · [Before (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25058)

```diff
-             tt.RT("Error updating a nametag", jt)
+             JJ.rt("Error updating a nametag", ZJ)
```

#### 2747. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25070` → after: `L24905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24905) · [Before (L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25070)

```diff
-         return null !== (bt = tt.xG !== jt && (null === (dt = tt.WE[tt.xG][jt]) || void 0 === dt ? void 0 : dt.hasPriorityNametag)) && void 0 !== bt && bt
+         return null !== (cJ = JJ.Yk !== ZJ && (null === (eJ = JJ.fY[JJ.Yk][ZJ]) || void 0 === eJ ? void 0 : eJ.hasPriorityNametag)) && void 0 !== cJ && cJ
```

#### 2748. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25081` → after: `L24916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24916) · [Before (L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25081)

```diff
-         if (qt === Kt && !St.e.getTexture(Kt, Mt.k.ICON).notFound) {
+         if (sJ === nJ && !aJ.e.getTexture(nJ, vJ.l.ICON).notFound) {
```

#### 2749. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25086` → after: `L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24921) · [Before (L25086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25086)

```diff
-             !Wt || null !== (Dt = (0, nt.d)().client) && void 0 !== Dt && Dt.isReplayMode() || (jt = setTimeout((() => {
+             !WJ || null !== (PJ = (0, tJ.c)().client) && void 0 !== PJ && PJ.isReplayMode() || (ZJ = setTimeout((() => {
```

#### 2750. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25099` → after: `L24934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24934) · [Before (L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25099)

```diff
-         return pj(jt) && bt > Qt.h && (dt = Qt.h), (0, et.g)(dt) * (0, Tt.d)(tt.zJ.engine.getRenderWidth())
+         return SZ(ZJ) && cJ > xJ.e && (eJ = xJ.e), (0, kJ.d)(eJ) * (0, CJ.e)(JJ.Dh.engine.getRenderWidth())
```

#### 2751. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25105-L25113` → after: `L24940-L24948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24940-L24948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24940-L24948) · [Before (L25105-L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25105-L25113)

```diff
-         const dt = tt.lN.tdt(jt.uZ),
-           Kt = pj(jt.uZ),
-           Jt = (0, lt.B)(jt._planeMesh, tt.aY.canSeeNametagsThroughWalls, null === dt || void 0 === dt ? void 0 : dt.crouching, Kt),
-           Vt = tt.lN.W8(jt.planeEId).Y_,
-           pt = tt.camera.N_(),
-           It = qt().OW(Vt, pt),
-           Tt = tt.lN.ybt(jt.planeEId).offset,
-           nt = bt ? (0, Qt.v)(tt, jt.uZ, jt.planeEId, Jt) : 1;
-         if (Kt && Jt && It > Qt.h) {
+         const eJ = JJ.aE.ecJ(ZJ.EY),
+           nJ = SZ(ZJ.EY),
+           iJ = (0, wJ.B)(ZJ._planeMesh, JJ.Iw.canSeeNametagsThroughWalls, null === eJ || void 0 === eJ ? void 0 : eJ.crouching, nJ),
+           hJ = JJ.aE.WU(ZJ.planeEId).jT,
+           SJ = JJ.camera.wT(),
+           RJ = sJ().NW(hJ, SJ),
+           CJ = JJ.aE.UZJ(ZJ.planeEId).offset,
+           tJ = cJ ? (0, xJ.v)(JJ, ZJ.EY, ZJ.planeEId, iJ) : 1;
+         if (nJ && iJ && RJ > xJ.e) {
```

#### 2752. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25116` → after: `L24951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24951) · [Before (L25116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25116)

```diff
-           const jt = qt().scale(tt, tt, Qt.h),
+           const ZJ = sJ().scale(JJ, JJ, xJ.e),
```

#### 2753. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25123` → after: `L24958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24958) · [Before (L25123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25123)

```diff
-         if (jt._layoutHeight = rt, tt.zJ.sT && jt._planeMesh.isEnabled() && jt._planeMesh.isVisible) {
+         if (ZJ._layoutHeight = pJ, JJ.Dh.Wg && ZJ._planeMesh.isEnabled() && ZJ._planeMesh.isVisible) {
```

#### 2754. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25125` → after: `L24960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24960) · [Before (L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25125)

```diff
-           const bt = (0, Wt.e)(tt, jt.uZ),
+           const cJ = (0, WJ.e)(JJ, ZJ.EY),
```

#### 2755. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25130` → after: `L24965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24965) · [Before (L25130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25130)

```diff
-             Jt = Ht.e.lerp(null !== (Rt = Kt) && void 0 !== Rt ? Rt : Qj, Cj, Qt);
+             iJ = zJ.e.lerp(null !== (jJ = nJ) && void 0 !== jJ ? jJ : xZ, FZ, xJ);
```

#### 2756. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25132-L25133` → after: `L24967-L24968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24967-L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24967-L24968) · [Before (L25132-L25133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25132-L25133)

```diff
-           const Vt = (0, Ct.applyHeldLightTint)(tt, jt.uZ, bt, Zt);
-           Zt[0] = Math.max(Vt[0], Kt), Zt[1] = Math.max(Vt[1], Kt), Zt[2] = Math.max(Vt[2], Kt), Zt[3] = Math.max(Vt[3], Kt), (0, Dt.k)(jt._lightState, Zt)
+           const hJ = (0, FJ.applyHeldLightTint)(JJ, ZJ.EY, cJ, OJ);
+           OJ[0] = Math.max(hJ[0], nJ), OJ[1] = Math.max(hJ[1], nJ), OJ[2] = Math.max(hJ[2], nJ), OJ[3] = Math.max(hJ[3], nJ), (0, PJ.g)(ZJ._lightState, OJ)
```

#### 2757. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25147` → after: `L24982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L24982) · [Before (L25147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25147)

```diff
-           Zq: null,
+           Bs: null,
```

#### 2758. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25179-L25180` → after: `L25014-L25015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25014-L25015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25014-L25015) · [Before (L25179-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25179-L25180)

```diff
-         zN: function(jt, bt) {
-           bt.effects = {}, kt.add(bt), bt._lightId = `nt_${jt}`, bt._visibilityCombinator = new Rt.b((jt => {
+         qE: function(ZJ, cJ) {
+           cJ.effects = {}, fJ.add(cJ), cJ._lightId = `nt_${ZJ}`, cJ._visibilityCombinator = new jJ.d((ZJ => {
```

#### 2759. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25182` → after: `L25017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25017) · [Before (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25182)

```diff
-             const dt = tt.lN.Bdt(bt.uZ);
+             const eJ = JJ.aE.AcJ(cJ.EY);
```

#### 2760. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25184` → after: `L25019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25019) · [Before (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25184)

```diff
-           })), bt.entityMeshScalingSub = Jt.k.subscribe(`otherEntitySettingsClientifiedEId|${jt}|meshScaling`, (tt => {
+           })), cJ.entityMeshScalingSub = iJ.j.subscribe(`otherEntitySettingsClientifiedEId|${ZJ}|meshScaling`, (JJ => {
```

#### 2761. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25186` → after: `L25021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25021) · [Before (L25186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25186)

```diff
-           })), bt.nameTagInfoSub = Jt.k.subscribe(`otherEntitySettingsClientifiedEId|${jt}|nameTagInfo`, (tt => {
+           })), cJ.nameTagInfoSub = iJ.j.subscribe(`otherEntitySettingsClientifiedEId|${ZJ}|nameTagInfo`, (JJ => {
```

#### 2762. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25188` → after: `L25023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25023) · [Before (L25188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25188)

```diff
-           })), bt.priorityNametagSub = Jt.k.subscribe(`otherEntitySettingsClientifiedEId|${jt}|hasPriorityNametag`, (tt => {
+           })), cJ.priorityNametagSub = iJ.j.subscribe(`otherEntitySettingsClientifiedEId|${ZJ}|hasPriorityNametag`, (JJ => {
```

#### 2763. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25190` → after: `L25025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25025) · [Before (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25190)

```diff
-           })), bt.rankUpdateSub = Jt.k.subscribe(`otherEntitySettingsClientifiedEId|${jt}|ranks`, (tt => {
+           })), cJ.rankUpdateSub = iJ.j.subscribe(`otherEntitySettingsClientifiedEId|${ZJ}|ranks`, (JJ => {
```

#### 2764. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25192` → after: `L25027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25027) · [Before (L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25192)

```diff
-           })), bt.hideNameSub = Jt.k.subscribe(`otherEntitySettingsClientifiedEId|${jt}|hideNameSeed`, (tt => {
+           })), cJ.hideNameSub = iJ.j.subscribe(`otherEntitySettingsClientifiedEId|${ZJ}|hideNameSeed`, (JJ => {
```

#### 2765. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25194` → after: `L25029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25029) · [Before (L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25194)

```diff
-           })), bt.nameChangedSub = Jt.k.subscribe(`entityNameChanged|${jt}`, (() => {
+           })), cJ.nameChangedSub = iJ.j.subscribe(`entityNameChanged|${ZJ}`, (() => {
```

#### 2766. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25196` → after: `L25031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25031) · [Before (L25196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25196)

```diff
-           })), bt.nameColourSub = Jt.k.subscribe(`otherEntitySettingsClientifiedEId|${jt}|nameColour`, (tt => {
+           })), cJ.nameColourSub = iJ.j.subscribe(`otherEntitySettingsClientifiedEId|${ZJ}|nameColour`, (JJ => {
```

#### 2767. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25198` → after: `L25033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25033) · [Before (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25198)

```diff
-           })), bt.effectInfoSub = Jt.k.subscribe("EffectUpdate", (tt => {
+           })), cJ.effectInfoSub = iJ.j.subscribe("EffectUpdate", (JJ => {
```

#### 2768. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25200-L25201` → after: `L25035-L25036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25035-L25036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25035-L25036) · [Before (L25200-L25201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25200-L25201)

```diff
-             (null === (dt = tt.showInNametag) || void 0 === dt || dt) && (0, rt.b)(tt.AK) === jt && Ij(bt, tt)
-           })), bt.removeEffectSub = Jt.k.subscribe("RemoveEffect", (tt => {
+             (null === (eJ = JJ.showInNametag) || void 0 === eJ || eJ) && (0, pJ.d)(JJ.RW) === ZJ && RZ(cJ, JJ)
+           })), cJ.removeEffectSub = iJ.j.subscribe("RemoveEffect", (JJ => {
```

#### 2769. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25203-L25204` → after: `L25038-L25039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25038-L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25038-L25039) · [Before (L25203-L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25203-L25204)

```diff
-             (0, rt.b)(tt.AK) === jt && (clearTimeout(null === (dt = bt.effects[tt.name]) || void 0 === dt ? void 0 : dt.timeout), delete bt.effects[tt.name], Dj(bt))
-           })), bt.leaveGameSub = Jt.k.subscribe("leaveGame", (() => {
+             (0, pJ.d)(JJ.RW) === ZJ && (clearTimeout(null === (eJ = cJ.effects[JJ.name]) || void 0 === eJ ? void 0 : eJ.timeout), delete cJ.effects[JJ.name], WZ(cJ))
+           })), cJ.leaveGameSub = iJ.j.subscribe("leaveGame", (() => {
```

#### 2770. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25207` → after: `L25042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25042) · [Before (L25207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25207)

```diff
-           })), bt.lifeformHurtSub = Jt.k.subscribe("lifeformHurt", (tt => {
+           })), cJ.lifeformHurtSub = iJ.j.subscribe("lifeformHurt", (JJ => {
```

#### 2771. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25210` → after: `L25045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25045) · [Before (L25210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25210)

```diff
-               Zq: qt
+               Bs: sJ
```

#### 2772. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25212` → after: `L25047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25047) · [Before (L25212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25212)

```diff
-             (0, rt.b)(dt) === jt && (clearTimeout(bt.healthTimeout), bt.healthTimeout = setTimeout((() => {
+             (0, pJ.d)(eJ) === ZJ && (clearTimeout(cJ.healthTimeout), cJ.healthTimeout = setTimeout((() => {
```

#### 2773. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25214-L25215` → after: `L25049-L25050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25049-L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25049-L25050) · [Before (L25214-L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25214-L25215)

```diff
-             }), 2e3), bt.Zq = qt, Dj(bt))
-           })), bt.lifeformHealthChangedSub = Jt.k.subscribe("lifeformHealthChanged", (dt => {
+             }), 2e3), cJ.Bs = sJ, WZ(cJ))
+           })), cJ.lifeformHealthChangedSub = iJ.j.subscribe("lifeformHealthChanged", (eJ => {
```

#### 2774. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25218-L25219` → after: `L25053-L25054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25053-L25054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25053-L25054) · [Before (L25218-L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25218-L25219)

```diff
-               wq: Kt,
-               Aq: Wt
+               Wn: nJ,
+               Pn: WJ
```

#### 2775. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25221` → after: `L25056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25056) · [Before (L25221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25221)

```diff
-             if ((0, rt.b)(qt) !== jt || null === Wt) return;
+             if ((0, pJ.d)(sJ) !== ZJ || null === WJ) return;
```

#### 2776. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25224-L25225` → after: `L25059-L25060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25059-L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25059-L25060) · [Before (L25224-L25225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25224-L25225)

```diff
-             }), 2e3)), bt.Zq = Wt, tt.bloxd.client.gameRecorder.recordLifeformHealth(qt, Kt, Wt), Dj(bt)
-           })), bt.hideNametagSub = Jt.k.subscribe("appManagerUpdated|areNametagsHidden", (tt => {
+             }), 2e3)), cJ.Bs = WJ, JJ.bloxd.client.gameRecorder.recordLifeformHealth(sJ, nJ, WJ), WZ(cJ)
+           })), cJ.hideNametagSub = iJ.j.subscribe("appManagerUpdated|areNametagsHidden", (JJ => {
```

#### 2777. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25230-L25233` → after: `L25065-L25068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25065-L25068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25065-L25068) · [Before (L25230-L25233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25230-L25233)

```diff
-             (null !== (tt = bt.nameTagInfo) && void 0 !== tt && null !== (jt = tt.content) && void 0 !== jt && jt.some(pt.zb) || null !== (dt = bt.nameTagInfo) && void 0 !== dt && null !== (qt = dt.subtitle) && void 0 !== qt && qt.some(pt.zb)) && Dj(bt)
-           })), bt._visibilityCombinator.setBooleanType("nametagEnabled", !ct.e.get("areNametagsHidden"));
-           const dt = (0, mt.e)(tt);
-           bt.Zq = dt.getHealthFrac(jt);
+             (null !== (JJ = cJ.nameTagInfo) && void 0 !== JJ && null !== (ZJ = JJ.content) && void 0 !== ZJ && ZJ.some(SJ.vb) || null !== (eJ = cJ.nameTagInfo) && void 0 !== eJ && null !== (sJ = eJ.subtitle) && void 0 !== sJ && sJ.some(SJ.vb)) && WZ(cJ)
+           })), cJ._visibilityCombinator.setBooleanType("nametagEnabled", !QJ.d.get("areNametagsHidden"));
+           const eJ = (0, GJ.d)(JJ);
+           cJ.Bs = eJ.getHealthFrac(ZJ);
```

#### 2778. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25243` → after: `L25078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25078) · [Before (L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25243)

```diff
-           tt.xG in tt.WE && jt in tt.WE[tt.xG] && ("nameTagInfo" in tt.WE[tt.xG][jt] && (bt.nameTagInfo = tt.WE[tt.xG][jt].nameTagInfo), "nameColour" in tt.WE[tt.xG][jt] && (bt.nameColour = tt.WE[tt.xG][jt].nameColour)), Dj(bt)
+           JJ.Yk in JJ.fY && ZJ in JJ.fY[JJ.Yk] && ("nameTagInfo" in JJ.fY[JJ.Yk][ZJ] && (cJ.nameTagInfo = JJ.fY[JJ.Yk][ZJ].nameTagInfo), "nameColour" in JJ.fY[JJ.Yk][ZJ] && (cJ.nameColour = JJ.fY[JJ.Yk][ZJ].nameColour)), WZ(cJ)
```

#### 2779. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25248` → after: `L25083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25083) · [Before (L25248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25248)

```diff
-             const tt = aj(bt.uZ);
+             const JJ = PZ(cJ.EY);
```

#### 2780. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25254` → after: `L25089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25089) · [Before (L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25254)

```diff
-             pj(bt.uZ) && Ft(bt) && Dj(bt)
+             SZ(cJ.EY) && BJ(cJ) && WZ(cJ)
```

#### 2781. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25257` → after: `L25092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25092) · [Before (L25257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25257)

```diff
-         vN: function(tt, jt) {
+         QE: function(JJ, ZJ) {
```

#### 2782. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25260` → after: `L25095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25095) · [Before (L25260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25260)

```diff
-         PU: function(tt, jt) {
+         wG: function(JJ, ZJ) {
```

#### 2783. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25262` → after: `L25097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25097) · [Before (L25262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25262)

```diff
-           At(jt), kt.delete(jt), Lt.delete(jt.uZ), Jt.k.unsubscribe(jt.entityMeshScalingSub), Jt.k.unsubscribe(jt.nameTagInfoSub), Jt.k.unsubscribe(jt.priorityNametagSub), Jt.k.unsubscribe(jt.rankUpdateSub), Jt.k.unsubscribe(jt.hideNameSub), Jt.k.unsubscribe(jt.nameChangedSub), J … [truncated]
+           TJ(ZJ), fJ.delete(ZJ), mJ.delete(ZJ.EY), iJ.j.unsubscribe(ZJ.entityMeshScalingSub), iJ.j.unsubscribe(ZJ.nameTagInfoSub), iJ.j.unsubscribe(ZJ.priorityNametagSub), iJ.j.unsubscribe(ZJ.rankUpdateSub), iJ.j.unsubscribe(ZJ.hideNameSub), iJ.j.unsubscribe(ZJ.nameChangedSub), i … [truncated]
```

#### 2784. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25273` → after: `L25108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25108) · [Before (L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25273)

```diff
-   40384: (tt, jt, bt) => {
+   40470: (JJ, ZJ, cJ) => {
```

#### 2785. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25277-L25280` → after: `L25112-L25115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25112-L25115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25112-L25115) · [Before (L25277-L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25277-L25280)

```diff
-     var dt = bt(39401),
-       qt = bt(38991),
-       Kt = bt(38831),
-       Wt = bt(365),
+     var eJ = cJ(39405),
+       sJ = cJ(39026),
+       nJ = cJ(38865),
+       WJ = cJ(387),
```

#### 2786. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25282-L25284` → after: `L25117-L25119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25117-L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25117-L25119) · [Before (L25282-L25284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25282-L25284)

```diff
-       Qt = bt(39102),
-       Ct = bt(38703);
-     const Jt = bt(40389).d,
+       xJ = cJ(39132),
+       FJ = cJ(38734);
+     const iJ = cJ(40474).c,
```

#### 2787. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25289-L25290` → after: `L25124-L25125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25124-L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25124-L25125) · [Before (L25289-L25290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25289-L25290)

```diff
-       const jt = tt.zJ.Hx(),
-         bt = (0, dt.j)(tt.zJ, "phBox", (0, qt.e)({
+       const ZJ = JJ.Dh.rM(),
+         cJ = (0, eJ.m)(JJ.Dh, "phBox", (0, sJ.e)({
```

#### 2788. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25295` → after: `L25130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25130) · [Before (L25295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25295)

```diff
-       bt.material = (0, Ct.d)({
+       cJ.material = (0, FJ.b)({
```

#### 2789. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25297` → after: `L25132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25132) · [Before (L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25297)

```diff
-         xT: jt,
+         hg: ZJ,
```

#### 2790. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25305` → after: `L25140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25140) · [Before (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25305)

```diff
-       }).mirror, bt.visibility = .5, bt.TY(!1);
+       }).mirror, cJ.visibility = .5, cJ.Xw(!1);
```

#### 2791. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25315` → after: `L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25150) · [Before (L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25315)

```diff
-         zN: function(jt, dt) {
+         qE: function(ZJ, eJ) {
```

#### 2792. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25317` → after: `L25152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25152) · [Before (L25317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25317)

```diff
-           dt.instance = bt.createInstance(`mesh overlay ${jt}`), tt.zJ.uT(dt.instance, !1, null), dt.lastFlash = Date.now(), null === (qt = tt.lN.Bdt(jt)) || void 0 === qt || qt.meshEnabledCombinator.forceUpdate()
+           eJ.instance = cJ.createInstance(`mesh overlay ${ZJ}`), JJ.Dh.tg(eJ.instance, !1, null), eJ.lastFlash = Date.now(), null === (sJ = JJ.aE.AcJ(ZJ)) || void 0 === sJ || sJ.meshEnabledCombinator.forceUpdate()
```

#### 2793. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25319` → after: `L25154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25154) · [Before (L25319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25319)

```diff
-         PU: function(tt, jt) {
+         wG: function(JJ, ZJ) {
```

#### 2794. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25322` → after: `L25157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25157) · [Before (L25322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25322)

```diff
-         vN: function(jt, bt) {
+         QE: function(ZJ, cJ) {
```

#### 2795. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25325-L25326` → after: `L25160-L25161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25160-L25161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25160-L25161) · [Before (L25325-L25326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25325-L25326)

```diff
-             const jt = (0, Qt.getCaughtUpMeshRotation)(tt, Wt.uZ).renderRotation,
-               bt = tt.lN.W8(Wt.uZ).Y_;
+             const ZJ = (0, xJ.getCaughtUpMeshRotation)(JJ, WJ.EY).renderRotation,
+               cJ = JJ.aE.WU(WJ.EY).jT;
```

#### 2796. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25328` → after: `L25163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25163) · [Before (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25328)

```diff
-             if (Dt().set(Tt, bt[0], bt[1] + Jt.playerHitboxHeights.head / 2, bt[2] + .1), Dt().tn(Tt, Tt, bt, jt[2]), Dt().fT(Tt, Tt, bt, jt[0]), Dt().wT(Tt, Tt, bt, jt[1]), (0, Kt.p)(Wt.instance, Tt[0], Tt[1], Tt[2]), Wt.instance.rotation.set(jt[0], jt[1], jt[2]), dt > Wt.lastFl … [truncated]
+             if (PJ().set(CJ, cJ[0], cJ[1] + iJ.playerHitboxHeights.head / 2, cJ[2] + .1), PJ().ag(CJ, CJ, cJ, ZJ[2]), PJ().Eg(CJ, CJ, cJ, ZJ[0]), PJ().Hg(CJ, CJ, cJ, ZJ[1]), (0, nJ.o)(WJ.instance, CJ[0], CJ[1], CJ[2]), WJ.instance.rotation.set(ZJ[0], ZJ[1], ZJ[2]), eJ > WJ.lastFl … [truncated]
```

#### 2797. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25335` → after: `L25170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25170) · [Before (L25335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25335)

```diff
-   40393: (tt, jt, bt) => {
+   40479: (JJ, ZJ, cJ) => {
```

#### 2798. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25339-L25340` → after: `L25174-L25175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25174-L25175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25174-L25175) · [Before (L25339-L25340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25339-L25340)

```diff
-     var dt = bt(680),
-       qt = bt(38831);
+     var eJ = cJ(685),
+       sJ = cJ(38865);
```

#### 2799. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25351` → after: `L25186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25186) · [Before (L25351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25351)

```diff
-           wK: null,
+           SW: null,
```

#### 2800. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25355` → after: `L25190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25190) · [Before (L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25355)

```diff
-         zN: function(tt, jt) {
+         qE: function(JJ, ZJ) {
```

#### 2801. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25358` → after: `L25193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25193) · [Before (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25358)

```diff
-         PU: function(tt, jt) {
+         wG: function(JJ, ZJ) {
```

#### 2802. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25361` → after: `L25196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25196) · [Before (L25361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25361)

```diff
-         vN: function(jt, bt) {
+         QE: function(ZJ, cJ) {
```

#### 2803. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25367` → after: `L25202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25202) · [Before (L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25367)

```diff
-             const jt = null === dt.wK ? 0 : Jt(tt, tt.lN.W8(dt.uZ).Jqt, dt.wK);
+             const ZJ = null === eJ.SW ? 0 : iJ(JJ, JJ.aE.WU(eJ.EY).PeJ, eJ.SW);
```

#### 2804. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25369` → after: `L25204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25204) · [Before (L25369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25369)

```diff
-               for (let bt = 0; bt < Kt; bt++) dt.meshes.push(pt(tt, dt.uZ));
+               for (let cJ = 0; cJ < nJ; cJ++) eJ.meshes.push(SJ(JJ, eJ.EY));
```

#### 2805. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25372` → after: `L25207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25207) · [Before (L25372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25372)

```diff
-               qt && It(tt, dt, bt, Wt[bt], dt.wK, Dt[bt]), dt._shown[bt] !== qt && (dt._shown[bt] = qt, dt.meshes[bt].TY(qt))
+               sJ && RJ(JJ, eJ, cJ, WJ[cJ], eJ.SW, PJ[cJ]), eJ._shown[cJ] !== sJ && (eJ._shown[cJ] = sJ, eJ.meshes[cJ].Xw(sJ))
```

#### 2806. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25385` → after: `L25220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25220) · [Before (L25385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25385)

```diff
-       const dt = tt.ZV;
+       const eJ = JJ.hR;
```

#### 2807. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25390` → after: `L25225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25225) · [Before (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25390)

```diff
-         Vt(Kt, jt, dt, Qt, Ct) || tt.OJ.U1(Qt, bt, Ct) || (Wt[qt] = Qt, Dt[qt] = Ct, qt++)
+         hJ(nJ, ZJ, eJ, xJ, FJ) || JJ.Uh.oB(xJ, cJ, FJ) || (WJ[sJ] = xJ, PJ[sJ] = FJ, sJ++)
```

#### 2808. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25402-L25403` → after: `L25237-L25238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25237-L25238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25237-L25238) · [Before (L25402-L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25402-L25403)

```diff
-       const bt = tt.zJ.Vqt.createInstance(`floatingMesh_${jt}_${(0,dt.i)()}`);
-       return tt.zJ.uT(bt), bt.TY(!1), bt
+       const cJ = JJ.Dh.xeJ.createInstance(`floatingMesh_${ZJ}_${(0,eJ.f)()}`);
+       return JJ.Dh.tg(cJ), cJ.Xw(!1), cJ
```

#### 2809. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25407` → after: `L25242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25242) · [Before (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25407)

```diff
-       const Dt = tt.ZV,
+       const PJ = JJ.hR,
```

#### 2810. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25412` → after: `L25247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25247) · [Before (L25412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25412)

```diff
-       Vt[3 * bt] === Qt && Vt[3 * bt + 1] === Ct && Vt[3 * bt + 2] === Jt || (Vt[3 * bt] = Qt, Vt[3 * bt + 1] = Ct, Vt[3 * bt + 2] = Jt, (0, qt.p)(jt.meshes[bt], Qt, Ct, Jt))
+       hJ[3 * cJ] === xJ && hJ[3 * cJ + 1] === FJ && hJ[3 * cJ + 2] === iJ || (hJ[3 * cJ] = xJ, hJ[3 * cJ + 1] = FJ, hJ[3 * cJ + 2] = iJ, (0, sJ.o)(ZJ.meshes[cJ], xJ, FJ, iJ))
```

#### 2811. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25415` → after: `L25250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25250) · [Before (L25415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25415)

```diff
-   40397: (tt, jt, bt) => {
+   40486: (JJ, ZJ, cJ) => {
```

#### 2812. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25419-L25421` → after: `L25254-L25256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25254-L25256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25254-L25256) · [Before (L25419-L25421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25419-L25421)

```diff
-     var dt = bt(2085),
-       qt = bt(2367),
-       Kt = bt(39082);
+     var eJ = cJ(2113),
+       sJ = cJ(2376),
+       nJ = cJ(39116);
```

#### 2813. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25440-L25441` → after: `L25275-L25276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25275-L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25275-L25276) · [Before (L25440-L25441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25440-L25441)

```diff
-         zN: function(jt, bt) {
-           const Qt = [dt.e.subscribe("forcedCameraDirection", (jt => {
+         qE: function(ZJ, cJ) {
+           const xJ = [eJ.b.subscribe("forcedCameraDirection", (ZJ => {
```

#### 2814. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25443-L25444` → after: `L25278-L25279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25278-L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25278-L25279) · [Before (L25443-L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25443-L25444)

```diff
-               if (tt.aY.forcedCameraDirectionTransitionMs <= 0 || null === jt) {
-                 if (null === jt) tt.camera.o_ = null, tt.camera.r_ = null;
+               if (JJ.Iw.forcedCameraDirectionTransitionMs <= 0 || null === ZJ) {
+                 if (null === ZJ) JJ.camera.KU = null, JJ.camera.rU = null;
```

#### 2815. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25447-L25450` → after: `L25282-L25285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25282-L25285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25282-L25285) · [Before (L25447-L25450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25447-L25450)

```diff
-                     bJ: bt,
-                     Gdt: dt
-                   } = (0, Kt.e)(jt);
-                   tt.camera.o_ = dt, tt.camera.r_ = bt
+                     Lh: cJ,
+                     dcJ: eJ
+                   } = (0, nJ.i)(ZJ);
+                   JJ.camera.KU = eJ, JJ.camera.rU = cJ
```

#### 2816. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25460-L25462` → after: `L25295-L25297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25295-L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25295-L25297) · [Before (L25460-L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25460-L25462)

```diff
-                 bJ: qt,
-                 Gdt: Wt
-               } = (0, Kt.e)(jt);
+                 Lh: sJ,
+                 dcJ: WJ
+               } = (0, nJ.i)(ZJ);
```

#### 2817. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25468` → after: `L25303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25303) · [Before (L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25468)

```diff
-               bt.directionTransitionStart = Dt, bt.directionTransitionEnd = Dt + tt.aY.forcedCameraDirectionTransitionMs, tt.camera.o_ = dt.pitch, tt.camera.r_ = dt.heading
+               cJ.directionTransitionStart = PJ, cJ.directionTransitionEnd = PJ + JJ.Iw.forcedCameraDirectionTransitionMs, JJ.camera.KU = eJ.pitch, JJ.camera.rU = eJ.heading
```

#### 2818. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25470` → after: `L25305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25305) · [Before (L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25470)

```diff
-           })), dt.e.subscribe("cameraRoll", (jt => {
+           })), eJ.b.subscribe("cameraRoll", (ZJ => {
```

#### 2819. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25472-L25473` → after: `L25307-L25308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25307-L25308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25307-L25308) · [Before (L25472-L25473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25472-L25473)

```diff
-               if (tt.aY.cameraRollTransitionMs <= 0) return tt.camera.QJ = jt, bt.rollTransitionFrom = null, bt.rollTransitionTo = null, bt.rollTransitionStart = null, void(bt.rollTransitionEnd = null);
-               bt.rollTransitionFrom = tt.camera.QJ, bt.rollTransitionTo = jt;
+               if (JJ.Iw.cameraRollTransitionMs <= 0) return JJ.camera.Qh = ZJ, cJ.rollTransitionFrom = null, cJ.rollTransitionTo = null, cJ.rollTransitionStart = null, void(cJ.rollTransitionEnd = null);
+               cJ.rollTransitionFrom = JJ.camera.Qh, cJ.rollTransitionTo = ZJ;
```

#### 2820. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25475` → after: `L25310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25310) · [Before (L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25475)

```diff
-               bt.rollTransitionStart = dt, bt.rollTransitionEnd = dt + tt.aY.cameraRollTransitionMs
+               cJ.rollTransitionStart = eJ, cJ.rollTransitionEnd = eJ + JJ.Iw.cameraRollTransitionMs
```

#### 2821. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25477` → after: `L25312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25312) · [Before (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25477)

```diff
-           })), dt.e.subscribe("forcedCameraDirectionTransitionMs", (tt => {
+           })), eJ.b.subscribe("forcedCameraDirectionTransitionMs", (JJ => {
```

#### 2822. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25484` → after: `L25319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25319) · [Before (L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25484)

```diff
-           })), dt.e.subscribe("cameraRollTransitionMs", (tt => {
+           })), eJ.b.subscribe("cameraRollTransitionMs", (JJ => {
```

#### 2823. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25491` → after: `L25326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25326) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25491)

```diff
-           })), dt.e.subscribe("cameraRotationOffset", (tt => {
+           })), eJ.b.subscribe("cameraRotationOffset", (JJ => {
```

#### 2824. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25493` → after: `L25328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25328) · [Before (L25493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25493)

```diff
-           })), dt.e.subscribe("cameraPositionOffset", (tt => {
+           })), eJ.b.subscribe("cameraPositionOffset", (JJ => {
```

#### 2825. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25506-L25507` → after: `L25341-L25342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25341-L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25341-L25342) · [Before (L25506-L25507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25506-L25507)

```diff
-           }, Ct(tt.aY.cameraRotationOffset), Jt(tt.aY.cameraPositionOffset), (0, qt.onGameReset)((() => {
-             tt.camera.o_ = null, tt.camera.r_ = null, tt.camera.QJ = 0, Ct(Wt), Jt(Dt), bt.directionTransitionFrom = null, bt.directionTransitionTo = null, bt.directionTransitionStart = null, bt.directionTransitionEnd = null, bt.rollTransitionFrom = null, bt.rollTransitionTo = nu … [truncated]
+           }, FJ(JJ.Iw.cameraRotationOffset), iJ(JJ.Iw.cameraPositionOffset), (0, sJ.onGameReset)((() => {
+             JJ.camera.KU = null, JJ.camera.rU = null, JJ.camera.Qh = 0, FJ(WJ), iJ(PJ), cJ.directionTransitionFrom = null, cJ.directionTransitionTo = null, cJ.directionTransitionStart = null, cJ.directionTransitionEnd = null, cJ.rollTransitionFrom = null, cJ.rollTransitionTo = nu … [truncated]
```

#### 2826. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25510` → after: `L25345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25345) · [Before (L25510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25510)

```diff
-         PU: function(tt, jt) {
+         wG: function(JJ, ZJ) {
```

#### 2827. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25513` → after: `L25348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25348) · [Before (L25513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25513)

```diff
-         vN: function(jt, bt) {
+         QE: function(ZJ, cJ) {
```

#### 2828. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25522` → after: `L25357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25357) · [Before (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25522)

```diff
-             Kt >= 1 ? (tt.camera.o_ = bt.pitch, tt.camera.r_ = Jt(bt.heading), dt.directionTransitionFrom = null, dt.directionTransitionTo = null, dt.directionTransitionStart = null, dt.directionTransitionEnd = null) : (tt.camera.o_ = jt.pitch + (bt.pitch - jt.pitch) * Wt, tt.cam … [truncated]
+             nJ >= 1 ? (JJ.camera.KU = cJ.pitch, JJ.camera.rU = iJ(cJ.heading), eJ.directionTransitionFrom = null, eJ.directionTransitionTo = null, eJ.directionTransitionStart = null, eJ.directionTransitionEnd = null) : (JJ.camera.KU = ZJ.pitch + (cJ.pitch - ZJ.pitch) * WJ, JJ.cam … [truncated]
```

#### 2829. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25527` → after: `L25362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25362) · [Before (L25527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25527)

```diff
-             jt >= 1 ? (tt.camera.QJ = dt.rollTransitionTo, dt.rollTransitionFrom = null, dt.rollTransitionTo = null, dt.rollTransitionStart = null, dt.rollTransitionEnd = null) : tt.camera.QJ = dt.rollTransitionFrom + (dt.rollTransitionTo - dt.rollTransitionFrom) * bt
+             ZJ >= 1 ? (JJ.camera.Qh = eJ.rollTransitionTo, eJ.rollTransitionFrom = null, eJ.rollTransitionTo = null, eJ.rollTransitionStart = null, eJ.rollTransitionEnd = null) : JJ.camera.Qh = eJ.rollTransitionFrom + (eJ.rollTransitionTo - eJ.rollTransitionFrom) * cJ
```

#### 2830. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25534` → after: `L25369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25369) · [Before (L25534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25534)

```diff
-       return tt < .5 ? 4 * tt * tt * tt : 1 - Math.pow(-2 * tt + 2, 3) / 2
+       return JJ < .5 ? 4 * JJ * JJ * JJ : 1 - Math.pow(-2 * JJ + 2, 3) / 2
```

#### 2831. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25546` → after: `L25381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25381) · [Before (L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25546)

```diff
-       return qt > Math.PI ? qt -= bt : qt < -Math.PI && (qt += bt), tt + qt
+       return sJ > Math.PI ? sJ -= cJ : sJ < -Math.PI && (sJ += cJ), JJ + sJ
```

#### 2832. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25553` → after: `L25388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25388) · [Before (L25553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25553)

```diff
-       }(tt) ? tt : bt;
+       }(JJ) ? JJ : cJ;
```

#### 2833. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25557` → after: `L25392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25392) · [Before (L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25557)

```diff
-   40271: (tt, jt, bt) => {
+   40361: (JJ, ZJ, cJ) => {
```

#### 2834. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25563-L25564` → after: `L25398-L25399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25398-L25399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25398-L25399) · [Before (L25563-L25564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25563-L25564)

```diff
-     var dt = bt(38535),
-       qt = bt(39588);
+     var eJ = cJ(38570),
+       sJ = cJ(39559);
```

#### 2835. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25567` → after: `L25402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25402) · [Before (L25567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25567)

```diff
-         this.iZ = null, this.pqt = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.uZ = void 0
+         this.FY = null, this.FeJ = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.EY = void 0
```

#### 2836. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25576-L25577` → after: `L25411-L25412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25411-L25412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25411-L25412) · [Before (L25576-L25577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25576-L25577)

```diff
-         vN: function(jt, bt) {
-           for (const qt of bt) qt.pqt.Iqt && ((0, dt.pausesOutOfView)(tt, qt.uZ, qt.iZ) ? qt._posePaused = !0 : Qt(tt, qt))
+         QE: function(ZJ, cJ) {
+           for (const sJ of cJ) sJ.FeJ.ieJ && ((0, eJ.pausesOutOfView)(JJ, sJ.EY, sJ.FY) ? sJ._posePaused = !0 : xJ(JJ, sJ))
```

#### 2837. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25583` → after: `L25418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25418) · [Before (L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25583)

```diff
-       const bt = tt.lN.Mdt(jt);
+       const cJ = JJ.aE.vcJ(ZJ);
```

#### 2838. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25589` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25424) · [Before (L25589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25589)

```diff
-       const bt = jt.uZ;
+       const cJ = ZJ.EY;
```

#### 2839. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25593` → after: `L25428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25428) · [Before (L25593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25593)

```diff
-       } = tt.lN.getState(bt, "updateWalkingState");
+       } = JJ.aE.getState(cJ, "updateWalkingState");
```

#### 2840. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25596` → after: `L25431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25431) · [Before (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25596)

```diff
-       const Kt = tt.lN.getState(bt, "animator");
+       const nJ = JJ.aE.getState(cJ, "animator");
```

#### 2841. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25600` → after: `L25435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25435) · [Before (L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25600)

```diff
-   40406: (tt, jt, bt) => {
+   40488: (JJ, ZJ, cJ) => {
```

#### 2842. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25604-L25608` → after: `L25439-L25443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25439-L25443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25439-L25443) · [Before (L25604-L25608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25604-L25608)

```diff
-     var dt = bt(37872),
-       qt = bt(19),
-       Kt = bt(39678),
-       Wt = bt(38636),
-       Dt = bt(39622);
+     var eJ = cJ(37955),
+       sJ = cJ(18),
+       nJ = cJ(39644),
+       WJ = cJ(38680),
+       PJ = cJ(39595);
```

#### 2843. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25624` → after: `L25459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25459) · [Before (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25624)

```diff
-         zN: function(jt, bt) {
+         qE: function(ZJ, cJ) {
```

#### 2844. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25626-L25628` → after: `L25461-L25463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25461-L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25461-L25463) · [Before (L25626-L25628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25626-L25628)

```diff
-           bt.isAlive = (0, Dt.b)("_isAlive", null === (Ct = tt.WE[tt.xG]) || void 0 === Ct || null === (Jt = Ct[bt.uZ]) || void 0 === Jt ? void 0 : Jt._isAlive), bt._isAliveSub = qt.k.subscribe(`otherEntitySettingsClientifiedEId|${bt.uZ}|_isAlive`, (tt => {
-             bt.isAlive = (0, Dt.b)("_isAlive", tt), (0, Kt.updateLocalPlayerHeldItem)()
-           })), bt.addedTime = Date.now(), bt._hasPriorityNametagSub = qt.k.subscribe(`otherEntitySettingsClientifiedEId|${bt.uZ}|hasPriorityNametag`, (tt => {
+           cJ.isAlive = (0, PJ.e)("_isAlive", null === (FJ = JJ.fY[JJ.Yk]) || void 0 === FJ || null === (iJ = FJ[cJ.EY]) || void 0 === iJ ? void 0 : iJ._isAlive), cJ._isAliveSub = sJ.j.subscribe(`otherEntitySettingsClientifiedEId|${cJ.EY}|_isAlive`, (JJ => {
+             cJ.isAlive = (0, PJ.e)("_isAlive", JJ), (0, nJ.updateLocalPlayerHeldItem)()
+           })), cJ.addedTime = Date.now(), cJ._hasPriorityNametagSub = sJ.j.subscribe(`otherEntitySettingsClientifiedEId|${cJ.EY}|hasPriorityNametag`, (JJ => {
```

#### 2845. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25632` → after: `L25467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25467) · [Before (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25632)

```diff
-             lN: Vt
+             aE: hJ
```

#### 2846. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25634` → after: `L25469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25469) · [Before (L25634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25634)

```diff
-           bt.meshEnabledCombinator = new dt.b(((dt, Kt) => {
+           cJ.meshEnabledCombinator = new eJ.d(((eJ, nJ) => {
```

#### 2847. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25638` → after: `L25473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25473) · [Before (L25638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25638)

```diff
-               Jt = Vt.vdt(jt),
+               iJ = hJ.HcJ(ZJ),
```

#### 2848. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25644` → after: `L25479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25479) · [Before (L25644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25644)

```diff
-               if (null !== (Tt = null === (nt = tt.WE[tt.xG][bt.uZ]) || void 0 === nt ? void 0 : nt.hasPriorityNametag) && void 0 !== Tt && Tt)
+               if (null !== (CJ = null === (tJ = JJ.fY[JJ.Yk][cJ.EY]) || void 0 === tJ ? void 0 : tJ.hasPriorityNametag) && void 0 !== CJ && CJ)
```

#### 2849. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25651-L25653` → after: `L25486-L25488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25486-L25488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25486-L25488) · [Before (L25651-L25653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25651-L25653)

```diff
-             ot && (ot.forceSetEnabled = !!Ct && null, ot.instance.TY(null !== (rt = ot.forceSetEnabled) && void 0 !== rt ? rt : ot.isEnabled));
-             bt.uZ !== tt.xG && (dt ? Vt.Vbt(jt, "collideTerrain") || Vt.wZ(jt, "collideTerrain") : Vt.Vbt(jt, "collideTerrain") && Vt.RP(jt, "collideTerrain")), jt === tt.xG && qt.k.kC("clientPlayerModelVisible", Ct)
-           })), Vt.getState(jt, Vt.names.NJ).enabledCombinator = new dt.b
+             gJ && (gJ.forceSetEnabled = !!FJ && null, gJ.instance.Xw(null !== (pJ = gJ.forceSetEnabled) && void 0 !== pJ ? pJ : gJ.isEnabled));
+             cJ.EY !== JJ.Yk && (eJ ? hJ.wZJ(ZJ, "collideTerrain") || hJ.aY(ZJ, "collideTerrain") : hJ.wZJ(ZJ, "collideTerrain") && hJ.vY(ZJ, "collideTerrain")), ZJ === JJ.Yk && sJ.j.ph("clientPlayerModelVisible", FJ)
+           })), hJ.getState(ZJ, hJ.names.fh).enabledCombinator = new eJ.d
```

#### 2850. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25655-L25656` → after: `L25490-L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25490-L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25490-L25491) · [Before (L25655-L25656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25655-L25656)

```diff
-         PU: function(tt, jt) {
-           qt.k.unsubscribe(jt._isAliveSub), qt.k.unsubscribe(jt._hasPriorityNametagSub)
+         wG: function(JJ, ZJ) {
+           sJ.j.unsubscribe(ZJ._isAliveSub), sJ.j.unsubscribe(ZJ._hasPriorityNametagSub)
```

#### 2851. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25661` → after: `L25496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25496) · [Before (L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25661)

```diff
-   40412: (tt, jt, bt) => {
+   40493: (JJ, ZJ, cJ) => {
```

#### 2852. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25665-L25666` → after: `L25500-L25501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25500-L25501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25500-L25501) · [Before (L25665-L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25665-L25666)

```diff
-     var dt = bt(39288),
-       qt = bt(39554);
+     var eJ = cJ(39306),
+       sJ = cJ(39523);
```

#### 2853. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25679` → after: `L25514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25514) · [Before (L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25679)

```diff
-           qt.b.dropExpired(Date.now())
+           sJ.d.dropExpired(Date.now())
```

#### 2854. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25681` → after: `L25516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25516) · [Before (L25681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25681)

```diff
-         vN: function(jt, bt) {
+         QE: function(ZJ, cJ) {
```

#### 2855. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25684` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25519) · [Before (L25684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25684)

```diff
-             const jt = tt.lN.ybt(Kt.uZ);
+             const ZJ = JJ.aE.UZJ(nJ.EY);
```

#### 2856. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25686-L25687` → after: `L25521-L25522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25521-L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25521-L25522) · [Before (L25686-L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25686-L25687)

```diff
-             const bt = (0, dt.k)(Kt.startedAtMs, Kt.endsAtMs, qt);
-             jt.mesh.iJ.set(bt, bt, bt), jt.offset[1] = Kt.centreOffsetY + Kt.halfHeight * (bt - dt.p)
+             const cJ = (0, eJ.j)(nJ.startedAtMs, nJ.endsAtMs, sJ);
+             ZJ.mesh.Nh.set(cJ, cJ, cJ), ZJ.offset[1] = nJ.centreOffsetY + nJ.halfHeight * (cJ - eJ.o)
```

#### 2857. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25693` → after: `L25528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25528) · [Before (L25693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25693)

```diff
-   40417: (tt, jt, bt) => {
+   40500: (JJ, ZJ, cJ) => {
```

#### 2858. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25698-L25699` → after: `L25533-L25534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25533-L25534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25533-L25534) · [Before (L25698-L25699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25698-L25699)

```diff
-     var dt = bt(182),
-       qt = bt(365),
+     var eJ = cJ(186),
+       sJ = cJ(387),
```

#### 2859. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25701-L25703` → after: `L25536-L25538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25536-L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25536-L25538) · [Before (L25701-L25703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25701-L25703)

```diff
-       Wt = bt(37872),
-       Dt = bt(2381),
-       Qt = bt(38520);
+       WJ = cJ(37955),
+       PJ = cJ(2396),
+       xJ = cJ(38561);
```

#### 2860. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25707` → after: `L25542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25542) · [Before (L25707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25707)

```diff
-       pt = dt.e.VJ,
+       SJ = eJ.h.kh,
```

#### 2861. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25723` → after: `L25558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25558) · [Before (L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25723)

```diff
-       let lt = new Float64Array(2 * dt.e.maxNumVisibleEntitiesOfSingleType);
+       let wJ = new Float64Array(2 * eJ.h.maxNumVisibleEntitiesOfSingleType);
```

#### 2862. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25730` → after: `L25565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25565) · [Before (L25730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25730)

```diff
-         const dt = `${tt}|${jt}|${bt}`,
+         const eJ = `${JJ}|${ZJ}|${cJ}`,
```

#### 2863. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25748` → after: `L25583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25583) · [Before (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25748)

```diff
-           FC: null,
+           Ch: null,
```

#### 2864. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25758-L25761` → after: `L25593-L25596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25593-L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25593-L25596) · [Before (L25758-L25761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25758-L25761)

```diff
-         zN: function(bt, dt) {
-           if (!dt.addMeshComponent || !dt.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${dt.addMeshComponent} ${dt.removeMeshComponent}`);
-           if (dt._lastPos = Kt().create(), Kt().copy(dt._lastPos, tt.lN.zB(bt)), null !== dt.movingHideDist && qt.add(dt), 0 === jt.size && (Kt().set(Yt, 1 / 0, 1 / 0, 1 / 0), Kt().copy(Bt, Yt)), st(dt), ct(dt, dt._competesForCap), dt.immediatelyUpdate) {
-             Mt(dt, tt.lN.zB(tt.xG))
+         qE: function(cJ, eJ) {
+           if (!eJ.addMeshComponent || !eJ.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${eJ.addMeshComponent} ${eJ.removeMeshComponent}`);
+           if (eJ._lastPos = nJ().create(), nJ().copy(eJ._lastPos, JJ.aE.vI(cJ)), null !== eJ.movingHideDist && sJ.add(eJ), 0 === ZJ.size && (nJ().set(AJ, 1 / 0, 1 / 0, 1 / 0), nJ().copy(LJ, AJ)), VJ(eJ), QJ(eJ, eJ._competesForCap), eJ.immediatelyUpdate) {
+             vJ(eJ, JJ.aE.vI(JJ.Yk))
```

#### 2865. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25764` → after: `L25599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25599) · [Before (L25764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25764)

```diff
-         PU: function(tt, jt) {
+         wG: function(JJ, ZJ) {
```

#### 2866. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25768` → after: `L25603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25603) · [Before (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25768)

```diff
-           const Qt = tt.camera.zB(),
+           const xJ = JJ.camera.vI(),
```

#### 2867. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25781` → after: `L25616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25616) · [Before (L25781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25781)

```diff
-                 if (qt.size < dt.e.maxNumVisibleEntitiesOfSingleType) {
+                 if (sJ.size < eJ.h.maxNumVisibleEntitiesOfSingleType) {
```

#### 2868. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25787-L25788` → after: `L25622-L25623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25622-L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25622-L25623) · [Before (L25787-L25788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25787-L25788)

```diff
-                 for (const bt of qt) lt[Wt++] = Kt().sqrDist(jt, tt.lN.zB(bt.uZ));
-                 zt.set(bt, ot(lt, Wt, dt.e.maxNumVisibleEntitiesOfSingleType - 1))
+                 for (const cJ of sJ) wJ[WJ++] = nJ().sqrDist(ZJ, JJ.aE.vI(cJ.EY));
+                 IJ.set(cJ, gJ(wJ, WJ, eJ.h.maxNumVisibleEntitiesOfSingleType - 1))
```

#### 2869. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25792` → after: `L25627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25627) · [Before (L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25792)

```diff
-             const bt = tt.lN.zB(jt.uZ);
+             const cJ = JJ.aE.vI(ZJ.EY);
```

#### 2870. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25797` → after: `L25632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25632) · [Before (L25797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25797)

```diff
-           if (!Ot) tt: for (const tt of bt)
+           if (!HJ) JJ: for (const JJ of cJ)
```

#### 2871. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25811-L25812` → after: `L25646-L25647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25646-L25647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25646-L25647) · [Before (L25811-L25812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25811-L25812)

```diff
-           lN: qt
-         } = tt, Jt = jt.uZ, Vt = qt.zB(Jt);
+           aE: sJ
+         } = JJ, iJ = ZJ.EY, hJ = sJ.vI(iJ);
```

#### 2872. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25820` → after: `L25655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25655) · [Before (L25820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25820)

```diff
-           Tt = Math.max(pt, null !== (dt = jt.movingHideDist) && void 0 !== dt ? dt : 0),
+           CJ = Math.max(SJ, null !== (eJ = ZJ.movingHideDist) && void 0 !== eJ ? eJ : 0),
```

#### 2873. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25822` → after: `L25657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25657) · [Before (L25822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25822)

```diff
-           ot = nt && (jt.displayOutsideLoadedChunk || (0, Dt.d)().o5(Math.floor(Vt[0]), Math.floor(Vt[1]), Math.floor(Vt[2])));
+           gJ = tJ && (ZJ.displayOutsideLoadedChunk || (0, PJ.c)().Zm(Math.floor(hJ[0]), Math.floor(hJ[1]), Math.floor(hJ[2])));
```

#### 2874. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25824` → after: `L25659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25659) · [Before (L25824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25824)

```diff
-         const rt = zt.get(jt.FC),
+         const pJ = IJ.get(ZJ.Ch),
```

#### 2875. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25826` → after: `L25661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25661) · [Before (L25826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25826)

```diff
-         jt.isMeshShown !== it && (it ? (qt.ybt(Jt) || (jt.addMeshComponent(), (0, Qt.h)(tt, Jt)), jt.addShadow && !qt.getState(Jt, qt.names.NJ) && (qt.wZ(Jt, qt.names.NJ, {
+         ZJ.isMeshShown !== qJ && (qJ ? (sJ.UZJ(iJ) || (ZJ.addMeshComponent(), (0, xJ.j)(JJ, iJ)), ZJ.addShadow && !sJ.getState(iJ, sJ.names.fh) && (sJ.aY(iJ, sJ.names.fh, {
```

#### 2876. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25828` → after: `L25663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25663) · [Before (L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25828)

```diff
-         }), qt.getState(Jt, qt.names.NJ).enabledCombinator = new Wt.b)) : (jt.removeMeshComponent(), jt.addShadow && qt.getState(Jt, qt.names.NJ) && qt.RP(Jt, qt.names.NJ)), jt.isMeshShown = it)
+         }), sJ.getState(iJ, sJ.names.fh).enabledCombinator = new WJ.d)) : (ZJ.removeMeshComponent(), ZJ.addShadow && sJ.getState(iJ, sJ.names.fh) && sJ.vY(iJ, sJ.names.fh)), ZJ.isMeshShown = qJ)
```

#### 2877. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25846-L25848` → after: `L25681-L25683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25681-L25683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25681-L25683) · [Before (L25846-L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25846-L25848)

```diff
-         if (tt._competesForCap = jt, !tt.FC) return;
-         let bt = Rt.get(tt.FC);
-         jt ? (bt || (bt = new Set, Rt.set(tt.FC, bt)), bt.add(tt)) : bt && (bt.delete(tt), 0 === bt.size && (Rt.delete(tt.FC), zt.delete(tt.FC)))
+         if (JJ._competesForCap = ZJ, !JJ.Ch) return;
+         let cJ = jJ.get(JJ.Ch);
+         ZJ ? (cJ || (cJ = new Set, jJ.set(JJ.Ch, cJ)), cJ.add(JJ)) : cJ && (cJ.delete(JJ), 0 === cJ.size && (jJ.delete(JJ.Ch), IJ.delete(JJ.Ch)))
```

#### 2878. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25852` → after: `L25687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25687) · [Before (L25852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25852)

```diff
-         let dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.lN.zB(bt.uZ);
+         let eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ.aE.vI(cJ.EY);
```

#### 2879. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25859` → after: `L25694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25694) · [Before (L25859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25859)

```diff
-         const Qt = `${qt}|${Kt}|${Wt}`,
+         const xJ = `${sJ}|${nJ}|${WJ}`,
```

#### 2880. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25924` → after: `L25759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25759) · [Before (L25924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25924)

```diff
-       return Math.max(tt.hideDist, null !== (jt = tt.movingHideDist) && void 0 !== jt ? jt : 0)
+       return Math.max(JJ.hideDist, null !== (ZJ = JJ.movingHideDist) && void 0 !== ZJ ? ZJ : 0)
```

#### 2881. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25930` → after: `L25765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25765) · [Before (L25930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25930)

```diff
-       return jt < bt ? bt - jt : jt > dt ? jt - dt : 0
+       return ZJ < cJ ? cJ - ZJ : ZJ > eJ ? ZJ - eJ : 0
```

#### 2882. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25933` → after: `L25768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25768) · [Before (L25933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25933)

```diff
-   40266: (tt, jt, bt) => {
+   40355: (JJ, ZJ, cJ) => {
```

#### 2883. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25938-L25944` → after: `L25773-L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25773-L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25773-L25779) · [Before (L25938-L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25938-L25944)

```diff
-     var dt = bt(39013),
-       qt = bt(38535),
-       Kt = bt(38614),
-       Wt = bt(38603),
-       Dt = bt(39076),
-       Qt = bt(39588),
-       Ct = bt(39602);
+     var eJ = cJ(39045),
+       sJ = cJ(38570),
+       nJ = cJ(38655),
+       WJ = cJ(38643),
+       PJ = cJ(39111),
+       xJ = cJ(39559),
+       FJ = cJ(39568);
```

#### 2884. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25951-L25952` → after: `L25786-L25787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25786-L25787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25786-L25787) · [Before (L25951-L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25951-L25952)

```diff
-           iZ: null,
-           pqt: null,
+           FY: null,
+           FeJ: null,
```

#### 2885. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25968-L25969` → after: `L25803-L25804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25803-L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25803-L25804) · [Before (L25968-L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25968-L25969)

```diff
-         vN: function(jt, bt) {
-           for (const dt of bt) dt.pqt.Iqt && ((0, qt.pausesOutOfView)(tt, dt.uZ, dt.iZ) ? (dt._posePaused = !0, pt(tt, dt, jt)) : Tt(tt, dt, jt))
+         QE: function(ZJ, cJ) {
+           for (const eJ of cJ) eJ.FeJ.ieJ && ((0, sJ.pausesOutOfView)(JJ, eJ.EY, eJ.FY) ? (eJ._posePaused = !0, SJ(JJ, eJ, ZJ)) : CJ(JJ, eJ, ZJ))
```

#### 2886. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25975` → after: `L25810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25810) · [Before (L25975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25975)

```diff
-       const bt = tt.lN.Odt(jt);
+       const cJ = JJ.aE.acJ(ZJ);
```

#### 2887. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25980` → after: `L25815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25815) · [Before (L25980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25980)

```diff
-       const dt = tt.lN.tdt(jt.uZ);
+       const eJ = JJ.aE.ecJ(ZJ.EY);
```

#### 2888. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25983` → after: `L25818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25818) · [Before (L25983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25983)

```diff
-       (0, Ct.c)(tt, jt.uZ) || "gliding" === qt || "driving" === qt || (it(tt, jt) ? Rt(tt, jt, dt) : "zombie" !== qt && zt(tt, jt, dt, It(tt, jt), bt))
+       (0, FJ.d)(JJ, ZJ.EY) || "gliding" === sJ || "driving" === sJ || (qJ(JJ, ZJ) ? jJ(JJ, ZJ, eJ) : "zombie" !== sJ && IJ(JJ, ZJ, eJ, RJ(JJ, ZJ), cJ))
```

#### 2889. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25987` → after: `L25822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25822) · [Before (L25987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25987)

```diff
-       return tt.lN.getState(jt.uZ, "animator")
+       return JJ.aE.getState(ZJ.EY, "animator")
```

#### 2890. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25993` → after: `L25828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25828) · [Before (L25993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25993)

```diff
-       const qt = tt.lN.tdt(jt.uZ),
+       const sJ = JJ.aE.ecJ(ZJ.EY),
```

#### 2891. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L25997-L25998` → after: `L25832-L25833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25832-L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25832-L25833) · [Before (L25997-L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L25997-L25998)

```diff
-         Vt = jt.uZ === tt.xG ? Dt.d.getPlayerFacingPitch(tt) : qt.cameraPitch,
-         pt = null === (dt = tt.lN.Ydt(jt.uZ)) || void 0 === dt ? void 0 : dt.oN,
+         hJ = ZJ.EY === JJ.Yk ? PJ.b.getPlayerFacingPitch(JJ) : sJ.cameraPitch,
+         SJ = null === (eJ = JJ.aE.bcJ(ZJ.EY)) || void 0 === eJ ? void 0 : eJ.WE,
```

#### 2892. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26000` → after: `L25835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25835) · [Before (L26000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26000)

```diff
-         ot = (0, Ct.c)(tt, jt.uZ),
+         gJ = (0, FJ.d)(JJ, ZJ.EY),
```

#### 2893. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26002` → after: `L25837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25837) · [Before (L26002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26002)

```diff
-         Mt = (0, Qt.getRigController)(tt, jt.uZ),
+         vJ = (0, xJ.getRigController)(JJ, ZJ.EY),
```

#### 2894. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26030` → after: `L25865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25865) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26030)

```diff
-         Ct = Dt ? tt.lN.getState(jt.uZ, "updateWalkingState").walkingAngle : 0;
+         FJ = PJ ? JJ.aE.getState(ZJ.EY, "updateWalkingState").walkingAngle : 0;
```

#### 2895. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26043` → after: `L25878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25878) · [Before (L26043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26043)

```diff
-       return (0, Qt.rigHasAction)(tt, jt.uZ, dt.h)
+       return (0, xJ.rigHasAction)(JJ, ZJ.EY, eJ.s)
```

#### 2896. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26047` → after: `L25882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25882) · [Before (L26047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26047)

```diff
-       (!jt.consumedNetworkArmSwing || bt.armSwinging && !(0, Qt.rigActionPlaying)(tt, jt.uZ, dt.h)) && (0, Qt.playRigAction)(tt, jt.uZ, dt.h), jt.consumedNetworkArmSwing = !0, jt._queuedSwing = !1
+       (!ZJ.consumedNetworkArmSwing || cJ.armSwinging && !(0, xJ.rigActionPlaying)(JJ, ZJ.EY, eJ.s)) && (0, xJ.playRigAction)(JJ, ZJ.EY, eJ.s), ZJ.consumedNetworkArmSwing = !0, ZJ._queuedSwing = !1
```

#### 2897. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26052` → after: `L25887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25887) · [Before (L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26052)

```diff
-       const Dt = tt.KU,
+       const PJ = JJ.sG,
```

#### 2898. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26055` → after: `L25890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25890) · [Before (L26055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26055)

```diff
-           Rb: Ct
+           tc: FJ
```

#### 2899. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26057` → after: `L25892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25892) · [Before (L26057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26057)

```diff
-       bt.armSwinging || !jt.consumedNetworkArmSwing ? (jt.consumedNetworkArmSwing = !0, Qt >= Ct ? (Kt = qt / Ct, jt._queuedSwing = !1) : Qt >= .65 * Ct && !jt._queuedSwing && (jt._queuedSwing = !0)) : jt._queuedSwing && Qt >= Ct && (Kt = Math.min(qt, Qt - Ct) / Ct, jt._queuedSwi … [truncated]
+       cJ.armSwinging || !ZJ.consumedNetworkArmSwing ? (ZJ.consumedNetworkArmSwing = !0, xJ >= FJ ? (nJ = sJ / FJ, ZJ._queuedSwing = !1) : xJ >= .65 * FJ && !ZJ._queuedSwing && (ZJ._queuedSwing = !0)) : ZJ._queuedSwing && xJ >= FJ && (nJ = Math.min(sJ, xJ - FJ) / FJ, ZJ._queuedSwi … [truncated]
```

#### 2900. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26071-L26072` → after: `L25906-L25907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25906-L25907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25906-L25907) · [Before (L26071-L26072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26071-L26072)

```diff
-       const bt = tt.lN.tdt(jt.uZ),
-         dt = jt.uZ === tt.xG ? Dt.d.getPlayerFacingPitch(tt) : bt.cameraPitch,
+       const cJ = JJ.aE.ecJ(ZJ.EY),
+         eJ = ZJ.EY === JJ.Yk ? PJ.b.getPlayerFacingPitch(JJ) : cJ.cameraPitch,
```

#### 2901. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26080` → after: `L25915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25915) · [Before (L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26080)

```diff
-       } = tt.lN.getState(jt.uZ, "updateWalkingState"), qt = It(tt, jt);
+       } = JJ.aE.getState(ZJ.EY, "updateWalkingState"), sJ = RJ(JJ, ZJ);
```

#### 2902. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26091-L26093` → after: `L25926-L25928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25926-L25928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25926-L25928) · [Before (L26091-L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26091-L26093)

```diff
-     const St = (0, Kt.e)({
-       Rb: 250,
-       lb: {
+     const aJ = (0, nJ.i)({
+       tc: 250,
+       qc: {
```

#### 2903. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26098` → after: `L25933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25933) · [Before (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26098)

```diff
-               Nb: "catmull-rom-spline",
+               wc: "catmull-rom-spline",
```

#### 2904. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26104` → after: `L25939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25939) · [Before (L26104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26104)

```diff
-               Nb: "catmull-rom-spline",
+               wc: "catmull-rom-spline",
```

#### 2905. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26110` → after: `L25945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25945) · [Before (L26110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26110)

```diff
-               Nb: "catmull-rom-spline",
+               wc: "catmull-rom-spline",
```

#### 2906. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26116` → after: `L25951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25951) · [Before (L26116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26116)

```diff
-               Nb: "catmull-rom-spline",
+               wc: "catmull-rom-spline",
```

#### 2907. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26122` → after: `L25957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25957) · [Before (L26122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26122)

```diff
-               Nb: "catmull-rom-spline",
+               wc: "catmull-rom-spline",
```

#### 2908. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26130` → after: `L25965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25965) · [Before (L26130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26130)

```diff
-   40423: (tt, jt, bt) => {
+   40506: (JJ, ZJ, cJ) => {
```

#### 2909. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26134` → after: `L25969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25969) · [Before (L26134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26134)

```diff
-     var dt = bt(2381);
+     var eJ = cJ(2396);
```

#### 2910. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26146` → after: `L25981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25981) · [Before (L26146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26146)

```diff
-         zN: function(tt, bt) {
+         qE: function(JJ, cJ) {
```

#### 2911. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26155-L26156` → after: `L25990-L25991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25990-L25991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25990-L25991) · [Before (L26155-L26156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26155-L26156)

```diff
-         const bt = tt.lN.zB(jt.uZ),
-           qt = (0, dt.d)().o5(bt[0], bt[1], bt[2]);
+         const cJ = JJ.aE.vI(ZJ.EY),
+           sJ = (0, eJ.c)().Zm(cJ[0], cJ[1], cJ[2]);
```

#### 2912. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26161` → after: `L25996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR25996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L25996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L25996) · [Before (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26161)

```diff
-   40307: (tt, jt, bt) => {
+   40397: (JJ, ZJ, cJ) => {
```

#### 2913. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26166-L26173` → after: `L26001-L26008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26001-L26008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26001-L26008) · [Before (L26166-L26173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26166-L26173)

```diff
-     var dt = bt(38660),
-       qt = bt(37833),
-       Kt = bt(38543),
-       Wt = bt(39401),
-       Dt = bt(38831);
-     const Qt = Kt.sI.Up(),
-       Ct = new Kt.sI(0, -.5, .5),
-       Jt = new Kt.sI(.16, .01, .1).scaleInPlace(1.4),
+     var eJ = cJ(38699),
+       sJ = cJ(37909),
+       nJ = cJ(38576),
+       WJ = cJ(39405),
+       PJ = cJ(38865);
+     const xJ = nJ.Jt.Up(),
+       FJ = new nJ.Jt(0, -.5, .5),
+       iJ = new nJ.Jt(.16, .01, .1).scaleInPlace(1.4),
```

#### 2914. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26200-L26202` → after: `L26035-L26037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26035-L26037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26035-L26037) · [Before (L26200-L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26200-L26202)

```diff
-         zN: function(jt, bt) {
-           if (bt._targetEId = (0, qt.b)(bt.lineToEId), !tt.lN.W8(bt.uZ)) return console.warn(`Skipping line from entity ${bt.uZ}, which has no position`), void tt.lN.RP(bt.uZ, "lineToEntity");
-           bt._thisPos = Kt.sI.Zero(), bt._targetPos = Kt.sI.Zero(), bt._forward = Kt.sI.Zero(), bt._right = Kt.sI.Zero(), bt._up = Kt.sI.Zero(), bt._quat = Kt.Quaternion.Zero(), bt._displacement = Kt.sI.Zero(), bt._cameraOffset = Kt.sI.Zero(), bt._initialCameraOffset = Kt.sI.Zero … [truncated]
+         qE: function(ZJ, cJ) {
+           if (cJ._targetEId = (0, sJ.d)(cJ.lineToEId), !JJ.aE.WU(cJ.EY)) return console.warn(`Skipping line from entity ${cJ.EY}, which has no position`), void JJ.aE.vY(cJ.EY, "lineToEntity");
+           cJ._thisPos = nJ.Jt.Zero(), cJ._targetPos = nJ.Jt.Zero(), cJ._forward = nJ.Jt.Zero(), cJ._right = nJ.Jt.Zero(), cJ._up = nJ.Jt.Zero(), cJ._quat = nJ.Quaternion.Zero(), cJ._displacement = nJ.Jt.Zero(), cJ._cameraOffset = nJ.Jt.Zero(), cJ._initialCameraOffset = nJ.Jt.Zero … [truncated]
```

#### 2915. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26213` → after: `L26048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26048) · [Before (L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26213)

```diff
-           }()), bt._line.color = pt, bt._line.ZT = !1, tt.zJ.uT(bt._line)
+           }()), cJ._line.color = SJ, cJ._line.Rg = !1, JJ.Dh.tg(cJ._line)
```

#### 2916. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26215` → after: `L26050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26050) · [Before (L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26215)

```diff
-         PU: function(tt, jt) {
+         wG: function(JJ, ZJ) {
```

#### 2917. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26218` → after: `L26053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26053) · [Before (L26218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26218)

```diff
-         vN: function(jt, bt) {
+         QE: function(ZJ, cJ) {
```

#### 2918. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26225-L26228` → after: `L26060-L26063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26060-L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26060-L26063) · [Before (L26225-L26228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26225-L26228)

```diff
-       const bt = tt.lN.W8(jt._targetEId);
-       if (!bt) return jt._line.TY(!1), void(jt._enabled = null);
-       const dt = jt._thisPos.wC(tt.lN.W8(jt.uZ).Y_);
-       (0, Dt.p)(jt._line, dt.x, dt.y, dt.z);
+       const cJ = JJ.aE.WU(ZJ._targetEId);
+       if (!cJ) return ZJ._line.Xw(!1), void(ZJ._enabled = null);
+       const eJ = ZJ._thisPos.jh(JJ.aE.WU(ZJ.EY).jT);
+       (0, PJ.o)(ZJ._line, eJ.x, eJ.y, eJ.z);
```

#### 2919. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26232-L26234` → after: `L26067-L26069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26067-L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26067-L26069) · [Before (L26232-L26234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26232-L26234)

```diff
-               Wt = tt.lN.Odt(jt._targetEId);
-             if (!Wt) return qt.wC(dt.Y_), Rt.NON_HUMANOID;
-             const Dt = tt.zJ.bZ,
+               WJ = JJ.aE.acJ(ZJ._targetEId);
+             if (!WJ) return sJ.jh(eJ.jT), jJ.NON_HUMANOID;
+             const PJ = JJ.Dh.ZY,
```

#### 2920. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26236` → after: `L26071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26071) · [Before (L26236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26236)

```diff
-                 iZ: Qt
+                 FY: xJ
```

#### 2921. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26241` → after: `L26076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26076) · [Before (L26241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26241)

```diff
-               return Kt.sI.TransformCoordinatesToRef(Ct, tt, qt), Rt.THIRD_PERSON_HUMANOID
+               return nJ.Jt.TransformCoordinatesToRef(FJ, JJ, sJ), jJ.THIRD_PERSON_HUMANOID
```

#### 2922. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26243-L26246` → after: `L26078-L26081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26078-L26081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26078-L26081) · [Before (L26243-L26246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26243-L26246)

```diff
-             if (jt._targetEId !== tt.xG) return qt.wC(dt.Y_), qt.y += .8, Rt.THIRD_PERSON_HUMANOID;
-             const pt = tt.camera.pitch + tt.camera.Kn[0],
-               It = tt.camera.heading + tt.camera.Kn[1],
-               Tt = tt.camera.QJ + tt.camera.Kn[2];
+             if (ZJ._targetEId !== JJ.Yk) return sJ.jh(eJ.jT), sJ.y += .8, jJ.THIRD_PERSON_HUMANOID;
+             const SJ = JJ.camera.pitch + JJ.camera.Gg[0],
+               RJ = JJ.camera.heading + JJ.camera.Gg[1],
+               CJ = JJ.camera.Qh + JJ.camera.Gg[2];
```

#### 2923. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26248` → after: `L26083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26083) · [Before (L26248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26248)

```diff
-             const nt = tt.lN.W8(tt.camera.X3).Y_;
+             const tJ = JJ.aE.WU(JJ.camera.yX).jT;
```

#### 2924. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26252` → after: `L26087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26087) · [Before (L26252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26252)

```diff
-           jt._targetPos.subtractToRef(bt, jt._displacement), null === jt._enabled ? qt === Rt.FIRST_PERSON_HUMANOID ? (jt._initialCameraOffset.Tm(jt._cameraOffset), jt._enabled = !1, jt._line.TY(!1)) : (jt._enabled = !0, jt._line.TY(!0)) : !1 !== jt._enabled || qt === Rt.FIRST_PE … [truncated]
+           ZJ._targetPos.subtractToRef(cJ, ZJ._displacement), null === ZJ._enabled ? sJ === jJ.FIRST_PERSON_HUMANOID ? (ZJ._initialCameraOffset.yV(ZJ._cameraOffset), ZJ._enabled = !1, ZJ._line.Xw(!1)) : (ZJ._enabled = !0, ZJ._line.Xw(!0)) : !1 !== ZJ._enabled || sJ === jJ.FIRST_PE … [truncated]
```

#### 2925. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26257-L26258` → after: `L26092-L26093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26092-L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26092-L26093) · [Before (L26257-L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26257-L26258)

```diff
-         ot = Kt.sI.CrossToRef(Qt, pt, jt._right).normalizeToRef(jt._right),
-         rt = Kt.sI.CrossToRef(pt, ot, jt._up),
+         gJ = nJ.Jt.CrossToRef(xJ, SJ, ZJ._right).normalizeToRef(ZJ._right),
+         pJ = nJ.Jt.CrossToRef(SJ, gJ, ZJ._up),
```

#### 2926. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26260` → after: `L26095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26095) · [Before (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26260)

```diff
-       (0, Dt.r)(jt._line, it.x, it.y, it.z, it.w);
+       (0, PJ.p)(ZJ._line, qJ.x, qJ.y, qJ.z, qJ.w);
```

#### 2927. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26262` → after: `L26097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26097) · [Before (L26262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26262)

```diff
-       jt._line.iJ.set(1, zt, Wt)
+       ZJ._line.Nh.set(1, IJ, WJ)
```

#### 2928. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26268` → after: `L26103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26103) · [Before (L26268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26268)

```diff
-   40426: (tt, jt, bt) => {
+   40510: (JJ, ZJ, cJ) => {
```

#### 2929. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26273-L26275` → after: `L26108-L26110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26108-L26110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26108-L26110) · [Before (L26273-L26275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26273-L26275)

```diff
-     var dt = bt(2367),
-       qt = bt(37872),
-       Kt = bt(365),
+     var eJ = cJ(2376),
+       sJ = cJ(37955),
+       nJ = cJ(387),
```

#### 2930. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26277-L26280` → after: `L26112-L26115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26112-L26115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26112-L26115) · [Before (L26277-L26280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26277-L26280)

```diff
-       Dt = bt(19),
-       Qt = bt(2085),
-       Ct = bt(2031),
-       Jt = bt(7407),
+       PJ = cJ(18),
+       xJ = cJ(2113),
+       FJ = cJ(2040),
+       iJ = cJ(7537),
```

#### 2931. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26282-L26285` → after: `L26117-L26120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26117-L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26117-L26120) · [Before (L26282-L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26282-L26285)

```diff
-       pt = bt(772),
-       It = bt(2381),
-       Tt = bt(1246),
-       nt = bt(348);
+       SJ = cJ(770),
+       RJ = cJ(2396),
+       CJ = cJ(1247),
+       tJ = cJ(378);
```

#### 2932. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26290` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26125) · [Before (L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26290)

```diff
-       return (0, pt.l)(Vt.e.get("clientEscMenuOptions").cameraFOV)
+       return (0, SJ.p)(hJ.d.get("clientEscMenuOptions").cameraFOV)
```

#### 2933. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26297` → after: `L26132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26132) · [Before (L26297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26297)

```diff
-         const jt = (0, It.d)().getEyeCappingBodyHeight(tt.xG);
+         const ZJ = (0, RJ.c)().getEyeCappingBodyHeight(JJ.Yk);
```

#### 2934. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26299-L26300` → after: `L26134-L26135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26134-L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26134-L26135) · [Before (L26299-L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26299-L26300)

```diff
-         const bt = tt.zJ.W9();
-         return (0, pt.k)(jt, bt.near, bt.fov, (0, pt.g)(tt.zJ.engine))
+         const cJ = JJ.Dh.I3();
+         return (0, SJ.l)(ZJ, cJ.near, cJ.fov, (0, SJ.h)(JJ.Dh.engine))
```

#### 2935. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26302-L26303` → after: `L26137-L26138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26137-L26138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26137-L26138) · [Before (L26302-L26303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26302-L26303)

```diff
-       return Qt.e.subscribe("movementBasedFovScale", (tt => {
-         jt = "number" === typeof tt && isFinite(tt) ? tt : 1
+       return xJ.b.subscribe("movementBasedFovScale", (JJ => {
+         ZJ = "number" === typeof JJ && isFinite(JJ) ? JJ : 1
```

#### 2936. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26306-L26308` → after: `L26141-L26143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26141-L26143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26141-L26143) · [Before (L26306-L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26306-L26308)

```diff
-       })), Dt.k.subscribe(`entityScale|${tt.xG}`, (function() {
-         const jt = tt.lN.Pdt(tt.camera.X3);
-         jt && ((0, It.d)().removeFromEyeHeightCache(tt.xG), jt.offset[1] = Math.min((0, It.d)().getLifeformEyeHeight(tt.xG), bt()))
+       })), PJ.j.subscribe(`entityScale|${JJ.Yk}`, (function() {
+         const ZJ = JJ.aE.ucJ(JJ.camera.yX);
+         ZJ && ((0, RJ.c)().removeFromEyeHeightCache(JJ.Yk), ZJ.offset[1] = Math.min((0, RJ.c)().getLifeformEyeHeight(JJ.Yk), cJ()))
```

#### 2937. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26314` → after: `L26149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26149) · [Before (L26314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26314)

```diff
-           fovMultiplier: new qt.i,
+           fovMultiplier: new sJ.g,
```

#### 2938. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26321` → after: `L26156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26156) · [Before (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26321)

```diff
-         vN: function(dt, qt) {
+         QE: function(eJ, sJ) {
```

#### 2939. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26323-L26327` → after: `L26158-L26162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26158-L26162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26158-L26162) · [Before (L26323-L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26323-L26327)

```diff
-             const qt = tt.lN.Pdt(tt.camera.X3),
-               Dt = tt.lN.getState(Kt.uZ, "movement"),
-               Qt = tt.lN.sbt(Kt.uZ).physicsState,
-               it = tt.lN.Dk(Kt.uZ);
-             Wt().set(ot, it.Vn[0], Qt.type === Jt.t.GLIDER ? it.Vn[1] : 0, it.Vn[2]);
+             const sJ = JJ.aE.ucJ(JJ.camera.yX),
+               PJ = JJ.aE.getState(nJ.EY, "movement"),
+               xJ = JJ.aE.YZJ(nJ.EY).physicsState,
+               qJ = JJ.aE.PD(nJ.EY);
+             WJ().set(gJ, qJ.Kg[0], xJ.type === iJ.o.GLIDER ? qJ.Kg[1] : 0, qJ.Kg[2]);
```

#### 2940. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26329-L26335` → after: `L26164-L26170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26164-L26170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26164-L26170) · [Before (L26329-L26335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26329-L26335)

```diff
-               zt = 4 * (Dt._flying ? tt.aY.flySpeedMultiplier : 1);
-             let lt = pt.f;
-             Rt > zt && (lt += Math.min(.033 * (Rt - 4), .5) * jt), lt *= Kt.fovMultiplier.getTotalMultipliedVal(), Kt.zoomKeyPressed && tt.aY.canUseZoomKey && (lt *= .2), lt *= Vt.e.get("clientEscMenuOptions").cameraFOV / 100, lt = Math.min(lt, pt.d), Kt.movementBasedFov = Kt.mov … [truncated]
-             const Bt = (0, It.d)().getLifeformEyeHeight(Kt.uZ);
-             if (rt[1] += Bt, !1 === Vt.e.get("clientEscMenuOptions").disableBobbing) {
-               const jt = (0, It.d)().getIsStoodOnBlock(Kt.uZ);
-               0 === Rt || !1 === jt || 0 !== tt.camera.Z8 ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += dt / (140 - 2 * (0, Ct.h)(Rt, 1, 100));
+               IJ = 4 * (PJ._flying ? JJ.Iw.flySpeedMultiplier : 1);
+             let wJ = SJ.g;
+             jJ > IJ && (wJ += Math.min(.033 * (jJ - 4), .5) * ZJ), wJ *= nJ.fovMultiplier.getTotalMultipliedVal(), nJ.zoomKeyPressed && JJ.Iw.canUseZoomKey && (wJ *= .2), wJ *= hJ.d.get("clientEscMenuOptions").cameraFOV / 100, wJ = Math.min(wJ, SJ.e), nJ.movementBasedFov = nJ.mov … [truncated]
+             const LJ = (0, RJ.c)().getLifeformEyeHeight(nJ.EY);
+             if (pJ[1] += LJ, !1 === hJ.d.get("clientEscMenuOptions").disableBobbing) {
+               const ZJ = (0, RJ.c)().getIsStoodOnBlock(nJ.EY);
+               0 === jJ || !1 === ZJ || 0 !== JJ.camera.PU ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += eJ / (140 - 2 * (0, FJ.d)(jJ, 1, 100));
```

#### 2941. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26337` → after: `L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26172) · [Before (L26337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26337)

```diff
-               this.state.bobbleValue = (0, Tt.ob)(this.state.bobbleValue, bt, .1);
+               this.state.bobbleValue = (0, CJ.nb)(this.state.bobbleValue, cJ, .1);
```

#### 2942. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26341` → after: `L26176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26176) · [Before (L26341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26341)

```diff
-             const Yt = (0, It.d)().v_(Kt.uZ),
+             const AJ = (0, RJ.c)().aT(nJ.EY),
```

#### 2943. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26344` → after: `L26179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26179) · [Before (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26344)

```diff
-               for (let tt = 0; tt < 3; tt++) qt.offset[tt] = (0, Tt.ob)(qt.offset[tt], rt[tt], Nt);
+               for (let JJ = 0; JJ < 3; JJ++) sJ.offset[JJ] = (0, CJ.nb)(sJ.offset[JJ], pJ[JJ], bJ);
```

#### 2944. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26353` → after: `L26188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26188) · [Before (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26353)

```diff
-   40433: (tt, jt, bt) => {
+   40518: (JJ, ZJ, cJ) => {
```

#### 2945. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26357-L26358` → after: `L26192-L26193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26192-L26193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26192-L26193) · [Before (L26357-L26358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26357-L26358)

```diff
-     var dt = bt(5645),
-       qt = bt(182);
+     var eJ = cJ(5730),
+       sJ = cJ(186);
```

#### 2946. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26384-L26387` → after: `L26219-L26222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26219-L26222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26219-L26222) · [Before (L26384-L26387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26384-L26387)

```diff
-           const Ct = tt.lN.zB(tt.xG),
-             Jt = tt.camera.h_(),
-             Vt = tt.camera.e_();
-           jt[0] = Ct[2], jt[1] = Ct[1] + qt.e.ao * qt.e.playerEyeToHeightRatio, jt[2] = Ct[0], jt[3] = Jt[2], jt[4] = Jt[1], jt[5] = Jt[0], jt[6] = Vt[2], jt[7] = Vt[1], jt[8] = Vt[0];
+           const FJ = JJ.aE.vI(JJ.Yk),
+             iJ = JJ.camera.B5(),
+             hJ = JJ.camera.i5();
+           ZJ[0] = FJ[2], ZJ[1] = FJ[1] + sJ.h.Ip * sJ.h.playerEyeToHeightRatio, ZJ[2] = FJ[0], ZJ[3] = iJ[2], ZJ[4] = iJ[1], ZJ[5] = iJ[0], ZJ[6] = hJ[2], ZJ[7] = hJ[1], ZJ[8] = hJ[0];
```

#### 2947. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26393` → after: `L26228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26228) · [Before (L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26393)

```diff
-         vN: null
+         QE: null
```

#### 2948. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26397` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26232) · [Before (L26397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26397)

```diff
-   40439: (tt, jt, bt) => {
+   40522: (JJ, ZJ, cJ) => {
```

#### 2949. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26401` → after: `L26236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26236) · [Before (L26401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26401)

```diff
-     var dt = bt(365),
+     var eJ = cJ(387),
```

#### 2950. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26403-L26404` → after: `L26238-L26239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26238-L26239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26238-L26239) · [Before (L26403-L26404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26403-L26404)

```diff
-       Kt = bt(19),
-       Wt = bt(2085);
+       nJ = cJ(18),
+       WJ = cJ(2113);
```

#### 2951. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26421-L26422` → after: `L26256-L26257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26256-L26257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26256-L26257) · [Before (L26421-L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26421-L26422)

```diff
-         zN: function(jt, bt) {
-           bt.thisPlayerTeleportSub = Kt.k.subscribe(`otherPlayerTeleported|${jt}`, (jt => {
+         qE: function(ZJ, cJ) {
+           cJ.thisPlayerTeleportSub = nJ.j.subscribe(`otherPlayerTeleported|${ZJ}`, (ZJ => {
```

#### 2952. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26426` → after: `L26261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26261) · [Before (L26426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26426)

```diff
-             const qt = tt.lN.zB(tt.xG);
+             const sJ = JJ.aE.vI(JJ.Yk);
```

#### 2953. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26428` → after: `L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26263) · [Before (L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26428)

```diff
-           })), bt.localPlayerTeleportSub = Kt.k.subscribe("localPlayerTeleported", (dt => {
+           })), cJ.localPlayerTeleportSub = nJ.j.subscribe("localPlayerTeleported", (eJ => {
```

#### 2954. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26434` → after: `L26269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26269) · [Before (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26434)

```diff
-             const Wt = tt.lN.getState(jt, "smoothToServerPos");
+             const WJ = JJ.aE.getState(ZJ, "smoothToServerPos");
```

#### 2955. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26438-L26439` → after: `L26273-L26274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26273-L26274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26273-L26274) · [Before (L26438-L26439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26438-L26439)

```diff
-         PU: function(jt, bt) {
-           Kt.k.unsubscribe(bt.thisPlayerTeleportSub), Kt.k.unsubscribe(bt.localPlayerTeleportSub);
+         wG: function(ZJ, cJ) {
+           nJ.j.unsubscribe(cJ.thisPlayerTeleportSub), nJ.j.unsubscribe(cJ.localPlayerTeleportSub);
```

#### 2956. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26441-L26442` → after: `L26276-L26277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26276-L26277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26276-L26277) · [Before (L26441-L26442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26441-L26442)

```diff
-             lN: dt
-           } = tt, qt = dt.Bdt(jt);
+             aE: eJ
+           } = JJ, sJ = eJ.AcJ(ZJ);
```

#### 2957. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26444` → after: `L26279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26279) · [Before (L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26444)

```diff
-           const Wt = dt.getState(jt, dt.names.NJ);
+           const WJ = eJ.getState(ZJ, eJ.names.fh);
```

#### 2958. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26448` → after: `L26283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26283) · [Before (L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26448)

```diff
-           const dt = tt.lN.zB(tt.xG);
+           const eJ = JJ.aE.vI(JJ.Yk);
```

#### 2959. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26459` → after: `L26294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26294) · [Before (L26459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26459)

```diff
-             const jt = tt.lN.getState(qt.uZ, "smoothToServerPos");
+             const ZJ = JJ.aE.getState(sJ.EY, "smoothToServerPos");
```

#### 2960. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26470-L26471` → after: `L26305-L26306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26305-L26306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26305-L26306) · [Before (L26470-L26471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26470-L26471)

```diff
-         lN: dt
-       } = tt, qt = dt.Bdt(jt.uZ);
+         aE: eJ
+       } = JJ, sJ = eJ.AcJ(ZJ.EY);
```

#### 2961. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26473` → after: `L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26308) · [Before (L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26473)

```diff
-       const Kt = dt.getState(jt.uZ, dt.names.NJ);
+       const nJ = eJ.getState(ZJ.EY, eJ.names.fh);
```

#### 2962. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26489-L26490` → after: `L26324-L26325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26324-L26325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26324-L26325) · [Before (L26489-L26490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26489-L26490)

```diff
-         const qt = null === (bt = tt.lN.tdt(tt.xG)) || void 0 === bt ? void 0 : bt.ridingVehicleEId;
-         return !!qt && qt === (null === (dt = tt.lN.tdt(jt.uZ)) || void 0 === dt ? void 0 : dt.ridingVehicleEId)
+         const sJ = null === (cJ = JJ.aE.ecJ(JJ.Yk)) || void 0 === cJ ? void 0 : cJ.ridingVehicleEId;
+         return !!sJ && sJ === (null === (eJ = JJ.aE.ecJ(ZJ.EY)) || void 0 === eJ ? void 0 : eJ.ridingVehicleEId)
```

#### 2963. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26492` → after: `L26327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26327) · [Before (L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26492)

```diff
-         const jt = Wt.e.get("gameCamera");
+         const ZJ = WJ.b.get("gameCamera");
```

#### 2964. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26494` → after: `L26329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26329) · [Before (L26494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26494)

```diff
-       }(jt.uZ)
+       }(ZJ.EY)
```

#### 2965. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26505` → after: `L26340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26340) · [Before (L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26505)

```diff
-   40446: (tt, jt, bt) => {
+   40526: (JJ, ZJ, cJ) => {
```

#### 2966. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26511` → after: `L26346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26346) · [Before (L26511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26511)

```diff
-     var dt = bt(365),
+     var eJ = cJ(387),
```

#### 2967. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26513-L26518` → after: `L26348-L26353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26348-L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26348-L26353) · [Before (L26513-L26518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26513-L26518)

```diff
-       Kt = bt(37816),
-       Wt = bt(37812),
-       Dt = bt(5751),
-       Qt = bt(2381),
-       Ct = bt(39499),
-       Jt = bt(39588);
+       nJ = cJ(37888),
+       WJ = cJ(37883),
+       PJ = cJ(5835),
+       xJ = cJ(2396),
+       FJ = cJ(39475),
+       iJ = cJ(39559);
```

#### 2968. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26531` → after: `L26366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26366) · [Before (L26531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26531)

```diff
-         zN: (tt, jt) => {
+         qE: (JJ, ZJ) => {
```

#### 2969. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26534` → after: `L26369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26369) · [Before (L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26534)

```diff
-         PU: null,
+         wG: null,
```

#### 2970. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26536` → after: `L26371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26371) · [Before (L26536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26536)

```diff
-           const dt = (0, Qt.d)();
+           const eJ = (0, xJ.c)();
```

#### 2971. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26538-L26539` → after: `L26373-L26374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26373-L26374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26373-L26374) · [Before (L26538-L26539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26538-L26539)

```diff
-             if (!tt.lN.Bdt(Qt.uZ).isAlive) continue;
-             const jt = tt.lN.sbt(Qt.uZ);
+             if (!JJ.aE.AcJ(xJ.EY).isAlive) continue;
+             const ZJ = JJ.aE.YZJ(xJ.EY);
```

#### 2972. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26542-L26544` → after: `L26377-L26379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26377-L26379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26377-L26379) · [Before (L26542-L26544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26542-L26544)

```diff
-             if (tt.bloxd.getResolvedPhysicsSettings(Qt.uZ, bt).disableFootstepSounds) continue;
-             const pt = tt.lN.zB(Qt.uZ);
-             let Tt = dt.pB(Math.floor(pt[0]), Math.ceil(pt[1]) - 1, Math.floor(pt[2]));
+             if (JJ.bloxd.getResolvedPhysicsSettings(xJ.EY, cJ).disableFootstepSounds) continue;
+             const SJ = JJ.aE.vI(xJ.EY);
+             let CJ = eJ.JI(Math.floor(SJ[0]), Math.ceil(SJ[1]) - 1, Math.floor(SJ[2]));
```

#### 2973. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26549` → after: `L26384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26384) · [Before (L26549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26549)

```diff
-             const nt = qt().OW(Qt.lastPos, pt);
+             const tJ = sJ().NW(xJ.lastPos, SJ);
```

#### 2974. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26551` → after: `L26386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26386) · [Before (L26551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26551)

```diff
-             const ot = (0, Jt.getRigFootfallPhase)(tt, Qt.uZ);
+             const gJ = (0, iJ.getRigFootfallPhase)(JJ, xJ.EY);
```

#### 2975. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26553-L26556` → after: `L26388-L26391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26388-L26391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26388-L26391) · [Before (L26553-L26556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26553-L26556)

```diff
-             const rt = Number.isNaN(ot) ? Qt.distSinceLastSound > Vt : Qt.stepPending;
-             if (jt.isOnGround() && 0 !== Tt && (rt && !Dt.h[Tt].zp)) {
-               const tt = (0, Kt.e)(`step_${(0,Ct.e)(Tt,!1)}`);
-               Wt.e.play(tt, .15), Qt.distSinceLastSound = 0, Qt.stepPending = !1
+             const pJ = Number.isNaN(gJ) ? xJ.distSinceLastSound > hJ : xJ.stepPending;
+             if (ZJ.isOnGround() && 0 !== CJ && (pJ && !PJ.k[CJ].BR)) {
+               const JJ = (0, nJ.c)(`step_${(0,FJ.b)(CJ,!1)}`);
+               WJ.c.play(JJ, .15), xJ.distSinceLastSound = 0, xJ.stepPending = !1
```

#### 2976. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26569` → after: `L26404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26404) · [Before (L26569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26569)

```diff
-   40453: (tt, jt, bt) => {
+   40529: (JJ, ZJ, cJ) => {
```

#### 2977. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26575-L26576` → after: `L26410-L26411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26410-L26411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26410-L26411) · [Before (L26575-L26576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26575-L26576)

```diff
-         zN: function(tt, jt) {},
-         PU: function(tt, jt) {},
+         qE: function(JJ, ZJ) {},
+         wG: function(JJ, ZJ) {},
```

#### 2978. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26584` → after: `L26419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26419) · [Before (L26584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26584)

```diff
-   40337: (tt, jt, bt) => {
+   40430: (JJ, ZJ, cJ) => {
```

#### 2979. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26589-L26590` → after: `L26424-L26425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26424-L26425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26424-L26425) · [Before (L26589-L26590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26589-L26590)

```diff
-     var dt = bt(2367),
-       qt = bt(365),
+     var eJ = cJ(2376),
+       sJ = cJ(387),
```

#### 2980. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26592-L26596` → after: `L26427-L26431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26427-L26431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26427-L26431) · [Before (L26592-L26596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26592-L26596)

```diff
-       Wt = bt(2470),
-       Dt = bt(40316),
-       Qt = bt(1283),
-       Ct = bt(39122),
-       Jt = bt(39076);
+       WJ = cJ(2498),
+       PJ = cJ(40410),
+       xJ = cJ(1287),
+       FJ = cJ(39148),
+       iJ = cJ(39111);
```

#### 2981. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26605` → after: `L26440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26440) · [Before (L26605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26605)

```diff
-           if (console.assert(1 === bt.length, "There should only be one entity with updateServerOfMovement."), tt.lN.Bdt(tt.xG).isAlive)
+           if (console.assert(1 === cJ.length, "There should only be one entity with updateServerOfMovement."), JJ.aE.AcJ(JJ.Yk).isAlive)
```

#### 2982. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26608` → after: `L26443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26443) · [Before (L26608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26608)

```diff
-               const jt = tt.lN.W8(tt.xG).Mbt;
+               const ZJ = JJ.aE.WU(JJ.Yk).dZJ;
```

#### 2983. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26610-L26611` → after: `L26445-L26446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26445-L26446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26445-L26446) · [Before (L26610-L26611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26610-L26611)

```diff
-               const bt = tt.lN.tdt(Dt.uZ),
-                 pt = tt.lN.sbt(Dt.uZ),
+               const cJ = JJ.aE.ecJ(PJ.EY),
+                 SJ = JJ.aE.YZJ(PJ.EY),
```

#### 2984. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26613-L26630` → after: `L26448-L26465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26448-L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26448-L26465) · [Before (L26613-L26630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26613-L26630)

```diff
-                   oD: jt[0],
-                   rD: jt[1],
-                   iD: jt[2],
-                   zD: (0, Ct.r)(tt.bloxd.getResolvedPhysicsSettings(Dt.uZ, pt.physicsState), pt.steeringHeading, Jt.d.getPlayerFacingHeading(tt)),
-                   RD: bt.heading,
-                   lD: bt.speed,
-                   BD: bt.jumping,
-                   YD: bt.crouching,
-                   ND: bt.cameraPitch,
-                   vD: bt.armSwinging,
-                   OD: null !== (qt = tt.Tbt) && void 0 !== qt ? qt : Kt().copy(Vt, tt.camera.h_()),
-                   SD: bt.cameraDirection,
-                   MD: (0, dt.getLastReceivedPacketId)(),
-                   cD: tt.ZV,
-                   sD: bt.bunnyHopDisabled,
-                   mD: bt.toggleFly,
- ... (2 more removed lines; see GitHub link above)
+                   QP: ZJ[0],
+                   GP: ZJ[1],
+                   kP: ZJ[2],
+                   MP: (0, FJ.t)(JJ.bloxd.getResolvedPhysicsSettings(PJ.EY, SJ.physicsState), SJ.steeringHeading, iJ.b.getPlayerFacingHeading(JJ)),
+                   dP: cJ.heading,
+                   YP: cJ.speed,
+                   uP: cJ.jumping,
+                   OP: cJ.crouching,
+                   KP: cJ.cameraPitch,
+                   lP: cJ.armSwinging,
+                   NP: null !== (sJ = JJ.bZJ) && void 0 !== sJ ? sJ : nJ().copy(hJ, JJ.camera.B5()),
+                   yP: cJ.cameraDirection,
+                   DP: (0, eJ.getLastReceivedPacketId)(),
+                   BP: JJ.hR,
+                   rP: cJ.bunnyHopDisabled,
+                   mP: cJ.toggleFly,
+ ... (2 more added lines; see GitHub link above)
```

#### 2985. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26632` → after: `L26467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26467) · [Before (L26632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26632)

```diff
-               isNaN(It.lD) && (console.error("speed was NaN! Setting to 0"), It.lD = 0);
+               isNaN(RJ.YP) && (console.error("speed was NaN! Setting to 0"), RJ.YP = 0);
```

#### 2986. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26646` → after: `L26481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26481) · [Before (L26646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26646)

```diff
-               Tt.pitch = tt.camera.pitch, nt.speed = bt.speed, 0 === Tt.pitch && (nt.speed *= 1.3), (0, dt.sendColyMessage)(Wt.hi, It)
+               CJ.pitch = JJ.camera.pitch, tJ.speed = cJ.speed, 0 === CJ.pitch && (tJ.speed *= 1.3), (0, eJ.sendColyMessage)(WJ.ti, RJ)
```

#### 2987. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26656` → after: `L26491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26491) · [Before (L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26656)

```diff
-   40588: (tt, jt, bt) => {
+   40703: (JJ, ZJ, cJ) => {
```

#### 2988. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26658-L26659` → after: `L26493-L26494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26493-L26494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26493-L26494) · [Before (L26658-L26659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26658-L26659)

```diff
-       e: () => zt,
-       f: () => Rt
+       c: () => IJ,
+       e: () => jJ
```

#### 2989. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26661-L26672` → after: `L26496-L26507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26496-L26507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26496-L26507) · [Before (L26661-L26672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26661-L26672)

```diff
-     var dt = bt(182),
-       qt = bt(2395),
-       Kt = bt(1344),
-       Wt = bt(1916),
-       Dt = bt(35284),
-       Qt = bt(5257),
-       Ct = bt(2390),
-       Jt = bt(4841),
-       Vt = bt(37544),
-       pt = bt(37975),
-       It = bt(37981),
-       Tt = bt(19);
+     var eJ = cJ(186),
+       sJ = cJ(2407),
+       nJ = cJ(1334),
+       WJ = cJ(1915),
+       PJ = cJ(35302),
+       xJ = cJ(5304),
+       FJ = cJ(2404),
+       iJ = cJ(4897),
+       hJ = cJ(37585),
+       SJ = cJ(38039),
+       RJ = cJ(38041),
+       CJ = cJ(18);
```

#### 2990. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26679` → after: `L26514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26514) · [Before (L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26679)

```diff
-       let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : It.z,
+       let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RJ.A,
```

#### 2991. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26694-L26695` → after: `L26529-L26530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26529-L26530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26529-L26530) · [Before (L26694-L26695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26694-L26695)

```diff
-         Rt = new It.d(Wt, (() => 0), (tt => {
-           (0, Ct.d)("memory", tt)
+         jJ = new RJ.e(WJ, (() => 0), (JJ => {
+           (0, FJ.g)("memory", JJ)
```

#### 2992. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26699` → after: `L26534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26534) · [Before (L26699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26699)

```diff
-           const [jt, bt] = tt.OJ.dU, qt = Math.max(dt.e.defaultChunkHorizAddDistance, jt - nt);
+           const [ZJ, cJ] = JJ.Uh.JG, sJ = Math.max(eJ.h.defaultChunkHorizAddDistance, ZJ - tJ);
```

#### 2993. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26705` → after: `L26540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26540) · [Before (L26705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26705)

```diff
-           return (0, Qt.i)(qt), (0, Qt.b)(tt.OJ, Kt), (0, pt.q)(...(0, Qt.d)(Kt))
+           return (0, xJ.o)(sJ), (0, xJ.d)(JJ.Uh, nJ), (0, SJ.w)(...(0, xJ.e)(nJ))
```

#### 2994. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26707` → after: `L26542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26542) · [Before (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26707)

```diff
-         return null === bt ? (0, It.l)(jt) && (Dt = jt) : Kt = -1 / 0, bt
+         return null === cJ ? (0, RJ.m)(ZJ) && (PJ = ZJ) : nJ = -1 / 0, cJ
```

#### 2995. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26709-L26710` → after: `L26544-L26545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26544-L26545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26544-L26545) · [Before (L26709-L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26709-L26710)

```diff
-         1 === bt ? lt("shed", tt, dt, jt.memoryBytes()) : console.warn(`wasm memory: shed again (${tt}): shed ${bt}`, dt.wasmMemoryShed)
-       }), (() => tt.OJ.dU[0])), (0, qt.X)((() => {
+         1 === cJ ? wJ("shed", JJ, eJ, ZJ.memoryBytes()) : console.warn(`wasm memory: shed again (${JJ}): shed ${cJ}`, eJ.wasmMemoryShed)
+       }), (() => JJ.Uh.JG[0])), (0, sJ.U)((() => {
```

#### 2996. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L26717-L26718` → after: `L26552-L26553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR26552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L26552-L26553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/109.js#L26552-L26553) · [Before (L26717-L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/109.js#L26717-L26718)

```diff
-       const zt = Tt.k.subscribe("appManagerUpdated|gameState", (tt => {
-         "inGame" === tt && (Tt.k.unsubscribe(zt), (0, Jt.f)((() => {
+       const IJ = CJ.j.subscribe("appManagerUpdated|gameState", (JJ => {
+         "inGame" === JJ && (CJ.j.unsubscribe(IJ), (0, iJ.g)((() => {
```
