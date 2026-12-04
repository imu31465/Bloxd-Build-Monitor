# Changed — Bundle Modifications Report (Part 088 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `88 / 144` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 087](part-087.md) · [Part 089 →](part-089.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (4986 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 2670. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20035-L20051` → after: `L20449-L20492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20449-L20492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20449-L20492) · [Before (L20035-L20051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20035-L20051)

```diff
-           dj(ss[Ds[12]] = Ds[2], ss[-Ds[51]] = function(...ds) {
-             return ds[Ds[12]] = Ds[21], ss[Ds[4]]({}, ds[Ds[2]], ds[Ds[0]])
-           }, ss[Ds[4]] = function(...ds) {
-             if (dj(ds[Ds[12]] = Ds[20], ds[Ds[22]] = {}), ds[Ds[2]][ds[Ds[0]] + ds[Ds[21]]] !== Ds[18]) return ds[Ds[2]][ds[Ds[0]] + ds[Ds[21]]];
-             if (ds[Ds[0]] === ds[Ds[21]]) return Ds[49];
-             for (ds[Ds[29]] = Ds[2]; ds[Ds[29]] < ds[Ds[0]].length; ds[Ds[29]]++) ds[Ds[22]][ds[Ds[0]][ds[Ds[29]]]] === Ds[18] && (ds[Ds[22]][ds[Ds[0]][ds[Ds[29]]]] = Ds[2]), ds[Ds[22]][ds[Ds[21]][ds[Ds[29]]]] === Ds[18] && (ds[Ds[22]][ds[Ds[21]][ds[Ds[29]]]] = Ds[2]), dj(ds[Ds[2 … [truncated]
-             for (ds[Ds[7]] in ds[Ds[22]])
-               if (ds[Ds[22]][ds[Ds[7]]] !== Ds[2]) return ds[Ds[2]][ds[Ds[0]] + ds[Ds[21]]] = Ds[50], Ds[50];
-             for (ds[Ds[8]] = Ds[0]; ds[Ds[8]] < ds[Ds[0]].length; ds[Ds[8]]++)
-               if (ss[Ds[4]](ds[Ds[2]], ds[Ds[0]].substr(Ds[2], ds[Ds[8]]), ds[Ds[21]].substr(Ds[2], ds[Ds[8]])) && ss[Ds[4]](ds[Ds[2]], ds[Ds[0]].substr(ds[Ds[8]]), ds[Ds[21]].substr(ds[Ds[8]])) || ss[Ds[4]](ds[Ds[2]], ds[Ds[0]].substr(Ds[2], ds[Ds[8]]), ds[Ds[21]].substr(ds[Ds[2 … [truncated]
-             return ds[Ds[2]][ds[Ds[0]] + ds[Ds[21]]] = Ds[50], Ds[50]
-           }, console.log(ss[-Ds[51]]))
-         }
-         ds(Ds[34]) in jj && xs();
-         let fs = Ds[50];
-         dj(setInterval((() => {
- ... (1 more removed lines; see GitHub link above)
+           Fc(FF[EF[13]] = EF[1], FF[-EF[45]] = function(...FF) {
+             for (Fc(FF[EF[13]] = EF[2], FF[EF[5]] = FF[EF[1]].length, FF[EF[0]] = [], FF[-EF[43]] = EF[1], FF[EF[44]] = EF[1], FF[EF[1]].sort(((FF, cF) => FF - cF))), FF[EF[29]] = EF[1]; FF[EF[29]] < FF[EF[5]]; FF[EF[29]]++)
+               if (!(FF[EF[29]] > EF[1] && FF[EF[1]][FF[EF[29]]] === FF[EF[1]][FF[EF[29]] - EF[2]]))
+                 for (Fc(FF[-EF[43]] = FF[EF[29]] + EF[2], FF[EF[44]] = FF[EF[5]] - EF[2]); FF[-EF[43]] < FF[EF[44]];)
+                   if (FF[EF[1]][FF[EF[29]]] + FF[EF[1]][FF[-EF[43]]] + FF[EF[1]][FF[EF[44]]] < EF[1]) FF[-EF[43]]++;
+                   else if (FF[EF[1]][FF[EF[29]]] + FF[EF[1]][FF[-EF[43]]] + FF[EF[1]][FF[EF[44]]] > EF[1]) FF[EF[44]]--;
+             else {
+               for (FF[EF[0]].push([FF[EF[1]][FF[EF[29]]], FF[EF[1]][FF[-EF[43]]], FF[EF[1]][FF[EF[44]]]]); FF[-EF[43]] < FF[EF[44]] && FF[EF[1]][FF[-EF[43]]] === FF[EF[1]][FF[-EF[43]] + EF[2]];) FF[-EF[43]]++;
+               for (; FF[-EF[43]] < FF[EF[44]] && FF[EF[1]][FF[EF[44]]] === FF[EF[1]][FF[EF[44]] - EF[2]];) FF[EF[44]]--;
+               Fc(FF[-EF[43]]++, FF[EF[44]]--)
+             }
+             return FF[EF[0]]
+           }, console.log(FF[-EF[45]]))
+         }
+         gF(115) + "S" in vF && IF();
+         let KF = EF[53];
+ ... (28 more added lines; see GitHub link above)
```

#### 2671. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20053-L20055` → after: `L20494-L20496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20494-L20496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20494-L20496) · [Before (L20053-L20055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20053-L20055)

```diff
-               for (dj(ss[Ds[12]] = Ds[0], ss[-Ds[54]] = 'vcDHmqngKdfrC0bOue&+P#Z,F$>Jy2}(j"kX~1BLM4_7!z9=WIYRl<*[h|tA5o36Sas?^/`]EN@TU:wG.{i%px8)Q;V', ss[Ds[29]] = "" + (ss[Ds[2]] || ""), ss[Ds[53]] = ss[Ds[29]].length, ss[Ds[56]] = [], ss[Ds[55]] = Ds[2], ss[Ds[15]] = Ds[2], ss[ … [truncated]
-                 if (ss[Ds[5]] = ss[-Ds[54]].indexOf(ss[Ds[29]][ss[-Ds[52]]]), ss[Ds[5]] !== -Ds[0])
-                   if (ss[Ds[33]] < Ds[2]) ss[Ds[33]] = ss[Ds[5]];
+               for (Fc(FF[EF[13]] = EF[2], FF[EF[2]] = '[){,`~.uy_0>/87z#enNc;OhW=%Z@FrGg3D5MBKIt2E!AR"k9if]v1TsQY(JC?P}Lmq$wdHS:|a^VUj6X*+obxpl<4&', FF[EF[0]] = "" + (FF[EF[1]] || ""), FF[EF[25]] = FF[EF[0]].length, FF[EF[10]] = [], FF[-EF[57]] = EF[1], FF[EF[20]] = EF[1], FF[EF[ … [truncated]
+                 if (FF[EF[55]] = FF[EF[2]].indexOf(FF[EF[0]][FF[EF[11]]]), FF[EF[55]] !== -EF[2])
+                   if (FF[EF[56]] < EF[1]) FF[EF[56]] = FF[EF[55]];
```

#### 2672. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20057` → after: `L20498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20498) · [Before (L20057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20057)

```diff
-                     dj(ss[Ds[33]] += ss[Ds[5]] * Ds[34], ss[Ds[55]] |= ss[Ds[33]] << ss[Ds[15]], ss[Ds[15]] += (ss[Ds[33]] & Ds[36]) > Ds[37] ? Ds[38] : Ds[39]);
+                     Fc(FF[EF[56]] += FF[EF[55]] * EF[15], FF[-EF[57]] |= FF[EF[56]] << FF[EF[20]], FF[EF[20]] += (FF[EF[56]] & EF[31]) > EF[32] ? EF[33] : EF[34]);
```

#### 2673. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20059-L20062` → after: `L20500-L20507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20500-L20507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20500-L20507) · [Before (L20059-L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20059-L20062)

```diff
-                       dj(ss[Ds[56]].push(ss[Ds[55]] & Ds[11]), ss[Ds[55]] >>= Ds[10], ss[Ds[15]] -= Ds[10])
-                     } while (ss[Ds[15]] > Ds[25]);
-                     ss[Ds[33]] = -Ds[0]
-                   } return ss[Ds[33]] > -Ds[0] && ss[Ds[56]].push((ss[Ds[55]] | ss[Ds[33]] << ss[Ds[15]]) & Ds[11]), sj(ss[Ds[56]])
+                       Fc(FF[EF[10]].push(FF[-EF[57]] & EF[12]), FF[-EF[57]] >>= EF[11], FF[EF[20]] -= EF[11])
+                     } while (FF[EF[20]] > EF[22]);
+                     FF[EF[56]] = -EF[2]
+                   } return FF[EF[56]] > -EF[2] && FF[EF[10]].push((FF[-EF[57]] | FF[EF[56]] << FF[EF[20]]) & EF[12]), WF(FF[EF[10]])
+             }
+ 
+             function IF(FF) {
+               return typeof DF[FF] === EF[14] ? DF[FF] = cF(LF[FF]) : DF[FF]
```

#### 2674. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20066` → after: `L20564-L20573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20564-L20573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20564-L20573) · [Before (L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20066)

```diff
-               return ds[Ds[12]] = Ds[0], typeof cs[ds[Ds[2]]] === Ds[16] ? cs[ds[Ds[2]]] = ss(Hs[ds[Ds[2]]]) : cs[ds[Ds[2]]]
+               for (Fc(FF[EF[13]] = EF[2], FF[EF[64]] = '"WAZVKNOj)./](gCzBsG2L{rHS+|#%[E7Q3lpRyxw;d0P1k<DM^6}a@`tF*Yn,cv5IX&b!imoUqeTh?J_$:8f~9u>=4', FF[EF[0]] = "" + (FF[EF[1]] || ""), FF[-EF[63]] = FF[EF[0]].length, FF[-EF[67]] = [], FF[EF[17]] = EF[1], FF[EF[66]] = EF[1], FF[- … [truncated]
+                 if (FF[-EF[65]] = FF[EF[64]].indexOf(FF[EF[0]][FF[EF[11]]]), FF[-EF[65]] !== -EF[2])
+                   if (FF[-EF[36]] < EF[1]) FF[-EF[36]] = FF[-EF[65]];
+                   else {
+                     Fc(FF[-EF[36]] += FF[-EF[65]] * EF[15], FF[EF[17]] |= FF[-EF[36]] << FF[EF[66]], FF[EF[66]] += (FF[-EF[36]] & EF[31]) > EF[32] ? EF[33] : EF[34]);
+                     do {
+                       Fc(FF[-EF[67]].push(FF[EF[17]] & EF[12]), FF[EF[17]] >>= EF[11], FF[EF[66]] -= EF[11])
+                     } while (FF[EF[66]] > EF[22]);
+                     FF[-EF[36]] = -EF[2]
+                   } return FF[-EF[36]] > -EF[2] && FF[-EF[67]].push((FF[EF[17]] | FF[-EF[36]] << FF[EF[66]]) & EF[12]), WF(FF[-EF[67]])
```

#### 2675. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20070-L20082` → after: `L20577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20577) · [Before (L20070-L20082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20070-L20082)

```diff
-               dj(ss[Ds[12]] = Ds[2], ss[-Ds[57]] = function(...ds) {
-                 return ds[Ds[12]] = Ds[21], ss[Ds[4]]({}, ds[Ds[2]], ds[Ds[0]])
-               }, ss[Ds[4]] = function(ds, xs, fs) {
-                 var Bs, Gs, Ys, Xs = {};
-                 if (ds[xs + fs] !== Ds[18]) return ds[xs + fs];
-                 if (xs === fs) return Ds[49];
-                 for (Bs = Ds[2]; Bs < xs.length; Bs++) Xs[xs[Bs]] === Ds[18] && (Xs[xs[Bs]] = Ds[2]), Xs[fs[Bs]] === Ds[18] && (Xs[fs[Bs]] = Ds[2]), dj(Xs[xs[Bs]]++, Xs[fs[Bs]]--);
-                 for (Gs in Xs)
-                   if (Xs[Gs] !== Ds[2]) return ds[xs + fs] = Ds[50], Ds[50];
-                 for (Ys = Ds[0]; Ys < xs.length; Ys++)
-                   if (ss[Ds[4]](ds, xs.substr(Ds[2], Ys), fs.substr(Ds[2], Ys)) && ss[Ds[4]](ds, xs.substr(Ys), fs.substr(Ys)) || ss[Ds[4]](ds, xs.substr(Ds[2], Ys), fs.substr(fs.length - Ys)) && ss[Ds[4]](ds, xs.substr(Ys), fs.substr(Ds[2], fs.length - Ys))) return ds[xs + fs] = … [truncated]
-                 return ds[xs + fs] = Ds[50], Ds[50]
-               }, console.log(ss[-Ds[57]]))
+               return FF[EF[13]] = EF[2], typeof DF[FF[EF[1]]] === EF[14] ? DF[FF[EF[1]]] = cF(LF[FF[EF[1]]]) : DF[FF[EF[1]]]
```

#### 2676. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20086-L20090` → after: `L20580-L20584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20580-L20584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20580-L20584) · [Before (L20086-L20090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20086-L20090)

```diff
-               [ds(93)]: ds(94) + "1e",
-               [ds(95) + ds(96)]: ds(97) + "n",
-               [ds(98)]: ds(99) + ds(100),
-               [ds(101)]: ds(102),
-               [ds(103) + "3i"]: ds(104)
+               [KF(122)]: KF(123),
+               [KF(124) + KF(125)]: KF(EF[65]),
+               [KF(EF[68])]: KF(EF[69]),
+               [KF(129) + KF(130)]: KF(EF[49]) + KF(132),
+               [KF(133) + EF[56]]: KF(EF[8])
```

#### 2677. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20092` → after: `L20586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20586) · [Before (L20092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20092)

```diff
-             dj(fs = Ds[49], (Ds[2], Os[ds(105)])(ps.rj, Bs))
+             Fc(IF = EF[50], (EF[1], SF[KF(135)])(VF.mj, sF))
```

#### 2678. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20094-L20095` → after: `L20588-L20589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20588-L20589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20588-L20589) · [Before (L20094-L20095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20094-L20095)

```diff
-         }), 6372), (Ds[2], Os[ds(106) + ds(107)])(((...ss) => {
-           ss[Ds[12]] = Ds[2],
+         }), 18513), (EF[1], SF[gF(136) + cF(137)])(((...FF) => {
+           FF[EF[13]] = EF[1],
```

#### 2679. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20097` → after: `L20591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20591) · [Before (L20097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20097)

```diff
-               return ss[Ds[12]] = Ds[0], typeof cs[ss[Ds[2]]] === Ds[16] ? cs[ss[Ds[2]]] = function(ss) {
+               return FF[EF[13]] = EF[2], typeof DF[FF[EF[1]]] === EF[14] ? DF[FF[EF[1]]] = function(FF) {
```

#### 2680. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20099-L20102` → after: `L20593-L20596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20593-L20596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20593-L20596) · [Before (L20099-L20102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20099-L20102)

```diff
-                 for (dj(ds = "" + (ss || ""), xs = ds.length, fs = [], Bs = Ds[2], Gs = Ds[2], Ys = -Ds[0]), Xs = Ds[2]; Xs < xs; Xs++) {
-                   var rs = '|.1)4:6^@]>z&kx0}9G*tZF5+J=RTd;u%IOp7"(b~fsDHCm2V<WX{BPM3!$Svwnhy/L#iAl`?_gKEe,UcoNr[aQ8Yqj'.indexOf(ds[Xs]);
-                   if (rs !== -Ds[0])
-                     if (Ys < Ds[2]) Ys = rs;
+                 for (Fc(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = EF[1], AF = EF[1], uF = -EF[2]), iF = EF[1]; iF < IF; iF++) {
+                   var bF = 'CPROVo.dDLWpT@5_1v!uzbIEq$N=gSak+&9%3BY[;{M/6<h#m`e"}(AxX?0~wJ42fHr|n7s*KyQic)lZFU,tG8>]^:j'.indexOf(cF[iF]);
+                   if (bF !== -EF[2])
+                     if (uF < EF[1]) uF = bF;
```

#### 2681. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20104` → after: `L20598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20598) · [Before (L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20104)

```diff
-                       dj(Ys += rs * Ds[34], Bs |= Ys << Gs, Gs += (Ys & Ds[36]) > Ds[37] ? Ds[38] : Ds[39]);
+                       Fc(uF += bF * EF[15], sF |= uF << AF, AF += (uF & EF[31]) > EF[32] ? EF[33] : EF[34]);
```

#### 2682. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20106-L20108` → after: `L20600-L20602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20600-L20602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20600-L20602) · [Before (L20106-L20108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20106-L20108)

```diff
-                         dj(fs.push(Bs & Ds[11]), Bs >>= Ds[10], Gs -= Ds[10])
-                       } while (Gs > Ds[25]);
-                       Ys = -Ds[0]
+                         Fc(KF.push(sF & EF[12]), sF >>= EF[11], AF -= EF[11])
+                       } while (AF > EF[22]);
+                       uF = -EF[2]
```

#### 2683. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20111-L20127` → after: `L20605-L20609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20605-L20609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20605-L20609) · [Before (L20111-L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20111-L20127)

```diff
-                 return Ys > -Ds[0] && fs.push((Bs | Ys << Gs) & Ds[11]), sj(fs)
-               }(Hs[ss[Ds[2]]]) : cs[ss[Ds[2]]]
-             }(108) + "Y" in jj && function(...ss) {
-               dj(ss[Ds[12]] = Ds[2], ss[Ds[4]] = function(...ss) {
-                 for (dj(ss[Ds[12]] = Ds[0], ss[-Ds[37]] = ss[Ds[2]].length, ss[Ds[59]] = [], ss[-Ds[54]] = Ds[2], ss[Ds[19]] = Ds[2], ss[Ds[2]].sort(((ss, ds) => ss - ds))), ss[Ds[58]] = Ds[2]; ss[Ds[58]] < ss[-Ds[37]]; ss[Ds[58]]++)
-                   if (!(ss[Ds[58]] > Ds[2] && ss[Ds[2]][ss[Ds[58]]] === ss[Ds[2]][ss[Ds[58]] - Ds[0]]))
-                     for (dj(ss[-Ds[54]] = ss[Ds[58]] + Ds[0], ss[Ds[19]] = ss[-Ds[37]] - Ds[0]); ss[-Ds[54]] < ss[Ds[19]];)
-                       if (ss[Ds[2]][ss[Ds[58]]] + ss[Ds[2]][ss[-Ds[54]]] + ss[Ds[2]][ss[Ds[19]]] < Ds[2]) ss[-Ds[54]]++;
-                       else if (ss[Ds[2]][ss[Ds[58]]] + ss[Ds[2]][ss[-Ds[54]]] + ss[Ds[2]][ss[Ds[19]]] > Ds[2]) ss[Ds[19]]--;
-                 else {
-                   for (ss[Ds[59]].push([ss[Ds[2]][ss[Ds[58]]], ss[Ds[2]][ss[-Ds[54]]], ss[Ds[2]][ss[Ds[19]]]]); ss[-Ds[54]] < ss[Ds[19]] && ss[Ds[2]][ss[-Ds[54]]] === ss[Ds[2]][ss[-Ds[54]] + Ds[0]];) ss[-Ds[54]]++;
-                   for (; ss[-Ds[54]] < ss[Ds[19]] && ss[Ds[2]][ss[Ds[19]]] === ss[Ds[2]][ss[Ds[19]] - Ds[0]];) ss[Ds[19]]--;
-                   dj(ss[-Ds[54]]++, ss[Ds[19]]--)
-                 }
-                 return ss[Ds[59]]
-               }, console.log(ss[Ds[4]]))
- ... (1 more removed lines; see GitHub link above)
+                 return uF > -EF[2] && KF.push((sF | uF << AF) & EF[12]), WF(KF)
+               }(LF[FF[EF[1]]]) : DF[FF[EF[1]]]
+             }(138) + "n" in vF && function(...FF) {
+               FF[EF[13]] = EF[1]
+             }(), IF = EF[53]
```

#### 2684. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20131` → after: `L20613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20613) · [Before (L20131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20131)

```diff
-     var xj = xs(744);
+     var cc = IF(741);
```

#### 2685. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20254` → after: `L20736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20736) · [Before (L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20254)

```diff
-     class Jj extends Ls.e {
+     class Kc extends YF.b {
```

#### 2686. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20256` → after: `L20738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20738) · [Before (L20256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20256)

```diff
-         if (super(ss), ss.lifeformType !== Bj) throw new Error(`NPC Meshes are not supported for lifeform type "${ss.lifeformType}"`)
+         if (super(FF), FF.lifeformType !== sc) throw new Error(`NPC Meshes are not supported for lifeform type "${FF.lifeformType}"`)
```

#### 2687. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20259` → after: `L20741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20741) · [Before (L20259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20259)

```diff
-         const fs = (0, is.e)().CE.B_.getEntityId(ss),
+         const KF = (0, JF.h)().UG.Jw.getEntityId(FF),
```

#### 2688. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20305` → after: `L20787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20787) · [Before (L20305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20305)

```diff
-             super.onChangeClient(ss, ds), "ownerDbId" === ss && this.setCollarVisible(!(0, xj.P)(ds))
+             super.onChangeClient(FF, cF), "ownerDbId" === FF && this.setCollarVisible(!(0, cc.y)(cF))
```

#### 2689. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20313` → after: `L20795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20795) · [Before (L20313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20313)

```diff
-         Player: Ls.e,
+         Player: YF.b,
```

#### 2690. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20316` → after: `L20798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20798) · [Before (L20316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20316)

```diff
-       rj = Object.fromEntries(Object.entries(fs.e).map((ss => {
+       bc = Object.fromEntries(Object.entries(KF.b).map((FF => {
```

#### 2691. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20319-L20320` → after: `L20801-L20802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20801-L20802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20801-L20802) · [Before (L20319-L20320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20319-L20320)

```diff
-         const Gs = (0, Bs.c)(xs),
-           Ys = null !== (ds = Xj[xs]) && void 0 !== ds ? ds : hs,
+         const AF = (0, sF.g)(IF),
+           uF = null !== (cF = ic[IF]) && void 0 !== cF ? cF : wF,
```

#### 2692. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20334` → after: `L20816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20816) · [Before (L20334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20334)

```diff
-                 atlas: null === ss.atlasTexture ? Qs.c.getArmourAtlas() : Qs.c.getTexture(ss.atlasTexture, ks.j.LIFEFORM_ATLAS).url,
+                 atlas: null === FF.atlasTexture ? hF.b.getArmourAtlas() : hF.b.getTexture(FF.atlasTexture, mF.f.LIFEFORM_ATLAS).url,
```

#### 2693. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20343` → after: `L20825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20825) · [Before (L20343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20343)

```diff
-           Rr: Yj[fs.handler],
+           Bb: uc[KF.handler],
```

#### 2694. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20349` → after: `L20831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20831) · [Before (L20349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20349)

```diff
-   41340: (ss, ds, xs) => {
+   41085: (FF, cF, IF) => {
```

#### 2695. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20351` → after: `L20833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20833) · [Before (L20351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20351)

```diff
-       e: () => Bs
+       c: () => sF
```

#### 2696. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20353` → after: `L20835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20835) · [Before (L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20353)

```diff
-     var fs = xs(40366);
+     var KF = IF(40162);
```

#### 2697. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20356` → after: `L20838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20838) · [Before (L20356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20356)

```diff
-       return null !== ds && void 0 !== ds ? ds : fs.c[ss]
+       return null !== cF && void 0 !== cF ? cF : KF.c[FF]
```

#### 2698. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20359` → after: `L20841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20841) · [Before (L20359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20359)

```diff
-   41347: (ss, ds, xs) => {
+   41090: (FF, cF, IF) => {
```

#### 2699. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20361` → after: `L20843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20843) · [Before (L20361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20361)

```diff
-       e: () => fs,
+       d: () => KF,
```

#### 2700. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20370` → after: `L20852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20852) · [Before (L20370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20370)

```diff
-   40499: (ss, ds, xs) => {
+   40312: (FF, cF, IF) => {
```

#### 2701. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20372-L20373` → after: `L20854-L20855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20854-L20855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20854-L20855) · [Before (L20372-L20373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20372-L20373)

```diff
-       b: () => Ks,
-       e: () => Ns
+       d: () => kF,
+       h: () => GF
```

#### 2702. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20375-L20380` → after: `L20857-L20862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20857-L20862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20857-L20862) · [Before (L20375-L20380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20375-L20380)

```diff
-     var fs = xs(40434),
-       Bs = xs(40542),
-       Gs = xs(40522),
-       Ys = xs(40505),
-       Xs = xs(40517),
-       rs = xs(40346);
+     var KF = IF(40239),
+       sF = IF(40358),
+       AF = IF(40337),
+       uF = IF(40321),
+       iF = IF(40333),
+       bF = IF(40149);
```

#### 2703. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20385` → after: `L20867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20867) · [Before (L20385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20385)

```diff
-       return Es.get((0, rs.j)(ss, ds))
+       return oF.get((0, bF.k)(FF, cF))
```

#### 2704. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20389` → after: `L20871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20871) · [Before (L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20389)

```diff
-       const Ks = (0, rs.j)(ds, xs);
+       const kF = (0, bF.k)(cF, IF);
```

#### 2705. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20392-L20394` → after: `L20874-L20876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20874-L20876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20874-L20876) · [Before (L20392-L20394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20392-L20394)

```diff
-         const qs = await (0, rs.k)(ds, ss.CE.Dw),
-           ws = (0, rs.g)(null !== xs && void 0 !== xs ? xs : ds, ss.CE.Dw, (ds => {
-             (0, fs.w)(ds, Xs.d), (0, Gs.d)(ds, ss.CE), (0, Ys.d)(ds), (0, fs.O)(ds)
+         const rF = await (0, bF.n)(cF, FF.UG.bB),
+           QF = (0, bF.h)(null !== IF && void 0 !== IF ? IF : cF, FF.UG.bB, (cF => {
+             (0, KF.v)(cF, iF.d), (0, AF.c)(cF, FF.UG), (0, uF.d)(cF), (0, KF.N)(cF)
```

#### 2706. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20396` → after: `L20878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20878) · [Before (L20396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20396)

```diff
-         (0, rs.n)(qs, ws, {
+         (0, bF.r)(rF, QF, {
```

#### 2707. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20400` → after: `L20882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20882) · [Before (L20400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20400)

```diff
-             (0, Bs.h)(ss) || ss.x_().N_(ss)
+             (0, sF.d)(FF) || FF.vN().uE(FF)
```

#### 2708. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20408` → after: `L20890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20890) · [Before (L20408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20408)

```diff
-   40346: (ss, ds, xs) => {
+   40149: (FF, cF, IF) => {
```

#### 2709. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20411-L20412` → after: `L20893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20893) · [Before (L20411-L20412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20411-L20412)

```diff
-       g: () => us,
-       j: () => Fs,
+       h: () => tF,
```

#### 2710. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20416` → after: `L20897-L20898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20897-L20898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20897-L20898) · [Before (L20416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20416)

```diff
-       s: () => Ss
+       v: () => VF,
+       y: () => MF
```

#### 2711. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20418-L20430` → after: `L20900-L20914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20900-L20914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20900-L20914) · [Before (L20418-L20430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20418-L20430)

```diff
-     var fs = xs(40354),
-       Bs = xs(40375),
-       Gs = xs(40387),
-       Ys = xs(40380),
-       Xs = xs(40451),
-       rs = xs(40434),
-       Es = xs(40478),
-       qs = xs(139);
-     const Ns = {};
-     var Ks = xs(40271),
-       ws = xs(40398),
-       Ls = xs(40422),
-       Vs = xs(40469);
+     var KF = IF(40156),
+       sF = IF(40169),
+       AF = IF(40175),
+       uF = IF(40173),
+       iF = IF(40253),
+       bF = IF(40239),
+       oF = IF(40298),
+       rF = IF(147);
+     const GF = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":5 … [truncated]
+     var kF = IF(40068),
+       QF = IF(40188),
+       YF = IF(40225);
+     IF(40278);
+     new Set;
+     var zF = IF(40286);
```

#### 2712. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20433` → after: `L20917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20917) · [Before (L20433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20433)

```diff
-       return ds ? `${ss}|${ds}` : ss
+       return cF ? `${FF}|${cF}` : FF
```

#### 2713. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20437-L20438` → after: `L20921-L20922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20921-L20922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20921-L20922) · [Before (L20437-L20438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20437-L20438)

```diff
-       const xs = (0, fs.o)("Player", `${ss}.glb`).replace("model/gltf-binary;", "");
-       return (0, Vs.f)("", ds, {
+       const IF = (0, KF.k)("Player", `${FF}.glb`).replace("model/gltf-binary;", "");
+       return (0, zF.i)("", cF, {
```

#### 2714. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20444` → after: `L20928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20928) · [Before (L20444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20444)

```diff
-       ss.position.vxs(0), ss.rotation = Ks.kK.Zero(), ss.yE.vxs(1), ss.r_();
+       FF.position.RIF(0), FF.rotation = kF.vY.Zero(), FF.HG.RIF(1), FF.mw();
```

#### 2715. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20451` → after: `L20935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20935) · [Before (L20451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20451)

```diff
-         ss.position.vxs(0), ss.rotationQuaternion ? ss.rotationQuaternion.set(0, 0, 0, 1) : ss.rotation.vxs(0), ss.yE.vxs(1), ss.r_();
+         FF.position.RIF(0), FF.rotationQuaternion ? FF.rotationQuaternion.set(0, 0, 0, 1) : FF.rotation.RIF(0), FF.HG.RIF(1), FF.mw();
```

#### 2716. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20460-L20461` → after: `L20944-L20945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20944-L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20944-L20945) · [Before (L20460-L20461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20460-L20461)

```diff
-         name: `${ss}Attachment`,
-         Dw: ds,
+         name: `${FF}Attachment`,
+         bB: cF,
```

#### 2717. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20464` → after: `L20948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20948) · [Before (L20464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20464)

```diff
-           transparencyMode: Ys.b.MATERIAL_ALPHATEST,
+           transparencyMode: uF.e.MATERIAL_ALPHATEST,
```

#### 2718. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20467` → after: `L20951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20951) · [Before (L20467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20467)

```diff
-             url: (0, fs.o)("Player", `${ss}.png`),
+             url: (0, KF.k)("Player", `${FF}.png`),
```

#### 2719. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20470` → after: `L20954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20954) · [Before (L20470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20470)

```diff
-             samplingMode: Xs.i.nearestNearestMipLinear,
+             samplingMode: iF.j.nearestNearestMipLinear,
```

#### 2720. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20479-L20480` → after: `L20963-L20964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20963-L20964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20963-L20964) · [Before (L20479-L20480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20479-L20480)

```diff
-           (0, rs.w)(ds, ws.d);
-           const fs = (Bs = ss, (0, qs.b)(Ns, Bs));
+           (0, bF.v)(cF, QF.c);
+           const KF = (sF = FF, (0, rF.d)(GF, sF));
```

#### 2721. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20482` → after: `L20966-L20970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20966-L20970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20966-L20970) · [Before (L20482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20482)

```diff
-           fs && (0, rs.w)(ds, Es.b, (0, Es.e)(fs)), null === xs || void 0 === xs || xs(ds)
+           if (KF) {
+             const FF = (0, oF.g)(KF);
+             0, (0, bF.v)(cF, oF.e, FF)
+           }
+           null === IF || void 0 === IF || IF(cF)
```

#### 2722. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20494` → after: `L20982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20982) · [Before (L20494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20494)

```diff
-         if (Xs.getVerticesData("uv")) Xs.material = ds, (0, Bs.v)(Xs) || (0, Bs.E)(Xs, 1 / 512), es(Xs), Xs.sideOrientation = null !== xs && void 0 !== xs && xs.backFaceCulling ? Ys.b.ClockWiseSideOrientation : Ys.b.CounterClockWiseSideOrientation, null === xs || void 0 === xs || … [truncated]
+         if (iF.getVerticesData("uv")) iF.material = cF, (0, sF.t)(iF) || (0, sF.C)(iF, 1 / 512), pF(iF), iF.sideOrientation = null !== IF && void 0 !== IF && IF.backFaceCulling ? uF.e.ClockWiseSideOrientation : uF.e.CounterClockWiseSideOrientation, null === IF || void 0 === IF || … [truncated]
```

#### 2723. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20500` → after: `L20988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20988) · [Before (L20500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20500)

```diff
-       ss.T_("aHueColour", 4), ss.y_.aHueColour = new Gs.b(0, 0, 0, 0)
+       FF.FW("aHueColour", 4), FF.cW.aHueColour = new AF.c(0, 0, 0, 0)
```

#### 2724. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20511-L20512` → after: `L20999-L21000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20999-L21000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L20999-L21000) · [Before (L20511-L20512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20511-L20512)

```diff
-       const xs = ds ? new Gs.b(ds[0] / 255, ds[1] / 255, ds[2] / 255, 1) : new Gs.b(0, 0, 0, 0);
-       for (const fs of [ss, ...ss.getChildMeshes()]) fs.y_ && (fs.y_.aHueColour = xs)
+       const IF = cF ? new AF.c(cF[0] / 255, cF[1] / 255, cF[2] / 255, 1) : new AF.c(0, 0, 0, 0);
+       for (const KF of [FF, ...FF.getChildMeshes()]) KF.cW && (KF.cW.aHueColour = IF)
```

#### 2725. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20515` → after: `L21003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21003) · [Before (L20515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20515)

```diff
-   40354: (ss, ds, xs) => {
+   40156: (FF, cF, IF) => {
```

#### 2726. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20517` → after: `L21005-L21006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21005-L21006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21005-L21006) · [Before (L20517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20517)

```diff
-       c: () => ws,
+       d: () => QF,
+       f: () => kF,
```

#### 2727. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20519` → after: `L21008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21008) · [Before (L20519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20519)

```diff
-       h: () => rs,
+       i: () => YF,
```

#### 2728. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20521-L20524` → after: `L21010-L21012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21010-L21012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21010-L21012) · [Before (L20521-L20524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20521-L20524)

```diff
-       o: () => Xs,
-       q: () => Vs,
-       u: () => Es,
-       w: () => Ns
+       n: () => zF,
+       r: () => oF,
+       s: () => GF
```

#### 2729. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20526-L20529` → after: `L21014-L21017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21014-L21017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21014-L21017) · [Before (L20526-L20529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20526-L20529)

```diff
-     var fs = xs(19),
-       Bs = xs(40366),
-       Gs = xs(39501),
-       Ys = xs(2807);
+     var KF = IF(34),
+       sF = IF(40162),
+       AF = IF(39357),
+       uF = IF(2707);
```

#### 2730. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20532` → after: `L21020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21020) · [Before (L20532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20532)

```diff
-       return xs(40360)(`./${ss}/${ds}`)
+       return IF(40159)(`./${FF}/${cF}`)
```

#### 2731. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20541` → after: `L21029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21029) · [Before (L20541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20541)

```diff
-       const Gs = fs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|multilineTextBox`, (xs => {
+       const AF = KF.k.subscribe(`otherEntitySettingsClientifiedEId|${cF}|multilineTextBox`, (IF => {
```

#### 2732. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20544` → after: `L21032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21032) · [Before (L20544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20544)

```diff
-       return qs(ss, ds, null === (xs = ss.sV[ss.I5]) || void 0 === xs || null === (Bs = xs[ds]) || void 0 === Bs ? void 0 : Bs.multilineTextBox), Gs
+       return rF(FF, cF, null === (IF = FF.cJ[FF.lN]) || void 0 === IF || null === (sF = IF[cF]) || void 0 === sF ? void 0 : sF.multilineTextBox), AF
```

#### 2733. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20548-L20549` → after: `L21036-L21037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21036-L21037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21036-L21037) · [Before (L20548-L20549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20548-L20549)

```diff
-       const fs = ss.uH.tfs(ds, "entityMultilineTextBox");
-       null === xs || void 0 === xs ? fs && ss.uH.S_(ds, "entityMultilineTextBox") : fs || ss.uH.R_(ds, "entityMultilineTextBox")
+       const KF = FF.dD.lKF(cF, "entityMultilineTextBox");
+       null === IF || void 0 === IF ? KF && FF.dD.yE(cF, "entityMultilineTextBox") : KF || FF.dD.XE(cF, "entityMultilineTextBox")
```

#### 2734. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20554` → after: `L21042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21042) · [Before (L20554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20554)

```diff
-         Gs = ss.uH.getState(ds, "meshRotation");
+         AF = FF.dD.getState(cF, "meshRotation");
```

#### 2735. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20559-L20562` → after: `L21047-L21050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21047-L21050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21047-L21050) · [Before (L20559-L20562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20559-L20562)

```diff
-       const ds = (0, Ys.e)();
-       if (ds.sV[ds.I5][ss]) return;
-       const xs = (0, Gs.c)(ss);
-       ds.sV[ds.I5][ss] = {}, ds.sV[ds.I5][xs] = {}, ds.sV[ds.B5][ss] = {}, ds.sV[ds.B5][xs] = {}
+       const cF = (0, uF.h)();
+       if (cF.cJ[cF.lN][FF]) return;
+       const IF = (0, AF.b)(FF);
+       cF.cJ[cF.lN][FF] = {}, cF.cJ[cF.lN][IF] = {}, cF.cJ[cF.yN][FF] = {}, cF.cJ[cF.yN][IF] = {}
```

#### 2736. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20566-L20568` → after: `L21054-L21056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21054-L21056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21054-L21056) · [Before (L20566-L20568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20566-L20568)

```diff
-       const fs = (0, Ys.e)(),
-         Bs = (0, Gs.c)(ss);
-       fs.sV[fs.I5][ss][ds] = xs, fs.sV[fs.I5][Bs][ds] = xs, fs.sV[fs.B5][ss][ds] = xs, fs.sV[fs.B5][Bs][ds] = xs, Ls(ss, ds, xs)
+       const KF = (0, uF.h)(),
+         sF = (0, AF.b)(FF);
+       KF.cJ[KF.lN][FF][cF] = IF, KF.cJ[KF.lN][sF][cF] = IF, KF.cJ[KF.yN][FF][cF] = IF, KF.cJ[KF.yN][sF][cF] = IF, YF(FF, cF, IF)
```

#### 2737. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20573-L20574` → after: `L21061-L21062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21061-L21062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21061-L21062) · [Before (L20573-L20574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20573-L20574)

```diff
-         Xs = (0, Gs.c)(ss);
-       fs.k.EE(`otherEntitySettings|${ds}`, {
+         iF = (0, AF.b)(FF);
+       KF.k.YG(`otherEntitySettings|${cF}`, {
```

#### 2738. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20577` → after: `L21065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21065) · [Before (L20577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20577)

```diff
-       }), fs.k.EE(`otherEntitySettings|${ss}|${ds}`, Ys), fs.k.EE(`otherEntitySettingsClientifiedEId|${Xs}|${ds}`, Ys)
+       }), KF.k.YG(`otherEntitySettings|${FF}|${cF}`, uF), KF.k.YG(`otherEntitySettingsClientifiedEId|${iF}|${cF}`, uF)
```

#### 2739. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20581-L20582` → after: `L21069-L21070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21069-L21070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21069-L21070) · [Before (L20581-L20582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20581-L20582)

```diff
-       const fs = ss.uH.RJs(ds);
-       fs && (null !== fs.Y_ ? ss.CE.B_.dW(fs.Y_, xs) : ss.CE.Cqs(fs.mesh, xs))
+       const KF = FF.dD.YsF(cF);
+       KF && (null !== KF.Xw ? FF.UG.Jw.pR(KF.Xw, IF) : FF.UG.GGF(KF.mesh, IF))
```

#### 2740. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20585` → after: `L21073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21073) · [Before (L20585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20585)

```diff
-   41327: (ss, ds, xs) => {
+   41058: (FF, cF, IF) => {
```

#### 2741. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20588` → after: `L21076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21076) · [Before (L20588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20588)

```diff
-       const Bs = null === (xs = ss.uH.jBs(ds)) || void 0 === xs ? void 0 : xs.YH;
+       const sF = null === (IF = FF.dD.msF(cF)) || void 0 === IF ? void 0 : IF.pD;
```

#### 2742. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20592` → after: `L21080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21080) · [Before (L20592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20592)

```diff
-       c: () => fs
+       b: () => KF
```

#### 2743. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20595` → after: `L21083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21083) · [Before (L20595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20595)

```diff
-   41178: (ss, ds, xs) => {
+   40911: (FF, cF, IF) => {
```

#### 2744. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20598-L20599` → after: `L21086-L21087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21086-L21087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21086-L21087) · [Before (L20598-L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20598-L20599)

```diff
-       i: () => qs,
-       k: () => Es
+       f: () => rF,
+       j: () => oF
```

#### 2745. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20601-L20605` → after: `L21089-L21093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21089-L21093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21089-L21093) · [Before (L20601-L20605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20601-L20605)

```diff
-     var fs = xs(40434),
-       Bs = xs(40699),
-       Gs = xs(41180),
-       Ys = xs(40522),
-       Xs = xs(2807);
+     var KF = IF(40239),
+       sF = IF(40489),
+       AF = IF(40918),
+       uF = IF(40337),
+       iF = IF(2707);
```

#### 2746. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20609-L20610` → after: `L21097-L21098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21097-L21098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21097-L21098) · [Before (L20609-L20610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20609-L20610)

```diff
-         const ds = (0, fs.jb)(ss);
-         ds && !(0, fs.C)(ds, Ys.e.name) && (0, Ys.d)(ds, (0, Xs.e)().CE)
+         const cF = (0, KF.gb)(FF);
+         cF && !(0, KF.C)(cF, uF.e.name) && (0, uF.c)(cF, (0, iF.h)().UG)
```

#### 2747. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20619` → after: `L21107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21107) · [Before (L20619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20619)

```diff
-       ss.T_("aLightLevels", 4), ss.y_.aLightLevels = (0, Bs.q)()
+       FF.FW("aLightLevels", 4), FF.cW.aLightLevels = (0, sF.i)()
```

#### 2748. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20622` → after: `L21110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21110) · [Before (L20622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20622)

```diff
-   40248: (ss, ds, xs) => {
+   40053: (FF, cF, IF) => {
```

#### 2749. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20625-L20626` → after: `L21113-L21114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21113-L21114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21113-L21114) · [Before (L20625-L20626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20625-L20626)

```diff
-       d: () => is,
-       h: () => Os
+       g: () => JF,
+       i: () => SF
```

#### 2750. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20628-L20640` → after: `L21116-L21128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21116-L21128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21116-L21128) · [Before (L20628-L20640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20628-L20640)

```diff
-     var fs = xs(40699),
-       Bs = xs(40546),
-       Gs = xs(40380),
-       Ys = xs(2807),
-       Xs = xs(2793),
-       rs = xs(39501),
-       Es = xs(40256),
-       qs = xs(40814),
-       Ns = xs(40833),
-       Ks = xs(40271),
-       ws = xs(3409),
-       Ls = xs(40840),
-       Vs = xs(40334);
+     var KF = IF(40489),
+       sF = IF(40360),
+       AF = IF(40173),
+       uF = IF(2707),
+       iF = IF(2694),
+       bF = IF(39357),
+       oF = IF(40057),
+       rF = IF(40600),
+       GF = IF(40611),
+       kF = IF(40068),
+       QF = IF(3339),
+       YF = IF(40615),
+       zF = IF(40131);
```

#### 2751. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20652-L20655` → after: `L21140-L21143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21140-L21143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21140-L21143) · [Before (L20652-L20655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20652-L20655)

```diff
-           Bx: xs,
-           Gx: fs,
-           Yx: Bs
-         } = ds, Gs = (0, rs.c)(xs), Ys = (0, Vs.c)(ss);
+           Os: IF,
+           Us: KF,
+           hs: sF
+         } = cF, AF = (0, bF.b)(IF), uF = (0, zF.e)(FF);
```

#### 2752. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20657-L20658` → after: `L21145-L21146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21145-L21146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21145-L21146) · [Before (L20657-L20658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20657-L20658)

```diff
-         const Xs = ss.uH.RJs(Gs);
-         if (Xs && null === Xs.Y_) return;
+         const iF = FF.dD.YsF(AF);
+         if (iF && null === iF.Xw) return;
```

#### 2753. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20664` → after: `L21152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21152) · [Before (L20664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20664)

```diff
-       for (const xs of (0, Vs.c)(ss).getAttachments(ds)) us(ss, xs)
+       for (const IF of (0, zF.e)(FF).getAttachments(cF)) tF(FF, IF)
```

#### 2754. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20668` → after: `L21156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21156) · [Before (L20668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20668)

```diff
-       (0, Vs.c)((0, Ys.e)()).clearAttachments((0, rs.c)(ss))
+       (0, zF.e)((0, uF.h)()).clearAttachments((0, bF.b)(FF))
```

#### 2755. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20674-L20677` → after: `L21162-L21165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21162-L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21162-L21165) · [Before (L20674-L20677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20674-L20677)

```diff
-           Bx: xs,
-           Gx: fs,
-           Yx: Bs
-         } = ds, Gs = (0, rs.c)(xs), Ys = ss.uH.RJs(Gs);
+           Os: IF,
+           Us: KF,
+           hs: sF
+         } = cF, AF = (0, bF.b)(IF), uF = FF.dD.YsF(AF);
```

#### 2756. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20679-L20681` → after: `L21167-L21169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21167-L21169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21167-L21169) · [Before (L20679-L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20679-L20681)

```diff
-         const Xs = Ys.Y_;
-         if (null === Xs) return console.error(`attachMeshToEntity: parent ${xs} has no thin instance - not supported`), null;
-         const Es = ss.CE.B_,
+         const iF = uF.Xw;
+         if (null === iF) return console.error(`attachMeshToEntity: parent ${IF} has no thin instance - not supported`), null;
+         const oF = FF.UG.Jw,
```

#### 2757. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20683` → after: `L21171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21171) · [Before (L20683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20683)

```diff
-         return null === qs ? (console.error(`Couldn't find node ${fs} on ${xs} to attach mesh ${Bs}`), null) : {
+         return null === rF ? (console.error(`Couldn't find node ${KF} on ${IF} to attach mesh ${sF}`), null) : {
```

#### 2758. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20699` → after: `L21187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21187) · [Before (L20699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20699)

```diff
-       }(ss, xs), ds.Yx && function(ss, ds, xs) {
+       }(FF, IF), cF.hs && function(FF, cF, IF) {
```

#### 2759. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20701-L20705` → after: `L21189-L21193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21189-L21193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21189-L21193) · [Before (L20701-L20705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20701-L20705)

```diff
-           Bx: fs,
-           Yx: Xs,
-           Gx: rs,
-           Xx: Es,
-           Ex: qs
+           Os: KF,
+           hs: iF,
+           Us: bF,
+           Zs: oF,
+           Ns: rF
```

#### 2760. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20711` → after: `L21199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21199) · [Before (L20711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20711)

```diff
-         } = ds, us = (0, ws.o)(Xs);
+         } = cF, tF = (0, QF.p)(iF);
```

#### 2761. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20716` → after: `L21204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21204) · [Before (L20716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20716)

```diff
-         } = us, Ts = (0, Vs.c)(ss).bumpAttachmentGeneration(ps, rs), ys = {
+         } = tF, qF = (0, zF.e)(FF).bumpAttachmentGeneration(VF, bF), PF = {
```

#### 2762. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20719-L20720` → after: `L21207-L21208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21207-L21208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21207-L21208) · [Before (L20719-L20720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20719-L20720)

```diff
-           Xx: Es,
-           Ex: qs,
+           Zs: oF,
+           Ns: rF,
```

#### 2763. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20722` → after: `L21210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21210) · [Before (L20722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20722)

```diff
-           Gx: rs,
+           Us: bF,
```

#### 2764. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20731` → after: `L21219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21219) · [Before (L20731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20731)

```diff
-           } = xs, rs = Ys.g.itemsClient[Bs];
+           } = IF, bF = uF.l.itemsClient[sF];
```

#### 2765. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20734` → after: `L21222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21222) · [Before (L20734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20734)

```diff
-             [qs, Ns, Ks] = Array.isArray(Gs) ? Gs : [Gs, Gs, Gs],
+             [rF, GF, kF] = Array.isArray(AF) ? AF : [AF, AF, AF],
```

#### 2766. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20741` → after: `L21229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21229) · [Before (L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20741)

```diff
-             Fs = Ls.h.includes(Xs) ? Xs : void 0;
+             BF = YF.f.includes(iF) ? iF : void 0;
```

#### 2767. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20743` → after: `L21231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21231) · [Before (L20743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20743)

```diff
-             er: !1,
+             nu: !1,
```

#### 2768. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20752` → after: `L21240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21240) · [Before (L20752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20752)

```diff
-             if (Bs = xs, !("J_" in Bs) || !0 !== Bs.J_) return void console.error(`Box attachment ${xs.name} is not an instance`);
+             if (sF = IF, !("Gw" in sF) || !0 !== sF.Gw) return void console.error(`Box attachment ${IF.name} is not an instance`);
```

#### 2769. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20755` → after: `L21243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21243) · [Before (L20755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20755)

```diff
-               Xs = Rs(xs.yE, Ys),
+               iF = fF(IF.HG, uF),
```

#### 2770. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20757-L20759` → after: `L21245-L21247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21245-L21247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21245-L21247) · [Before (L20757-L20759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20757-L20759)

```diff
-                 const Bs = xs.y_.aShaderPackItem,
-                   Ys = (0, Ns.k)(fs),
-                   Xs = `nodeAttachment|${xs.name}|${xs.uniqueId}|${Ys}`;
+                 const sF = IF.cW.aShaderPackItem,
+                   uF = (0, GF.i)(KF),
+                   iF = `nodeAttachment|${IF.name}|${IF.uniqueId}|${uF}`;
```

#### 2771. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20761-L20762` → after: `L21249-L21250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21249-L21250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21249-L21250) · [Before (L20761-L20762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20761-L20762)

```diff
-                   const rs = xs.clone(`thinNodeAttachment_${xs.name}|${Ys}`, null);
-                   rs.makeGeometryUnique(), fs && (rs.sideOrientation = Gs.b.ClockWiseSideOrientation), ds.newObjectType(Xs, rs, {
+                   const bF = IF.clone(`thinNodeAttachment_${IF.name}|${uF}`, null);
+                   bF.makeGeometryUnique(), KF && (bF.sideOrientation = AF.e.ClockWiseSideOrientation), cF.newObjectType(iF, bF, {
```

#### 2772. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20765-L20766` → after: `L21253-L21254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21253-L21254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21253-L21254) · [Before (L20765-L20766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20765-L20766)

```diff
-                     strides: Bs ? Hs : cs
-                   }), ds.setPickableForType(Xs, !1), ss.CE.L_(rs)
+                     strides: sF ? CF : LF
+                   }), cF.setPickableForType(iF, !1), FF.UG.pE(bF)
```

#### 2773. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20771` → after: `L21259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21259) · [Before (L20771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20771)

```diff
-               }(ss, ds, xs.VEs, Ss(Xs, Ys));
+               }(FF, cF, IF.ZoF, MF(iF, uF));
```

#### 2774. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20778` → after: `L21266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21266) · [Before (L20778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20778)

```diff
-           Y_: zs
+           Xw: yF
```

#### 2775. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20781-L20783` → after: `L21269-L21271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21269-L21271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21269-L21271) · [Before (L20781-L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20781-L20783)

```diff
-         As && !As.vy() && (! function(ss, ds, xs, fs) {
-           (0, Bs.s)(ds, xs[0], xs[1], xs[2]), ds.rotation.set(fs[0], fs[1], fs[2])
-         }(ss.CE, As, Es, qs), Ks.attachTransformNode(As, is, Os))
+         XF && !XF.Ix() && (! function(FF, cF, IF, KF) {
+           (0, sF.r)(cF, IF[0], IF[1], IF[2]), cF.rotation.set(KF[0], KF[1], KF[2])
+         }(FF.UG, XF, oF, rF), kF.attachTransformNode(XF, JF, SF))
```

#### 2776. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20788` → after: `L21276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21276) · [Before (L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20788)

```diff
-       return !ds.has(xs.parentThinObjectId) || (0, Vs.c)(ss).getAttachmentGeneration(xs.clientifiedAttachToEId, xs.Gx) !== xs.generation
+       return !cF.has(IF.parentThinObjectId) || (0, zF.e)(FF).getAttachmentGeneration(IF.clientifiedAttachToEId, IF.Us) !== IF.generation
```

#### 2777. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20796` → after: `L21284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21284) · [Before (L20796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20796)

```diff
-       return new Ks.kK(ds ? -ss.x : ss.x, ss.y, ss.z)
+       return new kF.vY(cF ? -FF.x : FF.x, FF.y, FF.z)
```

#### 2778. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20800` → after: `L21288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21288) · [Before (L20800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20800)

```diff
-       return (0, Ns.g)(ss.x * ss.y * ss.z < 0, ds)
+       return (0, GF.e)(FF.x * FF.y * FF.z < 0, cF)
```

#### 2779. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20808-L20809` → after: `L21296-L21297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21296-L21297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21296-L21297) · [Before (L20808-L20809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20808-L20809)

```diff
-         Xx: Ns,
-         Ex: Ks,
+         Zs: GF,
+         Ns: kF,
```

#### 2780. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20812` → after: `L21300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21300) · [Before (L20812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20812)

```diff
-       Ws(ds, xs, Ns, Ks), ds.setScale(xs, Bs.x, Bs.y, Bs.z), ds.attachThinObject(xs, rs, Es), ds.set(xs, "aOpacity", (0, qs.holderAttachmentOpacity)(ss, ws)), ds.set(xs, "aLightLevels", null !== (Ys = null === (Xs = ss.uH.nJs(ws)) || void 0 === Xs ? void 0 : Xs._lightLevels) && v … [truncated]
+       DF(cF, IF, GF, kF), cF.setScale(IF, sF.x, sF.y, sF.z), cF.attachThinObject(IF, bF, oF), cF.set(IF, "aOpacity", (0, rF.holderAttachmentOpacity)(FF, QF)), cF.set(IF, "aLightLevels", null !== (uF = null === (iF = FF.dD.ysF(QF)) || void 0 === iF ? void 0 : iF._lightLevels) && v … [truncated]
```

#### 2781. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20818` → after: `L21306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21306) · [Before (L20818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20818)

```diff
-       const ss = (0, Ys.e)();
+       const FF = (0, uF.h)();
```

#### 2782. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20820-L20826` → after: `L21308-L21314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21308-L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21308-L21314) · [Before (L20820-L20826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20820-L20826)

```diff
-           Gx: xs
-         }] of(0, Vs.c)(ss).iterateAttachments()) us(ss, {
-         Bx: ds,
-         Gx: xs,
-         Yx: null,
-         Xx: [0, 0, 0],
-         Ex: [0, 0, 0]
+           Us: IF
+         }] of(0, zF.e)(FF).iterateAttachments()) tF(FF, {
+         Os: cF,
+         Us: IF,
+         hs: null,
+         Zs: [0, 0, 0],
+         Ns: [0, 0, 0]
```

#### 2783. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20839` → after: `L21327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21327) · [Before (L20839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20839)

```diff
-   41185: (ss, ds, xs) => {
+   40922: (FF, cF, IF) => {
```

#### 2784. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20842` → after: `L21330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21330) · [Before (L20842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20842)

```diff
-       d: () => Xs
+       e: () => iF
```

#### 2785. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20844-L20846` → after: `L21332-L21334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21332-L21334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21332-L21334) · [Before (L20844-L20846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20844-L20846)

```diff
-     var fs = xs(41180),
-       Bs = xs(40505),
-       Gs = xs(40434);
+     var KF = IF(40918),
+       sF = IF(40321),
+       AF = IF(40239);
```

#### 2786. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20850-L20851` → after: `L21338-L21339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21338-L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21338-L21339) · [Before (L20850-L20851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20850-L20851)

```diff
-       ss.T_("aOpacity", 1), ss.y_.aOpacity = 1, ss.material && (ds = ss.material, (0, fs.e)(ds, (ss => {
-         const ds = (0, Gs.jb)(ss);
+       FF.FW("aOpacity", 1), FF.cW.aOpacity = 1, FF.material && (cF = FF.material, (0, KF.e)(cF, (FF => {
+         const cF = (0, AF.gb)(FF);
```

#### 2787. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20865` → after: `L21353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21353) · [Before (L20865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20865)

```diff
-         y_: xs
+         cW: IF
```

#### 2788. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20870` → after: `L21358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21358) · [Before (L20870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20870)

```diff
-   39501: (ss, ds, xs) => {
+   39357: (FF, cF, IF) => {
```

#### 2789. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20872-L20875` → after: `L21360-L21363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21360-L21363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21360-L21363) · [Before (L20872-L20875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20872-L20875)

```diff
-       c: () => Gs,
-       f: () => Es,
-       j: () => Ys,
-       k: () => Xs
+       b: () => AF,
+       e: () => oF,
+       g: () => uF,
+       h: () => iF
```

#### 2790. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20877-L20878` → after: `L21365-L21366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21365-L21366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21365-L21366) · [Before (L20877-L20878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20877-L20878)

```diff
-     var fs = xs(744),
-       Bs = xs(2807);
+     var KF = IF(741),
+       sF = IF(2707);
```

#### 2791. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20881` → after: `L21369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21369) · [Before (L20881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20881)

```diff
-       return ss === (0, Bs.e)().B5 ? (0, Bs.e)().I5 : ss
+       return FF === (0, sF.h)().yN ? (0, sF.h)().lN : FF
```

#### 2792. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20886` → after: `L21374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21374) · [Before (L20886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20886)

```diff
-       return String(xs) === String(ss.I5) ? ss.I5 : xs
+       return String(IF) === String(FF.lN) ? FF.lN : IF
```

#### 2793. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20890` → after: `L21378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21378) · [Before (L20890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20890)

```diff
-       return !(0, fs.P)(ss) && Gs(ss) === (0, Bs.e)().I5
+       return !(0, KF.y)(FF) && AF(FF) === (0, sF.h)().lN
```

#### 2794. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20895` → after: `L21383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21383) · [Before (L20895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20895)

```diff
-       return (0, Bs.e)().physics[rs][1]
+       return (0, sF.h)().physics[bF][1]
```

#### 2795. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20898` → after: `L21386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21386) · [Before (L20898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20898)

```diff
-   41704: (ss, ds, xs) => {
+   41455: (FF, cF, IF) => {
```

#### 2796. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20900-L20903` → after: `L21388-L21391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21388-L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21388-L21391) · [Before (L20900-L20903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20900-L20903)

```diff
-       d: () => qs,
-       f: () => Ns,
-       h: () => Bs,
-       j: () => Gs
+       b: () => rF,
+       c: () => GF,
+       e: () => sF,
+       h: () => AF
```

#### 2797. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20905` → after: `L21393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21393) · [Before (L20905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20905)

```diff
-     var fs = xs(2807);
+     var KF = IF(2707);
```

#### 2798. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20923` → after: `L21411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21411) · [Before (L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20923)

```diff
-       (Ys = !1, null !== ss && void 0 !== ss && ss.isChargeable()) ? ss.clearChargingPose(): null === (xs = ds.uH.getState(ds.I5, "playerCameraAdjustment")) || void 0 === xs || xs.fovMultiplier.removeMultiplier("chargeableZoom")
+       (uF = !1, null !== FF && void 0 !== FF && FF.isChargeable()) ? FF.clearChargingPose(): null === (IF = cF.dD.getState(cF.lN, "playerCameraAdjustment")) || void 0 === IF || IF.fovMultiplier.removeMultiplier("chargeableZoom")
```

#### 2799. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20936` → after: `L21424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21424) · [Before (L20936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20936)

```diff
-       } = xs, Ns = ss.uH.BBs(ds);
+       } = IF, GF = FF.dD.wsF(cF);
```

#### 2800. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20938-L20939` → after: `L21426-L21427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21426-L21427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21426-L21427) · [Before (L20938-L20939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20938-L20939)

```diff
-       const Ks = ss.uH.jBs(ds),
-         ws = ss.uH.dBs(ds);
+       const kF = FF.dD.msF(cF),
+         QF = FF.dD.nsF(cF);
```

#### 2801. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20943` → after: `L21431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21431) · [Before (L20943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20943)

```diff
-         Ks.replayUseFirstPersonMesh = fs, ss !== fs && (null === ws || void 0 === ws || ws.hNs())
+         kF.replayUseFirstPersonMesh = KF, FF !== KF && (null === QF || void 0 === QF || QF.MkF())
```

#### 2802. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20945` → after: `L21433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21433) · [Before (L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20945)

```diff
-       const Vs = ss.uH.nJs(ds);
+       const zF = FF.dD.ysF(cF);
```

#### 2803. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20955` → after: `L21443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21443) · [Before (L20955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20955)

```diff
-       const xs = ss.uH.BBs(ds);
+       const IF = FF.dD.wsF(cF);
```

#### 2804. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20957-L20960` → after: `L21445-L21448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21445-L21448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21445-L21448) · [Before (L20957-L20960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20957-L20960)

```diff
-       const fs = ss.uH.jBs(ds),
-         Bs = ss.uH.dBs(ds);
-       void 0 !== (null === fs || void 0 === fs ? void 0 : fs.replayUseFirstPersonMesh) && (fs.replayUseFirstPersonMesh = void 0, null === Bs || void 0 === Bs || Bs.hNs());
-       const Gs = ss.uH.nJs(ds);
+       const KF = FF.dD.msF(cF),
+         sF = FF.dD.nsF(cF);
+       void 0 !== (null === KF || void 0 === KF ? void 0 : KF.replayUseFirstPersonMesh) && (KF.replayUseFirstPersonMesh = void 0, null === sF || void 0 === sF || sF.MkF());
+       const AF = FF.dD.ysF(cF);
```

#### 2805. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20964` → after: `L21452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21452) · [Before (L20964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20964)

```diff
-   40472: (ss, ds, xs) => {
+   40294: (FF, cF, IF) => {
```

#### 2806. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20966-L20967` → after: `L21454-L21455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21454-L21455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21454-L21455) · [Before (L20966-L20967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20966-L20967)

```diff
-       b: () => Bs,
-       d: () => fs
+       d: () => sF,
+       f: () => KF
```

#### 2807. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20984` → after: `L21472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21472) · [Before (L20984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20984)

```diff
-   40469: (ss, ds, xs) => {
+   40286: (FF, cF, IF) => {
```

#### 2808. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20986-L20989` → after: `L21474-L21477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21474-L21477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21474-L21477) · [Before (L20986-L20989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20986-L20989)

```diff
-       b: () => rs,
-       f: () => Es,
-       j: () => qs,
-       n: () => Ys
+       e: () => bF,
+       i: () => oF,
+       k: () => rF,
+       m: () => uF
```

#### 2809. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20991` → after: `L21479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21479) · [Before (L20991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20991)

```diff
-     var fs = xs(40472);
+     var KF = IF(40294);
```

#### 2810. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20995` → after: `L21483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21483) · [Before (L20995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L20995)

```diff
-       return Bs ??= Promise.all([xs.e(258), xs.e(263)]).then((() => xs(56425))).then((ss => ss), (ss => {
+       return sF ??= Promise.all([IF.e(258), IF.e(263)]).then((() => IF(56350))).then((FF => FF), (FF => {
```

#### 2811. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21010` → after: `L21498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21498) · [Before (L21010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21010)

```diff
-         fs.d.failed++;
+         KF.f.failed++;
```

#### 2812. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21018` → after: `L21506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21506) · [Before (L21018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21018)

```diff
-       return (0, fs.b)("importMesh"), Xs(ss, xs, Bs, ((ss, xs, fs) => {
+       return (0, KF.d)("importMesh"), iF(FF, IF, sF, ((FF, IF, KF) => {
```

#### 2813. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21020` → after: `L21508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21508) · [Before (L21020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21020)

```diff
-         return ss.loadGlbTree(xs, ds, null !== (Bs = fs.rootUrl) && void 0 !== Bs ? Bs : "", !1, fs.materials)
+         return FF.loadGlbTree(IF, cF, null !== (sF = KF.rootUrl) && void 0 !== sF ? sF : "", !1, KF.materials)
```

#### 2814. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21025` → after: `L21513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21513) · [Before (L21025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21025)

```diff
-       return (0, fs.b)("assetContainer"), Xs(ss, xs, Bs, ((ss, xs, fs) => {
+       return (0, KF.d)("assetContainer"), iF(FF, IF, sF, ((FF, IF, KF) => {
```

#### 2815. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21027` → after: `L21515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21515) · [Before (L21027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21027)

```diff
-         return ss.loadGlbTree(xs, ds, null !== (Bs = fs.rootUrl) && void 0 !== Bs ? Bs : "", !0, fs.materials)
+         return FF.loadGlbTree(IF, cF, null !== (sF = KF.rootUrl) && void 0 !== sF ? sF : "", !0, KF.materials)
```

#### 2816. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21032` → after: `L21520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21520) · [Before (L21032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21032)

```diff
-       return (0, fs.b)("importMesh"), Xs(ss, {
+       return (0, KF.d)("importMesh"), iF(FF, {
```

#### 2817. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21036` → after: `L21524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21524) · [Before (L21036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21036)

```diff
-         return ss.loadGlbAsset(xs, ds, null !== (Bs = fs.rootUrl) && void 0 !== Bs ? Bs : "", Gs)
+         return FF.loadGlbAsset(IF, cF, null !== (sF = KF.rootUrl) && void 0 !== sF ? sF : "", AF)
```

#### 2818. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21040` → after: `L21528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21528) · [Before (L21040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21040)

```diff
-   41131: (ss, ds, xs) => {
+   40876: (FF, cF, IF) => {
```

#### 2819. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21045-L21046` → after: `L21533-L21534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21533-L21534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21533-L21534) · [Before (L21045-L21046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21045-L21046)

```diff
-     var fs = xs(40434),
-       Bs = xs(40387);
+     var KF = IF(40239),
+       sF = IF(40175);
```

#### 2820. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21057` → after: `L21545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21545) · [Before (L21057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21057)

```diff
-     var Xs = xs(40455);
+     var iF = IF(40261);
```

#### 2821. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21074` → after: `L21562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21562) · [Before (L21074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21074)

```diff
-         emissiveTexture: ss.emissionColorTexture ? (0, Xs.q)(ss.emissionColorTexture) : null,
+         emissiveTexture: FF.emissionColorTexture ? (0, iF.G)(FF.emissionColorTexture) : null,
```

#### 2822. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21078` → after: `L21566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21566) · [Before (L21078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21078)

```diff
-         ...null !== ds && ds !== fs.s.opaque ? {
+         ...null !== cF && cF !== KF.r.opaque ? {
```

#### 2823. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21093-L21094` → after: `L21581-L21582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21581-L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21581-L21582) · [Before (L21093-L21094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21093-L21094)

```diff
-           return fs && (ss.baseColor = Bs.Color3.FromArray(fs), ss.geometryOpacity = fs[3]), ds.unlit ? ss.isUnlit = !0 : ss.emissionColor = ds.emissiveFactor ? Bs.Color3.FromArray(ds.emissiveFactor) : new Bs.Color3(0, 0, 0), ds.doubleSided && (ss.backFaceCulling = !1, ss.twoSide … [truncated]
-         }(Es, ds) : fs.s.opaque;
+           return KF && (FF.baseColor = sF.Color3.FromArray(KF), FF.geometryOpacity = KF[3]), cF.unlit ? FF.isUnlit = !0 : FF.emissionColor = cF.emissiveFactor ? sF.Color3.FromArray(cF.emissiveFactor) : new sF.Color3(0, 0, 0), cF.doubleSided && (FF.backFaceCulling = !1, FF.twoSide … [truncated]
+         }(oF, cF) : KF.r.opaque;
```

#### 2824. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21097` → after: `L21585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21585) · [Before (L21097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21097)

```diff
-         ...rs(Es, qs, xs, Xs, null !== ds && void 0 !== ds && ds.pbr && ds.baseColorTexture ? ss.textureDesc(ds.baseColorTexture, qs !== fs.s.opaque) : null)
+         ...bF(oF, rF, IF, iF, null !== cF && void 0 !== cF && cF.pbr && cF.baseColorTexture ? FF.textureDesc(cF.baseColorTexture, rF !== KF.r.opaque) : null)
```

#### 2825. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21115` → after: `L21603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21603) · [Before (L21115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21115)

```diff
-   41440: (ss, ds, xs) => {
+   41174: (FF, cF, IF) => {
```

#### 2826. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21119` → after: `L21607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21607) · [Before (L21119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21119)

```diff
-     var fs = xs(744);
+     var KF = IF(741);
```

#### 2827. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21122` → after: `L21610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21610) · [Before (L21122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21122)

```diff
-       const fs = ds => ss.lq.bloxd.getMetaInfo(ds).rootName,
+       const KF = cF => FF.Nk.bloxd.getMetaInfo(cF).rootName,
```

#### 2828. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21124` → after: `L21612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21612) · [Before (L21124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21124)

```diff
-       return Bs && fs(Bs.name) === fs(xs) ? Bs : null
+       return sF && KF(sF.name) === KF(IF) ? sF : null
```

#### 2829. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21138` → after: `L21626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21626) · [Before (L21138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21138)

```diff
-         return !(!Ys || (null !== (Gs = Ys.amount) && void 0 !== Gs ? Gs : 1) < ds) && fs.removeItem(ss, ds)
+         return !(!uF || (null !== (AF = uF.amount) && void 0 !== AF ? AF : 1) < cF) && KF.removeItem(FF, cF)
```

#### 2830. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21155` → after: `L21643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21643) · [Before (L21155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21155)

```diff
-       return Gs => ss.craftItem(ds, Gs.playerInventory, xs, fs, Bs).cr === Bs
+       return AF => FF.craftItem(cF, AF.playerInventory, IF, KF, sF).lu === sF
```

#### 2831. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21160` → after: `L21648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21648) · [Before (L21160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21160)

```diff
-         return null !== Gs && xs <= (null !== (Bs = Gs.amount) && void 0 !== Bs ? Bs : 0) && ss.salvageItem(fs.playerInventory, ds, Gs.name, xs)
+         return null !== AF && IF <= (null !== (sF = AF.amount) && void 0 !== sF ? sF : 0) && FF.salvageItem(KF.playerInventory, cF, AF.name, IF)
```

#### 2832. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21175` → after: `L21663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21663) · [Before (L21175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21175)

```diff
-         return !!Ys && (Gs.playerInventory.setItemSlot(ss, xs, 1, null !== fs && void 0 !== fs ? fs : Ys.attributes), !0)
+         return !!uF && (AF.playerInventory.setItemSlot(FF, IF, 1, null !== KF && void 0 !== KF ? KF : uF.attributes), !0)
```

#### 2833. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21181` → after: `L21669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21669) · [Before (L21181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21181)

```diff
-         return (null === Xs || void 0 === Xs ? void 0 : Xs.name) === ds && (1 === Xs.amount || null === Xs.amount ? (Ys.setItemSlot(ss, xs, 1, {}), !0) : !(null === Bs || Bs < 0 || Bs >= fs.q || null !== Ys.getItemAtIdx(Bs)) && (Ys.setItemSlot(ss, ds, Xs.amount - 1, {}), Ys.setIt … [truncated]
+         return (null === iF || void 0 === iF ? void 0 : iF.name) === cF && (1 === iF.amount || null === iF.amount ? (uF.setItemSlot(FF, IF, 1, {}), !0) : !(null === sF || sF < 0 || sF >= KF.m || null !== uF.getItemAtIdx(sF)) && (uF.setItemSlot(FF, cF, iF.amount - 1, {}), uF.setIt … [truncated]
```

#### 2834. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21184` → after: `L21672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21672) · [Before (L21184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21184)

```diff
-       return fs => !!Bs(fs, ds, xs) && (fs.lq.bloxd.removeEatenItem(ss, fs.playerInventory, ds), !0)
+       return KF => !!sF(KF, cF, IF) && (KF.Nk.bloxd.removeEatenItem(FF, KF.playerInventory, cF), !0)
```

#### 2835. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21193` → after: `L21681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21681) · [Before (L21193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21193)

```diff
-   41042: (ss, ds, xs) => {
+   40789: (FF, cF, IF) => {
```

#### 2836. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21195` → after: `L21683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21683) · [Before (L21195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21195)

```diff
-       e: () => fs
+       b: () => KF
```

#### 2837. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21202` → after: `L21690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21690) · [Before (L21202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21202)

```diff
-   41112: (ss, ds, xs) => {
+   40860: (FF, cF, IF) => {
```

#### 2838. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21205-L21206` → after: `L21693-L21694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21693-L21694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21693-L21694) · [Before (L21205-L21206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21205-L21206)

```diff
-       h: () => Es,
-       l: () => Ss
+       g: () => oF,
+       h: () => MF
```

#### 2839. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21208-L21213` → after: `L21696-L21701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21696-L21701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21696-L21701) · [Before (L21208-L21213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21208-L21213)

```diff
-     var fs = xs(139),
-       Bs = xs(11351),
-       Gs = xs(2396),
-       Ys = xs(2793),
-       Xs = xs(19),
-       rs = xs(2807);
+     var KF = IF(147),
+       sF = IF(11284),
+       AF = IF(2331),
+       uF = IF(2694),
+       iF = IF(34),
+       bF = IF(2707);
```

#### 2840. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21227-L21228` → after: `L21715-L21716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21715-L21716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21715-L21716) · [Before (L21227-L21228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21227-L21228)

```diff
-       const xs = (0, fs.b)(ss, ds);
-       return (null === xs || void 0 === xs ? void 0 : xs.name) === ds ? xs : void 0
+       const IF = (0, KF.d)(FF, cF);
+       return (null === IF || void 0 === IF ? void 0 : IF.name) === cF ? IF : void 0
```

#### 2841. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21236` → after: `L21724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21724) · [Before (L21236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21236)

```diff
-       Os(rs.g.blocksClient, ss)
+       SF(bF.l.blocksClient, FF)
```

#### 2842. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21248` → after: `L21736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21736) · [Before (L21248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21248)

```diff
-       return Bs.f[ss.name].ttb
+       return sF.g[FF.name].ttb
```

#### 2843. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21252` → after: `L21740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21740) · [Before (L21252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21252)

```diff
-       if ("droppedItemScale" === ss) Ks = "number" === typeof ds && isFinite(ds) ? ds : 1;
+       if ("droppedItemScale" === FF) kF = "number" === typeof cF && isFinite(cF) ? cF : 1;
```

#### 2844. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21256` → after: `L21744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21744) · [Before (L21256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21256)

```diff
-         const xs = is(rs.g.itemsClient, ss.slice(0, -qs.length));
+         const IF = JF(bF.l.itemsClient, FF.slice(0, -rF.length));
```

#### 2845. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21259` → after: `L21747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21747) · [Before (L21259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21259)

```diff
-         const xs = is(rs.g.blocksClient, ss.slice(0, -Ns.length));
+         const IF = JF(bF.l.blocksClient, FF.slice(0, -GF.length));
```

#### 2846. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21265` → after: `L21753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21753) · [Before (L21265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21265)

```diff
-       Gs.c.subscribeAll((ss => {
+       AF.b.subscribeAll((FF => {
```

#### 2847. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21270` → after: `L21758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21758) · [Before (L21270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21270)

```diff
-         Ks = 1, ws = !1, Ls = 1, Vs = 1, Os(rs.g.itemsClient, (ss => {
+         kF = 1, QF = !1, YF = 1, zF = 1, SF(bF.l.itemsClient, (FF => {
```

#### 2848. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21278` → after: `L21766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21766) · [Before (L21278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21278)

```diff
-   40930: (ss, ds, xs) => {
+   40704: (FF, cF, IF) => {
```

#### 2849. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21280` → after: `L21768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21768) · [Before (L21280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21280)

```diff
-       e: () => fs
+       b: () => KF
```

#### 2850. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21380` → after: `L21868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21868) · [Before (L21380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21380)

```diff
-         const fs = Array.isArray(ds) ? ds : null !== (xs = null === ds || void 0 === ds ? void 0 : ds.transfer) && void 0 !== xs ? xs : [];
+         const KF = Array.isArray(cF) ? cF : null !== (IF = null === cF || void 0 === cF ? void 0 : cF.transfer) && void 0 !== IF ? IF : [];
```

#### 2851. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21419` → after: `L21907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21907) · [Before (L21419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21419)

```diff
-   40855: (ss, ds, xs) => {
+   40627: (FF, cF, IF) => {
```

#### 2852. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21421-L21422` → after: `L21909-L21910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21909-L21910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21909-L21910) · [Before (L21421-L21422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21421-L21422)

```diff
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.uH.wBs(ds);
-       return ds === ss.I5 || (null === xs || void 0 === xs ? void 0 : xs.SK) === ss.I5 && xs.LBs
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.dD.sAF(cF);
+       return cF === FF.lN || (null === IF || void 0 === IF ? void 0 : IF.qY) === FF.lN && IF.AAF
```

#### 2853. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21425` → after: `L21913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21913) · [Before (L21425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21425)

```diff
-       b: () => fs
+       d: () => KF
```

#### 2854. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21428` → after: `L21916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21916) · [Before (L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21428)

```diff
-   41180: (ss, ds, xs) => {
+   40918: (FF, cF, IF) => {
```

#### 2855. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21430-L21431` → after: `L21918-L21919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21918-L21919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21918-L21919) · [Before (L21430-L21431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21430-L21431)

```diff
-       if ("dfs" in ss && Array.isArray(ss.dfs))
-         for (const xs of ss.dfs) xs && ds(xs);
+       if ("jIF" in FF && Array.isArray(FF.jIF))
+         for (const IF of FF.jIF) IF && cF(IF);
```

#### 2856. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21438` → after: `L21926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21926) · [Before (L21438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21438)

```diff
-   40375: (ss, ds, xs) => {
+   40169: (FF, cF, IF) => {
```

#### 2857. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21441-L21443` → after: `L21929-L21931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21929-L21931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21929-L21931) · [Before (L21441-L21443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21441-L21443)

```diff
-       E: () => Ns,
-       G: () => is,
-       c: () => Ys,
+       C: () => GF,
+       F: () => JF,
+       d: () => uF,
```

#### 2858. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21445-L21449` → after: `L21933-L21937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21933-L21937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21933-L21937) · [Before (L21445-L21449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21445-L21449)

```diff
-       i: () => Ls,
-       m: () => Fs,
-       n: () => ws,
-       r: () => qs,
-       v: () => Ks,
+       f: () => YF,
+       j: () => BF,
+       l: () => QF,
+       p: () => rF,
+       t: () => kF,
```

#### 2859. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21452-L21454` → after: `L21940-L21942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21940-L21942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21940-L21942) · [Before (L21452-L21454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21452-L21454)

```diff
-     var fs = xs(40271),
-       Bs = xs(2304),
-       Gs = xs(40380);
+     var KF = IF(40068),
+       sF = IF(2240),
+       AF = IF(40173);
```

#### 2860. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21480` → after: `L21968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21968) · [Before (L21480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21480)

```diff
-         fs = null !== xs && void 0 !== xs && xs.model ? xs : null;
+         KF = null !== IF && void 0 !== IF && IF.model ? IF : null;
```

#### 2861. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21500` → after: `L21988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L21988) · [Before (L21500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21500)

```diff
-         indices: null !== (xs = null === (fs = ds.geometry.indexData) || void 0 === fs ? void 0 : fs.slice()) && void 0 !== xs ? xs : [],
+         indices: null !== (IF = null === (KF = cF.geometry.indexData) || void 0 === KF ? void 0 : KF.slice()) && void 0 !== IF ? IF : [],
```

#### 2862. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21515` → after: `L22003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22003) · [Before (L21515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21515)

```diff
-         const xs = Gs.b.UVKind,
+         const IF = AF.e.UVKind,
```

#### 2863. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21517` → after: `L22005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22005) · [Before (L21517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21517)

```diff
-         Xs(fs, ss.HGs(), ds), ss.setVerticesData(xs, fs)
+         iF(KF, FF.MuF(), cF), FF.setVerticesData(IF, KF)
```

#### 2864. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21523` → after: `L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22011) · [Before (L21523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21523)

```diff
-       return !!(null !== (ds = ss.metadata) && void 0 !== ds && null !== (xs = ds.Z2) && void 0 !== xs && null !== (fs = xs.extras) && void 0 !== fs && fs.bloxdProcessed || null !== (Bs = ss.parent) && void 0 !== Bs && null !== (Gs = Bs.metadata) && void 0 !== Gs && null !== (Ys  … [truncated]
+       return !!(null !== (cF = FF.metadata) && void 0 !== cF && null !== (IF = cF.sZ) && void 0 !== IF && null !== (KF = IF.extras) && void 0 !== KF && KF.bloxdProcessed || null !== (sF = FF.parent) && void 0 !== sF && null !== (AF = sF.metadata) && void 0 !== AF && null !== (uF  … [truncated]
```

#### 2865. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21539` → after: `L22027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22027) · [Before (L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21539)

```diff
-         ss.yE.set(ds, ds, ds), ss.bakeCurrentTransformIntoVertices(!1)
+         FF.HG.set(cF, cF, cF), FF.bakeCurrentTransformIntoVertices(!1)
```

#### 2866. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21545` → after: `L22033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22033) · [Before (L21545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21545)

```diff
-       return (0, Bs.w)(`v${Vs}|${JSON.stringify(ss)}|${ds}`)
+       return (0, sF.t)(`v${zF}|${JSON.stringify(FF)}|${cF}`)
```

#### 2867. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21566` → after: `L22054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22054) · [Before (L21566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21566)

```diff
-         }(ss)) || void 0 === xs || null === (fs = xs.extras) || void 0 === fs ? void 0 : fs.bloxdBuildHash) && void 0 !== ds ? ds : null
+         }(FF)) || void 0 === IF || null === (KF = IF.extras) || void 0 === KF ? void 0 : KF.bloxdBuildHash) && void 0 !== cF ? cF : null
```

#### 2868. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21579-L21580` → after: `L22067-L22068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22067-L22068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22067-L22068) · [Before (L21579-L21580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21579-L21580)

```diff
-         xs = fs.kK.One(),
-         Bs = new fs.kK;
+         IF = KF.vY.One(),
+         sF = new KF.vY;
```

#### 2869. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21587` → after: `L22075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22075) · [Before (L21587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21587)

```diff
-         const ss = fs.Matrix.Compose(xs, fs.Quaternion.RotationYawPitchRoll(Ks, ws, 0), new fs.kK(Es, qs, Ns)),
+         const FF = KF.Matrix.Compose(IF, KF.Quaternion.RotationYawPitchRoll(kF, QF, 0), new KF.vY(oF, rF, GF)),
```

#### 2870. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21589` → after: `L22077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22077) · [Before (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21589)

```diff
-         for (let xs = 0; xs < Gs.length; xs += 3) fs.kK.TransformCoordinatesFromFloatsToRef(Gs[xs], Gs[xs + 1], Gs[xs + 2], ss, Bs), ds.positions.push(Bs.x, Bs.y, Bs.z), fs.kK.TransformNormalFromFloatsToRef(Ys[xs], Ys[xs + 1], Ys[xs + 2], ss, Bs), ds.normals.push(Bs.x, Bs.y, Bs.z … [truncated]
+         for (let IF = 0; IF < AF.length; IF += 3) KF.vY.TransformCoordinatesFromFloatsToRef(AF[IF], AF[IF + 1], AF[IF + 2], FF, sF), cF.positions.push(sF.x, sF.y, sF.z), KF.vY.TransformNormalFromFloatsToRef(uF[IF], uF[IF + 1], uF[IF + 2], FF, sF), cF.normals.push(sF.x, sF.y, sF.z … [truncated]
```

#### 2871. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21596` → after: `L22084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22084) · [Before (L21596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21596)

```diff
-   41285: (ss, ds, xs) => {
+   41020: (FF, cF, IF) => {
```

#### 2872. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21598` → after: `L22086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22086) · [Before (L21598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21598)

```diff
-       c: () => Yd,
+       d: () => uI,
```

#### 2873. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21600-L21601` → after: `L22088-L22089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22088-L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22088-L22089) · [Before (L21600-L21601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21600-L21601)

```diff
-       g: () => Pj,
-       i: () => rd
+       j: () => Zc,
+       m: () => bI
```

#### 2874. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21603-L21606` → after: `L22091-L22094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22091-L22094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22091-L22094) · [Before (L21603-L21606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21603-L21606)

```diff
-     var fs = xs(40190),
-       Bs = xs(2793),
-       Gs = xs(41027),
-       Ys = xs(41289),
+     var KF = IF(40013),
+       sF = IF(2694),
+       AF = IF(40780),
+       uF = IF(41026),
```

#### 2875. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21608-L21609` → after: `L22096-L22097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22096-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22096-L22097) · [Before (L21608-L21609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21608-L21609)

```diff
-       rs = xs(11351),
-       Es = xs(11432);
+       bF = IF(11284),
+       oF = IF(11383);
```

#### 2876. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21618` → after: `L22106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22106) · [Before (L21618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21618)

```diff
-         return [...ss ? [Bs] : [], xs, (0, Es.f)(xs), ...(0, Es.i)(xs, fs)]
+         return [...FF ? [sF] : [], IF, (0, oF.d)(IF), ...(0, oF.g)(IF, KF)]
```

#### 2877. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21641` → after: `L22129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22129) · [Before (L21641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21641)

```diff
-       return [fs, ds, (0, Es.f)(ds), ...(0, Es.i)(ds, xs)]
+       return [KF, cF, (0, oF.d)(cF), ...(0, oF.g)(cF, IF)]
```

#### 2878. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21647-L21664` → after: `L22135-L22152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22135-L22152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22135-L22152) · [Before (L21647-L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21647-L21664)

```diff
-     var Fs = xs(41260),
-       is = xs(19),
-       Os = xs(724),
-       ps = xs(5046),
-       us = xs(41035),
-       gs = xs(5051),
-       es = xs(16),
-       Rs = xs(2807),
-       Ss = xs(2912),
-       bs = xs(41121),
-       Ws = xs(40422),
-       cs = xs(40469),
-       Hs = xs(40271),
-       vs = xs(40451),
-       Us = xs(40380),
-       Ts = xs(41142),
- ... (2 more removed lines; see GitHub link above)
+     var BF = IF(40993),
+       JF = IF(34),
+       SF = IF(727),
+       VF = IF(4970),
+       tF = IF(40787),
+       RF = IF(4973),
+       pF = IF(26),
+       fF = IF(2707),
+       MF = IF(2811),
+       eF = IF(40868),
+       DF = IF(40225),
+       LF = IF(40286),
+       CF = IF(40068),
+       xF = IF(40253),
+       aF = IF(40173),
+       qF = IF(40889),
+ ... (2 more added lines; see GitHub link above)
```

#### 2879. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21668-L21669` → after: `L22156-L22157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22156-L22157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22156-L22157) · [Before (L21668-L21669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21668-L21669)

```diff
-       (0, Zs.b)(ss);
-       const xs = ps.c.getTexture(ds, gs.j.BLOCK).url,
+       (0, TF.d)(FF);
+       const IF = VF.b.getTexture(cF, RF.f.BLOCK).url,
```

#### 2880. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21672` → after: `L22160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22160) · [Before (L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21672)

```diff
-       const Bs = (0, vs.r)(ss, {
+       const sF = (0, xF.w)(FF, {
```

#### 2881. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21676` → after: `L22164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22164) · [Before (L21676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21676)

```diff
-           samplingMode: vs.i.nearestNearestMipLinear,
+           samplingMode: xF.j.nearestNearestMipLinear,
```

#### 2882. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21678-L21679` → after: `L22166-L22167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22166-L22167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22166-L22167) · [Before (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21678-L21679)

```diff
-             wrapU: vs.e.clamp,
-             wrapV: vs.e.clamp,
+             wrapU: xF.d.clamp,
+             wrapV: xF.d.clamp,
```

#### 2883. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21686-L21687` → after: `L22174-L22175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22174-L22175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22174-L22175) · [Before (L21686-L21687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21686-L21687)

```diff
-           name: `${ds}BlockModelMeshMat`,
-           Dw: ss,
+           name: `${cF}BlockModelMeshMat`,
+           bB: FF,
```

#### 2884. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21690` → after: `L22178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22178) · [Before (L21690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21690)

```diff
-             transparencyMode: Us.b.MATERIAL_ALPHATEST,
+             transparencyMode: aF.e.MATERIAL_ALPHATEST,
```

#### 2885. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21709-L21710` → after: `L22197-L22198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22197-L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22197-L22198) · [Before (L21709-L21710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21709-L21710)

```diff
-     function as(ss) {
-       return (0, Ts.q)((0, Rs.e)().CE, ss, (0, ys.f)({
+     function lF(FF) {
+       return (0, qF.r)((0, fF.h)().UG, FF, (0, PF.h)({
```

#### 2886. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21725-L21726` → after: `L22213-L22214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22213-L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22213-L22214) · [Before (L21725-L21726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21725-L21726)

```diff
-         const xs = as(`${ds}CstmPlnMdl1`);
-         xs.jL = !1, xs.rotation.set(...Xs.rotation), xs.bakeCurrentTransformIntoVertices();
+         const IF = lF(`${cF}CstmPlnMdl1`);
+         IF.rB = !1, IF.rotation.set(...iF.rotation), IF.bakeCurrentTransformIntoVertices();
```

#### 2887. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21730-L21731` → after: `L22218-L22219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22218-L22219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22218-L22219) · [Before (L21730-L21731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21730-L21731)

```diff
-       const Ys = (0, Ts.o)(Bs, Gs.size > 1, !1);
-       return Ys.jL = !1, Ys
+       const uF = (0, qF.n)(sF, AF.size > 1, !1);
+       return uF.rB = !1, uF
```

#### 2888. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21762` → after: `L22250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22250) · [Before (L21762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21762)

```diff
-     const Is = new Hs.kK(.5, .5, .5);
+     const hF = new CF.vY(.5, .5, .5);
```

#### 2889. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21766` → after: `L22254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22254) · [Before (L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21766)

```diff
-           const xs = Hs.Matrix.Compose(Hs.kK.One(), Hs.Quaternion.RotationYawPitchRoll(ss.rotation[1], ss.rotation[0], ss.rotation[2]), Hs.kK.FromArray(ss.position)),
+           const IF = CF.Matrix.Compose(CF.vY.One(), CF.Quaternion.RotationYawPitchRoll(FF.rotation[1], FF.rotation[0], FF.rotation[2]), CF.vY.FromArray(FF.position)),
```

#### 2890. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21770` → after: `L22258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22258) · [Before (L21770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21770)

```diff
-               yE: Gs
+               HG: AF
```

#### 2891. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21775-L21777` → after: `L22263-L22265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22263-L22265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22263-L22265) · [Before (L21775-L21777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21775-L21777)

```diff
-         Bs = Hs.kK.TransformCoordinates(Hs.kK.Zero(), fs),
-         Gs = Hs.kK.TransformNormal(new Hs.kK(1, 0, 0), fs),
-         Ys = Hs.kK.TransformNormal(new Hs.kK(0, 1, 0), fs),
+         sF = CF.vY.TransformCoordinates(CF.vY.Zero(), KF),
+         AF = CF.vY.TransformNormal(new CF.vY(1, 0, 0), KF),
+         uF = CF.vY.TransformNormal(new CF.vY(0, 1, 0), KF),
```

#### 2892. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21783` → after: `L22271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22271) · [Before (L21783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21783)

```diff
-         texture: ps.c.getTexture(ds, gs.j.BLOCK).url
+         texture: VF.b.getTexture(cF, RF.f.BLOCK).url
```

#### 2893. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21793` → after: `L22281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22281) · [Before (L21793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21793)

```diff
-           return os("CentreCross" === xs ? zs : ss.customPlanesInfo).map((ss => {
+           return OF("CentreCross" === IF ? yF : FF.customPlanesInfo).map((FF => {
```

#### 2894. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21825` → after: `L22313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22313) · [Before (L21825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21825)

```diff
-       (0, Zs.b)(ss);
+       (0, TF.d)(FF);
```

#### 2895. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21831` → after: `L22319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22319) · [Before (L21831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21831)

```diff
-       return hs(ss, ds, ns(ss, ds.name, Gs.c))
+       return EF(FF, cF, jF(FF, cF.name, AF.b))
```

#### 2896. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21835` → after: `L22323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22323) · [Before (L21835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21835)

```diff
-       return hs(ss, ds, ns(ss, ds.name, Gs.f), xs)
+       return EF(FF, cF, jF(FF, cF.name, AF.d), IF)
```

#### 2897. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21845` → after: `L22333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22333) · [Before (L21845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21845)

```diff
-       return Gs.dW(!0), Gs
+       return AF.pR(!0), AF
```

#### 2898. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21847-L21853` → after: `L22335-L22341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22335-L22341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22335-L22341) · [Before (L21847-L21853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21847-L21853)

```diff
-     var Ds = xs(11392),
-       sj = xs(439),
-       jj = xs(41194),
-       dj = xs(11396),
-       xj = xs(5860),
-       fj = xs(41139),
-       Jj = xs(40375);
+     var gF = IF(11338),
+       WF = IF(432),
+       vF = IF(40929),
+       Fc = IF(11345),
+       cc = IF(5791),
+       Ic = IF(40885),
+       Kc = IF(40169);
```

#### 2899. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21857` → after: `L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22345) · [Before (L21857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21857)

```diff
-         ix: xs,
+         LK: IF,
```

#### 2900. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21869` → after: `L22357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22357) · [Before (L21869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21869)

```diff
-           ix: xs[1],
+           LK: IF[1],
```

#### 2901. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21874-L21875` → after: `L22362-L22363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22362-L22363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22362-L22363) · [Before (L21874-L21875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21874-L21875)

```diff
-       }(ds((0, dj.n)(ss.postPiece, null))), Ys = Hs.Matrix.Translation(-Bs, -xs, -Gs).multiply(Hs.Matrix.Scaling(1 / fs, 1 / fs, 1 / fs)).multiply(Hs.Matrix.Translation(0, -.5, 0)), Xs = (ss, xs) => {
-         const fs = fs => (0, fj.m)((0, fj.e)(ds((0, dj.n)(ss, fs))), xs.m);
+       }(cF((0, Fc.m)(FF.postPiece, null))), uF = CF.Matrix.Translation(-sF, -IF, -AF).multiply(CF.Matrix.Scaling(1 / KF, 1 / KF, 1 / KF)).multiply(CF.Matrix.Translation(0, -.5, 0)), iF = (FF, IF) => {
+         const KF = KF => (0, Ic.i)((0, Ic.e)(cF((0, Fc.m)(FF, KF))), IF.m);
```

#### 2902. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21886` → after: `L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22374) · [Before (L21886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21886)

```diff
-           arms: rs.arms.map(((ss, ds) => (0, fj.i)([
+           arms: bF.arms.map(((FF, cF) => (0, Ic.f)([
```

#### 2903. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21900` → after: `L22388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22388) · [Before (L21900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21900)

```diff
-       return (0, fj.i)([xs, ...Bs].map((ss => [ss, null])))
+       return (0, Ic.f)([IF, ...sF].map((FF => [FF, null])))
```

#### 2904. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21912-L21913` → after: `L22400-L22401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22400-L22401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22400-L22401) · [Before (L21912-L21913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21912-L21913)

```diff
-       if (!fs) throw new Error(`"${xs}" has no node named "${ds}"`);
-       if (!fs.length) throw new Error(`"${xs}" node "${ds}" has no mesh`);
+       if (!KF) throw new Error(`"${IF}" has no node named "${cF}"`);
+       if (!KF.length) throw new Error(`"${IF}" node "${cF}" has no mesh`);
```

#### 2905. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21915-L21916` → after: `L22403-L22404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22403-L22404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22403-L22404) · [Before (L21915-L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21915-L21916)

```diff
-         const xs = (0, Jj.r)(ss, ds);
-         return (0, fj.m)(xs, ss.worldMatrix(ds, !1)),
+         const IF = (0, Kc.p)(FF, cF);
+         return (0, Ic.i)(IF, FF.worldMatrix(cF, !1)),
```

#### 2906. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21930` → after: `L22418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22418) · [Before (L21930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21930)

```diff
-       return (0, fj.i)(Bs)
+       return (0, Ic.f)(sF)
```

#### 2907. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21932` → after: `L22420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22420) · [Before (L21932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21932)

```diff
-     var rj = xs(41091);
+     var bc = IF(40837);
```

#### 2908. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21934` → after: `L22422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22422) · [Before (L21934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21934)

```diff
-         fence: dj.w
+         fence: Fc.u
```

#### 2909. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21940-L21941` → after: `L22428-L22429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22428-L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22428-L22429) · [Before (L21940-L21941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21940-L21941)

```diff
-       const fs = ps.c.getModel(ds, gs.g.BLOCK).url,
-         Bs = await (0, cs.j)("", ss, fs, (() => ps.c.getModelOverride(ds) ? {
+       const KF = VF.b.getModel(cF, RF.c.BLOCK).url,
+         sF = await (0, LF.k)("", FF, KF, (() => VF.b.getModelOverride(cF) ? {
```

#### 2910. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21944` → after: `L22432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22432) · [Before (L21944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21944)

```diff
-             rootUrl: ps.c.getModel(ds, gs.g.BLOCK, !0).url
+             rootUrl: VF.b.getModel(cF, RF.c.BLOCK, !0).url
```

#### 2911. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21951` → after: `L22439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22439) · [Before (L21951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21951)

```diff
-       return ds ? xs & dj.j ? ss.stackedPost : ss.post : ss.top
+       return cF ? IF & Fc.h ? FF.stackedPost : FF.post : FF.top
```

#### 2912. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21956` → after: `L22444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22444) · [Before (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21956)

```diff
-       const Gs = rs.u[(0, xj.j)(ds.textureInfo)];
+       const AF = bF.y[(0, cc.m)(cF.textureInfo)];
```

#### 2913. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21961-L21962` → after: `L22449-L22450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22449-L22450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22449-L22450) · [Before (L21961-L21962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21961-L21962)

```diff
-         const fs = (0, rj.h)();
-         for (let Bs = 1; Bs < xs.length; Bs += 2) xs[Bs] = (0, rj.e)(ds, xs[Bs], fs)
+         const KF = (0, bc.j)();
+         for (let sF = 1; sF < IF.length; sF += 2) IF[sF] = (0, bc.f)(cF, IF[sF], KF)
```

#### 2914. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21968` → after: `L22456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22456) · [Before (L21968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21968)

```diff
-         } = null !== (Bs = fs.named) && void 0 !== Bs ? Bs : {},
+         } = null !== (sF = KF.named) && void 0 !== sF ? sF : {},
```

#### 2915. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21970` → after: `L22458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22458) · [Before (L21970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21970)

```diff
-         Ns = (0, Ts.q)((0, Rs.e)().CE, xs, {
+         GF = (0, qF.r)((0, fF.h)().UG, IF, {
```

#### 2916. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21975` → after: `L22463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22463) · [Before (L21975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21975)

```diff
-             color: (0, Jj.n)(Ys, Jj.c, Xs)
+             color: (0, Kc.l)(uF, Kc.d, iF)
```

#### 2917. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21978` → after: `L22466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22466) · [Before (L21978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21978)

```diff
-       return Ns.material = us.b.getBlockAtlasMaterialForPlacement(ss, !!ds.transTex, !!ds.unlitStandaloneMesh), Ns.jL = !1, Ns
+       return GF.material = tF.b.getBlockAtlasMaterialForPlacement(FF, !!cF.transTex, !!cF.unlitStandaloneMesh), GF.rB = !1, GF
```

#### 2918. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21982` → after: `L22470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22470) · [Before (L21982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21982)

```diff
-       if (!xs) throw new Error(`"${ds.name}" has no connecting model GLB for model "${ds.model}"`);
+       if (!IF) throw new Error(`"${cF.name}" has no connecting model GLB for model "${cF.model}"`);
```

#### 2919. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21987-L21988` → after: `L22475-L22476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22475-L22476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22475-L22476) · [Before (L21987-L21988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21987-L21988)

```diff
-       }(ss, xs), Bs = void 0 !== ds.attachedTop, Gs = Bs ? [...dj.i, ...dj.i.map((ss => ss | dj.j))] : dj.i, Ys = new Map;
-       for (const Xs of Gs) Ys.set(Xs, (() => Vj(ss, ds, `${ds.name}|${Xs}ConnectingModel`, Gj(Lj(fs, Bs, Xs), Xs))));
+       }(FF, IF), sF = void 0 !== cF.attachedTop, AF = sF ? [...Fc.f, ...Fc.f.map((FF => FF | Fc.h))] : Fc.f, uF = new Map;
+       for (const iF of AF) uF.set(iF, (() => zc(FF, cF, `${cF.name}|${iF}ConnectingModel`, Ac(Yc(KF, sF, iF), iF))));
```

#### 2920. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21994-L21995` → after: `L22482-L22483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22482-L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22482-L22483) · [Before (L21994-L21995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21994-L21995)

```diff
-       if (!xs) throw new Error(`"${ss}" variants registered before its connecting meshes were built`);
-       return xs.get((0, dj.o)(ds))
+       if (!IF) throw new Error(`"${FF}" variants registered before its connecting meshes were built`);
+       return IF.get((0, Fc.p)(cF))
```

#### 2921. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21997` → after: `L22485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22485) · [Before (L21997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L21997)

```diff
-     var Oj = xs(11401);
+     var Sc = IF(11350);
```

#### 2922. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22015` → after: `L22503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22503) · [Before (L22015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22015)

```diff
-       const [ds, xs] = Oj.s.bottom.map(ss), {
+       const [cF, IF] = Sc.p.bottom.map(FF), {
```

#### 2923. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22021-L22022` → after: `L22509-L22510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22509-L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22509-L22510) · [Before (L22021-L22022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22021-L22022)

```diff
-           left: (0, fj.m)((0, fj.e)(xs), ds.m),
-           right: (0, fj.m)((0, fj.e)(fs), ds.m)
+           left: (0, Ic.i)((0, Ic.e)(IF), cF.m),
+           right: (0, Ic.i)((0, Ic.e)(KF), cF.m)
```

#### 2924. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22024` → after: `L22512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22512) · [Before (L22024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22024)

```diff
-       }, [rs, Es] = Oj.s.top.map(ss);
+       }, [bF, oF] = Sc.p.top.map(FF);
```

#### 2925. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22036` → after: `L22524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22524) · [Before (L22036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22036)

```diff
-       return (0, fj.m)((0, fj.e)(ss), Ys.m)
+       return (0, Ic.i)((0, Ic.e)(FF), uF.m)
```

#### 2926. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22045` → after: `L22533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22533) · [Before (L22045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22045)

```diff
-         Ys = (0, fj.i)([
+         uF = (0, Ic.f)([
```

#### 2927. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22049` → after: `L22537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22537) · [Before (L22049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22049)

```diff
-       return (0, fj.m)(Ys, Hs.Matrix.RotationY((ds - 1) * Math.PI / 2).m)
+       return (0, Ic.i)(uF, CF.Matrix.RotationY((cF - 1) * Math.PI / 2).m)
```

#### 2928. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22056` → after: `L22544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22544) · [Before (L22056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22056)

```diff
-       return `${ss}|${ds}`
+       return `${FF}|${cF}`
```

#### 2929. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22061` → after: `L22549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22549) · [Before (L22061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22061)

```diff
-       if (!fs) throw new Error(`"${ss}" variants registered before its fence gate meshes were built`);
+       if (!KF) throw new Error(`"${FF}" variants registered before its fence gate meshes were built`);
```

#### 2930. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22064` → after: `L22552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22552) · [Before (L22064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22064)

```diff
-     var Hj = xs(41196);
+     var Cc = IF(40936);
```

#### 2931. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22068` → after: `L22556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22556) · [Before (L22068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22068)

```diff
-       yj = new Set((0, Es.k)());
+       Pc = new Set((0, oF.n)());
```

#### 2932. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22079` → after: `L22567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22567) · [Before (L22079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22079)

```diff
-         return (ds.endsWith(" Leaves") || xs) && (Bs |= Hj.c.vegetation), ("Dirt" === ds || ds.endsWith(" Dirt") || ds.endsWith(" Soil") || xs) && (Bs |= Hj.c.dirt), (vj.has(ds) || fs) && (Bs |= Hj.c.sand), (Uj.has(ds) || fs || ds.endsWith(" Ore") || Tj.test(ds)) && (Bs |= Hj.c.r … [truncated]
+         return (cF.endsWith(" Leaves") || IF) && (sF |= Cc.e.vegetation), ("Dirt" === cF || cF.endsWith(" Dirt") || cF.endsWith(" Soil") || IF) && (sF |= Cc.e.dirt), (xc.has(cF) || KF) && (sF |= Cc.e.sand), (ac.has(cF) || KF || cF.endsWith(" Ore") || qc.test(cF)) && (sF |= Cc.e.r … [truncated]
```

#### 2933. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22085` → after: `L22573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22573) · [Before (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22085)

```diff
-             return Hj.c.slab;
+             return Cc.e.slab;
```

#### 2934. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22087` → after: `L22575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22575) · [Before (L22087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22087)

```diff
-             return Hj.c.stairs
+             return Cc.e.stairs
```

#### 2935. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22089` → after: `L22577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22577) · [Before (L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22089)

```diff
-         return xs && Zj.has(xs) ? Hj.c.flat | (Cj.has(fs) ? 0 : Hj.c.vegetation) : xs && Aj.has(fs) ? Hj.c.vegetation : 0
+         return IF && Tc.has(IF) ? Cc.e.flat | (dc.has(KF) ? 0 : Cc.e.vegetation) : IF && Xc.has(KF) ? Cc.e.vegetation : 0
```

#### 2936. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22092-L22097` → after: `L22580-L22585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22580-L22585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22580-L22585) · [Before (L22092-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22092-L22097)

```diff
-     var aj = xs(40434),
-       lj = xs(40455),
-       oj = xs(41298),
-       mj = xs(5161),
-       Ij = xs(6126),
-       Qj = xs(41300);
+     var lc = IF(40239),
+       Hc = IF(40261),
+       Oc = IF(41029),
+       Uc = IF(5076),
+       hc = IF(6036),
+       mc = IF(41031);
```

#### 2937. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22101` → after: `L22589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22589) · [Before (L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22101)

```diff
-       return [ss.animTextures.length - 1, 1, null !== (ds = ss.animationInterval) && void 0 !== ds ? ds : 200]
+       return [FF.animTextures.length - 1, 1, null !== (cF = FF.animationInterval) && void 0 !== cF ? cF : 200]
```

#### 2938. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22105` → after: `L22593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22593) · [Before (L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22105)

```diff
-       (0, mj.j)(function() {
+       (0, Uc.l)(function() {
```

#### 2939. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22107` → after: `L22595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22595) · [Before (L22107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22107)

```diff
-         for (const ds of [rs.f, fs.s])
+         for (const cF of [bF.g, KF.t])
```

#### 2940. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22112` → after: `L22600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22600) · [Before (L22112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22112)

```diff
-         return Array.from(ss, (ss => null !== ss && void 0 !== ss ? ss : ""))
+         return Array.from(FF, (FF => null !== FF && void 0 !== FF ? FF : ""))
```

#### 2941. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22120-L22121` → after: `L22608-L22609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22608-L22609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22608-L22609) · [Before (L22120-L22121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22120-L22121)

```diff
-         qs = xs(41307);
-       Es(new window.FontFace("Jetbrains Mono", `url(${qs})`).load().then((ss => {
+         rF = IF(41033);
+       oF(new window.FontFace("Jetbrains Mono", `url(${rF})`).load().then((FF => {
```

#### 2942. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22123` → after: `L22611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22611) · [Before (L22123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22123)

```diff
-       }))), ss.uH.DJs({
+       }))), FF.dD.UsF({
```

#### 2943. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22125-L22126` → after: `L22613-L22614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22613-L22614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22613-L22614) · [Before (L22125-L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22125-L22126)

```diff
-       }), (0, cs.n)(), await ps.c.requiredAssetsAreGenerated();
-       const Ns = ps.c.getGenerationFailure();
+       }), (0, LF.m)(), await VF.b.requiredAssetsAreGenerated();
+       const GF = VF.b.getGenerationFailure();
```

#### 2944. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22128-L22132` → after: `L22616-L22620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22616-L22620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22616-L22620) · [Before (L22128-L22132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22128-L22132)

```diff
-       await (0, Ij.t)("items object"), (0, Gs.t)(), await (0, Ij.t)("pick helper"), Rs.g.localPlayerPickActionHelper = new Fs.e(ss, ss.I5), await (0, Ij.t)("block atlas");
-       const Ls = ps.c.getBlockAtlasArr(),
-         Ss = ps.c.getBlockAtlasPixels(),
-         bs = ps.c.getBlockAtlasWidth(),
-         Hs = rs.r.flatMap((ss => {
+       await (0, hc.t)("items object"), (0, AF.q)(), await (0, hc.t)("pick helper"), fF.l.localPlayerPickActionHelper = new BF.d(FF, FF.lN), await (0, hc.t)("block atlas");
+       const YF = VF.b.getBlockAtlasArr(),
+         MF = VF.b.getBlockAtlasPixels(),
+         eF = VF.b.getBlockAtlasWidth(),
+         CF = bF.x.flatMap((FF => {
```

#### 2945. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22141` → after: `L22629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22629) · [Before (L22141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22141)

```diff
-       const Us = ss.CE.Vw();
+       const aF = FF.UG.Dz();
```

#### 2946. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22145-L22146` → after: `L22633-L22634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22633-L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22633-L22634) · [Before (L22145-L22146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22145-L22146)

```diff
-       es.c.get("clientEscMenuOptions").disableTexAtlas && !ss.eK && (Zs = !1, Cs = "options");
-       let As = ps.c.getImagesPerAtlas();
+       pF.c.get("clientEscMenuOptions").disableTexAtlas && !FF.xY && (TF = !1, dF = "options");
+       let XF = VF.b.getImagesPerAtlas();
```

#### 2947. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22148` → after: `L22636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22636) · [Before (L22148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22148)

```diff
-         const ss = `imagesPerAtlas = ${As}`;
+         const FF = `imagesPerAtlas = ${XF}`;
```

#### 2948. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22151-L22153` → after: `L22639-L22641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22639-L22641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22639-L22641) · [Before (L22151-L22153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22151-L22153)

```diff
-       const zs = ss.CE.engine.getCaps().texture2DArrayMaxLayerCount;
-       Zs && Us && zs < As[0] && (Zs = !1, Cs = `maxLayerCount = ${zs}, layerCount = ${As[0]}`);
-       const as = ss.CE.engine.getCaps().maxTextureSize,
+       const yF = FF.UG.engine.getCaps().texture2DArrayMaxLayerCount;
+       TF && aF && yF < XF[0] && (TF = !1, dF = `maxLayerCount = ${yF}, layerCount = ${XF[0]}`);
+       const lF = FF.UG.engine.getCaps().maxTextureSize,
```

#### 2949. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22155-L22156` → after: `L22643-L22644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22643-L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22643-L22644) · [Before (L22155-L22156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22155-L22156)

```diff
-       Zs && as < ls && (Zs = !1, Cs = `maxTextureSize = ${as}, textureSize = ${ls}`), console.log("Graphics backend", null !== (ds = null === (Bs = ss.CE.Ew) || void 0 === Bs ? void 0 : Bs.backendName) && void 0 !== ds ? ds : `webgl${ss.CE.engine.Fw}`, "useTexAtlas", Zs, "reason" … [truncated]
-       const os = Math.floor(Object.keys((0, sj.T)(rs.f)).length / 50);
+       TF && lF < HF && (TF = !1, dF = `maxTextureSize = ${lF}, textureSize = ${HF}`), console.log("Graphics backend", null !== (cF = null === (sF = FF.UG.tz) || void 0 === sF ? void 0 : sF.backendName) && void 0 !== cF ? cF : `webgl${FF.UG.engine.Lz}`, "useTexAtlas", TF, "reason" … [truncated]
+       const OF = Math.floor(Object.keys((0, WF.U)(bF.g)).length / 50);
```

#### 2950. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22158-L22159` → after: `L22646-L22647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22646-L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22646-L22647) · [Before (L22158-L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22158-L22159)

```diff
-         Is += 1, Is % 50 === 0 && (is.k.EE("matchmakeAndPlayStepCompleted", {
-           step: Os.i.REGISTRATION,
+         hF += 1, hF % 50 === 0 && (JF.k.YG("matchmakeAndPlayStepCompleted", {
+           step: SF.j.REGISTRATION,
```

#### 2951. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22163` → after: `L22651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22651) · [Before (L22163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22163)

```diff
-         }))), await (0, Ij.t)(`block ${ss}`)
+         }))), await (0, hc.t)(`block ${FF}`)
```

#### 2952. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22166-L22167` → after: `L22654-L22655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22654-L22655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22654-L22655) · [Before (L22166-L22167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22166-L22167)

```diff
-       for (const xs in (0, sj.T)(rs.f)) {
-         const ds = rs.f[xs],
+       for (const IF in (0, WF.U)(bF.g)) {
+         const cF = bF.g[IF],
```

#### 2953. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22171` → after: `L22659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22659) · [Before (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22171)

```diff
-           if (Bd(rs.f[ss], ds)) {
+           if (sI(bF.g[FF], cF)) {
```

#### 2954. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22177` → after: `L22665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22665) · [Before (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22177)

```diff
-           await (0, Ij.t)(`block ${xs} model`);
+           await (0, hc.t)(`block ${IF} model`);
```

#### 2955. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22180` → after: `L22668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22668) · [Before (L22180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22180)

```diff
-               kds: await fd(ds.model).getMesh(ss.CE.x_(), ds),
+               dcF: await II(cF.model).getMesh(FF.UG.vN(), cF),
```

#### 2956. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22183-L22189` → after: `L22671-L22677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22671-L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22671-L22677) · [Before (L22183-L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22183-L22189)

```diff
-               uL: ds.uL,
-               lT: Gd(xs),
-               AK: null !== (Bs = ds.AK) && void 0 !== Bs ? Bs : null,
-               gL: null !== (Gs = ds.gL) && void 0 !== Gs ? Gs : null,
-               zK: ds.zK,
-               j_: zj(xs, ds.model),
-               Uds: () => Xd(ds, ds)
+               aB: cF.aB,
+               eC: AI(IF),
+               mY: null !== (sF = cF.mY) && void 0 !== sF ? sF : null,
+               qB: null !== (AF = cF.qB) && void 0 !== AF ? AF : null,
+               ZY: cF.ZY,
+               mN: yc(IF, cF.model),
+               ecF: () => iI(cF, cF)
```

#### 2957. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22191` → after: `L22679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22679) · [Before (L22191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22191)

```diff
-             ss.pE.Css(ds.id, Ys), null !== ds.meta.metaStr && await nj(ss, xs, Ys), await ms(xs)
+             FF.DG.l_(cF.id, uF), null !== cF.meta.metaStr && await jc(FF, IF, uF), await UF(IF)
```

#### 2958. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22197-L22198` → after: `L22685-L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22685-L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22685-L22686) · [Before (L22197-L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22197-L22198)

```diff
-             if ("number" === typeof ds.textureInfo[0]) ds.textureInfo.length > 3 && (Bs = !0), ss.pE.Mds(xs, {
-               Tds: [],
+             if ("number" === typeof cF.textureInfo[0]) cF.textureInfo.length > 3 && (sF = !0), FF.DG.ycF(IF, {
+               DcF: [],
```

#### 2959. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22200` → after: `L22688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22688) · [Before (L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22200)

```diff
-               yds: Bs
+               LcF: sF
```

#### 2960. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22207-L22214` → after: `L22695-L22702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22695-L22702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22695-L22702) · [Before (L22207-L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22207-L22214)

```diff
-                 const Xs = `${xs}${Ys}`;
-                 if (Zs && void 0 !== ds.atlasIdx[Ys]) ss.pE.Mds(Xs, {
-                   Tds: Ls,
-                   mds: Ss,
-                   Qds: bs,
-                   lds: ds.atlasIdx[Ys],
-                   yds: Bs,
-                   eL: Hs
+                 const iF = `${IF}${uF}`;
+                 if (TF && void 0 !== cF.atlasIdx[uF]) FF.DG.ycF(iF, {
+                   DcF: YF,
+                   PcF: MF,
+                   TcF: eF,
+                   qcF: cF.atlasIdx[uF],
+                   LcF: sF,
+                   PB: CF
```

#### 2961. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22219-L22220` → after: `L22707-L22708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22707-L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22707-L22708) · [Before (L22219-L22220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22219-L22220)

```diff
-                       Tds: [ps.c.getTexture("string" === typeof ds ? ds : Xs, gs.j.BLOCK).url],
-                       yds: Bs
+                       DcF: [VF.b.getTexture("string" === typeof cF ? cF : iF, RF.f.BLOCK).url],
+                       LcF: sF
```

#### 2962. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22222` → after: `L22710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22710) · [Before (L22222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22222)

```diff
-                   ("string" === typeof ds ? 0 : ds.animTextures.length) > 0 && (xs.eL = kj(ds)), ss.pE.Mds(Xs, xs)
+                   ("string" === typeof cF ? 0 : cF.animTextures.length) > 0 && (IF.PB = nc(cF)), FF.DG.ycF(iF, IF)
```

#### 2963. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22228` → after: `L22716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22716) · [Before (L22228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22228)

```diff
-                   const ds = `${xs}${ss}`;
+                   const cF = `${IF}${FF}`;
```

#### 2964. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22238-L22241` → after: `L22726-L22729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22726-L22729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22726-L22729) · [Before (L22238-L22241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22238-L22241)

```diff
-             if (Zs && void 0 !== ds.atlasIdx) ss.pE.Mds(xs, {
-               Tds: Ls,
-               mds: Ss,
-               Qds: bs,
+             if (TF && void 0 !== cF.atlasIdx) FF.DG.ycF(IF, {
+               DcF: YF,
+               PcF: MF,
+               TcF: eF,
```

#### 2965. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22243-L22249` → after: `L22731-L22737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22731-L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22731-L22737) · [Before (L22243-L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22243-L22249)

```diff
-               tds: !1,
-               lds: ds.atlasIdx[0],
-               yds: Bs && !fs,
-               Zds: fs,
-               Cds: Gs,
-               zds: Ys,
-               eL: Hs
+               lcF: !1,
+               qcF: cF.atlasIdx[0],
+               LcF: sF && !KF,
+               CcF: KF,
+               xcF: AF,
+               acF: uF,
+               PB: CF
```

#### 2966. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22252-L22254` → after: `L22740-L22742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22740-L22742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22740-L22742) · [Before (L22252-L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22252-L22254)

```diff
-               const rs = ps.c.getTexture(xs, gs.j.BLOCK).url;
-               ss.pE.Mds(xs, {
-                 Tds: [rs],
+               const bF = VF.b.getTexture(IF, RF.f.BLOCK).url;
+               FF.DG.ycF(IF, {
+                 DcF: [bF],
```

#### 2967. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22256-L22261` → after: `L22744-L22749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22744-L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22744-L22749) · [Before (L22256-L22261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22256-L22261)

```diff
-                 tds: !1,
-                 yds: Bs,
-                 Zds: fs,
-                 Cds: Gs,
-                 zds: Ys,
-                 eL: kj(ds.textureInfo)
+                 lcF: !1,
+                 LcF: sF,
+                 CcF: KF,
+                 xcF: AF,
+                 acF: uF,
+                 PB: nc(cF.textureInfo)
```

#### 2968. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22266-L22272` → after: `L22754-L22760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22754-L22760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22754-L22760) · [Before (L22266-L22272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22266-L22272)

```diff
-             ss.pE.Mds(xs, {
-               Tds: Ls,
-               mds: Ss,
-               Qds: bs,
-               lds: fs,
-               yds: Bs,
-               eL: Hs
+             FF.DG.ycF(IF, {
+               DcF: YF,
+               PcF: MF,
+               TcF: eF,
+               qcF: KF,
+               LcF: sF,
+               PB: CF
```

#### 2969. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22275-L22278` → after: `L22763-L22766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22763-L22766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22763-L22766) · [Before (L22275-L22278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22275-L22278)

```diff
-             const fs = ps.c.getTexture(ds.textureInfo, gs.j.BLOCK).url;
-             ss.pE.Mds(xs, {
-               Tds: [fs],
-               yds: Bs
+             const KF = VF.b.getTexture(cF.textureInfo, RF.f.BLOCK).url;
+             FF.DG.ycF(IF, {
+               DcF: [KF],
+               LcF: sF
```

#### 2970. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22281-L22285` → after: `L22769-L22773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22769-L22773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22769-L22773) · [Before (L22281-L22285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22281-L22285)

```diff
-           ss.pE.Css(ds.id, {
-             material: void 0 === fs ? xs : fs,
-             UN: ds.UN,
-             solid: null !== (Qs = ds.solid) && void 0 !== Qs ? Qs : !ds.UN,
-             uL: ds.uL,
+           FF.DG.l_(cF.id, {
+             material: void 0 === KF ? IF : KF,
+             HQ: cF.HQ,
+             solid: null !== (mF = cF.solid) && void 0 !== mF ? mF : !cF.HQ,
+             aB: cF.aB,
```

#### 2971. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22287-L22290` → after: `L22775-L22778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22775-L22778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22775-L22778) · [Before (L22287-L22290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22287-L22290)

```diff
-             AK: null !== (ks = ds.AK) && void 0 !== ks ? ks : null,
-             gL: null !== (Ps = ds.gL) && void 0 !== Ps ? Ps : null,
-             zK: ds.zK,
-             j_: zj(xs, ds.model)
+             mY: null !== (nF = cF.mY) && void 0 !== nF ? nF : null,
+             qB: null !== (ZF = cF.qB) && void 0 !== ZF ? ZF : null,
+             ZY: cF.ZY,
+             mN: yc(IF, cF.model)
```

#### 2972. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22292` → after: `L22780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22780) · [Before (L22292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22292)

```diff
-         }(0, Gs.C)(xs, ds.id, ss.CE.x_(), void 0)
+         }(0, AF.y)(IF, cF.id, FF.UG.vN(), void 0)
```

#### 2973. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22294` → after: `L22782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22782) · [Before (L22294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22294)

```diff
-       for (const xs in fs.s) {
+       for (const IF in KF.t) {
```

#### 2974. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22296-L22297` → after: `L22784-L22785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22784-L22785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22784-L22785) · [Before (L22296-L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22296-L22297)

```diff
-         const ds = fs.s[xs];
-         await (0, Ij.t)(`item ${xs}`), (0, Gs.C)(xs, ds.id, ss.CE.x_(), ds.type)
+         const cF = KF.t[IF];
+         await (0, hc.t)(`item ${IF}`), (0, AF.y)(IF, cF.id, FF.UG.vN(), cF.type)
```

#### 2975. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22301` → after: `L22789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22789) · [Before (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22301)

```diff
-           const ds = ss.CE.x_();
+           const cF = FF.UG.vN();
```

#### 2976. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22304` → after: `L22792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22792) · [Before (L22304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22304)

```diff
-             const Bs = ps.c.getTexture(`destroy_stage_${fs}`, gs.j.BLOCK).url,
+             const sF = VF.b.getTexture(`destroy_stage_${KF}`, RF.f.BLOCK).url,
```

#### 2977. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22306-L22307` → after: `L22794-L22795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22794-L22795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22794-L22795) · [Before (L22306-L22307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22306-L22307)

```diff
-                 wrapU: vs.e.clamp,
-                 wrapV: vs.e.clamp,
+                 wrapU: xF.d.clamp,
+                 wrapV: xF.d.clamp,
```

#### 2978. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22310` → after: `L22798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22798) · [Before (L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22310)

```diff
-               Ys = (0, vs.r)(ds, {
+               uF = (0, xF.w)(cF, {
```

#### 2979. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22314` → after: `L22802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22802) · [Before (L22314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22314)

```diff
-                 samplingMode: vs.i.nearestNearestMipLinear,
+                 samplingMode: xF.j.nearestNearestMipLinear,
```

#### 2980. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22318` → after: `L22806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22806) · [Before (L22318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22318)

```diff
-                 transparencyMode: aj.s.alphaTest,
+                 transparencyMode: lc.r.alphaTest,
```

#### 2981. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22324-L22325` → after: `L22812-L22813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22812-L22813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22812-L22813) · [Before (L22324-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22324-L22325)

```diff
-                 name: `breakingBoxTexture${fs}`,
-                 Dw: ds,
+                 name: `breakingBoxTexture${KF}`,
+                 bB: cF,
```

#### 2982. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22329-L22330` → after: `L22817-L22818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22817-L22818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22817-L22818) · [Before (L22329-L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22329-L22330)

```diff
-             null === (xs = ss.CE.Ew) || void 0 === xs || xs.prepareTexture(Ys);
-             const Es = (0, Ts.q)(ss.CE, `breakingBox${fs}`, (0, ys.b)({
+             null === (IF = FF.UG.tz) || void 0 === IF || IF.prepareTexture(uF);
+             const oF = (0, qF.r)(FF.UG, `breakingBox${KF}`, (0, PF.d)({
```

#### 2983. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22335` → after: `L22823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22823) · [Before (L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22335)

```diff
-             Es.material = rs, ss.CE.xL(Es), Es.dW(!1), ss.CE.Oqs.push(Es)
+             oF.material = bF, FF.UG.kB(oF), oF.pR(!1), FF.UG.wrF.push(oF)
```

#### 2984. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22340-L22344` → after: `L22828-L22832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22828-L22832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22828-L22832) · [Before (L22340-L22344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22340-L22344)

```diff
-             Dw: ds
-           } = ss.CE, xs = (0, ys.b)({
-             width: oj.g,
-             height: oj.g,
-             depth: oj.g
+             bB: cF
+           } = FF.UG, IF = (0, PF.d)({
+             width: Oc.f,
+             height: Oc.f,
+             depth: Oc.f
```

#### 2985. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22346-L22347` → after: `L22834-L22835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22834-L22835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22834-L22835) · [Before (L22346-L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22346-L22347)

```diff
-           for (let Ls = 0; Ls < fs; Ls++) Bs[4 * Ls + 3] = xs.positions[3 * Ls + 2] < 0 ? Mj : oj.i;
-           const Gs = (0, Ts.q)(ss.CE, "highlight", {
+           for (let YF = 0; YF < KF; YF++) sF[4 * YF + 3] = IF.positions[3 * YF + 2] < 0 ? Nc : Oc.h;
+           const AF = (0, qF.r)(FF.UG, "highlight", {
```

#### 2986. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22354` → after: `L22842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22842) · [Before (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22354)

```diff
-               ...lj.b,
+               ...Hc.d,
```

#### 2987. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22358` → after: `L22846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22846) · [Before (L22358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22358)

```diff
-               transparencyMode: aj.s.alphaBlend
+               transparencyMode: lc.r.alphaBlend
```

#### 2988. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22362` → after: `L22850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22850) · [Before (L22362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22362)

```diff
-             Dw: ds,
+             bB: cF,
```

#### 2989. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22370` → after: `L22858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22858) · [Before (L22370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22370)

```diff
-           (0, Qj.j)(Xs, rs, Es);
+           (0, mc.g)(iF, bF, oF);
```

#### 2990. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22372` → after: `L22860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22860) · [Before (L22372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22372)

```diff
-               const Ys = (0, Ts.x)(ss.CE, xs, {
+               const uF = (0, qF.v)(FF.UG, IF, {
```

#### 2991. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22378` → after: `L22866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22866) · [Before (L22378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22378)

```diff
-                 Dw: ds,
+                 bB: cF,
```

#### 2992. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22380` → after: `L22868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22868) · [Before (L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22380)

```diff
-               }).mirror, Ys.parent = Gs, Ys.jL = !1, Ys.QK = !0, ss.CE.xL(Ys), Ys
+               }).mirror, uF.parent = AF, uF.rB = !1, uF.WY = !0, FF.UG.kB(uF), uF
```

#### 2993. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22384-L22386` → after: `L22872-L22874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22872-L22874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22872-L22874) · [Before (L22384-L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22384-L22386)

```diff
-           Gs.jL = !1, Gs.QK = !0, Gs.nK = !0, ss.CE.xL(Gs), Gs.metadata.Uqs = () => {
-             if (Gs.visibility !== qs && (qs = Gs.visibility, Ks.visibility = (0, oj.r)(qs)), Gs.yE.x !== rs || Gs.yE.y !== Es) {
-               rs = Gs.yE.x, Es = Gs.yE.y, (0, Qj.j)(Xs, rs, Es);
+           AF.rB = !1, AF.WY = !0, AF.Iz = !0, FF.UG.kB(AF), AF.metadata.iGF = () => {
+             if (AF.visibility !== rF && (rF = AF.visibility, kF.visibility = (0, Oc.s)(rF)), AF.HG.x !== bF || AF.HG.y !== oF) {
+               bF = AF.HG.x, oF = AF.HG.y, (0, mc.g)(iF, bF, oF);
```

#### 2994. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22389` → after: `L22877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22877) · [Before (L22389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22389)

```diff
-           }, Gs.dW(!1), ss.CE.iqs = Gs
+           }, AF.pR(!1), FF.UG.NrF = AF
```

#### 2995. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22393-L22394` → after: `L22881-L22882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22881-L22882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22881-L22882) · [Before (L22393-L22394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22393-L22394)

```diff
-             Dw: ds
-           } = ss.CE, xs = (0, Ts.q)(ss.CE, "floating", (0, ys.f)({
+             bB: cF
+           } = FF.UG, IF = (0, qF.r)(FF.UG, "floating", (0, PF.h)({
```

#### 2996. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22398` → after: `L22886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22886) · [Before (L22398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22398)

```diff
-             ...lj.b,
+             ...Hc.d,
```

#### 2997. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22405` → after: `L22893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22893) · [Before (L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22405)

```diff
-             Dw: ds,
+             bB: cF,
```

#### 2998. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22408-L22409` → after: `L22896-L22897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22896-L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22896-L22897) · [Before (L22408-L22409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22408-L22409)

```diff
-           }).mirror, xs.rotation.set(-Math.PI / 2, 0, 0), xs.QK = !0, xs.nK = !0, ss.CE.xL(xs), xs.jL = !1, xs.dW(!1), ss.CE.ABs = xs
-         }(ss), is.k.EE("loadingScreenState", "loadingPage:loadingAssets"), await Promise.all(Ys), {
+           }).mirror, IF.rotation.set(-Math.PI / 2, 0, 0), IF.WY = !0, IF.Iz = !0, FF.UG.kB(IF), IF.rB = !1, IF.pR(!1), FF.UG.qAF = IF
+         }(FF), JF.k.YG("loadingScreenState", "loadingPage:loadingAssets"), await Promise.all(uF), {
```

#### 2999. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22416` → after: `L22904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22904) · [Before (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22416)

```diff
-       const Bs = rs.p[ds];
+       const sF = bF.u[cF];
```

#### 3000. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22418` → after: `L22906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22906) · [Before (L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22418)

```diff
-       const Ys = rs.f[ds],
+       const uF = bF.g[cF],
```

#### 3001. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22424` → after: `L22912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22912) · [Before (L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22424)

```diff
-         const fs = rs.f[ps];
+         const KF = bF.g[VF];
```

#### 3002. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22427` → after: `L22915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22915) · [Before (L22427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22427)

```diff
-           await (0, Ij.t)(`block ${ps}`);
+           await (0, hc.t)(`block ${VF}`);
```

#### 3003. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22429` → after: `L22917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22917) · [Before (L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22429)

```diff
-           let rs = xs.kds;
+           let bF = IF.dcF;
```

#### 3004. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22435-L22436` → after: `L22923-L22924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22923-L22924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22923-L22924) · [Before (L22435-L22436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22435-L22436)

```diff
-             } = fs.meta, Gs = (0, jj.n)(ds === Ds.d.top, xs, null !== Bs && void 0 !== Bs ? Bs : 1);
-             Gs !== jj.j && (Xs.has(Gs.key) || Xs.set(Gs.key, (() => ts(ss.CE.x_(), Ys, Gs))), rs = Xs.get(Gs.key))
+             } = KF.meta, AF = (0, vF.k)(cF === gF.c.top, IF, null !== sF && void 0 !== sF ? sF : 1);
+             AF !== vF.i && (iF.has(AF.key) || iF.set(AF.key, (() => wF(FF.UG.vN(), uF, AF))), bF = iF.get(AF.key))
```

#### 3005. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22439-L22441` → after: `L22927-L22929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22927-L22929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22927-L22929) · [Before (L22439-L22441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22439-L22441)

```diff
-             ds !== Ns && (Es.has(ds) || Es.set(ds, (() => Ms(ss.CE.x_(), fs))), rs = Es.get(ds))
-           } else(0, dj.B)(Ys) ? rs = ij(ds, fs.meta.metaStr) : (0, Oj.K)(Ys) && (rs = cj(ds, fs.meta.rot, fs.meta.open));
-           ss.pE.Css(fs.id, {
+             cF !== GF && (oF.has(cF) || oF.set(cF, (() => NF(FF.UG.vN(), KF))), bF = oF.get(cF))
+           } else(0, Fc.A)(uF) ? bF = Jc(cF, KF.meta.metaStr) : (0, Sc.D)(uF) && (bF = Lc(cF, KF.meta.rot, KF.meta.open));
+           FF.DG.l_(KF.id, {
```

#### 3006. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22443-L22444` → after: `L22931-L22932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22931-L22932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22931-L22932) · [Before (L22443-L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22443-L22444)

```diff
-             kds: rs,
-             lT: Bs,
+             dcF: bF,
+             eC: sF,
```

#### 3007. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22446-L22452` → after: `L22934-L22940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22934-L22940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22934-L22940) · [Before (L22446-L22452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22446-L22452)

```diff
-             uL: fs.uL,
-             AK: null !== (ws = null !== (Ls = fs.AK) && void 0 !== Ls ? Ls : xs.AK) && void 0 !== ws ? ws : null,
-             gL: null !== (Vs = null !== (Fs = fs.gL) && void 0 !== Fs ? Fs : xs.gL) && void 0 !== Vs ? Vs : null,
-             zK: null !== (is = fs.zK) && void 0 !== is ? is : xs.zK,
-             j_: zj(ps, null !== (Os = fs.model) && void 0 !== Os ? Os : Ys.model),
-             Uds: () => Xd(Ys, fs)
-           }), (0, Gs.C)(ps, fs.id, ss.CE.x_(), void 0)
+             aB: KF.aB,
+             mY: null !== (QF = null !== (YF = KF.mY) && void 0 !== YF ? YF : IF.mY) && void 0 !== QF ? QF : null,
+             qB: null !== (zF = null !== (BF = KF.qB) && void 0 !== BF ? BF : IF.qB) && void 0 !== zF ? zF : null,
+             ZY: null !== (JF = KF.ZY) && void 0 !== JF ? JF : IF.ZY,
+             mN: yc(VF, null !== (SF = KF.model) && void 0 !== SF ? SF : uF.model),
+             ecF: () => iI(uF, KF)
+           }), (0, AF.y)(VF, KF.id, FF.UG.vN(), void 0)
```

#### 3008. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22460` → after: `L22948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22948) · [Before (L22460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22460)

```diff
-         alpha: oj.n
+         alpha: Oc.l
```

#### 3009. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22464` → after: `L22952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22952) · [Before (L22464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22464)

```diff
-         alpha: oj.q
+         alpha: Oc.o
```

#### 3010. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22468` → after: `L22956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22956) · [Before (L22468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22468)

```diff
-         alpha: oj.o,
+         alpha: Oc.n,
```

#### 3011. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22470` → after: `L22958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22958) · [Before (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22470)

```diff
-         depthFunction: aj.l.always,
+         depthFunction: lc.k.always,
```

#### 3012. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22476` → after: `L22964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22964) · [Before (L22476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22476)

```diff
-         CE: ds
+         UG: cF
```

#### 3013. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22478-L22482` → after: `L22966-L22970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22966-L22970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22966-L22970) · [Before (L22478-L22482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22478-L22482)

```diff
-         Dw: xs
-       } = ds, fs = (0, Ts.q)(ds, "ezBridgeGhost", (0, ys.b)({
-         width: oj.g,
-         height: oj.g,
-         depth: oj.g
+         bB: IF
+       } = cF, KF = (0, qF.r)(cF, "ezBridgeGhost", (0, PF.d)({
+         width: Oc.f,
+         height: Oc.f,
+         depth: Oc.f
```

#### 3014. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22484` → after: `L22972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22972) · [Before (L22484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22484)

```diff
-         ...lj.b,
+         ...Hc.d,
```

#### 3015. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22487-L22488` → after: `L22975-L22976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22975-L22976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22975-L22976) · [Before (L22487-L22488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22487-L22488)

```diff
-         transparencyMode: aj.s.alphaBlend,
-         alpha: oj.i,
+         transparencyMode: lc.r.alphaBlend,
+         alpha: Oc.h,
```

#### 3016. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22494` → after: `L22982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22982) · [Before (L22494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22494)

```diff
-         Dw: xs,
+         bB: IF,
```

#### 3017. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22498` → after: `L22986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22986) · [Before (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22498)

```diff
-       const Gs = (0, Ts.q)(ds, "ezBridgeGhostOutline", (0, Jj.e)((0, oj.c)().map((ss => {
+       const AF = (0, qF.r)(cF, "ezBridgeGhostOutline", (0, Kc.e)((0, Oc.b)().map((FF => {
```

#### 3018. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22500` → after: `L22988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22988) · [Before (L22500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22500)

```diff
-         return [(0, ys.b)({
+         return [(0, PF.d)({
```

#### 3019. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22506` → after: `L22994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22994) · [Before (L22506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22506)

```diff
-       return Gs.jL = !1, Gs.QK = !0, Gs.nK = !0, Gs.material = (0, Ws.e)({
+       return AF.rB = !1, AF.WY = !0, AF.Iz = !0, AF.material = (0, DF.e)({
```

#### 3020. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22508` → after: `L22996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22996) · [Before (L22508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22508)

```diff
-         Dw: xs,
+         bB: IF,
```

#### 3021. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22510` → after: `L22998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L22998) · [Before (L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22510)

```diff
-       }).mirror, Gs.parent = fs, ds.xL(Gs), fs.jL = !1, fs.QK = !0, fs.nK = !0, ds.xL(fs), fs.dW(!1), fs
+       }).mirror, AF.parent = KF, cF.kB(AF), KF.rB = !1, KF.WY = !0, KF.Iz = !0, cF.kB(KF), KF.pR(!1), KF
```

#### 3022. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22512` → after: `L23000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23000) · [Before (L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22512)

```diff
-     const jd = xd(bs.k),
+     const vc = cI(eF.m),
```

#### 3023. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22528-L22529` → after: `L23016-L23017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23016-L23017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23016-L23017) · [Before (L22528-L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22528-L22529)

```diff
-                 const Ys = as(`${ds.name}BlkMdl${fs<2?1:2}`);
-                 return Ys.jL = !1, Ys.rotation.set(...Bs), Ys.position.set(...Gs), Ys.bakeCurrentTransformIntoVertices(), Ys.material = xs, Ys
+                 const uF = lF(`${cF.name}BlkMdl${KF<2?1:2}`);
+                 return uF.rB = !1, uF.rotation.set(...sF), uF.position.set(...AF), uF.bakeCurrentTransformIntoVertices(), uF.material = IF, uF
```

#### 3024. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22531-L22532` → after: `L23019-L23020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23019-L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23019-L23020) · [Before (L22531-L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22531-L22532)

```diff
-               Bs = (0, Ts.o)(fs, !1, !1);
-             return Bs.jL = !1, Bs
+               sF = (0, qF.n)(KF, !1, !1);
+             return sF.rB = !1, sF
```

#### 3025. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22551` → after: `L23039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23039) · [Before (L22551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22551)

```diff
-             ss.rotation.y = (0, jj.r)(xs.rot, xs.stairsCorner)
+             FF.rotation.y = (0, vF.m)(IF.rot, IF.stairsCorner)
```

#### 3026. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22556` → after: `L23044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23044) · [Before (L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22556)

```diff
-             (0, Zs.b)(ss);
+             (0, TF.d)(FF);
```

#### 3027. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22564` → after: `L23052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23052) · [Before (L22564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22564)

```diff
-             (0, Zs.b)(ss);
+             (0, TF.d)(FF);
```

#### 3028. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22567` → after: `L23055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23055) · [Before (L22567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22567)

```diff
-               Rj ??= wj(ss, Oj.e, uj);
+               fc ??= Qc(FF, Sc.c, tc);
```

#### 3029. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22569` → after: `L23057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23057) · [Before (L22569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22569)

```diff
-                 fs = (0, Oj.G)(ds) ? xs.gate : xs.top,
+                 KF = (0, Sc.B)(cF) ? IF.gate : IF.top,
```

#### 3030. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22575` → after: `L23063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23063) · [Before (L22575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22575)

```diff
-                 of Oj.k) {
+                 of Sc.j) {
```

#### 3031. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22577` → after: `L23065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23065) · [Before (L22577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22577)

```diff
-                 Bs.set(xs, (() => Vj(ss, ds, `${ds.name}|${xs}FenceGateModel`, ej(fs, Gs, Ys))))
+                 sF.set(IF, (() => zc(FF, cF, `${cF.name}|${IF}FenceGateModel`, pc(KF, AF, uF))))
```

#### 3032. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22587` → after: `L23075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23075) · [Before (L22587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22587)

```diff
-             (0, Rs.d)().getMetaInfo(ds).halfblockPlacement === Ds.d.top && (ss.rotation.x = Math.PI)
+             (0, fF.d)().getMetaInfo(cF).halfblockPlacement === gF.c.top && (FF.rotation.x = Math.PI)
```

#### 3033. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22595-L22598` → after: `L23083-L23086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23083-L23086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23083-L23086) · [Before (L22595-L22598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22595-L22598)

```diff
-               Gs = rs.f[ds].name,
-               Ys = null !== (xs = Gs.split("|")[2]) && void 0 !== xs ? xs : "rot1",
-               Xs = "open" === (null !== (fs = Gs.split("|")[3]) && void 0 !== fs ? fs : "closed");
-             "rot1" === Ys && Xs ? (ss.position.x += Bs, ss.rotation.y += 3 * Math.PI / 2) : "rot1" !== Ys || Xs ? "rot2" === Ys && Xs ? ss.position.z -= Bs : "rot2" !== Ys || Xs ? "rot3" === Ys && Xs ? (ss.position.x -= Bs, ss.rotation.y += Math.PI / 2) : "rot3" !== Ys || Xs ? "r … [truncated]
+               AF = bF.g[cF].name,
+               uF = null !== (IF = AF.split("|")[2]) && void 0 !== IF ? IF : "rot1",
+               iF = "open" === (null !== (KF = AF.split("|")[3]) && void 0 !== KF ? KF : "closed");
+             "rot1" === uF && iF ? (FF.position.x += sF, FF.rotation.y += 3 * Math.PI / 2) : "rot1" !== uF || iF ? "rot2" === uF && iF ? FF.position.z -= sF : "rot2" !== uF || iF ? "rot3" === uF && iF ? (FF.position.x -= sF, FF.rotation.y += Math.PI / 2) : "rot3" !== uF || iF ? "r … [truncated]
```

#### 3034. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22605-L22606` → after: `L23093-L23094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23093-L23094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23093-L23094) · [Before (L22605-L22606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22605-L22606)

```diff
-             const fs = rs.f[ds].name,
-               Bs = "open" === (null !== (xs = fs.split("|")[3]) && void 0 !== xs ? xs : "closed"),
+             const KF = bF.g[cF].name,
+               sF = "open" === (null !== (IF = KF.split("|")[3]) && void 0 !== IF ? IF : "closed"),
```

#### 3035. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22610-L22611` → after: `L23098-L23099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23098-L23099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23098-L23099) · [Before (L22610-L22611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22610-L22611)

```diff
-               const ds = null !== (Ys = fs.split("|")[2]) && void 0 !== Ys ? Ys : "rot1";
-               "rot4" === ds ? (ss.position.x += Gs, ss.rotation.y += 3 * Math.PI / 2) : "rot1" === ds ? ss.position.z -= Gs : "rot2" === ds ? (ss.position.x -= Gs, ss.rotation.y += Math.PI / 2) : "rot3" === ds && (ss.position.z += Gs, ss.rotation.y += Math.PI)
+               const cF = null !== (uF = KF.split("|")[2]) && void 0 !== uF ? uF : "rot1";
+               "rot4" === cF ? (FF.position.x += AF, FF.rotation.y += 3 * Math.PI / 2) : "rot1" === cF ? FF.position.z -= AF : "rot2" === cF ? (FF.position.x -= AF, FF.rotation.y += Math.PI / 2) : "rot3" === cF && (FF.position.z += AF, FF.rotation.y += Math.PI)
```

#### 3036. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22632` → after: `L23120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23120) · [Before (L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22632)

```diff
-       if (!xs) throw new Error(`Unknown block mesh type: ${ss}`);
+       if (!IF) throw new Error(`Unknown block mesh type: ${FF}`);
```

#### 3037. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22644` → after: `L23132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23132) · [Before (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22644)

```diff
-       return void 0 !== ss.model && (0, bs.l)(ds) === ss
+       return void 0 !== FF.model && (0, eF.o)(cF) === FF
```

#### 3038. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22648` → after: `L23136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23136) · [Before (L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22648)

```diff
-       const ds = rs.f[ss],
+       const cF = bF.g[FF],
```

#### 3039. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22650` → after: `L23138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23138) · [Before (L22650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22650)

```diff
-         Bs = rs.f[xs],
+         sF = bF.g[IF],
```

#### 3040. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22659` → after: `L23147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23147) · [Before (L22659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22659)

```diff
-       } = rs.f[ds];
+       } = bF.g[cF];
```

#### 3041. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22667-L22668` → after: `L23155-L23156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23155-L23156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23155-L23156) · [Before (L22667-L22668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22667-L22668)

```diff
-           rotation: Hs.kK.Zero(),
-           yE: Hs.kK.One()
+           rotation: CF.vY.Zero(),
+           HG: CF.vY.One()
```

#### 3042. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22677-L22679` → after: `L23165-L23167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23165-L23167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23165-L23167) · [Before (L22677-L22679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22677-L22679)

```diff
-       Ed(ss, ds), void 0 !== rs.f[ds].rotatableOffsetAmt && (fs = rs.f[ds].rotatableOffsetAmt);
-       const Bs = null !== (xs = rs.f[ds].name.split("|")[2]) && void 0 !== xs ? xs : "rot1";
-       "rot1" === Bs ? ss.position.z -= fs : "rot2" === Bs ? ss.position.x -= fs : "rot3" === Bs ? ss.position.z += fs : "rot4" === Bs && (ss.position.x += fs)
+       oI(FF, cF), void 0 !== bF.g[cF].rotatableOffsetAmt && (KF = bF.g[cF].rotatableOffsetAmt);
+       const sF = null !== (IF = bF.g[cF].name.split("|")[2]) && void 0 !== IF ? IF : "rot1";
+       "rot1" === sF ? FF.position.z -= KF : "rot2" === sF ? FF.position.x -= KF : "rot3" === sF ? FF.position.z += KF : "rot4" === sF && (FF.position.x += KF)
```

#### 3043. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22684-L22685` → after: `L23172-L23173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23172-L23173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23172-L23173) · [Before (L22684-L22685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22684-L22685)

```diff
-       const Bs = rs.f[ds],
-         Gs = null !== (xs = Bs.name.split("|")[2]) && void 0 !== xs ? xs : "rot1",
+       const sF = bF.g[cF],
+         AF = null !== (IF = sF.name.split("|")[2]) && void 0 !== IF ? IF : "rot1",
```

#### 3044. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22690-L22691` → after: `L23178-L23179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23178-L23179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23178-L23179) · [Before (L22690-L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22690-L22691)

```diff
-         } = null !== (fs = Bs.customModelInfo) && void 0 !== fs ? fs : {},
-         qs = (0, bs.i)((0, bs.l)(Bs));
+         } = null !== (KF = sF.customModelInfo) && void 0 !== KF ? KF : {},
+         rF = (0, eF.i)((0, eF.o)(sF));
```

#### 3045. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22705` → after: `L23193-L23212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23193-L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23193-L23212) · [Before (L22705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22705)

```diff
-     const ud = [0, 1, 8, 255, "length", 60, 3, "a", 37, "undefined", void 0, 14, 245, "d", "c", 63, 6, "fromCodePoint", 7, 12, "push", "b", 75, 5, 2, 4, 176, 175, 9, 91, 8191, 88, 13, "e", 119, 216, "i", 68, !0, "h", 146, 40, 198, 90, 170, 238, "f", !1];
+     const VI = [0, 1, 8, 255, "length", 26, "c", 155, 42, "e", "undefined", "d", 63, 6, "fromCodePoint", 7, 12, "push", "b", 3, 15, 2, !1, void 0, 163, !0, "h", "i", 125, 91, "f", 8191, 88, 13, 14, 173, "a", 5, 4, "g", 75, 168, 127, 128, 235, 204, 245, 77, 238, 129, 99, 79, 122,  … [truncated]
+ 
+     function tI(...FF) {
+       return FF[VI[4]] = VI[1], typeof rI[FF[VI[0]]] === VI[10] ? rI[FF[VI[0]]] = function(FF) {
+         var cF, IF, KF, sF, AF, uF, iF;
+         for (fI(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = VI[0], AF = VI[0], uF = -VI[1]), iF = VI[0]; iF < IF; iF++) {
+           var bF = '|[}JbnK7(TF?ycsl61o3Xx_{v>M&E9P!<Uq#w;5eS%zgt/BYdGZIOVW:QC.jLu8ih~@`)^$"HAfpR4mkD*+a2r]N=,0'.indexOf(cF[iF]);
+           if (bF !== -VI[1])
+             if (uF < VI[0]) uF = bF;
+             else {
+               fI(uF += bF * VI[29], sF |= uF << AF, AF += (uF & VI[31]) > VI[32] ? VI[33] : VI[34]);
+               do {
+                 fI(KF.push(sF & VI[3]), sF >>= VI[2], AF -= VI[2])
+               } while (AF > VI[15]);
+               uF = -VI[1]
+             }
+ ... (4 more added lines; see GitHub link above)
```

#### 3046. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22708` → after: `L23215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23215) · [Before (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22708)

```diff
-       return ss[ud[4]] = ud[1], typeof wd !== ud[9] && wd ? (new wd).decode(new Ld(ss[ud[0]])) : typeof Vd !== ud[9] && Vd ? Vd.from(ss[ud[0]]).toString("utf-8") : pd(ss[ud[0]])
+       return FF[VI[4]] = VI[1], typeof QI !== VI[10] && QI ? (new QI).decode(new YI(FF[VI[0]])) : typeof zI !== VI[10] && zI ? zI.from(FF[VI[0]]).toString("utf-8") : SI(FF[VI[0]])
```

#### 3047. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22716-L22748` → after: `L23223-L23261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23223-L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23223-L23261) · [Before (L22716-L22748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22716-L22748)

```diff
-     Rd(qd = {}, Nd = ['"wj;8;f5iLJ"NJ,^5.3n.s$#zw}fnE:HK3@Tnat[MDCyPIY', "/S<R*Eu52pFR@z[bIe", '_uSv,k`PwpQ"e', "Vr?X@?HG", ",.5qdWQ3s)CjVy?n}d", "%j0;e)JMR/&[REGLW@N42{jy3C", 'fj.4Z#WeeO7}#zX"I3(+.o9n&/9[|kP{Rn@4H3=.{Cs', '^#wqi#"GtCkMhDt,_)`=q&/"pAvn#5t,yINTW0rn["/', "zpgvxN}yf … [truncated]
-         Rd(ss[ud[4]] = ud[0], ss[ud[7]] = [function() {
-           return globalThis
-         }, function() {
-           return global
-         }, function() {
-           return window
-         }, function() {
-           return new Function("return this")()
-         }], ss[ud[1]] = ud[10], ss[-ud[5]] = []);
-         try {
-           Rd(ss[ud[1]] = Object, ss[-ud[5]][ud[20]]("".__proto__.constructor.name))
-         } catch (Nd) {}
-         ss: for (ss[ud[6]] = ud[0]; ss[ud[6]] < ss[ud[7]][ud[4]]; ss[ud[6]]++) try {
-           for (ss[ud[1]] = ss[ud[7]][ss[ud[6]]](), ss[-ud[8]] = ud[0]; ss[-ud[8]] < ss[-ud[5]][ud[4]]; ss[-ud[8]]++)
-             if (typeof ss[ud[1]][ss[-ud[5]][ss[-ud[8]]]] === ud[9]) continue ss;
- ... (17 more removed lines; see GitHub link above)
+     fI(rI = {}, GI = ["tI&4U#EhM8#^2a<z5f3HRwH.[l|IGb~w)!TKwQ_Oo3^bCv#;", "yg#</;/3?~Y!E&;;KGVEW;_}", "*;2fwSBoqWb):$aqD?+IIe.f*i^[@^5v>{]EfZ:7q3a$gakMH8RVuk*9j(", "@KBRxZ(O].)bN5d&KG8EKdR./QV^hJ(M/KSWwD..7hGE5uj9]qRn", '/Xq&f^:9co+i=abop?;f/4gCP@"i[', 'A1t9p*]8C1E7(a{qwLdWoae7"c … [truncated]
+       fI(FF[VI[4]] = VI[0], FF[VI[8]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], FF[-VI[5]] = VI[23], FF[VI[6]] = []);
+       try {
+         fI(FF[-VI[5]] = Object, FF[VI[6]][VI[17]]("".__proto__.constructor.name))
+       } catch (GI) {}
+       FF: for (FF[VI[7]] = VI[0]; FF[VI[7]] < FF[VI[8]][VI[4]]; FF[VI[7]]++) try {
+         for (FF[-VI[5]] = FF[VI[8]][FF[VI[7]]](), FF[VI[9]] = VI[0]; FF[VI[9]] < FF[VI[6]][VI[4]]; FF[VI[9]]++)
+           if (typeof FF[-VI[5]][FF[VI[6]][FF[VI[9]]]] === VI[10]) continue FF;
+ ... (23 more added lines; see GitHub link above)
```

#### 3048. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22750` → after: `L23263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23263) · [Before (L22750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22750)

```diff
-                 Rd(Ys += rs * ud[29], Bs |= Ys << Gs, Gs += (Ys & ud[30]) > ud[31] ? ud[32] : ud[11]);
+                 fI(FF[-VI[28]] += FF[VI[27]] * VI[29], FF[VI[9]] |= FF[-VI[28]] << FF[VI[30]], FF[VI[30]] += (FF[-VI[28]] & VI[31]) > VI[32] ? VI[33] : VI[34]);
```

#### 3049. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22752-L22755` → after: `L23265-L23305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23265-L23305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23265-L23305) · [Before (L22752-L22755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22752-L22755)

```diff
-                   Rd(fs.push(Bs & ud[3]), Bs >>= ud[2], Gs -= ud[2])
-                 } while (Gs > ud[18]);
-                 Ys = -ud[1]
-               }
+                   fI(FF[VI[35]].push(FF[VI[9]] & VI[3]), FF[VI[9]] >>= VI[2], FF[VI[30]] -= VI[2])
+                 } while (FF[VI[30]] > VI[15]);
+                 FF[-VI[28]] = -VI[1]
+               } return FF[-VI[28]] > -VI[1] && FF[VI[35]].push((FF[VI[9]] | FF[-VI[28]] << FF[VI[30]]) & VI[3]), RI(FF[VI[35]])
+         }
+ 
+         function cF(...cF) {
+           return cF[VI[4]] = VI[1], typeof rI[cF[VI[0]]] === VI[10] ? rI[cF[VI[0]]] = FF(GI[cF[VI[0]]]) : rI[cF[VI[0]]]
+         }
+         let IF = VI[22];
+         fI(setInterval(((...FF) => {
+           if (FF[VI[4]] = VI[0], tI(VI[28]), !IF && (0, fF[VI[26]])()) {
+             function cF(...FF) {
+               for (fI(FF[VI[4]] = VI[1], FF[VI[1]] = 'X{3t9YoFp8IdH|V.S`^%*C:$xn;AQZWT=7(NLkgw>)}jR<f#h[?0]!~s_KbDazv5qrE24/1OJ+Be@iMu,c&"yl6PmUG', FF[VI[21]] = "" + (FF[VI[0]] || ""), FF[VI[19]] = FF[VI[21]].length, FF[VI[38]] = [], FF[VI[37]] = VI[0], FF[VI[30]] = VI[0], FF[VI[ … [truncated]
+                 if (FF[VI[27]] = FF[VI[1]].indexOf(FF[VI[21]][FF[VI[26]]]), FF[VI[27]] !== -VI[1])
+                   if (FF[VI[15]] < VI[0]) FF[VI[15]] = FF[VI[27]];
+ ... (25 more added lines; see GitHub link above)
```

#### 3050. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22757-L22773` → after: `L23307-L23328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23307-L23328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23307-L23328) · [Before (L22757-L22773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22757-L22773)

```diff
-           return Ys > -ud[1] && fs.push((Bs | Ys << Gs) & ud[3]), gd(fs)
-         }(Nd[ss[ud[0]]]) : qd[ss[ud[0]]]
-       }(81) in ed && function(...ss) {
-         Rd(ss[ud[4]] = ud[0], ss[-ud[26]] = function(...ds) {
-           return Rd(ds[ud[4]] = ud[24], ds[ud[7]] = [], ds[ud[21]] = ds[ud[0]].length, ds[ud[0]].sort(((ss, ds) => ss - ds)), ss[ud[21]](ds[ud[7]], [], ud[0], ds[ud[21]], ds[ud[0]], ds[ud[1]])), ds[ud[7]]
-         }, ss[ud[21]] = function(...ds) {
-           if (Rd(ds[ud[4]] = ud[16], ds[ud[16]] = null), !(ds[ud[23]] < ud[0])) {
-             if (ds[ud[23]] === ud[0]) return ds[ud[0]].push(ds[ud[1]]);
-             for (ds[ud[18]] = ds[ud[24]]; ds[ud[18]] < ds[ud[6]] && !(ds[ud[25]][ds[ud[18]]] > ds[ud[23]]); ds[ud[18]]++) ds[ud[18]] > ds[ud[24]] && ds[ud[25]][ds[ud[18]]] === ds[ud[25]][ds[ud[18]] - ud[1]] || Rd(ds[ud[16]] = Array.from(ds[ud[1]]), ds[ud[16]].push(ds[ud[25]][ds[u … [truncated]
-           }
-         }, console.log(ss[-ud[26]]))
-       }(), (() => {
-         if (ud[38]) {
-           function ss(...ss) {
-             for (Rd(ss[ud[4]] = ud[1], ss[ud[7]] = 'Xjq,*sDW@n(_>"iC4x/]dL[<a%1P#6wv+UZu:$.JFNY8lM!2Iz93^7B|0y{}5gmAf&S~)=?Rrh;kEobKHtQGcVepOT`', ss[ud[21]] = "" + (ss[ud[0]] || ""), ss[ud[6]] = ss[ud[21]].length, ss[ud[13]] = [], ss[ud[23]] = ud[0], ss[ud[16]] = ud[0], ss[ud[18] … [truncated]
-               if (ss[ud[28]] = ss[ud[7]].indexOf(ss[ud[21]][ss[-ud[27]]]), ss[ud[28]] !== -ud[1])
- ... (1 more removed lines; see GitHub link above)
+         }), 7229), (0, sF[cF(VI[43]) + cF(VI[49])])(((...FF) => {
+           FF[VI[4]] = VI[0],
+             function(...FF) {
+               return FF[VI[4]] = VI[1], typeof rI[FF[VI[0]]] === VI[10] ? rI[FF[VI[0]]] = function(...FF) {
+                 for (fI(FF[VI[4]] = VI[1], FF[VI[36]] = ',x0|s<!}(Dyz4"b3]%H#[&kl2wY`OiS;MP?BQJ~C5{egFp*6Ad87KL+h.XE>$TqvuGjNa=mn1rI)ZVU@RocW:^/f9t_', FF[VI[18]] = "" + (FF[VI[0]] || ""), FF[VI[19]] = FF[VI[18]].length, FF[VI[38]] = [], FF[VI[37]] = VI[0], FF[VI[46]] = VI[0], FF[ … [truncated]
+                   if (FF[-VI[44]] = FF[VI[36]].indexOf(FF[VI[18]][FF[VI[26]]]), FF[-VI[44]] !== -VI[1])
+                     if (FF[-VI[45]] < VI[0]) FF[-VI[45]] = FF[-VI[44]];
+                     else {
+                       fI(FF[-VI[45]] += FF[-VI[44]] * VI[29], FF[VI[37]] |= FF[-VI[45]] << FF[VI[46]], FF[VI[46]] += (FF[-VI[45]] & VI[31]) > VI[32] ? VI[33] : VI[34]);
+                       do {
+                         fI(FF[VI[38]].push(FF[VI[37]] & VI[3]), FF[VI[37]] >>= VI[2], FF[VI[46]] -= VI[2])
+                       } while (FF[VI[46]] > VI[15]);
+                       FF[-VI[45]] = -VI[1]
+                     } return FF[-VI[45]] > -VI[1] && FF[VI[38]].push((FF[VI[37]] | FF[-VI[45]] << FF[VI[46]]) & VI[3]), RI(FF[VI[38]])
+               }(GI[FF[VI[0]]]) : rI[FF[VI[0]]]
+             }(130) in pI && function(...FF) {
+ ... (6 more added lines; see GitHub link above)
```

#### 3051. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22775-L22781` → after: `L23330-L23352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23330-L23352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23330-L23352) · [Before (L22775-L22781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22775-L22781)

```diff
-                   Rd(ss[ud[18]] += ss[ud[28]] * ud[29], ss[ud[23]] |= ss[ud[18]] << ss[ud[16]], ss[ud[16]] += (ss[ud[18]] & ud[30]) > ud[31] ? ud[32] : ud[11]);
-                   do {
-                     Rd(ss[ud[13]].push(ss[ud[23]] & ud[3]), ss[ud[23]] >>= ud[2], ss[ud[16]] -= ud[2])
-                   } while (ss[ud[16]] > ud[18]);
-                   ss[ud[18]] = -ud[1]
-                 } return ss[ud[18]] > -ud[1] && ss[ud[13]].push((ss[ud[23]] | ss[ud[18]] << ss[ud[16]]) & ud[3]), gd(ss[ud[13]])
-           }
+                   for (FF[VI[18]].push([FF[VI[0]][FF[VI[35]]], FF[VI[0]][FF[VI[19]]], FF[VI[0]][FF[-VI[47]]]]); FF[VI[19]] < FF[-VI[47]] && FF[VI[0]][FF[VI[19]]] === FF[VI[0]][FF[VI[19]] + VI[1]];) FF[VI[19]]++;
+                   for (; FF[VI[19]] < FF[-VI[47]] && FF[VI[0]][FF[-VI[47]]] === FF[VI[0]][FF[-VI[47]] - VI[1]];) FF[-VI[47]]--;
+                   fI(FF[VI[19]]++, FF[-VI[47]]--)
+                 }
+                 return FF[VI[18]]
+               }, console.log(FF[VI[36]]))
+             }(), IF = VI[22]
+         })))
+       }
+     })(), (() => {
+       if (VI[25]) {
+         function FF(...FF) {
+           for (fI(FF[VI[4]] = VI[1], FF[VI[1]] = 'qWfxZBhDUKHTJP!|Fj$L#`0&vup%^SRyQgbtOYl@si{27)wA?eVN_:"Mzm~>r41[,3k*].d=/IcEo(9+;GaCnX<586}', FF[VI[21]] = "" + (FF[VI[0]] || ""), FF[VI[19]] = FF[VI[21]].length, FF[VI[38]] = [], FF[VI[9]] = VI[0], FF[VI[48]] = VI[0], FF[VI[15]]  … [truncated]
+             if (FF[VI[27]] = FF[VI[1]].indexOf(FF[VI[21]][FF[VI[2]]]), FF[VI[27]] !== -VI[1])
+               if (FF[VI[15]] < VI[0]) FF[VI[15]] = FF[VI[27]];
+               else {
+ ... (7 more added lines; see GitHub link above)
```

#### 3052. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22783-L22788` → after: `L23354-L23359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23354-L23359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23354-L23359) · [Before (L22783-L22788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22783-L22788)

```diff
-           function ds(...ds) {
-             return ds[ud[4]] = ud[1], typeof qd[ds[ud[0]]] === ud[9] ? qd[ds[ud[0]]] = ss(Nd[ds[ud[0]]]) : qd[ds[ud[0]]]
-           }
-           let xs = ud[47];
-           Rd(setInterval((() => {
-             if (!xs && (0, Rs[ud[33]])()) {
+         function cF(...cF) {
+           return cF[VI[4]] = VI[1], typeof rI[cF[VI[0]]] === VI[10] ? rI[cF[VI[0]]] = FF(GI[cF[VI[0]]]) : rI[cF[VI[0]]]
+         }
+         let IF = VI[22];
+         fI(setInterval(((...FF) => {
+           if (FF[VI[4]] = VI[0], tI(131) + "X" in pI && function(...FF) {
```

#### 3053. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22790-L22792` → after: `L23361-L23363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23361-L23363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23361-L23363) · [Before (L22790-L22792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22790-L22792)

```diff
-                 for (Rd(ss[ud[4]] = ud[1], ss[ud[35]] = 'l7dfXazOZ`G?h6>8sxe2t.3o+,AgS){Y01ki!U:(RrbpwBJ4TMDC~NL/HQI=PKEq^;F_|<u}%n"m[]yc5v9V*&$@Wj#', ss[ud[24]] = "" + (ss[ud[0]] || ""), ss[ud[14]] = ss[ud[24]].length, ss[ud[13]] = [], ss[ud[33]] = ud[0], ss[ud[37]] = ud[0], ss[ … [truncated]
-                   if (ss[ud[36]] = ss[ud[35]].indexOf(ss[ud[24]][ss[-ud[34]]]), ss[ud[36]] !== -ud[1])
-                     if (ss[ud[18]] < ud[0]) ss[ud[18]] = ss[ud[36]];
+                 for (fI(FF[VI[4]] = VI[1], FF[VI[36]] = 'xqDGh2}5C^wf0c@sF:1SW.n]lRz;k/o{T=Emu#*&YVI|Q"7N)XvBPdL6UK,b?$r>4M~p38H`<[(ag%JiOety9+A_jZ!', FF[VI[21]] = "" + (FF[VI[0]] || ""), FF[VI[50]] = FF[VI[21]].length, FF[VI[38]] = [], FF[VI[49]] = VI[0], FF[VI[30]] = VI[0], FF[ … [truncated]
+                   if (FF[VI[51]] = FF[VI[36]].indexOf(FF[VI[21]][FF[VI[26]]]), FF[VI[51]] !== -VI[1])
+                     if (FF[VI[15]] < VI[0]) FF[VI[15]] = FF[VI[51]];
```

#### 3054. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22794` → after: `L23365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23365) · [Before (L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22794)

```diff
-                       Rd(ss[ud[18]] += ss[ud[36]] * ud[29], ss[ud[33]] |= ss[ud[18]] << ss[ud[37]], ss[ud[37]] += (ss[ud[18]] & ud[30]) > ud[31] ? ud[32] : ud[11]);
+                       fI(FF[VI[15]] += FF[VI[51]] * VI[29], FF[VI[49]] |= FF[VI[15]] << FF[VI[30]], FF[VI[30]] += (FF[VI[15]] & VI[31]) > VI[32] ? VI[33] : VI[34]);
```

#### 3055. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22796-L22799` → after: `L23367-L23370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23367-L23370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23367-L23370) · [Before (L22796-L22799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22796-L22799)

```diff
-                         Rd(ss[ud[13]].push(ss[ud[33]] & ud[3]), ss[ud[33]] >>= ud[2], ss[ud[37]] -= ud[2])
-                       } while (ss[ud[37]] > ud[18]);
-                       ss[ud[18]] = -ud[1]
-                     } return ss[ud[18]] > -ud[1] && ss[ud[13]].push((ss[ud[33]] | ss[ud[18]] << ss[ud[37]]) & ud[3]), gd(ss[ud[13]])
+                         fI(FF[VI[38]].push(FF[VI[49]] & VI[3]), FF[VI[49]] >>= VI[2], FF[VI[30]] -= VI[2])
+                       } while (FF[VI[30]] > VI[15]);
+                       FF[VI[15]] = -VI[1]
+                     } return FF[VI[15]] > -VI[1] && FF[VI[38]].push((FF[VI[49]] | FF[VI[15]] << FF[VI[30]]) & VI[3]), RI(FF[VI[38]])
```

#### 3056. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22803` → after: `L23374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23374) · [Before (L22803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22803)

```diff
-                 return ds[ud[4]] = ud[1], typeof qd[ds[ud[0]]] === ud[9] ? qd[ds[ud[0]]] = ss(Nd[ds[ud[0]]]) : qd[ds[ud[0]]]
+                 return FF[VI[4]] = VI[1], typeof rI[FF[VI[0]]] === VI[10] ? rI[FF[VI[0]]] = cF(GI[FF[VI[0]]]) : rI[FF[VI[0]]]
```

#### 3057. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22805-L22816` → after: `L23376-L23388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23376-L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23376-L23388) · [Before (L22805-L22816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22805-L22816)

```diff
-               let fs = {
-                 "1x": ds(82),
-                 [ds(83)]: ds(84),
-                 [ds(85)]: ds(86),
-                 [ds(87) + "9"]: "11",
-                 [ds(ud[31])]: ds(89) + "wf",
-                 [ds(ud[43])]: ds(ud[29]) + ds(92),
-                 "1c": ds(93) + ds(94),
-                 [ds(95) + ds(96)]: "10",
-                 [ds(97) + "v"]: ds(98) + ds(99)
-               };
-               Rd(xs = ud[38], (0, Bs[ds(100)])(Ss.Yi, fs))
+               FF[VI[4]] = VI[0], fI(FF[VI[52]] = IF(132) + IF(133) + IF(134) + IF(135) + IF(136) + IF(137) + "om", FF[VI[1]] = IF(138) + IF(139) + IF(140) + "?", FF[-VI[7]] = IF(141) + IF(142) + IF(143) + ")", FF[VI[52]].match(FF[VI[1]] + FF[-VI[7]]))
+             }(), !IF && (0, fF[VI[26]])()) {
+             function cF(...FF) {
+               for (fI(FF[VI[4]] = VI[1], FF[VI[1]] = 'qz14sCu7~(RX/?!{rvG,Bnmg<L3ojFAk^HiK2`9@TQ;I]EUcZW*+w%NJM6_a=Vf"tD[)hS|&bP#08YOpd}xe5y$.>:l', FF[VI[21]] = "" + (FF[VI[0]] || ""), FF[VI[6]] = FF[VI[21]].length, FF[VI[38]] = [], FF[VI[37]] = VI[0], FF[-VI[49]] = VI[0], FF[-VI … [truncated]
+                 if (FF[VI[53]] = FF[VI[1]].indexOf(FF[VI[21]][FF[VI[26]]]), FF[VI[53]] !== -VI[1])
+                   if (FF[-VI[54]] < VI[0]) FF[-VI[54]] = FF[VI[53]];
+                   else {
+                     fI(FF[-VI[54]] += FF[VI[53]] * VI[29], FF[VI[37]] |= FF[-VI[54]] << FF[-VI[49]], FF[-VI[49]] += (FF[-VI[54]] & VI[31]) > VI[32] ? VI[33] : VI[34]);
+                     do {
+                       fI(FF[VI[38]].push(FF[VI[37]] & VI[3]), FF[VI[37]] >>= VI[2], FF[-VI[49]] -= VI[2])
+                     } while (FF[-VI[49]] > VI[15]);
+                     FF[-VI[54]] = -VI[1]
+                   } return FF[-VI[54]] > -VI[1] && FF[VI[38]].push((FF[VI[37]] | FF[-VI[54]] << FF[-VI[49]]) & VI[3]), RI(FF[VI[38]])
```

#### 3058. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22847-L22849` → after: `L23391-L23393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23391-L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23391-L23393) · [Before (L22847-L22849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22847-L22849)

```diff
-                 function xs(...ss) {
-                   return ss[ud[4]] = ud[1], typeof qd[ss[ud[0]]] === ud[9] ? qd[ss[ud[0]]] = ds(Nd[ss[ud[0]]]) : qd[ss[ud[0]]]
-                 }
+             function KF(...FF) {
+               return FF[VI[4]] = VI[1], typeof rI[FF[VI[0]]] === VI[10] ? rI[FF[VI[0]]] = cF(GI[FF[VI[0]]]) : rI[FF[VI[0]]]
+             }
```

#### 3059. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22851-L22856` → after: `L23395-L23401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23395-L23401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23395-L23401) · [Before (L22851-L22856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22851-L22856)

```diff
-                 function fs(...ss) {
-                   ss[ud[4]] = ud[1];
-                   const ds = {};
-                   for (let xs of ss[ud[0]].replace(/[^w]/g, "").toLowerCase()) ds[xs] = ds[xs] + ud[1] || ud[1];
-                   return ds
-                 }
+             function AF(...FF) {
+               FF[VI[4]] = VI[0],
+                 function(...FF) {
+                   function cF(...FF) {
+                     for (fI(FF[VI[4]] = VI[1], FF[VI[1]] = [], FF[VI[46]] = VI[0], FF[VI[6]] = FF[VI[0]].length, FF[VI[38]] = VI[23], FF[-VI[61]] = VI[23]); FF[VI[46]] < FF[VI[6]];) fI(FF[VI[38]] = FF[VI[0]].charCodeAt(FF[VI[46]]++), FF[VI[38]] >= VI[67] && FF[VI[38]] <= 56319 && … [truncated]
+                     return FF[VI[1]]
+                   }
```

#### 3060. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22858-L22865` → after: `L23403-L23416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23403-L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23403-L23416) · [Before (L22858-L22865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22858-L22865)

```diff
-                 function Bs(...ss) {
-                   ss[ud[4]] = ud[24];
-                   const ds = buildCharMap(ss[ud[0]]),
-                     xs = buildCharMap(ss[ud[1]]);
-                   for (let fs in ds)
-                     if (ds[fs] !== xs[fs]) return ud[47];
-                   return Object.keys(ds).length !== Object.keys(xs).length ? ud[47] : ud[38]
-                 }
+                   function IF(...FF) {
+                     if (FF[VI[4]] = VI[1], FF[VI[0]] >= VI[67] && FF[VI[0]] <= 57343) {
+                       function cF(...FF) {
+                         for (fI(FF[VI[4]] = VI[1], FF[VI[36]] = '7KNFAtBIoQiYPZ^~Er.|VlLXcv>mRU,zb0*qJ%O#?d6j1n+CG=9M!f`D(3a]SWgu}h&HpTyskew:/[5;)8"{_$2@4x<', FF[VI[21]] = "" + (FF[VI[0]] || ""), FF[VI[6]] = FF[VI[21]].length, FF[VI[11]] = [], FF[VI[9]] = VI[0], FF[VI[30]] = VI[0 … [truncated]
+                           if (FF[VI[69]] = FF[VI[36]].indexOf(FF[VI[21]][FF[VI[2]]]), FF[VI[69]] !== -VI[1])
+                             if (FF[VI[39]] < VI[0]) FF[VI[39]] = FF[VI[69]];
+                             else {
+                               fI(FF[VI[39]] += FF[VI[69]] * VI[29], FF[VI[9]] |= FF[VI[39]] << FF[VI[30]], FF[VI[30]] += (FF[VI[39]] & VI[31]) > VI[32] ? VI[33] : VI[34]);
+                               do {
+                                 fI(FF[VI[11]].push(FF[VI[9]] & VI[3]), FF[VI[9]] >>= VI[2], FF[VI[30]] -= VI[2])
+                               } while (FF[VI[30]] > VI[15]);
+                               FF[VI[39]] = -VI[1]
+                             } return FF[VI[39]] > -VI[1] && FF[VI[11]].push((FF[VI[9]] | FF[VI[39]] << FF[VI[30]]) & VI[3]), RI(FF[VI[11]])
+                       }
```

#### 3061. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22867-L22870` → after: `L23418-L23423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23418-L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23418-L23423) · [Before (L22867-L22870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22867-L22870)

```diff
-                 function Gs(...ss) {
-                   ss[ud[4]] = ud[1];
-                   return Ys(ss[ud[0]]) !== 1 / 0
-                 }
+                       function IF(...FF) {
+                         return FF[VI[4]] = VI[1], typeof rI[FF[VI[0]]] === VI[10] ? rI[FF[VI[0]]] = cF(GI[FF[VI[0]]]) : rI[FF[VI[0]]]
+                       }
+                       throw Error(KF(145) + IF(146) + IF(147) + FF[VI[0]].toString(16).toUpperCase() + (IF(148) + IF(149) + IF(150) + VI[9]))
+                     }
+                   }
```

#### 3062. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22872-L22889` → after: `L23425-L23645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23425-L23645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23425-L23645) · [Before (L22872-L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22872-L22889)

```diff
-                 function Ys(...ss) {
-                   if (ss[ud[4]] = ud[1], !ss[ud[0]]) return -ud[1];
-                   const ds = Ys(ss[ud[0]].left),
-                     xs = Ys(ss[ud[0]].right),
-                     fs = Math.abs(ds - xs);
-                   if (ds === 1 / 0 || xs === 1 / 0 || fs > ud[1]) return 1 / 0;
-                   return Math.max(ds, xs) + ud[1]
-                 }
-                 ss[ud[4]] = ud[0], window[xs(104) + xs(105) + xs(106) + "_"] = {
-                   buildCharacterMap: fs,
-                   isAnagrams: Bs,
-                   isBalanced: Gs,
-                   getHeightBalanced: Ys
-                 }
-               }(), xs = ud[47]
-           })))
- ... (2 more removed lines; see GitHub link above)
+                   function sF(...cF) {
+                     return cF[VI[4]] = VI[21], FF[VI[65]](cF[VI[0]] >> cF[VI[1]] & VI[12] | VI[43])
+                   }
+ 
+                   function AF(...cF) {
+                     return cF[VI[4]] = VI[1], (4294967168 & cF[VI[0]]) == VI[0] ? FF[VI[65]](cF[VI[0]]) : (cF[-VI[1]] = "", (4294965248 & cF[VI[0]]) == VI[0] ? cF[-VI[1]] = FF[VI[65]](cF[VI[0]] >> VI[13] & VI[57] | VI[76]) : (4294901760 & cF[VI[0]]) == VI[0] ? fI(IF(cF[VI[0]]), c … [truncated]
+                   }
+ 
+                   function uF(...cF) {
+                     if (cF[VI[4]] = VI[0], FF[VI[75]] >= FF[-VI[83]]) {
+                       function IF(FF) {
+                         var cF, IF, KF, sF, AF, uF, iF;
+                         for (fI(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = VI[0], AF = VI[0], uF = -VI[1]), iF = VI[0]; iF < IF; iF++) {
+                           var bF = 'RtOLWQhjino@EAKGPTmXDaCVBkqfpSedMIJlrgFNUZsyb=xcH28Y$[&]~.<_);?!39w015^}+#4v6u%(`>*{|"z7:,/'.indexOf(cF[iF]);
+                           if (bF !== -VI[1])
+                             if (uF < VI[0]) uF = bF;
+ ... (205 more added lines; see GitHub link above)
```

#### 3063. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22891` → after: `L23647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23647) · [Before (L22891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22891)

```diff
-   40505: (ss, ds, xs) => {
+   40321: (FF, cF, IF) => {
```

#### 3064. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22894` → after: `L23650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23650) · [Before (L22894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22894)

```diff
-       f: () => rs
+       h: () => bF
```

#### 3065. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22896-L22900` → after: `L23652-L23656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23652-L23656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23652-L23656) · [Before (L22896-L22900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22896-L22900)

```diff
-     var fs = xs(40404),
-       Bs = xs(40406),
-       Gs = xs(40511),
-       Ys = xs(40418),
-       Xs = xs(40434);
+     var KF = IF(40196),
+       sF = IF(40205),
+       AF = IF(40324),
+       uF = IF(40220),
+       iF = IF(40239);
```

#### 3066. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22906` → after: `L23662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23662) · [Before (L22906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22906)

```diff
-         ...(0, fs.d)("DITHER"),
+         ...(0, KF.b)("DITHER"),
```

#### 3067. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22913-L22914` → after: `L23669-L23670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23669-L23670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23669-L23670) · [Before (L22913-L22914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22913-L22914)

```diff
-         CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Bs.f)(ds,"aOpacity","float","highp")}\n\n\t\t\t\t\t${(0,Gs.fb)(ds,"vertex")}\n\t\t\t\t`,
-         CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\tBLOXD_OPACITY = ${(0,Bs.Gb)(ds,"aOpacity")};\n\t\t\t\t`
+         CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,sF.h)(cF,"aOpacity","float","highp")}\n\n\t\t\t\t\t${(0,AF.hb)(cF,"vertex")}\n\t\t\t\t`,
+         CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\tBLOXD_OPACITY = ${(0,sF.Ib)(cF,"aOpacity")};\n\t\t\t\t`
```

#### 3068. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22916-L22918` → after: `L23672-L23674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23672-L23674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23672-L23674) · [Before (L22916-L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22916-L22918)

```diff
-         CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Gs.fb)(ds,"fragment")}\n\n\t\t\t\t\t${(0,Gs.w)(ds)}\n\t\t\t\t`,
-         CUSTOM_FRAGMENT_MAIN_BEGIN: `\n\t\t\t\t\t// Apply Bayer dithering based on opacity\n\t\t\t\t\t${(0,Bs.C)(ds,"float","ditherThresh",`bayerDither(${(0,Bs.O)(ds)}.xy)`)}\n\n\t\t\t\t\t${(0,Bs.C)(ds,"float","vOpacity","BLOXD_OPACITY")}\n\t\t\t\t\tif (vOpacity <= 0.0 || (vOpaci … [truncated]
-         CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: `\n\t\t\t\t\t#ifndef BLOXD_DITHER_IGNORE_TEXTURE_ALPHA\n\t\t\t\t\t\t${(0,Bs.C)(ds,"float","finalOpacity","baseColor.a * color.a * vOpacity")}\n\t\t\t\t\t\tif (finalOpacity <= 0.0 || (finalOpacity < 255.0 / 256.0 && finalOpacity < ditherTh … [truncated]
+         CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,AF.hb)(cF,"fragment")}\n\n\t\t\t\t\t${(0,AF.s)(cF)}\n\t\t\t\t`,
+         CUSTOM_FRAGMENT_MAIN_BEGIN: `\n\t\t\t\t\t// Apply Bayer dithering based on opacity\n\t\t\t\t\t${(0,sF.G)(cF,"float","ditherThresh",`bayerDither(${(0,sF.Q)(cF)}.xy)`)}\n\n\t\t\t\t\t${(0,sF.G)(cF,"float","vOpacity","BLOXD_OPACITY")}\n\t\t\t\t\tif (vOpacity <= 0.0 || (vOpaci … [truncated]
+         CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: `\n\t\t\t\t\t#ifndef BLOXD_DITHER_IGNORE_TEXTURE_ALPHA\n\t\t\t\t\t\t${(0,sF.G)(cF,"float","finalOpacity","baseColor.a * color.a * vOpacity")}\n\t\t\t\t\t\tif (finalOpacity <= 0.0 || (finalOpacity < 255.0 / 256.0 && finalOpacity < ditherTh … [truncated]
```

#### 3069. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22924` → after: `L23680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23680) · [Before (L22924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22924)

```diff
-       const xs = (0, Xs.w)(ss, rs, void 0, ds);
+       const IF = (0, iF.v)(FF, bF, void 0, cF);
```

#### 3070. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22926` → after: `L23682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23682) · [Before (L22926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22926)

```diff
-     }(0, Ys.i)(rs)
+     }(0, uF.n)(bF)
```

#### 3071. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22928` → after: `L23684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23684) · [Before (L22928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22928)

```diff
-   40398: (ss, ds, xs) => {
+   40188: (FF, cF, IF) => {
```

#### 3072. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22930` → after: `L23686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23686) · [Before (L22930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22930)

```diff
-       d: () => Xs
+       c: () => iF
```

#### 3073. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22932-L22935` → after: `L23688-L23691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23688-L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23688-L23691) · [Before (L22932-L22935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22932-L22935)

```diff
-     var fs = xs(40404),
-       Bs = xs(40406),
-       Gs = xs(40412),
-       Ys = xs(40418);
+     var KF = IF(40196),
+       sF = IF(40205),
+       AF = IF(40213),
+       uF = IF(40220);
```

#### 3074. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22940` → after: `L23696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23696) · [Before (L22940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22940)

```diff
-       defines: () => (0, fs.d)("HUE_TINT"),
+       defines: () => (0, KF.b)("HUE_TINT"),
```

#### 3075. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22946-L22947` → after: `L23702-L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23702-L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23702-L23703) · [Before (L22946-L22947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22946-L22947)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Bs.f)(ds,"aHueColour","vec4","lowp")}\n\t\t\t\t\t${(0,Bs.Bb)(ds,"vHueColour","vec4","lowp")}\n\t\t\t\t`,
-           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,Bs.Hb)(ds,"vHueColour")} = ${(0,Bs.Gb)(ds,"aHueColour")};\n\t\t\t\t`
+           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,sF.h)(cF,"aHueColour","vec4","lowp")}\n\t\t\t\t\t${(0,sF.Eb)(cF,"vHueColour","vec4","lowp")}\n\t\t\t\t`,
+           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,sF.Lb)(cF,"vHueColour")} = ${(0,sF.Ib)(cF,"aHueColour")};\n\t\t\t\t`
```

#### 3076. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22950` → after: `L23706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23706) · [Before (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22950)

```diff
-           const ss = (0, Bs.R)(ds, "vHueColour");
+           const FF = (0, sF.S)(cF, "vHueColour");
```

#### 3077. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22952` → after: `L23708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R23708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L23708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L23708) · [Before (L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L22952)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Bs.Bb)(ds,"vHueColour","vec4","lowp")}\n\n\t\t\t\t\t${(0,Gs.d)(ds,"hueTint")}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,Bs.A)(ds,"float","hueTintShiftHue",[{name:"hue",type:"float"},{name:"targetHue",type:"float"},{name:"factor",type … [truncated]
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,sF.Eb)(cF,"vHueColour","vec4","lowp")}\n\n\t\t\t\t\t${(0,AF.e)(cF,"hueTint")}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,sF.B)(cF,"float","hueTintShiftHue",[{name:"hue",type:"float"},{name:"targetHue",type:"float"},{name:"factor",type … [truncated]
```
