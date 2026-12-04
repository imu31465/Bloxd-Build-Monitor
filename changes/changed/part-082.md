# Changed — Bundle Modifications Report (Part 082 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `82 / 144` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 081](part-081.md) · [Part 083 →](part-083.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (4986 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 421. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3715-L3717` → after: `L3740-L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3740-L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3740-L3742) · [Before (L3715-L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3715-L3717)

```diff
-     ps.prototype.Mfs = function(ss, ds, xs) {
-       return this.lq.oR.canChange ? Ss(ss, ds, xs, this.Jjs(ss, ds, xs), this.SBs, this.gBs, this.bBs, this.eBs, this.WBs, this.RBs, !1) : Ss(ss, ds, xs, this.Jjs(ss, ds, xs), this.gBs, this.SBs, this.eBs, this.bBs, this.RBs, this.WBs, !0)
-     }, ps.prototype.zE = function() {
+     VF.prototype.yKF = function(FF, cF, IF) {
+       return this.Nk.mV.canChange ? MF(FF, cF, IF, this.AFF(FF, cF, IF), this.JAF, this.YAF, this.SAF, this.zAF, this.VAF, this.BAF, !1) : MF(FF, cF, IF, this.AFF(FF, cF, IF), this.YAF, this.JAF, this.zAF, this.SAF, this.BAF, this.VAF, !0)
+     }, VF.prototype.mG = function() {
```

#### 422. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3719` → after: `L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3744) · [Before (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3719)

```diff
-         ds = this.lq.entities.JR(this.lq.I5),
+         cF = this.Nk.entities.VV(this.Nk.lN),
```

#### 423. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3721-L3722` → after: `L3746-L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3746-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3746-L3747) · [Before (L3721-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3721-L3722)

```diff
-         Gs = this.iNs;
-       if ((xs !== Gs[0] || fs !== Gs[1] || Bs !== Gs[2]) && (this.emit("playerEnteredChunk", xs, fs, Bs), this.iNs = [xs, fs, Bs], this.ONs = 0, this.oNs()), this.RNs.size > 0 && function(ss, ds) {
+         AF = this.jGF;
+       if ((IF !== AF[0] || KF !== AF[1] || sF !== AF[2]) && (this.emit("playerEnteredChunk", IF, KF, sF), this.jGF = [IF, KF, sF], this.NGF = 0, this.zkF()), this.vGF.size > 0 && function(FF, cF) {
```

#### 424. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3724-L3729` → after: `L3749-L3754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3749-L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3749-L3754) · [Before (L3724-L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3724-L3729)

```diff
-           ss.RNs.forEach(((fs, Bs) => {
-             ds - fs >= 1e3 && (ss.RNs.delete(Bs), xs = !0)
-           })), xs && (ss.ONs = 0)
-         }(this, ss), this.FNs !== this.lq.Rfs && (this.RNs.clear(), this.FBs || (this.VBs(), this.ONs = 0, Zs(this)), this.FNs = this.lq.Rfs), jj("start"), dj("start"), this.FBs || (this.bNs.isActive() && (this.bNs.sNs(ds, [xs, fs, Bs], this.fn, this.bE), function(ss, ds, xs, fs) … [truncated]
-           var Bs = ss.VNs,
-             Gs = ss.bNs,
+           FF.vGF.forEach(((KF, sF) => {
+             cF - KF >= 1e3 && (FF.vGF.delete(sF), IF = !0)
+           })), IF && (FF.NGF = 0)
+         }(this, FF), this.ZGF !== this.Nk.zKF && (this.vGF.clear(), this.iAF || (this.uAF(), this.NGF = 0, TF(this)), this.ZGF = this.Nk.zKF), vF("start"), Fc("start"), this.iAF || (this.ckF.isActive() && (this.ckF.DGF(cF, [IF, KF, sF], this.LO, this.PG), function(FF, cF, IF, KF) … [truncated]
+           var sF = FF.nGF,
+             AF = FF.ckF,
```

#### 425. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3731-L3733` → after: `L3756-L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3756-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3756-L3758) · [Before (L3731-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3731-L3733)

```diff
-           Gs.Pqs(((Xs, rs, Es) => {
-             ss.rL.includes(Xs, rs, Es) && !ss.Aw.includes(Xs, rs, Es) && (Bs(Xs - ds, rs - xs, Es - fs) || Gs.wE(Xs, rs, Es) || (ss.Aw.add(Xs, rs, Es), ss.oJs.remove(Xs, rs, Es), As(ss, Xs, rs, Es), Ys = !0))
-           })), Ys && Ms(ss, ss.Aw, ds, xs, fs)
+           AF.tGF(((iF, bF, oF) => {
+             FF.SB.includes(iF, bF, oF) && !FF.jz.includes(iF, bF, oF) && (sF(iF - cF, bF - IF, oF - KF) || AF.VG(iF, bF, oF) || (FF.jz.add(iF, bF, oF), FF.asF.remove(iF, bF, oF), XF(FF, iF, bF, oF), uF = !0))
+           })), uF && NF(FF, FF.jz, cF, IF, KF)
```

#### 426. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3735-L3737` → after: `L3760-L3762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3760-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3760-L3762) · [Before (L3735-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3735-L3737)

```diff
-           var Bs = ss.VNs,
-             Gs = ss.Aw,
-             Ys = Gs.count() + ss.zw.count(),
+           var sF = FF.nGF,
+             AF = FF.jz,
+             uF = AF.count() + FF.Nz.count(),
```

#### 427. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3740` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3765) · [Before (L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3740)

```diff
-           var rs = ss.rL.VE;
+           var bF = FF.SB.pG;
```

#### 428. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3743` → after: `L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3768) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3743)

```diff
-             var Ks = rs[ss.uNs++ % rs.length],
+             var kF = bF[FF.EGF++ % bF.length],
```

#### 429. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3747` → after: `L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3772) · [Before (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3747)

```diff
-             if (!Gs.includes(ws, Ls, Vs) && (!Bs(ws - ds, Ls - xs, Vs - fs) && !ss.bNs.wE(ws, Ls, Vs) && (ss.Aw.add(ws, Ls, Vs), ss.oJs.remove(ws, Ls, Vs), As(ss, ws, Ls, Vs), qs = !0, ++Ys > Xs))) break
+             if (!AF.includes(QF, YF, zF) && (!sF(QF - cF, YF - IF, zF - KF) && !FF.ckF.VG(QF, YF, zF) && (FF.jz.add(QF, YF, zF), FF.asF.remove(QF, YF, zF), XF(FF, QF, YF, zF), rF = !0, ++uF > iF))) break
```

#### 430. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3749` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3774) · [Before (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3749)

```diff
-           ss.uNs = ss.uNs % rs.length, qs && Ms(ss, Gs, ds, xs, fs)
+           FF.EGF = FF.EGF % bF.length, rF && NF(FF, AF, cF, IF, KF)
```

#### 431. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3751` → after: `L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3776) · [Before (L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3751)

```diff
-           var Bs = ss.oJs;
+           var sF = FF.asF;
```

#### 432. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3753` → after: `L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3778) · [Before (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3753)

```diff
-           for (var Gs = ss.bNs, Ys = Gs.wL, Xs = 0; Xs < Ys.length && Bs.count() < Ws; Xs++) {
+           for (var AF = FF.ckF, uF = AF.pB, iF = 0; iF < uF.length && sF.count() < DF; iF++) {
```

#### 433. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3755` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3780) · [Before (L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3755)

```diff
-             rs.Nrs = cs(ss, Gs.nqs.VE, rs.Nrs, rs.i, rs.j, rs.k, Gs.hqs)
+             bF.soF = LF(FF, AF.RGF.pG, bF.soF, bF.i, bF.j, bF.k, AF.MGF)
```

#### 434. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3757-L3759` → after: `L3782-L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3782-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3782-L3784) · [Before (L3757-L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3757-L3759)

```diff
-           Bs.count() < Ws && (ss.ONs = cs(ss, ss.tqs.VE, ss.ONs, ds, xs, fs, null));
-           Gs.ENs(Bs, ts, ds, xs, fs)
-         }(this, xs, fs, Bs), jj("addQueue")), this.lq.DH.Cw(), this.qNs > 0) this.qNs--;
+           sF.count() < DF && (FF.NGF = LF(FF, FF.fGF.pG, FF.NGF, cF, IF, KF, null));
+           AF.HGF(sF, wF, cF, IF, KF)
+         }(this, IF, KF, sF), vF("addQueue")), this.Nk.sL.Zz(), this.OGF > 0) this.OGF--;
```

#### 435. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3764` → after: `L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3789) · [Before (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3764)

```diff
-             xs = ss.IJs.count() + ss.kJs.count() + ss.PJs.count();
+             IF = FF.PsF.count() + FF.dsF.count() + FF.XsF.count();
```

#### 436. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3766` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3791) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3766)

```diff
-           var fs = ss.rL.VE;
+           var KF = FF.SB.pG;
```

#### 437. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3769` → after: `L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3794) · [Before (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3769)

```diff
-             var Ys = fs[ss.gNs++ % fs.length],
+             var uF = KF[FF.gGF++ % KF.length],
```

#### 438. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3773` → after: `L3798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3798) · [Before (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3773)

```diff
-               qs = ss.Ww.Hw(Xs, rs, Es);
+               rF = FF.lz.Oz(iF, bF, oF);
```

#### 439. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3777` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3802) · [Before (L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3777)

```diff
-           ss.gNs %= fs.length
+           FF.gGF %= KF.length
```

#### 440. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3780` → after: `L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3805) · [Before (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3780)

```diff
-           rs = Ys + this.yNs;
+           bF = uF + this.bkF;
```

#### 441. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3784` → after: `L3809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3809) · [Before (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3784)

```diff
-         this.yNs -= ss, this.yNs <= 0 ? (this.qNs = this.NNs - 1, this.yNs = this.KNs) : this.yNs = Math.min(this.yNs + this.WJs, this.KNs)
+         this.bkF -= FF, this.bkF <= 0 ? (this.OGF = this.UGF - 1, this.bkF = this.hGF) : this.bkF = Math.min(this.bkF + this.JsF, this.hGF)
```

#### 442. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3786-L3787` → after: `L3811-L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3811-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3811-L3812) · [Before (L3786-L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3786-L3787)

```diff
-       var Ks = this.Ww.Hw(xs, fs, Bs);
-       this.wJs = !!Ks, dj("end", this), jj("end")
+       var kF = this.lz.Oz(IF, KF, sF);
+       this.ssF = !!kF, Fc("end", this), vF("end")
```

#### 443. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3790` → after: `L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3815) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3790)

```diff
-         ds = ss + this.cJs,
+         cF = FF + this.SsF,
```

#### 444. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3792` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3817) · [Before (L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3792)

```diff
-       this.lq.DH.Uw(ds, xs, fs, Bs);
+       this.Nk.sL.Uz(cF, IF, KF, sF);
```

#### 445. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3797` → after: `L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3822) · [Before (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3797)

```diff
-     }, ps.prototype.IBs = function() {
+     }, VF.prototype.HAF = function() {
```

#### 446. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3801-L3804` → after: `L3826-L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3826-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3826-L3829) · [Before (L3801-L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3801-L3804)

```diff
-       var [fs, Bs, Gs] = this.YGs(ss, ds, xs);
-       return this.Ww.Hw(fs, Bs, Gs)
-     }, ps.prototype.bw = function(ss, ds) {
-       this.lq.DH.Bw(ss), zs(this, ss, ds)
+       var [KF, sF, AF] = this.IuF(FF, cF, IF);
+       return this.lz.Oz(KF, sF, AF)
+     }, VF.prototype.yz = function(FF, cF) {
+       this.Nk.sL.zz(FF), yF(this, FF, cF)
```

#### 447. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3814` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3839) · [Before (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3814)

```diff
-         if (Hs(ss, fs, Bs, Gs, Ns, Ks, ws, Ys), ss.oJs.count() >= Ws) break
+         if (CF(FF, KF, sF, AF, GF, kF, QF, uF), FF.asF.count() >= DF) break
```

#### 448. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3822` → after: `L3847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3847) · [Before (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3822)

```diff
-         Bs && !Fs(Bs, ds, xs, fs) || ss.rL.includes(ds, xs, fs) || ss.RNs.size > 0 && ss.RNs.has(ds + "|" + xs + "|" + fs) || Bs && ss.bNs.Krs(ds, xs, fs) || (Us(ss, ds, xs, fs), ss.rL.add(ds, xs, fs), ss.oJs.add(ds, xs, fs, !0))
+         sF && !BF(sF, cF, IF, KF) || FF.SB.includes(cF, IF, KF) || FF.vGF.size > 0 && FF.vGF.has(cF + "|" + IF + "|" + KF) || sF && FF.ckF.AoF(cF, IF, KF) || (aF(FF, cF, IF, KF), FF.SB.add(cF, IF, KF), FF.asF.add(cF, IF, KF, !0))
```

#### 449. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3826` → after: `L3851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3851) · [Before (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3826)

```diff
-       var Bs = ss.rL.Gk(ds, xs, fs);
+       var sF = FF.SB.Uy(cF, IF, KF);
```

#### 450. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3829` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3854) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3829)

```diff
-         Gs === ds && Ys === xs && Xs === fs || (ss.oJs.remove(Gs, Ys, Xs), ss.mJs.remove(Gs, Ys, Xs), ss.zw.remove(Gs, Ys, Xs), os(ss, Gs, Ys, Xs))
+         AF === cF && uF === IF && iF === KF || (FF.asF.remove(AF, uF, iF), FF.qsF.remove(AF, uF, iF), FF.Nz.remove(AF, uF, iF), OF(FF, AF, uF, iF))
```

#### 451. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3835-L3840` → after: `L3860-L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3860-L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3860-L3865) · [Before (L3835-L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3835-L3840)

```diff
-       var ds = ss.oJs;
-       if (ds.cE()) return !0;
-       var xs = ss.mJs.count(),
-         fs = ss.IJs.count();
-       if (xs >= ss.SJs) return !0;
-       if (fs >= ss.bJs) return !0;
+       var cF = FF.asF;
+       if (cF.dG()) return !0;
+       var IF = FF.qsF.count(),
+         KF = FF.PsF.count();
+       if (IF >= FF.zsF) return !0;
+       if (KF >= FF.BsF) return !0;
```

#### 452. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3843-L3845` → after: `L3868-L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3868-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3868-L3870) · [Before (L3843-L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3843-L3845)

```diff
-         var Bs = ss.bE,
-           Gs = ss.rw.INs(),
-           Ys = ss.lq.Rfs,
+         var sF = FF.PG,
+           AF = FF.Vz.JkF(),
+           uF = FF.Nk.zKF,
```

#### 453. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3850-L3853` → after: `L3875-L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3875-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3875-L3878) · [Before (L3850-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3850-L3853)

```diff
-           Ns = ss.mJs.Gk(ds, xs, fs);
-         !Ns || Ns[0] === ds && Ns[1] === xs && Ns[2] === fs || ss.mJs.remove(Ns[0], Ns[1], Ns[2]);
-         ss.mJs.add(ds, xs, fs), ss.emit("worldDataNeeded", Xs, Gs, rs, Es, qs, Ys), dj("request")
-       }(ss, Bs, Gs, Ys), ds.cE()
+           GF = FF.qsF.Uy(cF, IF, KF);
+         !GF || GF[0] === cF && GF[1] === IF && GF[2] === KF || FF.qsF.remove(GF[0], GF[1], GF[2]);
+         FF.qsF.add(cF, IF, KF), FF.emit("worldDataNeeded", iF, AF, bF, oF, rF, uF), Fc("request")
+       }(FF, sF, AF, uF), cF.dG()
```

#### 454. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3857-L3858` → after: `L3882-L3883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3882-L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3882-L3883) · [Before (L3857-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3857-L3858)

```diff
-       var ds = ss.zw;
-       if (ds.cE() && (ds = ss.Aw), ds.cE()) return !0;
+       var cF = FF.Nz;
+       if (cF.dG() && (cF = FF.jz), cF.dG()) return !0;
```

#### 455. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3860` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3885) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3860)

```diff
-       return os(ss, xs, fs, Bs), ds.cE()
+       return OF(FF, IF, KF, sF), cF.dG()
```

#### 456. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3864` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3889) · [Before (L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3864)

```diff
-       var xs = ss.PJs.VE,
+       var IF = FF.XsF.pG,
```

#### 457. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3866-L3869` → after: `L3891-L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3891-L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3891-L3894) · [Before (L3866-L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3866-L3869)

```diff
-         Bs = fs ? ss.Ww.Hw(fs[0], fs[1], fs[2]) : null;
-       if (ss.lq.DH.uw(!(Bs && Bs.Yw))) return !0;
-       var Gs = ss.PJs;
-       if (Gs.cE() && (Gs = ss.kJs), Gs.cE() && !ds && (Gs = ss.IJs), Gs.cE()) return !0;
+         sF = KF ? FF.lz.Oz(KF[0], KF[1], KF[2]) : null;
+       if (FF.Nk.sL.qz(!(sF && sF.Jz))) return !0;
+       var AF = FF.XsF;
+       if (AF.dG() && (AF = FF.dsF), AF.dG() && !cF && (AF = FF.PsF), AF.dG()) return !0;
```

#### 458. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3871-L3872` → after: `L3896-L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3896-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3896-L3897) · [Before (L3871-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3871-L3872)

```diff
-       if (!ss.Aw.includes(Ys, Xs, rs)) {
-         var Es = ss.Ww.Hw(Ys, Xs, rs);
+       if (!FF.jz.includes(uF, iF, bF)) {
+         var oF = FF.lz.Oz(uF, iF, bF);
```

#### 459. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3874` → after: `L3899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3899) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3874)

```diff
-           As(ss, ds.i, ds.j, ds.k), ds.gC(), dj("mesh")
+           XF(FF, cF.i, cF.j, cF.k), cF.pT(), Fc("mesh")
```

#### 460. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3880` → after: `L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3905) · [Before (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3880)

```diff
-       ss.IJs.remove(ds, xs, fs), ss.kJs.remove(ds, xs, fs), ss.PJs.remove(ds, xs, fs)
+       FF.PsF.remove(cF, IF, KF), FF.dsF.remove(cF, IF, KF), FF.XsF.remove(cF, IF, KF)
```

#### 461. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3884-L3890` → after: `L3909-L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3909-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3909-L3915) · [Before (L3884-L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3884-L3890)

```diff
-       if (!ds.Sw && !ds.Uy) return !1;
-       if (ss.PJs.includes(ds.i, ds.j, ds.k)) return !1;
-       if (xs) return ss.IJs.remove(ds.i, ds.j, ds.k), ss.kJs.remove(ds.i, ds.j, ds.k), ss.PJs.add(ds.i, ds.j, ds.k), !0;
-       if (ss.IJs.includes(ds.i, ds.j, ds.k)) return !1;
-       if (ss.kJs.includes(ds.i, ds.j, ds.k)) return !1;
-       var fs = 26 === ds.Iy ? ss.kJs : ss.IJs;
-       if (fs.add(ds.i, ds.j, ds.k), ss.pNs++, ss.pNs > 20) {
+       if (!cF.Xz && !cF.Bx) return !1;
+       if (FF.XsF.includes(cF.i, cF.j, cF.k)) return !1;
+       if (IF) return FF.PsF.remove(cF.i, cF.j, cF.k), FF.dsF.remove(cF.i, cF.j, cF.k), FF.XsF.add(cF.i, cF.j, cF.k), !0;
+       if (FF.PsF.includes(cF.i, cF.j, cF.k)) return !1;
+       if (FF.dsF.includes(cF.i, cF.j, cF.k)) return !1;
+       var KF = 26 === cF.vx ? FF.dsF : FF.PsF;
+       if (KF.add(cF.i, cF.j, cF.k), FF.wGF++, FF.wGF > 20) {
```

#### 462. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3892` → after: `L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3917) · [Before (L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3892)

```diff
-         ss.bNs.ENs(fs, ts, Bs, Gs, Ys), ss.pNs = 0
+         FF.ckF.HGF(KF, wF, sF, AF, uF), FF.wGF = 0
```

#### 463. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3897-L3898` → after: `L3922-L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3922-L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3922-L3923) · [Before (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3897-L3898)

```diff
-     function as(ss, ds) {
-       return ss.rw.release(ds), !1
+     function lF(FF, cF) {
+       return FF.Vz.release(cF), !1
```

#### 464. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3900-L3902` → after: `L3925-L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3925-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3925-L3927) · [Before (L3900-L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3900-L3902)

```diff
-     ps.prototype.VBs = function() {
-       for (this.zw.Xk(this.rL), this.Aw.empty(), this.oJs.empty(), this.IJs.empty(), this.kJs.empty(), this.PJs.empty(), this.TNs.clear(), this.RNs.clear(), this.SNs.clear(), this.lw = !1; !Zs(this););
-       this.ONs = 0
+     VF.prototype.uAF = function() {
+       for (this.Nz.vy(this.SB), this.jz.empty(), this.asF.empty(), this.PsF.empty(), this.dsF.empty(), this.XsF.empty(), this.ikF.clear(), this.vGF.clear(), this.FkF.clear(), this.Ez = !1; !TF(this););
+       this.NGF = 0
```

#### 465. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3914` → after: `L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3939) · [Before (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3914)

```diff
-       var Bs = ss.Ww.Hw(ds, xs, fs);
+       var sF = FF.lz.Oz(cF, IF, KF);
```

#### 466. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3916-L3917` → after: `L3941-L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3941-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3941-L3942) · [Before (L3916-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3916-L3917)

```diff
-         var Gs = Bs.YN;
-         ss.emit("chunkBeingRemoved", Bs.PK, Bs.YN, Bs.Sy), ss.lq.CE.Zqs(Bs), Bs.dispose(), ss.rw.release(Gs), dj("dispose"), hs(ss, ds, xs, fs, null)
+         var AF = sF.YQ;
+         FF.emit("chunkBeingRemoved", sF.Fz, sF.YQ, sF.WC), FF.Nk.UG.rGF(sF), sF.dispose(), FF.Vz.release(AF), Fc("dispose"), EF(FF, cF, IF, KF, null)
```

#### 467. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3919` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3944) · [Before (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3919)

```diff
-       ss.Ww.bI(ds, xs, fs), ss.rL.remove(ds, xs, fs), ss.SNs.size > 0 && ss.SNs.delete(ds + "|" + xs + "|" + fs), ss.Aw.remove(ds, xs, fs), As(ss, ds, xs, fs),
+       FF.lz.Gy(cF, IF, KF), FF.SB.remove(cF, IF, KF), FF.FkF.size > 0 && FF.FkF.delete(cF + "|" + IF + "|" + KF), FF.jz.remove(cF, IF, KF), XF(FF, cF, IF, KF),
```

#### 468. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3922` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3947) · [Before (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3922)

```diff
-             Gs = ss.TNs.get(Bs);
+             AF = FF.ikF.get(sF);
```

#### 469. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3926` → after: `L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3951) · [Before (L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3926)

```diff
-           ss.rL.VE.forEach((function(ss) {
+           FF.SB.pG.forEach((function(FF) {
```

#### 470. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3928-L3929` → after: `L3953-L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3953-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3953-L3954) · [Before (L3928-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3928-L3929)

```diff
-           })), null !== Ys ? ss.TNs.set(Bs, Ys) : ss.TNs.delete(Bs)
-         }(ss, ds, xs, fs), ss.lq.Afs()
+           })), null !== uF ? FF.ikF.set(sF, uF) : FF.ikF.delete(sF)
+         }(FF, cF, IF, KF), FF.Nk.eKF()
```

#### 471. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3933` → after: `L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3958) · [Before (L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3933)

```diff
-       return [this.cNs(ss), this.cNs(ds), this.cNs(xs)]
+       return [this.KkF(FF), this.KkF(cF), this.KkF(IF)]
```

#### 472. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3937` → after: `L3962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3962) · [Before (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3937)

```diff
-       return [this.HNs(ss), this.HNs(ds), this.HNs(xs)]
+       return [this.skF(FF), this.skF(cF), this.skF(IF)]
```

#### 473. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3941` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3966) · [Before (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3941)

```diff
-       return 0 | Math.floor(ss / this.bE)
+       return 0 | Math.floor(FF / this.PG)
```

#### 474. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3945` → after: `L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3970) · [Before (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3945)

```diff
-       var ds = this.bE,
+       var cF = this.PG,
```

#### 475. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3951` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3976) · [Before (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3951)

```diff
-       return ss >> this.vNs
+       return FF >> this.AkF
```

#### 476. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3955` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3980) · [Before (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3955)

```diff
-       return ss & this.UNs
+       return FF & this.ukF
```

#### 477. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3960` → after: `L3985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3985) · [Before (L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3960)

```diff
-       void 0 === xs && ([xs, fs, Bs] = bs(ss)), ds.Nk(((ss, ds, Gs) => ts(xs - ss, fs - ds, Bs - Gs)), Gs)
+       void 0 === IF && ([IF, KF, sF] = eF(FF)), cF.IH(((FF, cF, AF) => wF(IF - FF, KF - cF, sF - AF)), AF)
```

#### 478. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3965` → after: `L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3990) · [Before (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3965)

```diff
-       for (var Gs = !Bs || Bs && !Bs.cK, Ys = -1; Ys <= 1; Ys++)
+       for (var AF = !sF || sF && !sF.dY, uF = -1; uF <= 1; uF++)
```

#### 479. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3969` → after: `L3994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3994) · [Before (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3969)

```diff
-               var Es = ss.Ww.Hw(ds + Ys, xs + Xs, fs + rs);
+               var oF = FF.lz.Oz(cF + uF, IF + iF, KF + bF);
```

#### 480. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3971-L3973` → after: `L3996-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3996-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L3996-L3998) · [Before (L3971-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3971-L3973)

```diff
-                 Gs && (Es.Sw = !0, Es.Tw = !0, ss.lq.DH.Bw(Es)), Bs && !Bs.TK.get(Ys, Xs, rs) && (Bs.Iy++, Bs.TK.set(Ys, Xs, rs, Es));
-                 var qs = Es.TK.get(-Ys, -Xs, -rs);
-                 Bs && !qs && (Es.Iy++, Es.TK.set(-Ys, -Xs, -rs, Bs), 26 === Es.Iy && zs(ss, Es)), !Bs && qs && (Es.Iy--, Es.TK.set(-Ys, -Xs, -rs, null))
+                 AF && (oF.Xz = !0, oF.hz = !0, FF.Nk.sL.zz(oF)), sF && !sF.HY.get(uF, iF, bF) && (sF.vx++, sF.HY.set(uF, iF, bF, oF));
+                 var rF = oF.HY.get(-uF, -iF, -bF);
+                 sF && !rF && (oF.vx++, oF.HY.set(-uF, -iF, -bF, sF), 26 === oF.vx && yF(FF, oF)), !sF && rF && (oF.vx--, oF.HY.set(-uF, -iF, -bF, null))
```

#### 481. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3981` → after: `L4006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4006) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3981)

```diff
-       return ss === ds ? (ss, ds, fs) => ss * ss + ds * ds + fs * fs <= xs : ss > ds ? (ss, fs, Bs) => !(Math.abs(fs) > ds) && ss * ss + fs * fs + Bs * Bs <= xs : (ss, ds, Bs) => {
+       return FF === cF ? (FF, cF, KF) => FF * FF + cF * cF + KF * KF <= IF : FF > cF ? (FF, KF, sF) => !(Math.abs(KF) > cF) && FF * FF + KF * KF + sF * sF <= IF : (FF, cF, sF) => {
```

#### 482. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3994-L3995` → after: `L4019-L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4019-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4019-L4020) · [Before (L3994-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L3994-L3995)

```diff
-         var xs = ss.Ww.Hw(ds[0], ds[1], ds[2]);
-         xs && (Ys++, rs.push(xs.YL), xs.RK && Bs++, xs.cK && Gs++, 26 === xs.Iy && Xs++)
+         var IF = FF.lz.Oz(cF[0], cF[1], cF[2]);
+         IF && (uF++, bF.push(IF.BB), IF.aY && sF++, IF.dY && AF++, 26 === IF.vx && iF++)
```

#### 483. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4006` → after: `L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4031) · [Before (L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4006)

```diff
-     ps.prototype.yK = function(ss, ds) {
+     VF.prototype.OY = function(FF, cF) {
```

#### 484. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4008-L4011` → after: `L4033-L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4033-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4033-L4036) · [Before (L4008-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4008-L4011)

```diff
-         fs = this.TNs.get(xs);
-       return void 0 !== fs ? fs : null
-     }, ps.prototype.iE = function() {
-       console.log("World report - playerChunkLoaded: ", this.wJs), sj(this, "  known:     ", this.rL.VE, !0), sj(this, "  to request:", this.oJs.VE, 0), sj(this, "  to remove: ", this.Aw.VE, 0), sj(this, "  invalid:   ", this.zw.VE, 0), sj(this, "  creating:  ", this.mJs.VE, 0),  … [truncated]
+         KF = this.ikF.get(IF);
+       return void 0 !== KF ? KF : null
+     }, VF.prototype.MG = function() {
+       console.log("World report - playerChunkLoaded: ", this.ssF), WF(this, "  known:     ", this.SB.pG, !0), WF(this, "  to request:", this.asF.pG, 0), WF(this, "  to remove: ", this.jz.pG, 0), WF(this, "  invalid:   ", this.Nz.pG, 0), WF(this, "  creating:  ", this.qsF.pG, 0),  … [truncated]
```

#### 485. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4013` → after: `L4038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4038) · [Before (L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4013)

```diff
-     var jj = (0, Gs.i)(0, "world ticks:", 1),
+     var vF = (0, AF.m)(0, "world ticks:", 1),
```

#### 486. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4016` → after: `L4041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4041) · [Before (L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4016)

```diff
-   39843: (ss, ds, xs) => {
+   39690: (FF, cF, IF) => {
```

#### 487. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4021-L4033` → after: `L4046-L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4046-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4046-L4058) · [Before (L4021-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4021-L4033)

```diff
-     xs(36612);
-     var fs = xs(66),
-       Bs = xs(1765),
-       Gs = xs(2367),
-       Ys = xs(2421),
-       Xs = xs(16),
-       rs = xs(3847),
-       Es = xs(39850),
-       qs = xs(39857),
-       Ns = xs(36595),
-       Ks = xs(36609),
-       ws = xs(36621),
-       Ls = xs(1518);
+     IF(36405);
+     var KF = IF(83),
+       sF = IF(1710),
+       AF = IF(2300),
+       uF = IF(2361),
+       iF = IF(26),
+       bF = IF(3761),
+       oF = IF(39697),
+       rF = IF(39704),
+       GF = IF(36380),
+       kF = IF(36397),
+       QF = IF(36420),
+       YF = IF(1490);
```

#### 488. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4042` → after: `L4067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4067) · [Before (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4042)

```diff
-       } = (0, Xs.o)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Os = (0, rs.g)("gunshotOrigin"), ps = (0, fs.useRef)(null), us = (0, fs.useRef)(!1), [gs, Rs] = (0, fs.useState)(Fs);
+       } = (0, iF.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), SF = (0, bF.e)("gunshotOrigin"), VF = (0, KF.useRef)(null), tF = (0, KF.useRef)(!1), [RF, fF] = (0, KF.useState)(BF);
```

#### 489. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4046` → after: `L4071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4071) · [Before (L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4046)

```diff
-       const Ss = (0, Ys.j)("heldItemAim"),
+       const MF = (0, uF.h)("heldItemAim"),
```

#### 490. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4048` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4073) · [Before (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4048)

```diff
-         cs = (0, ws.e)(),
+         LF = (0, QF.g)(),
```

#### 491. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4052` → after: `L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4077) · [Before (L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4052)

```diff
-       (0, fs.useEffect)((() => (0, qs.f)("crosshairAccuracy", es)), []), (0, Bs.e)("mouseState", (ss => {
+       (0, KF.useEffect)((() => (0, rF.e)("crosshairAccuracy", pF)), []), (0, sF.e)("mouseState", (FF => {
```

#### 492. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4056` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4081) · [Before (L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4056)

```diff
-         us.current = ds, ps.current && (ps.current.style.transform = (0, Ks.d)(ds, Hs.current.growOnClick)), "shapes" === Hs.current.style && Us(ds)
+         tF.current = cF, VF.current && (VF.current.style.transform = (0, kF.i)(cF, CF.current.growOnClick)), "shapes" === CF.current.style && aF(cF)
```

#### 493. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4059` → after: `L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4084) · [Before (L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4059)

```diff
-       return (null !== (ss = (0, Es.b)(is, Vs)) && void 0 !== ss ? ss : (0, Es.i)(Ss, gs > 1, Ts, Os)) ? "movement" === Gs || "cursor" === Gs ? null : (0, Ls.jsxs)(Ls.Fragment, {
+       return (null !== (FF = (0, oF.e)(JF, zF)) && void 0 !== FF ? FF : (0, oF.g)(MF, RF > 1, qF, SF)) ? "movement" === AF || "cursor" === AF ? null : (0, YF.jsxs)(YF.Fragment, {
```

#### 494. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4061` → after: `L4086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4086) · [Before (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4061)

```diff
-           custom: cs.forGuns && "shapes" === cs.style ? cs : null,
+           custom: LF.forGuns && "shapes" === LF.style ? LF : null,
```

#### 495. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4063` → after: `L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4088) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4063)

```diff
-         }), !Ws && (0, Ls.jsx)(Ks.c, {
+         }), !DF && (0, YF.jsx)(kF.e, {
```

#### 496. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4067` → after: `L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4092) · [Before (L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4067)

```diff
-           pressed: "shapes" === cs.style ? vs : us.current
+           pressed: "shapes" === LF.style ? xF : tF.current
```

#### 497. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4104-L4105` → after: `L4129-L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4129-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4129-L4130) · [Before (L4104-L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4104-L4105)

```diff
-         const ds = `${(0,Es.f)(ss)}vh`;
-         is[0].current.style.transform = `translateX(calc(0px - ${ds}))`, is[1].current.style.transform = `translateX(calc(0px + ${ds}))`, is[2].current.style.transform = `translateY(calc(0px - ${ds}))`, is[3].current.style.transform = `translateY(calc(0px + ${ds}))`
+         const cF = `${(0,oF.f)(FF)}vh`;
+         JF[0].current.style.transform = `translateX(calc(0px - ${cF}))`, JF[1].current.style.transform = `translateX(calc(0px + ${cF}))`, JF[2].current.style.transform = `translateY(calc(0px - ${cF}))`, JF[3].current.style.transform = `translateY(calc(0px + ${cF}))`
```

#### 498. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4107` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4132) · [Before (L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4107)

```diff
-       Os.current && (Os.current.style.filter = `blur(${Math.round(ss/10)}px)`)
+       SF.current && (SF.current.style.filter = `blur(${Math.round(FF/10)}px)`)
```

#### 499. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4115` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4140) · [Before (L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4115)

```diff
-       const Gs = (0, Bs.f)("aimingOverlay", "none"),
+       const AF = (0, sF.g)("aimingOverlay", "none"),
```

#### 500. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4144` → after: `L4169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4169) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4144)

```diff
-           children: [ds && (0, Ls.jsx)(Ks.c, {
+           children: [cF && (0, YF.jsx)(kF.e, {
```

#### 501. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4191` → after: `L4216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4216) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4191)

```diff
-   36609: (ss, ds, xs) => {
+   36397: (FF, cF, IF) => {
```

#### 502. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4193-L4194` → after: `L4218-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4218-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4218-L4219) · [Before (L4193-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4193-L4194)

```diff
-       c: () => Vs,
-       d: () => Ls
+       e: () => zF,
+       i: () => YF
```

#### 503. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4196-L4197` → after: `L4221-L4222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4221-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4221-L4222) · [Before (L4196-L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4196-L4197)

```diff
-     xs(36612);
-     var fs = xs(1311),
+     IF(36405);
+     var KF = IF(1294),
```

#### 504. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4199-L4200` → after: `L4224-L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4224-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4224-L4225) · [Before (L4199-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4199-L4200)

```diff
-       Gs = xs(66),
-       Ys = xs(36600);
+       AF = IF(83),
+       uF = IF(36388);
```

#### 505. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4278` → after: `L4303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4303) · [Before (L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4278)

```diff
-         outlines: rs > 0 ? ws : [],
+         outlines: bF > 0 ? QF : [],
```

#### 506. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4302` → after: `L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4327) · [Before (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4302)

```diff
-     var Ks = xs(1518);
+     var kF = IF(1490);
```

#### 507. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4306` → after: `L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4331) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4306)

```diff
-       return ss && ds ? `scale(${ws})` : "scale(1)"
+       return FF && cF ? `scale(${QF})` : "scale(1)"
```

#### 508. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4320` → after: `L4345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4345) · [Before (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4320)

```diff
-       if (ss.color !== Ys.e.color && (xs.color = (0, Ys.i)(ss.color)), ss.opacity !== Ys.e.opacity && (xs.opacity = ss.opacity / 100), ss.outline !== Ys.e.outline || ss.outlineColor !== Ys.e.outlineColor) {
+       if (FF.color !== uF.f.color && (IF.color = (0, uF.l)(FF.color)), FF.opacity !== uF.f.opacity && (IF.opacity = FF.opacity / 100), FF.outline !== uF.f.outline || FF.outlineColor !== uF.f.outlineColor) {
```

#### 509. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4322-L4323` → after: `L4347-L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4347-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4347-L4348) · [Before (L4322-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4322-L4323)

```diff
-           fs = (0, Ys.i)(ss.outlineColor);
-         xs.textShadow = ds > 0 ? `-${ds}px 0 ${fs}, 0 ${ds}px ${fs}, ${ds}px 0 ${fs}, 0 -${ds}px ${fs}` : "none"
+           KF = (0, uF.l)(FF.outlineColor);
+         IF.textShadow = cF > 0 ? `-${cF}px 0 ${KF}, 0 ${cF}px ${KF}, ${cF}px 0 ${KF}, 0 -${cF}px ${KF}` : "none"
```

#### 510. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4325` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4350) · [Before (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4325)

```diff
-       if (ss.size !== Ys.e.size) {
+       if (FF.size !== uF.f.size) {
```

#### 511. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4327` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4352) · [Before (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4327)

```diff
-         xs.fontSize = ds ? `calc(max(1.3rem, 18px) * ${fs})` : `calc(1.3rem * ${fs})`, xs.marginTop = `-${Fs}em`, xs.transformOrigin = `50% calc(50% + ${Fs}em)`
+         IF.fontSize = cF ? `calc(max(1.3rem, 18px) * ${KF})` : `calc(1.3rem * ${KF})`, IF.marginTop = `-${BF}em`, IF.transformOrigin = `50% calc(50% + ${BF}em)`
```

#### 512. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4377` → after: `L4402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4402) · [Before (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4377)

```diff
-         background: ss.filled ? xs : void 0
+         background: FF.filled ? IF : void 0
```

#### 513. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4432` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4457) · [Before (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4432)

```diff
-               xs((ds => ds.dpr === fs && ds.box.left === ss.left && ds.box.top === ss.top && ds.box.width === ss.width && ds.box.height === ss.height ? ds : {
+               IF((cF => cF.dpr === KF && cF.box.left === FF.left && cF.box.top === FF.top && cF.box.width === FF.width && cF.box.height === FF.height ? cF : {
```

#### 514. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4451` → after: `L4476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4476) · [Before (L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4451)

```diff
-       const is = rs(ds, Vs, Xs && ds.growOnClick ? ws : 1),
+       const JF = bF(cF, zF, iF && cF.growOnClick ? QF : 1),
```

#### 515. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4460-L4461` → after: `L4485-L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4485-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4485-L4486) · [Before (L4460-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4460-L4461)

```diff
-         ps = (0, Ys.i)(ds.color),
-         es = (0, Ys.i)(ds.outlineColor),
+         VF = (0, uF.l)(cF.color),
+         pF = (0, uF.l)(cF.outlineColor),
```

#### 516. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4479` → after: `L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4504) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4479)

```diff
-       const Ws = null !== Es && void 0 !== Es ? Es : bs.current;
+       const DF = null !== oF && void 0 !== oF ? oF : eF.current;
```

#### 517. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4503` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4528) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4503)

```diff
-             }, `o${ds}`))), is.ring && (0, Ks.jsx)("div", {
+             }, `o${cF}`))), JF.ring && (0, kF.jsx)("div", {
```

#### 518. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4510` → after: `L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4535) · [Before (L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4510)

```diff
-             }, `f${ds}`)))]
+             }, `f${cF}`)))]
```

#### 519. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4516` → after: `L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4541) · [Before (L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4516)

```diff
-   36615: (ss, ds, xs) => {
+   36412: (FF, cF, IF) => {
```

#### 520. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4518` → after: `L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4543) · [Before (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4518)

```diff
-       e: () => qs,
+       d: () => rF,
```

#### 521. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4520` → after: `L4545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4545) · [Before (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4520)

```diff
-       j: () => Vs
+       h: () => zF
```

#### 522. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4522` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4547) · [Before (L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4522)

```diff
-     var fs = xs(36600);
+     var KF = IF(36388);
```

#### 523. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4559` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4584) · [Before (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4559)

```diff
-         const ds = (0, fs.h)(Bs, ss[Bs]);
+         const cF = (0, KF.j)(sF, FF[sF]);
```

#### 524. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4566-L4567` → after: `L4591-L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4591-L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4591-L4592) · [Before (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4566-L4567)

```diff
-         } = fs.b[Bs];
-         xs.push(Math.round(((0, fs.h)(Bs, ss[Bs]) - ds) / Gs))
+         } = KF.e[sF];
+         IF.push(Math.round(((0, KF.j)(sF, FF[sF]) - cF) / AF))
```

#### 525. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4579` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4604) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4579)

```diff
-       for (const ds of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Es}})`, "gi"))) {
+       for (const cF of FF.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${oF}})`, "gi"))) {
```

#### 526. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4590` → after: `L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4615) · [Before (L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4590)

```diff
-           ...fs.e,
+           ...KF.f,
```

#### 527. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4602-L4603` → after: `L4627-L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4627-L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4627-L4628) · [Before (L4602-L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4602-L4603)

```diff
-         } = fs.b[Gs];
-         xs[Gs] = (0, fs.h)(Gs, ds + ss[Bs] * Ys), Bs++
+         } = KF.e[AF];
+         IF[AF] = (0, KF.j)(AF, cF + FF[sF] * uF), sF++
```

#### 528. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4608` → after: `L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4633) · [Before (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4608)

```diff
-   36600: (ss, ds, xs) => {
+   36388: (FF, cF, IF) => {
```

#### 529. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4612-L4615` → after: `L4636-L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4636-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4636-L4640) · [Before (L4612-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4612-L4615)

```diff
-       h: () => Gs,
-       i: () => Es,
-       k: () => rs,
-       o: () => qs,
+       f: () => sF,
+       j: () => AF,
+       l: () => oF,
+       m: () => bF,
+       n: () => rF,
```

#### 530. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4617` → after: `L4642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4642) · [Before (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4617)

```diff
-       t: () => Ys
+       s: () => uF
```

#### 531. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4705` → after: `L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4730) · [Before (L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4705)

```diff
-       const rs = (null !== (xs = String(Xs).split(".")[1]) && void 0 !== xs ? xs : "").length,
+       const bF = (null !== (IF = String(iF).split(".")[1]) && void 0 !== IF ? IF : "").length,
```

#### 532. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4728` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4753) · [Before (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4728)

```diff
-       return `#${ss.toString(16).padStart(6,"0")}`
+       return `#${FF.toString(16).padStart(6,"0")}`
```

#### 533. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4736` → after: `L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4761) · [Before (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4736)

```diff
-   36621: (ss, ds, xs) => {
+   36420: (FF, cF, IF) => {
```

#### 534. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4738-L4739` → after: `L4763-L4764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4763-L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4763-L4764) · [Before (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4738-L4739)

```diff
-       d: () => Ns,
-       e: () => Ks
+       c: () => GF,
+       g: () => kF
```

#### 535. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4741-L4744` → after: `L4766-L4769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4766-L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4766-L4769) · [Before (L4741-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4741-L4744)

```diff
-     var fs = xs(66),
-       Bs = xs(31),
-       Gs = xs(36615),
-       Ys = xs(36600);
+     var KF = IF(83),
+       sF = IF(49),
+       AF = IF(36412),
+       uF = IF(36388);
```

#### 536. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4752-L4753` → after: `L4777-L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4777-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4777-L4778) · [Before (L4752-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4752-L4753)

```diff
-         const ds = Bs.i.getItem(Xs);
-         rs = null !== (ss = "string" === typeof ds ? (0, Gs.g)(ds) : null) && void 0 !== ss ? ss : Ys.e
+         const cF = sF.g.getItem(iF);
+         bF = null !== (FF = "string" === typeof cF ? (0, AF.g)(cF) : null) && void 0 !== FF ? FF : uF.f
```

#### 537. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4759` → after: `L4784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4784) · [Before (L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4759)

```diff
-       rs = ss, (0, Ys.k)(ss) ? Bs.i.removeItem(Xs) : Bs.i.setItem(Xs, (0, Gs.j)(ss));
+       bF = FF, (0, uF.m)(FF) ? sF.g.removeItem(iF) : sF.g.setItem(iF, (0, AF.h)(FF));
```

#### 538. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4776` → after: `L4801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4801) · [Before (L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4776)

```diff
-   41298: (ss, ds, xs) => {
+   41029: (FF, cF, IF) => {
```

#### 539. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4778-L4781` → after: `L4803-L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4803-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4803-L4807) · [Before (L4778-L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4778-L4781)

```diff
-       c: () => Ks,
-       g: () => fs,
-       i: () => qs,
-       m: () => Bs,
+       b: () => kF,
+       f: () => KF,
+       h: () => rF,
+       k: () => sF,
+       l: () => uF,
```

#### 540. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4784-L4786` → after: `L4810-L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4810-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4810-L4811) · [Before (L4784-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4784-L4786)

```diff
-       q: () => rs,
-       r: () => Es,
-       u: () => Gs
+       s: () => oF,
+       v: () => AF
```

#### 541. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4819` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4844) · [Before (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4819)

```diff
-   6438: (ss, ds, xs) => {
+   40278: (FF, cF, IF) => {
```

#### 542. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4821` → after: `L4846-L4870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4846-L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4846-L4870) · [Before (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4821)

```diff
-       d: () => qs
+       c: () => AF,
+       d: () => oF,
+       e: () => bF,
+       g: () => uF
+     });
+     var KF = IF(147);
+     const sF = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2 … [truncated]
+       AF = "PetRoot";
+     let uF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       iF = sF;
+     new Map, new Map, new Map;
+ 
+     function bF(FF) {
+       var cF;
+       return null !== (cF = (0, KF.d)(uF, FF)) && void 0 !== cF ? cF : null
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 543. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4823-L4826` → after: `L4872-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4872-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4872-L4875) · [Before (L4823-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4823-L4826)

```diff
-     var fs = xs(16),
-       Bs = xs(19),
-       Gs = xs(1530),
-       Ys = xs(4348);
+     var KF = IF(26),
+       sF = IF(34),
+       AF = IF(1496),
+       uF = IF(4290);
```

#### 544. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4831` → after: `L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4880) · [Before (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4831)

```diff
-       return "visible" === document.visibilityState && "inGame" === fs.c.get("gameState") && (0, Gs.u)()
+       return "visible" === document.visibilityState && "inGame" === KF.c.get("gameState") && (0, AF.v)()
```

#### 545. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4835` → after: `L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4884) · [Before (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4835)

```diff
-       (0, Ys.q)() || function(ss, ds, xs) {
+       (0, uF.r)() || function(FF, cF, IF) {
```

#### 546. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4842` → after: `L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4891) · [Before (L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4842)

```diff
-           ss(`saved for the player after ${Xs/1e3} s of play`), (0, Ys.C)(), Bs.k.EE("chat", {
+           FF(`saved for the player after ${iF/1e3} s of play`), (0, uF.D)(), sF.k.YG("chat", {
```

#### 547. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4854` → after: `L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4903) · [Before (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4854)

```diff
-   36487: (ss, ds, xs) => {
+   36263: (FF, cF, IF) => {
```

#### 548. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4863-L4864` → after: `L4912-L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4912-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4912-L4913) · [Before (L4863-L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4863-L4864)

```diff
-       c: () => Bs,
-       f: () => fs
+       e: () => sF,
+       i: () => KF
```

#### 549. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4867` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4916) · [Before (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4867)

```diff
-   41192: (ss, ds, xs) => {
+   40925: (FF, cF, IF) => {
```

#### 550. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4869` → after: `L4918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4918) · [Before (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4869)

```diff
-       c: () => Es,
+       e: () => oF,
```

#### 551. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4871-L4873` → after: `L4920-L4922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4920-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4920-L4922) · [Before (L4871-L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4871-L4873)

```diff
-       h: () => us,
-       l: () => ps,
-       n: () => Os
+       k: () => tF,
+       m: () => VF,
+       p: () => SF
```

#### 552. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4875-L4877` → after: `L4924-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4924-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4924-L4926) · [Before (L4875-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4875-L4877)

```diff
-     var fs = xs(6438),
-       Bs = xs(36487),
-       Gs = xs(4348);
+     var KF = IF(6345),
+       sF = IF(36263),
+       AF = IF(4290);
```

#### 553. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4887` → after: `L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4936) · [Before (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4887)

```diff
-       return `${ss},${ds},${xs}`
+       return `${FF},${cF},${IF}`
```

#### 554. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4895` → after: `L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4944) · [Before (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4895)

```diff
-         const fs = null !== (xs = this.pending.get(ss)) && void 0 !== xs ? xs : [];
+         const KF = null !== (IF = this.pending.get(FF)) && void 0 !== IF ? IF : [];
```

#### 555. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4913` → after: `L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4962) · [Before (L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4913)

```diff
-         for (const rs of null !== (Xs = this.pending.get(ss)) && void 0 !== Xs ? Xs : []) {
+         for (const bF of null !== (iF = this.pending.get(FF)) && void 0 !== iF ? iF : []) {
```

#### 556. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4927` → after: `L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L4976) · [Before (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4927)

```diff
-         for (const Bs of null !== (fs = this.pending.get(ss)) && void 0 !== fs ? fs : []) {
+         for (const sF of null !== (KF = this.pending.get(FF)) && void 0 !== KF ? KF : []) {
```

#### 557. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4967` → after: `L5016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5016) · [Before (L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4967)

```diff
-         if (this.edits[this.nextEdit] = Bs, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Bs.totalMs), this.iE(1), Bs.totalMs < 100 || ++this.outliers > 5) return;
+         if (this.edits[this.nextEdit] = sF, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(sF.totalMs), this.MG(1), sF.totalMs < 100 || ++this.outliers > 5) return;
```

#### 558. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4969` → after: `L5018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5018) · [Before (L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4969)

```diff
-         (0, Gs.k)("remesh", `slow edit (${ss}) shown in ${Ys(Bs.totalMs)} ms: slot ${Ys(Bs.slotMs)}, worker ${Ys(Bs.workerMs)} (${Bs.ahead} ahead, ${Bs.inFlight}/${Bs.capacity} in flight; job ${Ys(Bs.jobMs)}), apply ${Ys(Bs.applyMs)}`)
+         (0, AF.i)("remesh", `slow edit (${FF}) shown in ${uF(sF.totalMs)} ms: slot ${uF(sF.slotMs)}, worker ${uF(sF.workerMs)} (${sF.ahead} ahead, ${sF.inFlight}/${sF.capacity} in flight; job ${uF(sF.jobMs)}), apply ${uF(sF.applyMs)}`)
```

#### 559. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4975` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5024) · [Before (L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4975)

```diff
-           this.gaveUp += fs.length - ds.length, this.iE(fs.length - ds.length), ds.length > 0 ? this.pending.set(xs, ds) : this.pending.delete(xs)
+           this.gaveUp += KF.length - cF.length, this.MG(KF.length - cF.length), cF.length > 0 ? this.pending.set(IF, cF) : this.pending.delete(IF)
```

#### 560. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4982` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5031) · [Before (L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4982)

```diff
-           (0, Gs.k)("remesh", `${Math.round(this.frames/ds)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Bs.f)(ss,.5))} max ${Math.round((0,Bs … [truncated]
+           (0, AF.i)("remesh", `${Math.round(this.frames/cF)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,sF.i)(FF,.5))} max ${Math.round((0,sF … [truncated]
```

#### 561. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4989` → after: `L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5038) · [Before (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L4989)

```diff
-           return `${ss}: p50 ${Math.round((0,Bs.f)(ds,.5))} p90 ${Math.round((0,Bs.f)(ds,.9))} max ${Math.round((0,Bs.f)(ds,1))}`
+           return `${FF}: p50 ${Math.round((0,sF.i)(cF,.5))} p90 ${Math.round((0,sF.i)(cF,.9))} max ${Math.round((0,sF.i)(cF,1))}`
```

#### 562. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5000` → after: `L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5049) · [Before (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5000)

```diff
-         this.log = ss, this.lq = ds
+         this.log = FF, this.Nk = cF
```

#### 563. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5003-L5004` → after: `L5052-L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5052-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5052-L5053) · [Before (L5003-L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5003-L5004)

```diff
-         const [fs, Bs, Gs] = this.lq.mE.YGs(ss, ds, xs), Ys = this.lq.mE.Ww.Hw(fs, Bs, Gs);
-         Ys && Ys.Sw && this.log.edit(qs(fs, Bs, Gs), performance.now())
+         const [KF, sF, AF] = this.Nk.NG.IuF(FF, cF, IF), uF = this.Nk.NG.lz.Oz(KF, sF, AF);
+         uF && uF.Xz && this.log.edit(rF(KF, sF, AF), performance.now())
```

#### 564. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5032` → after: `L5081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5081) · [Before (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5032)

```diff
-       return ws = ss, (0, Gs.h)("remesh", (() => ss.dump())), (0, Gs.d)("remeshStats", (() => {
+       return QF = FF, (0, AF.f)("remesh", (() => FF.dump())), (0, AF.c)("remeshStats", (() => {
```

#### 565. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5034-L5035` → after: `L5083-L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5083-L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5083-L5084) · [Before (L5034-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5034-L5035)

```diff
-       })), Vs || (Vs = !0, (0, fs.d)((ss => {
-         (0, Gs.k)("remesh", ss)
+       })), zF || (zF = !0, (0, KF.e)((FF => {
+         (0, AF.i)("remesh", FF)
```

#### 566. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5041` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5090) · [Before (L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5041)

```diff
-       Fs = new Ks(ds, ss), ss.DH.meshProbe = Fs, ss.on("beforeRender", (() => {
+       BF = new kF(cF, FF), FF.sL.meshProbe = BF, FF.on("beforeRender", (() => {
```

#### 567. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5051` → after: `L5100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5100) · [Before (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5051)

```diff
-   41445: (ss, ds, xs) => {
+   41183: (FF, cF, IF) => {
```

#### 568. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5053` → after: `L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5102) · [Before (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5053)

```diff
-       c: () => qs
+       b: () => rF
```

#### 569. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5055-L5061` → after: `L5104-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5104-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5104-L5110) · [Before (L5055-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5055-L5061)

```diff
-     var fs = xs(41449),
-       Bs = xs(41248),
-       Gs = xs(2793),
-       Ys = xs(2912),
-       Xs = xs(39486),
-       rs = xs(2807),
-       Es = xs(41440);
+     var KF = IF(41192),
+       sF = IF(40988),
+       AF = IF(2694),
+       uF = IF(2811),
+       iF = IF(39339),
+       bF = IF(2707),
+       oF = IF(41174);
```

#### 570. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5068-L5071` → after: `L5117-L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5117-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5117-L5120) · [Before (L5068-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5068-L5071)

```diff
-         (0, Gs.sendColyMessage)(Ys.ik, {
-           XE: ds,
-           rE: xs,
-           uB: ss
+         (0, AF.sendColyMessage)(uF.bk, {
+           oG: cF,
+           rG: IF,
+           Gu: FF
```

#### 571. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5075` → after: `L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5124) · [Before (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5075)

```diff
-         (Bs || qs) && Xs.b.play("equip_leather1", 1).rate(.9 + .3 * Math.random())
+         (sF || rF) && iF.c.play("equip_leather1", 1).rate(.9 + .3 * Math.random())
```

#### 572. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5079-L5080` → after: `L5128-L5129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5128-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5128-L5129) · [Before (L5079-L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5079-L5080)

```diff
-       if (fs && !(0, rs.e)().uH.sBs(ss.lq.I5).isAlive) return !1;
-       if (ds >= ss.playerInventory.numSlots && !ss.pd && !ss.inCreative) return !1;
+       if (KF && !(0, bF.h)().dD.hsF(FF.Nk.lN).isAlive) return !1;
+       if (cF >= FF.playerInventory.numSlots && !FF.uc && !FF.inCreative) return !1;
```

#### 573. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5082` → after: `L5131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5131) · [Before (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5082)

```diff
-       if (null !== Xs && void 0 !== Xs && Xs.amount && Xs.amount <= 0) return console.error(new Error(`Found item ${Xs.name} with non-positive amount ${Xs.amount}`).stack), !1;
+       if (null !== iF && void 0 !== iF && iF.amount && iF.amount <= 0) return console.error(new Error(`Found item ${iF.name} with non-positive amount ${iF.amount}`).stack), !1;
```

#### 574. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5084` → after: `L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5133) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5084)

```diff
-       if (ds < ss.playerInventory.numSlots ? qs = ss.playerInventory.removeItem(ds, xs) : ss.pd ? qs = ss.pd.removeItem(ds - ss.playerInventory.numSlots, xs) : (console.assert(ss.inCreative, "Must be in creative to get here"), qs = !0), !qs) return !1;
+       if (cF < FF.playerInventory.numSlots ? rF = FF.playerInventory.removeItem(cF, IF) : FF.uc ? rF = FF.uc.removeItem(cF - FF.playerInventory.numSlots, IF) : (console.assert(FF.inCreative, "Must be in creative to get here"), rF = !0), !rF) return !1;
```

#### 575. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5089-L5096` → after: `L5138-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5138-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5138-L5145) · [Before (L5089-L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5089-L5096)

```diff
-           lq: fs
-         } = ss, Es = null !== (Ks = fs.sJs) && void 0 !== Ks ? Ks : fs.camera.Gds(), qs = [Es[0], Es[1], Es[2]];
-         (0, Gs.sendColyMessage)(Ys.vh, {
-           AY: ds,
-           zY: Xs.typeObj.id,
-           aY: xs,
-           uB: Ns,
-           lY: qs
+           Nk: KF
+         } = FF, oF = null !== (kF = KF.UKF) && void 0 !== kF ? kF : KF.camera.ccF(), rF = [oF[0], oF[1], oF[2]];
+         (0, AF.sendColyMessage)(uF.qh, {
+           bu: cF,
+           ou: iF.typeObj.id,
+           ru: IF,
+           Gu: GF,
+           ku: rF
```

#### 576. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5099-L5107` → after: `L5148-L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5148-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5148-L5156) · [Before (L5099-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5099-L5107)

```diff
-           Ls = (0, Bs.f)(qs);
-         Ls && ws.getClientPredictedOption(fs.I5, "predictDroppedItems") && ws.client.itemDropPrediction.predictPlayerDrop(Ns, Xs.typeObj.id, xs, Xs.attributes, ws.getLifeformEyePos(fs.I5, !1), Ls), ss.lq.uH.vJs(ss.lq.I5).setArmsAreSwinging();
-         const Vs = (0, rs.e)().uH.dBs(ss.lq.I5);
-         Vs.hasSwingAnimation() && Vs.trySwingBlock(Date.now()), (0, rs.d)().client.triggerGameCallback("onPlayerDropItem", ss.lq.I5, Xs.name, xs, ds)
-       } else(0, Gs.sendColyMessage)(Ys.Ej, {
-         ZB: ds,
-         CB: Xs.typeObj.id,
-         AB: xs,
-         uB: Ns
+           YF = (0, sF.k)(rF);
+         YF && QF.getClientPredictedOption(KF.lN, "predictDroppedItems") && QF.client.itemDropPrediction.predictPlayerDrop(GF, iF.typeObj.id, IF, iF.attributes, QF.getLifeformEyePos(KF.lN, !1), YF), FF.Nk.dD.tsF(FF.Nk.lN).setArmsAreSwinging();
+         const zF = (0, bF.h)().dD.nsF(FF.Nk.lN);
+         zF.hasSwingAnimation() && zF.trySwingBlock(Date.now()), (0, bF.d)().client.triggerGameCallback("onPlayerDropItem", FF.Nk.lN, iF.name, IF, cF)
+       } else(0, AF.sendColyMessage)(uF.tj, {
+         bi: cF,
+         oi: iF.typeObj.id,
+         ri: IF,
+         Gu: GF
```

#### 577. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5115-L5119` → after: `L5164-L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5164-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5164-L5168) · [Before (L5115-L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5115-L5119)

```diff
-         (0, Gs.sendColyMessage)(Ys.ui, {
-           zX: ds,
-           aX: xs,
-           lX: fs,
-           uB: ss
+         (0, AF.sendColyMessage)(uF.qi, {
+           Qb: cF,
+           Yb: IF,
+           zb: KF,
+           Gu: FF
```

#### 578. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5130-L5135` → after: `L5179-L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5179-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5179-L5184) · [Before (L5130-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5130-L5135)

```diff
-         (0, Gs.sendColyMessage)(Ys.vi, {
-           Xr: ds,
-           rr: xs,
-           Er: fs,
-           qr: qs,
-           uB: ss
+         (0, AF.sendColyMessage)(uF.ri, {
+           Ei: cF,
+           gi: IF,
+           Wi: KF,
+           Fb: rF,
+           Gu: FF
```

#### 579. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5141` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5190) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5141)

```diff
-   41102: (ss, ds, xs) => {
+   40846: (FF, cF, IF) => {
```

#### 580. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5149-L5151` → after: `L5200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5200) · [Before (L5149-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5149-L5151)

```diff
-       p: () => ws,
-       q: () => Ks,
-       r: () => Ns
+       q: () => GF
```

#### 581. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5153-L5154` → after: `L5202-L5203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5202-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5202-L5203) · [Before (L5153-L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5153-L5154)

```diff
-     var fs = xs(744),
-       Bs = xs(40387);
+     var KF = IF(741),
+       sF = IF(40175);
```

#### 582. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5169` → after: `L5218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5218) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5169)

```diff
-       return new Bs.b(ss / 255, ds / 255, xs / 255, fs)
+       return new sF.c(FF / 255, cF / 255, IF / 255, KF)
```

#### 583. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5181` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5230) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5181)

```diff
-       if ((0, fs.P)(ds.Os) || (ss.direction1._x = ds.Os[0], ss.direction1._y = ds.Os[1], ss.direction1._z = ds.Os[2]), (0, fs.P)(ds.ps) || (ss.direction2._x = ds.ps[0], ss.direction2._y = ds.ps[1], ss.direction2._z = ds.ps[2]), (0, fs.P)(ds.gs) || (ss.minSize = ds.gs), (0, fs.P)( … [truncated]
+       if ((0, KF.y)(cF.dA) || (FF.direction1._x = cF.dA[0], FF.direction1._y = cF.dA[1], FF.direction1._z = cF.dA[2]), (0, KF.y)(cF.XA) || (FF.direction2._x = cF.XA[0], FF.direction2._y = cF.XA[1], FF.direction2._z = cF.XA[2]), (0, KF.y)(cF.yA) || (FF.minSize = cF.yA), (0, KF.y)( … [truncated]
```

#### 584. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5183-L5184` → after: `L5232-L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5232-L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5232-L5233) · [Before (L5183-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5183-L5184)

```diff
-         const fs = ds.Ss,
-           Bs = null !== (xs = ss.getColorGradients()) && void 0 !== xs ? xs : [];
+         const KF = cF.OA,
+           sF = null !== (IF = FF.getColorGradients()) && void 0 !== IF ? IF : [];
```

#### 585. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5192` → after: `L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5241) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5192)

```diff
-       if (!(0, fs.P)(ds.Rs)) {
+       if (!(0, KF.y)(cF.HA)) {
```

#### 586. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5194` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5243) · [Before (L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5194)

```diff
-         ds.Rs && !xs ? ss.start() : !ds.Rs && xs && ss.stop()
+         cF.HA && !IF ? FF.start() : !cF.HA && IF && FF.stop()
```

#### 587. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5199` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5248) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5199)

```diff
-       const xs = ss.fN;
+       const IF = FF.rQ;
```

#### 588. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5212` → after: `L5261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5261) · [Before (L5212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5212)

```diff
-   41282: (ss, ds, xs) => {
+   41018: (FF, cF, IF) => {
```

#### 589. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5214` → after: `L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5263) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5214)

```diff
-       c: () => Ks
+       b: () => kF
```

#### 590. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5216-L5218` → after: `L5265-L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5265-L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5265-L5267) · [Before (L5216-L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5216-L5218)

```diff
-     var fs = xs(41045),
-       Bs = xs(744),
-       Gs = xs(467),
+     var KF = IF(40796),
+       sF = IF(741),
+       AF = IF(462),
```

#### 591. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5220-L5223` → after: `L5269-L5272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5269-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5269-L5272) · [Before (L5220-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5220-L5223)

```diff
-       Xs = xs(40546),
-       rs = xs(2793),
-       Es = xs(41285),
-       qs = xs(2807);
+       iF = IF(40360),
+       bF = IF(2694),
+       oF = IF(41020),
+       rF = IF(2707);
```

#### 592. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5226` → after: `L5275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5275) · [Before (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5226)

```diff
-       return `${ss}|${ds}|${xs}`
+       return `${FF}|${cF}|${IF}`
```

#### 593. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5230` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5279) · [Before (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5230)

```diff
-         this.gj = new Map
+         this.hF = new Map
```

#### 594. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5238-L5239` → after: `L5287-L5288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5287-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5287-L5288) · [Before (L5238-L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5238-L5239)

```diff
-         if (0 === this.gj.size) return !1;
-         const fs = this.gj.get(Ns(ss, ds, xs));
+         if (0 === this.hF.size) return !1;
+         const KF = this.hF.get(GF(FF, cF, IF));
```

#### 595. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5246` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5295) · [Before (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5246)

```diff
-           of this.gj.values()) ss(ds[0], ds[1], ds[2])
+           of this.hF.values()) FF(cF[0], cF[1], cF[2])
```

#### 596. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5253` → after: `L5302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5302) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5253)

```diff
-         0 !== this.gj.size && !1 === (null === (fs = this.gj.get(Ns(ss, ds, xs))) || void 0 === fs ? void 0 : fs.confirmed) && this.remove(ss, ds, xs)
+         0 !== this.hF.size && !1 === (null === (KF = this.hF.get(GF(FF, cF, IF))) || void 0 === KF ? void 0 : KF.confirmed) && this.remove(FF, cF, IF)
```

#### 597. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5257-L5258` → after: `L5306-L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5306-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5306-L5307) · [Before (L5257-L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5257-L5258)

```diff
-           gj: ds,
-           Wj: xs
+           hF: cF,
+           NF: IF
```

#### 598. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5262-L5265` → after: `L5311-L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5311-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5311-L5314) · [Before (L5262-L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5262-L5265)

```diff
-             ej: fs,
-             Rj: Bs,
-             Sj: Gs,
-             bj: Ys
+             mF: KF,
+             nF: sF,
+             ZF: AF,
+             jF: uF
```

#### 599. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5270` → after: `L5319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5319) · [Before (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5270)

```diff
-         if (0 === this.gj.size) return;
+         if (0 === this.hF.size) return;
```

#### 600. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5272-L5273` → after: `L5321-L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5321-L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5321-L5322) · [Before (L5272-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5272-L5273)

```diff
-           Bs = this.gj.get(fs);
-         Bs && (this.gj.delete(fs), (0, qs.e)().uH.deleteEntity(Bs.eId))
+           sF = this.hF.get(KF);
+         sF && (this.hF.delete(KF), (0, rF.h)().dD.deleteEntity(sF.eId))
```

#### 601. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5276-L5277` → after: `L5325-L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5325-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5325-L5326) · [Before (L5276-L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5276-L5277)

```diff
-         if (0 === this.gj.size) return;
-         const fs = this.gj.get(Ns(ss, ds, xs));
+         if (0 === this.hF.size) return;
+         const KF = this.hF.get(GF(FF, cF, IF));
```

#### 602. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5281-L5283` → after: `L5330-L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5330-L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5330-L5332) · [Before (L5281-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5281-L5283)

```diff
-         if (0 !== this.gj.size)
-           for (const fs of [...this.gj.values()]) {
-             const [Gs, Ys, Xs] = (0, Bs.gb)(fs.pos);
+         if (0 !== this.hF.size)
+           for (const KF of [...this.hF.values()]) {
+             const [AF, uF, iF] = (0, sF.L)(KF.pos);
```

#### 603. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5288-L5289` → after: `L5337-L5338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5337-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5337-L5338) · [Before (L5288-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5288-L5289)

```diff
-         if (0 !== this.gj.size)
-           for (const ds of [...this.gj.values()]) null === ds.disposeAt ? ss > ds.landsAtMs + 500 && (console.warn(`Growing block at ${ds.pos.join(",")} never finished, removing its visual`), this.remove(ds.pos[0], ds.pos[1], ds.pos[2])) : ss >= ds.disposeAt && this.remove(ds.pos … [truncated]
+         if (0 !== this.hF.size)
+           for (const cF of [...this.hF.values()]) null === cF.disposeAt ? FF > cF.landsAtMs + 500 && (console.warn(`Growing block at ${cF.pos.join(",")} never finished, removing its visual`), this.remove(cF.pos[0], cF.pos[1], cF.pos[2])) : FF >= cF.disposeAt && this.remove(cF.pos … [truncated]
```

#### 604. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5292` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5341) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5292)

```diff
-         const rs = (0, qs.e)(),
+         const bF = (0, rF.h)(),
```

#### 605. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5299` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5348) · [Before (L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5299)

```diff
-           Vs = this.gj.get(Ls);
+           zF = this.hF.get(YF);
```

#### 606. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5302-L5303` → after: `L5351-L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5351-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5351-L5352) · [Before (L5302-L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5302-L5303)

```diff
-           const ss = rs.uH.getState(Vs.eId, "growingBlock"),
-             ds = (0, fs.x)(ss, ws, Ks);
+           const FF = bF.dD.getState(zF.eId, "growingBlock"),
+             cF = (0, KF.C)(FF, QF, kF);
```

#### 607. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5306-L5307` → after: `L5355-L5356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5355-L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5355-L5356) · [Before (L5306-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5306-L5307)

```diff
-         if (Ys().FX(rs.uH.JR(rs.I5), ss) > 64) return;
-         const Fs = qs.g.itemsClient[ds].getGrowingMesh(),
+         if (uF().wr(bF.dD.VV(bF.lN), FF) > 64) return;
+         const BF = rF.l.itemsClient[cF].getGrowingMesh(),
```

#### 608. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5311` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5360) · [Before (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5311)

```diff
-             yE: Fs.yE.clone()
+             HG: BF.HG.clone()
```

#### 609. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5313` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5362) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5313)

```diff
-         (0, Es.c)(is, ds);
+         (0, oF.d)(JF, cF);
```

#### 610. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5315-L5317` → after: `L5364-L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5364-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5364-L5366) · [Before (L5315-L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5315-L5317)

```diff
-         Fs.rotation.set(is.rotation.x, is.rotation.y, is.rotation.z), (0, Xs.s)(Fs, 0, 0, 0);
-         const ps = rs.uH.add([ss[0], ss[1], ss[2]], 1, 1);
-         rs.uH.R_(ps, rs.uH.names.mesh, {
+         BF.rotation.set(JF.rotation.x, JF.rotation.y, JF.rotation.z), (0, iF.r)(BF, 0, 0, 0);
+         const VF = bF.dD.add([FF[0], FF[1], FF[2]], 1, 1);
+         bF.dD.XE(VF, bF.dD.names.mesh, {
```

#### 611. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5321` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5370) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5321)

```diff
-         const us = rs.pE.bss(ds),
+         const tF = bF.DG.M_(cF),
```

#### 612. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5323` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5372) · [Before (L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5323)

```diff
-         rs.uH.R_(ps, "growingBlock", {
+         bF.dD.XE(VF, "growingBlock", {
```

#### 613. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5327` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5376) · [Before (L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5327)

```diff
-         }), this.gj.set(Ls, {
+         }), this.hF.set(YF, {
```

#### 614. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5329` → after: `L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5378) · [Before (L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5329)

```diff
-           Yr: ds,
+           Ur: cF,
```

#### 615. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5337` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5386) · [Before (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5337)

```diff
-         for (const ss of [...this.gj.values()]) this.remove(ss.pos[0], ss.pos[1], ss.pos[2])
+         for (const FF of [...this.hF.values()]) this.remove(FF.pos[0], FF.pos[1], FF.pos[2])
```

#### 616. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5341` → after: `L5390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5390) · [Before (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5341)

```diff
-   41410: (ss, ds, xs) => {
+   41151: (FF, cF, IF) => {
```

#### 617. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5343` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5392) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5343)

```diff
-       d: () => xj
+       e: () => cc
```

#### 618. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5345-L5359` → after: `L5394-L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5394-L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5394-L5408) · [Before (L5345-L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5345-L5359)

```diff
-     var fs = xs(856),
-       Bs = xs(776),
-       Gs = xs(3409),
-       Ys = xs(41472),
-       Xs = xs(735),
-       rs = xs(456),
-       Es = xs(11351),
-       qs = xs(41465),
-       Ns = xs(11383),
-       Ks = xs(41014);
-     var ws = xs(41401),
-       Ls = xs(40812),
-       Vs = xs(41419),
-       Fs = xs(2807),
-       is = xs(467),
+     var KF = IF(879),
+       sF = IF(771),
+       AF = IF(3339),
+       uF = IF(41221),
+       iF = IF(736),
+       bF = IF(450),
+       oF = IF(11284),
+       rF = IF(41211),
+       GF = IF(11322),
+       kF = IF(40773);
+     var QF = IF(41139),
+       YF = IF(40592),
+       zF = IF(41153),
+       BF = IF(2707),
+       JF = IF(462),
```

#### 619. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5361-L5367` → after: `L5410-L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5410-L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5410-L5416) · [Before (L5361-L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5361-L5367)

```diff
-       ps = xs(2793),
-       us = xs(2912),
-       gs = xs(39486),
-       es = xs(39488),
-       Rs = xs(19),
-       Ss = xs(41477),
-       bs = xs(40190);
+       VF = IF(2694),
+       tF = IF(2811),
+       RF = IF(39339),
+       pF = IF(39344),
+       fF = IF(34),
+       MF = IF(41224),
+       eF = IF(40013);
```

#### 620. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5369` → after: `L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5418) · [Before (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5369)

```diff
-         let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bs.e;
+         let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eF.d;
```

#### 621. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5371` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5420) · [Before (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5371)

```diff
-           Gs = (0, rs.Yb)(xs),
+           AF = (0, bF.Qb)(IF),
```

#### 622. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5378` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5427) · [Before (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5378)

```diff
-         const Ks = Es.f[ss].id,
+         const kF = oF.g[FF].id,
```

#### 623. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5402` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5451) · [Before (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5402)

```diff
-         let Gs = (0, rs.Yb)(xs);
+         let AF = (0, bF.Qb)(IF);
```

#### 624. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5404` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5453) · [Before (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5404)

```diff
-         const Ys = (0, rs.gc)(Gs);
+         const uF = (0, bF.Yb)(AF);
```

#### 625. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5413` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5462) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5413)

```diff
-         const Ns = Es.f[ss].id,
+         const GF = oF.g[FF].id,
```

#### 626. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5415` → after: `L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5464) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5415)

```diff
-           ws = Es.f[`Maple Ladder${Ks}`].id,
+           QF = oF.g[`Maple Ladder${kF}`].id,
```

#### 627. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5440` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5489) · [Before (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5440)

```diff
-               Gs = Es.f[ss].id;
+               AF = oF.g[FF].id;
```

#### 628. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5461-L5462` → after: `L5510-L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5510-L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5510-L5511) · [Before (L5461-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5461-L5462)

```diff
-         ...rs.ld.reduce(((ss, ds) => (ss[`${ds} Popup Tower`] = {
-           block: `${ds} Wool`,
+         ...bF.Zc.reduce(((FF, cF) => (FF[`${cF} Popup Tower`] = {
+           block: `${cF} Wool`,
```

#### 629. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5477` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5526) · [Before (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5477)

```diff
-     var Ts = xs(41440);
+     var qF = IF(41174);
```

#### 630. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5480` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5529) · [Before (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5480)

```diff
-         Os().copy(ys, ss.RL), ys[1] = 0, Os().set(ss.Fss, 0, 0, 0), Os().set(ss.Oss, 0, 0, 0), Os().copy(ss.RL, ys)
+         SF().copy(PF, FF.TB), PF[1] = 0, SF().set(FF.Y_, 0, 0, 0), SF().set(FF.B_, 0, 0, 0), SF().copy(FF.TB, PF)
```

#### 631. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5484` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5533) · [Before (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5484)

```diff
-         const ds = ss.uH.Uss(ss.I5);
+         const cF = FF.dD.P_(FF.lN);
```

#### 632. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5489` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5538) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5489)

```diff
-         const xs = ss.uH.Uss(ss.I5);
+         const IF = FF.dD.P_(FF.lN);
```

#### 633. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5491` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5540) · [Before (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5491)

```diff
-         const fs = null !== (ds = ss.sJs) && void 0 !== ds ? ds : ss.camera.Gds();
+         const KF = null !== (cF = FF.UKF) && void 0 !== cF ? cF : FF.camera.ccF();
```

#### 634. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5503-L5505` → after: `L5552-L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5552-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5552-L5554) · [Before (L5503-L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5503-L5505)

```diff
-               Ys = fs.uH.JR(fs.I5);
-             if (!Gs.posSatisfiesModifyConstraints(fs.I5, ...Ys)) return !1;
-             const Xs = null !== (Bs = fs.sJs) && void 0 !== Bs ? Bs : fs.camera.Gds(),
+               uF = KF.dD.VV(KF.lN);
+             if (!AF.posSatisfiesModifyConstraints(KF.lN, ...uF)) return !1;
+             const iF = null !== (sF = KF.UKF) && void 0 !== sF ? sF : KF.camera.ccF(),
```

#### 635. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5508` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5557) · [Before (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5508)

```diff
-             const qs = Gs.getItemStat(fs.I5, ss, "bridgeLength"),
+             const rF = AF.getItemStat(KF.lN, FF, "bridgeLength"),
```

#### 636. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5514-L5515` → after: `L5563-L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5563-L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5563-L5564) · [Before (L5514-L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5514-L5515)

```diff
-               of Ns) Gs.jV(ss[0], ss[1], ss[2], Es.f[ds].id);
-             const Ks = Gs.TJs(fs.I5).getSelectedSlotIndex(),
+               of GF) AF.IJ(FF[0], FF[1], FF[2], oF.g[cF].id);
+             const kF = AF.psF(KF.lN).getSelectedSlotIndex(),
```

#### 637. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5517-L5521` → after: `L5566-L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5566-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5566-L5570) · [Before (L5517-L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5517-L5521)

```diff
-             return (0, ps.sendColyMessage)(us.Eh, {
-               vX: rs,
-               UX: ds,
-               pB: Xs,
-               uB: ws
+             return (0, VF.sendColyMessage)(tF.wh, {
+               Wr: bF,
+               vr: cF,
+               au: iF,
+               Gu: QF
```

#### 638. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5527-L5536` → after: `L5576-L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5576-L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5576-L5585) · [Before (L5527-L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5527-L5536)

```diff
-     var As = xs(41433),
-       zs = xs(41462),
-       as = xs(41426),
-       ls = xs(40106),
-       os = xs(11463),
-       ms = xs(40909),
-       Is = xs(1389),
-       Qs = xs(131),
-       ks = xs(41445);
-     const Ps = atob("YTQ3OG1td3k2N2g="),
+     var XF = IF(41168),
+       yF = IF(41202),
+       lF = IF(41161),
+       HF = IF(39926),
+       OF = IF(11408),
+       UF = IF(40680),
+       hF = IF(1359),
+       mF = IF(128),
+       nF = IF(41183);
+     const ZF = atob("cG1tenN1enNybA=="),
```

#### 639. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5538-L5542` → after: `L5587-L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5587-L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5587-L5591) · [Before (L5538-L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5538-L5542)

```diff
-       Ms = (0, Es.j)("Air"),
-       ts = (0, Es.j)("Fat Cactus"),
-       hs = (0, Es.j)("Fat Cactus|Growing"),
-       Ds = (0, Es.j)("Dry Fat Cactus"),
-       sj = (0, Es.j)("Obsidian"),
+       NF = (0, oF.k)("Air"),
+       wF = (0, oF.k)("Fat Cactus"),
+       EF = (0, oF.k)("Fat Cactus|Growing"),
+       gF = (0, oF.k)("Dry Fat Cactus"),
+       WF = (0, oF.k)("Obsidian"),
```

#### 640. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5573` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5622) · [Before (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5573)

```diff
-         blendMode: Gs.f.OneOne
+         blendMode: AF.g.OneOne
```

#### 641. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5577-L5579` → after: `L5626-L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5626-L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5626-L5628) · [Before (L5577-L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5577-L5579)

```diff
-         this.heldItemCls = ss, this.hitEId = ds, this.distanceTravelled = xs, this.gB = fs, this.targetBlock = Bs, this.YH = Gs, this.lq = void 0, this.bloxd = void 0, this.inven = void 0, this.selectedSlot = void 0, this.tryPutDownFluid = (ss, ds, xs) => {
-           if (this.bloxd.kF(...ss) === ds && this.bloxd.canUseBucketAtPos(this.lq.I5, ...ss)) {
-             if (!Es.f[xs].UN && !this.bloxd.playerCanChangePos(this.lq.I5, ...ss)) return {
+         this.heldItemCls = FF, this.hitEId = cF, this.distanceTravelled = IF, this.Zu = KF, this.targetBlock = sF, this.pD = AF, this.Nk = void 0, this.bloxd = void 0, this.inven = void 0, this.selectedSlot = void 0, this.tryPutDownFluid = (FF, cF, IF) => {
+           if (this.bloxd.kS(...FF) === cF && this.bloxd.canUseBucketAtPos(this.Nk.lN, ...FF)) {
+             if (!oF.g[IF].HQ && !this.bloxd.playerCanChangePos(this.Nk.lN, ...FF)) return {
```

#### 642. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5583-L5588` → after: `L5632-L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5632-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5632-L5637) · [Before (L5583-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5583-L5588)

```diff
-             (0, Fs.d)().jV(...ss, xs);
-             const ds = this.bloxd.client.inventoryPrediction.predict(this.lq.oR.creative ? null : Ts.b.replace(this.selectedSlot, this.YH.name, "Bucket", {}));
-             return (0, ps.sendColyMessage)(us.Si, {
-               TB: ss,
-               uB: ds
-             }), gs.b.play((0, es.e)("bucketEmpty"), 1), {
+             (0, BF.d)().IJ(...FF, IF);
+             const cF = this.bloxd.client.inventoryPrediction.predict(this.Nk.mV.creative ? null : qF.b.replace(this.selectedSlot, this.pD.name, "Bucket", {}));
+             return (0, VF.sendColyMessage)(tF.Oi, {
+               hu: FF,
+               Gu: cF
+             }), RF.c.play((0, pF.h)("bucketEmpty"), 1), {
```

#### 643. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5597` → after: `L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5646) · [Before (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5597)

```diff
-         }, this.lq = (0, Fs.e)(), this.bloxd = (0, Fs.d)(), this.inven = this.lq.uH.TJs(this.lq.I5), this.selectedSlot = this.inven.getSelectedSlotIndex()
+         }, this.Nk = (0, BF.h)(), this.bloxd = (0, BF.d)(), this.inven = this.Nk.dD.psF(this.Nk.lN), this.selectedSlot = this.inven.getSelectedSlotIndex()
```

#### 644. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5625` → after: `L5674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5674) · [Before (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5625)

```diff
-         return this.sendAltAction(us.qg), {
+         return this.sendAltAction(tF.og), {
```

#### 645. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5632-L5634` → after: `L5681-L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5681-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5681-L5683) · [Before (L5632-L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5632-L5634)

```diff
-         this.lq.Dfs && (ss = [...this.lq.Dfs], this.lq.xds(ss, ss));
-         const ds = (ss ? this.lq.camera.ejs : 0) + this.bloxd.getBlockReach(this.lq.I5);
-         return this.lq.pickBlock(ss, this.lq.sJs, ds, (ss => 0 !== ss))
+         this.Nk.OKF && (FF = [...this.Nk.OKF], this.Nk.gFF(FF, FF));
+         const cF = (FF ? this.Nk.camera.MFF : 0) + this.bloxd.getBlockReach(this.Nk.lN);
+         return this.Nk.pickBlock(FF, this.Nk.UKF, cF, (FF => 0 !== FF))
```

#### 646. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5637-L5638` → after: `L5686-L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5686-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5686-L5687) · [Before (L5637-L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5637-L5638)

```diff
-         if (this.hitEId || !this.YH) return;
-         const ss = zs.u[this.YH.name];
+         if (this.hitEId || !this.pD) return;
+         const FF = yF.p[this.pD.name];
```

#### 647. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5641-L5645` → after: `L5690-L5694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5690-L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5690-L5694) · [Before (L5641-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5641-L5645)

```diff
-         if (!ds || !(0, zs.q)(ss, ds.vds)) return;
-         const xs = this.bloxd.client.inventoryPrediction.predict(this.lq.oR.creative ? null : Ts.b.replace(this.selectedSlot, this.YH.name, "Air"));
-         return (0, ps.sendColyMessage)(us.Li, {
-           oX: ds.position,
-           uB: xs
+         if (!cF || !(0, yF.n)(FF, cF.McF)) return;
+         const IF = this.bloxd.client.inventoryPrediction.predict(this.Nk.mV.creative ? null : qF.b.replace(this.selectedSlot, this.pD.name, "Air"));
+         return (0, VF.sendColyMessage)(tF.Gi, {
+           xb: cF.position,
+           Gu: IF
```

#### 648. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5653` → after: `L5702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5702) · [Before (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5653)

```diff
-         if (this.hitEId || !ns.includes(null === (ss = this.YH) || void 0 === ss ? void 0 : ss.name)) return;
+         if (this.hitEId || !jF.includes(null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) return;
```

#### 649. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5657-L5659` → after: `L5706-L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5706-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5706-L5708) · [Before (L5657-L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5657-L5659)

```diff
-             const ds = (0, Ks.q)(ss);
-             return "source" === (null === ds || void 0 === ds ? void 0 : ds.state) ? ds.kind.family : (0, Ks.u)(ss)
-           }(xs.vds),
+             const cF = (0, kF.s)(FF);
+             return "source" === (null === cF || void 0 === cF ? void 0 : cF.state) ? cF.kind.family : (0, kF.v)(FF)
+           }(IF.McF),
```

#### 650. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5663` → after: `L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5712) · [Before (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5663)

```diff
-                 return ds ? (0, Ks.o)("placedWater").sourceId : Es.f.Water.id;
+                 return cF ? (0, kF.p)("placedWater").sourceId : oF.g.Water.id;
```

#### 651. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5665` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5714) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5665)

```diff
-                 return ds ? (0, Ks.o)("placedLava").sourceId : Es.f.Lava.id;
+                 return cF ? (0, kF.p)("placedLava").sourceId : oF.g.Lava.id;
```

#### 652. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5667` → after: `L5716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5716) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5667)

```diff
-                 return Es.f.Water.id;
+                 return oF.g.Water.id;
```

#### 653. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5669` → after: `L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5718) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5669)

```diff
-                 return Es.f.Lava.id;
+                 return oF.g.Lava.id;
```

#### 654. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5673-L5677` → after: `L5722-L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5722-L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5722-L5726) · [Before (L5673-L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5673-L5677)

```diff
-           }(this.YH.name, this.bloxd.getClientPredictedOption(this.lq.I5, "fluidFlow"));
-         if (null !== Bs && null === fs && null !== (ds = Es.f[xs.vds]) && void 0 !== ds && ds.canBePlacedOver) return this.tryPutDownFluid(xs.position, xs.vds, Bs);
-         if (null !== fs && null !== Bs) return "lava" === fs && "water" === (0, Ks.k)(Bs) ? this.tryPutDownFluid(xs.position, xs.vds, sj) : this.tryPutDownFluid(xs.OL, Ms, Bs);
-         if (null !== fs || jj.includes(xs.vds)) {
-           if ("Bucket" !== this.YH.name && ("Empty Bottle" !== this.YH.name || "water" !== fs)) return;
+           }(this.pD.name, this.bloxd.getClientPredictedOption(this.Nk.lN, "fluidFlow"));
+         if (null !== sF && null === KF && null !== (cF = oF.g[IF.McF]) && void 0 !== cF && cF.canBePlacedOver) return this.tryPutDownFluid(IF.position, IF.McF, sF);
+         if (null !== KF && null !== sF) return "lava" === KF && "water" === (0, kF.l)(sF) ? this.tryPutDownFluid(IF.position, IF.McF, WF) : this.tryPutDownFluid(IF.CB, NF, sF);
+         if (null !== KF || vF.includes(IF.McF)) {
+           if ("Bucket" !== this.pD.name && ("Empty Bottle" !== this.pD.name || "water" !== KF)) return;
```

#### 655. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5679-L5681` → after: `L5728-L5730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5728-L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5728-L5730) · [Before (L5679-L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5679-L5681)

```diff
-             ds = (0, rs.Ge)("Bucket" === this.YH.name, ss, this.bloxd.playerCanChangePos(this.lq.I5, ...xs.position), this.bloxd.getClientPredictedOption(this.lq.I5, "preserveProtectedFluidSources"));
-           if (!ds && !this.bloxd.canUseBucketAtPos(this.lq.I5, ...xs.position)) return;
-           let Bs = xs.vds,
+             cF = (0, bF.Je)("Bucket" === this.pD.name, FF, this.bloxd.playerCanChangePos(this.Nk.lN, ...IF.position), this.bloxd.getClientPredictedOption(this.Nk.lN, "preserveProtectedFluidSources"));
+           if (!cF && !this.bloxd.canUseBucketAtPos(this.Nk.lN, ...IF.position)) return;
+           let sF = IF.McF,
```

#### 656. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5689-L5690` → after: `L5738-L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5738-L5739) · [Before (L5689-L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5689-L5690)

```diff
-           } = (0, rs.kc)(this.lq.oR.creative, this.YH.name, Xs);
-           if ("Bucket" === this.YH.name && (Bs = ss ? ds ? xs.vds : Ms : Ds, Ys = "lava" !== fs ? "Water Bucket" : "Lava Bucket"), qs) {
+           } = (0, bF.ac)(this.Nk.mV.creative, this.pD.name, iF);
+           if ("Bucket" === this.pD.name && (sF = FF ? cF ? IF.McF : NF : gF, uF = "lava" !== KF ? "Water Bucket" : "Lava Bucket"), rF) {
```

#### 657. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5697-L5704` → after: `L5746-L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5746-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5746-L5753) · [Before (L5697-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5697-L5704)

```diff
-           Bs !== xs.vds && this.bloxd.jV(...xs.position, Bs);
-           const Ns = this.bloxd.client.inventoryPrediction.predict(Es ? Ts.b.fillContainer(this.selectedSlot, this.YH.name, Ys, Gs) : null);
-           return (0, ps.sendColyMessage)(us.dg, {
-             IY: xs.position,
-             QY: Bs,
-             kY: Gs,
-             uB: Ns
-           }), gs.b.play((0, es.e)("bucketFill"), 1), {
+           sF !== IF.McF && this.bloxd.IJ(...IF.position, sF);
+           const GF = this.bloxd.client.inventoryPrediction.predict(oF ? qF.b.fillContainer(this.selectedSlot, this.pD.name, uF, AF) : null);
+           return (0, VF.sendColyMessage)(tF.cg, {
+             eb: IF.position,
+             Ou: sF,
+             Uu: AF,
+             Gu: GF
+           }), RF.c.play((0, pF.h)("bucketFill"), 1), {
```

#### 658. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5711` → after: `L5760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5760) · [Before (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5711)

```diff
-           let ss = null === (Gs = this.lq.Zfs) || void 0 === Gs ? void 0 : Gs.OL,
+           let FF = null === (AF = this.Nk.fKF) || void 0 === AF ? void 0 : AF.CB,
```

#### 659. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5713` → after: `L5762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5762) · [Before (L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5713)

```diff
-           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (ss = this.gB, ds = this.targetBlock), ss) return this.tryPutDownFluid(ss, ds, Bs)
+           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (FF = this.Zu, cF = this.targetBlock), FF) return this.tryPutDownFluid(FF, cF, sF)
```

#### 660. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5717-L5721` → after: `L5766-L5770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5766-L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5766-L5770) · [Before (L5717-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5717-L5721)

```diff
-         if (!this.YH) return;
-         if ("Bowl" !== this.YH.name && (!this.YH.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.YH.name)) return;
-         if (this.targetBlock !== (0, Es.j)("Cranberries_stage2")) return;
-         if (!this.bloxd.playerCanChangePos(this.lq.I5, ...this.gB)) return;
-         const ss = (0, Es.j)("Cranberries_stage1");
+         if (!this.pD) return;
+         if ("Bowl" !== this.pD.name && (!this.pD.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.pD.name)) return;
+         if (this.targetBlock !== (0, oF.k)("Cranberries_stage2")) return;
+         if (!this.bloxd.playerCanChangePos(this.Nk.lN, ...this.Zu)) return;
+         const FF = (0, oF.k)("Cranberries_stage1");
```

#### 661. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5723-L5731` → after: `L5772-L5780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5772-L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5772-L5780) · [Before (L5723-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5723-L5731)

```diff
-         if ("Bowl" === this.YH.name && this.YH.amount > 1 && (ds = this.inven.getFreeInventoryPosition(), null === ds)) return;
-         this.bloxd.jV(...this.gB, ss);
-         const xs = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.YH.name) + 1),
-           fs = this.bloxd.client.inventoryPrediction.predict(Ts.b.fillContainer(this.selectedSlot, this.YH.name, xs, ds));
-         return (0, ps.sendColyMessage)(us.Oh, {
-           ZX: this.gB,
-           QY: ss,
-           kY: ds,
-           uB: fs
+         if ("Bowl" === this.pD.name && this.pD.amount > 1 && (cF = this.inven.getFreeInventoryPosition(), null === cF)) return;
+         this.bloxd.IJ(...this.Zu, FF);
+         const IF = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.pD.name) + 1),
+           KF = this.bloxd.client.inventoryPrediction.predict(qF.b.fillContainer(this.selectedSlot, this.pD.name, IF, cF));
+         return (0, VF.sendColyMessage)(tF.Hh, {
+           Hu: this.Zu,
+           Ou: FF,
+           Uu: cF,
+           Gu: KF
```

#### 662. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5740-L5741` → after: `L5789-L5790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5789-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5789-L5790) · [Before (L5740-L5741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5740-L5741)

```diff
-         const xs = null === (ss = this.lq.uH.nJs(this.hitEId)) || void 0 === ss ? void 0 : ss.lifeformType,
-           fs = (0, Vs.w)(null === (ds = this.YH) || void 0 === ds ? void 0 : ds.name, xs, this.distanceTravelled);
+         const IF = null === (FF = this.Nk.dD.ysF(this.hitEId)) || void 0 === FF ? void 0 : FF.lifeformType,
+           KF = (0, zF.r)(null === (cF = this.pD) || void 0 === cF ? void 0 : cF.name, IF, this.distanceTravelled);
```

#### 663. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5744` → after: `L5793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5793) · [Before (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5744)

```diff
-           if (this.YH.amount > 1 && (ss = this.inven.getFreeInventoryPosition(), null === ss)) return {
+           if (this.pD.amount > 1 && (FF = this.inven.getFreeInventoryPosition(), null === FF)) return {
```

#### 664. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5749-L5752` → after: `L5798-L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5798-L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5798-L5801) · [Before (L5749-L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5749-L5752)

```diff
-           return (0, ps.sendColyMessage)(us.Mh, {
-             eB: this.hitEId,
-             kY: ss,
-             uB: ds
+           return (0, VF.sendColyMessage)(tF.Fh, {
+             ju: this.hitEId,
+             Uu: FF,
+             Gu: cF
```

#### 665. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5758-L5761` → after: `L5807-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5807-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5807-L5810) · [Before (L5758-L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5758-L5761)

```diff
-         return "Shear" === fs ? ((0, ps.sendColyMessage)(us.Mh, {
-           eB: this.hitEId,
-           kY: null,
-           uB: this.bloxd.client.inventoryPrediction.predict(null)
+         return "Shear" === KF ? ((0, VF.sendColyMessage)(tF.Fh, {
+           ju: this.hitEId,
+           Uu: null,
+           Gu: this.bloxd.client.inventoryPrediction.predict(null)
```

#### 666. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5770-L5773` → after: `L5819-L5822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5819-L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5819-L5822) · [Before (L5770-L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5770-L5773)

```diff
-         const xs = null === (ss = this.lq.uH.nJs(this.hitEId)) || void 0 === ss ? void 0 : ss.lifeformType;
-         if (!Xs.n.includes(xs)) return;
-         this.sendAltAction(us.mg), this.sendAltAction(us.qg);
-         const fs = (0, Vs.j)(xs, null === (ds = this.YH) || void 0 === ds ? void 0 : ds.name);
+         const IF = null === (FF = this.Nk.dD.ysF(this.hitEId)) || void 0 === FF ? void 0 : FF.lifeformType;
+         if (!iF.i.includes(IF)) return;
+         this.sendAltAction(tF.kg), this.sendAltAction(tF.og);
+         const KF = (0, zF.f)(IF, null === (cF = this.pD) || void 0 === cF ? void 0 : cF.name);
```

#### 667. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5781` → after: `L5830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5830) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5781)

```diff
-         if ("Name Tag" === (null === (ss = this.YH) || void 0 === ss ? void 0 : ss.name)) {
+         if ("Name Tag" === (null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) {
```

#### 668. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5784-L5785` → after: `L5833-L5834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5833-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5833-L5834) · [Before (L5784-L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5784-L5785)

```diff
-             const ss = null === (xs = this.lq.uH.nJs(this.hitEId)) || void 0 === xs ? void 0 : xs.lifeformType;
-             if (Xs.n.includes(ss)) return
+             const FF = null === (IF = this.Nk.dD.ysF(this.hitEId)) || void 0 === IF ? void 0 : IF.lifeformType;
+             if (iF.i.includes(FF)) return
```

#### 669. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5787` → after: `L5836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5836) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5787)

```diff
-           return Rs.k.EE("EditNameTag", null !== (ds = this.YH.attributes.customAttributes.text) && void 0 !== ds ? ds : ""), {
+           return fF.k.YG("EditNameTag", null !== (cF = this.pD.attributes.customAttributes.text) && void 0 !== cF ? cF : ""), {
```

#### 670. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5795-L5798` → after: `L5844-L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5844-L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5844-L5847) · [Before (L5795-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5795-L5798)

```diff
-         if ("Book" === (null === (ss = this.YH) || void 0 === ss ? void 0 : ss.name)) return Rs.k.EE("EditBook", {
-           pages: (0, Bs.Q)(this.YH.attributes.customAttributes.pages),
-           title: null !== (ds = this.YH.attributes.customDisplayName) && void 0 !== ds ? ds : "Title",
-           isPublished: !!this.YH.attributes.customDescription
+         if ("Book" === (null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) return fF.k.YG("EditBook", {
+           pages: (0, sF.P)(this.pD.attributes.customAttributes.pages),
+           title: null !== (cF = this.pD.attributes.customDisplayName) && void 0 !== cF ? cF : "Title",
+           isPublished: !!this.pD.attributes.customDescription
```

#### 671. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5806` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5855) · [Before (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5806)

```diff
-         const ds = (0, rs.Xb)(null === (ss = this.YH) || void 0 === ss ? void 0 : ss.name);
+         const cF = (0, bF.Mb)(null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name);
```

#### 672. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5808-L5810` → after: `L5857-L5859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5857-L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5857-L5859) · [Before (L5808-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5808-L5810)

```diff
-         const xs = (0, rs.Vb)(ds),
-           fs = this.lq.uH.yJs(this.lq.I5);
-         return ks.c.swapPosClient(fs, xs, this.selectedSlot), {
+         const IF = (0, bF.Lb)(cF),
+           KF = this.Nk.dD.fsF(this.Nk.lN);
+         return nF.b.swapPosClient(KF, IF, this.selectedSlot), {
```

#### 673. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5819-L5821` → after: `L5868-L5870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5868-L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5868-L5870) · [Before (L5819-L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5819-L5821)

```diff
-           fs = this.bloxd.getItemStat(this.lq.I5, null === (ss = this.YH) || void 0 === ss ? void 0 : ss.name, "harvests");
-         if (this.bloxd.playerCanChangePos(this.lq.I5, ...this.gB)) {
-           if ("wood" === fs && rs.le.includes(xs)) return this.sendAltAction(us.ig), (0, Fs.d)().jV(...this.gB, (0, Es.j)(`Barkless ${xs}`)), {
+           KF = this.bloxd.getItemStat(this.Nk.lN, null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name, "harvests");
+         if (this.bloxd.playerCanChangePos(this.Nk.lN, ...this.Zu)) {
+           if ("wood" === KF && bF.we.includes(IF)) return this.sendAltAction(tF.hg), (0, BF.d)().IJ(...this.Zu, (0, oF.k)(`Barkless ${IF}`)), {
```

#### 674. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5825-L5827` → after: `L5874-L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5874-L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5874-L5876) · [Before (L5825-L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5825-L5827)

```diff
-           if ("Shears" === (null === (ds = this.YH) || void 0 === ds ? void 0 : ds.name)) {
-             const ss = rs.Ce.get(xs);
-             if (void 0 !== ss) return this.sendAltAction(us.ig), (0, Fs.d)().jV(...this.gB, (0, Es.j)(ss)), {
+           if ("Shears" === (null === (cF = this.pD) || void 0 === cF ? void 0 : cF.name)) {
+             const FF = bF.He.get(IF);
+             if (void 0 !== FF) return this.sendAltAction(tF.hg), (0, BF.d)().IJ(...this.Zu, (0, oF.k)(FF)), {
```

#### 675. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5832` → after: `L5881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5881) · [Before (L5832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5832)

```diff
-           return "cuttable" === fs && rs.Zc.includes((0, Es.d)(this.targetBlock)) ? (this.sendAltAction(us.ig), (0, Fs.d)().jV(...this.gB, (0, Es.j)("Tilled Soil")), {
+           return "cuttable" === KF && bF.Jc.includes((0, oF.f)(this.targetBlock)) ? (this.sendAltAction(tF.hg), (0, BF.d)().IJ(...this.Zu, (0, oF.k)("Tilled Soil")), {
```

#### 676. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5840-L5841` → after: `L5889-L5890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5889-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5889-L5890) · [Before (L5840-L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5840-L5841)

```diff
-         if (!Us.includes(null === (ss = this.YH) || void 0 === ss ? void 0 : ss.name)) return;
-         return (null === (ds = null === (xs = Cs[this.YH.name]) || void 0 === xs ? void 0 : xs.call(Cs, this.lq)) || void 0 === ds || ds) && this.sendConsumableAltAction(this.lq.oR.creative ? null : Ts.b.remove(this.selectedSlot, 1, this.YH.name)), {
+         if (!aF.includes(null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) return;
+         return (null === (cF = null === (IF = dF[this.pD.name]) || void 0 === IF ? void 0 : IF.call(dF, this.Nk)) || void 0 === cF || cF) && this.sendConsumableAltAction(this.Nk.mV.creative ? null : qF.b.remove(this.selectedSlot, 1, this.pD.name)), {
```

#### 677. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5849-L5850` → after: `L5898-L5899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5898-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5898-L5899) · [Before (L5849-L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5849-L5850)

```diff
-         const ds = null === (ss = this.lq.uH.RJs(this.hitEId)) || void 0 === ss ? void 0 : ss.mesh;
-         return (void 0 !== (null === ds || void 0 === ds ? void 0 : ds.name) && zs.G.some((ss => ds.name.includes(ss))) || this.isThinVehicle(this.hitEId)) && this.distanceTravelled < 3 ? (this.sendAltAction(us.mg), {
+         const cF = null === (FF = this.Nk.dD.YsF(this.hitEId)) || void 0 === FF ? void 0 : FF.mesh;
+         return (void 0 !== (null === cF || void 0 === cF ? void 0 : cF.name) && yF.z.some((FF => cF.name.includes(FF))) || this.isThinVehicle(this.hitEId)) && this.distanceTravelled < 3 ? (this.sendAltAction(tF.kg), {
```

#### 678. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5857` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5906) · [Before (L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5857)

```diff
-         if ("number" !== typeof(null === (ds = this.lq.uH.RJs(ss)) || void 0 === ds ? void 0 : ds.Y_)) return !1;
+         if ("number" !== typeof(null === (cF = this.Nk.dD.YsF(FF)) || void 0 === cF ? void 0 : cF.Xw)) return !1;
```

#### 679. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5859-L5860` → after: `L5908-L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5908-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5908-L5909) · [Before (L5859-L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5859-L5860)

```diff
-           fs = "BloxdBlock" === (null === xs || void 0 === xs ? void 0 : xs.meshKind) ? (0, Gs.g)(xs) : null;
-         return "BloxdBlock" === (null === fs || void 0 === fs ? void 0 : fs.type) && zs.G.includes(fs.opts.blockName)
+           KF = "BloxdBlock" === (null === IF || void 0 === IF ? void 0 : IF.meshKind) ? (0, AF.i)(IF) : null;
+         return "BloxdBlock" === (null === KF || void 0 === KF ? void 0 : KF.type) && yF.z.includes(KF.opts.blockName)
```

#### 680. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5863` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5912) · [Before (L5863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5863)

```diff
-         if ((0, Ls.g)(this.hitEId)) return this.sendAltAction(us.qg), {
+         if ((0, YF.g)(this.hitEId)) return this.sendAltAction(tF.og), {
```

#### 681. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5872-L5874` → after: `L5921-L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5921-L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5921-L5923) · [Before (L5872-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5872-L5874)

```diff
-         const ds = this.lq.uH.Uss(this.lq.I5),
-           xs = this.lq.uH.qJs(this.lq.I5);
-         if ((0, Vs.f)(xs, null === (ss = this.YH) || void 0 === ss ? void 0 : ss.name)) {
+         const cF = this.Nk.dD.P_(this.Nk.lN),
+           IF = this.Nk.dD.csF(this.Nk.lN);
+         if ((0, zF.d)(IF, null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) {
```

#### 682. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5879` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5928) · [Before (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5879)

```diff
-           const ss = (0, As.f)(this.inven);
+           const FF = (0, XF.h)(this.inven);
```

#### 683. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5882-L5884` → after: `L5931-L5933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5931-L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5931-L5933) · [Before (L5882-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5882-L5884)

```diff
-             const Bs = this.bloxd.client.inventoryPrediction.predict(this.bloxd.getClientPredictedOption(this.lq.I5, "creative") ? null : Ts.b.remove(ss, 1, this.inven.getItemAtIdx(ss).name)),
-               Gs = null !== (fs = this.lq.sJs) && void 0 !== fs ? fs : this.lq.camera.Gds();
-             this.bloxd.useGliderFuel(this.lq.I5, Gs, rs.f.getFirecrackerBoostMultiplier(this.YH)), this.bloxd.startGliderFuelCooldown(this.lq.I5, xs, rs.f.getFirecrackerCooldownMultiplier(this.YH));
+             const sF = this.bloxd.client.inventoryPrediction.predict(this.bloxd.getClientPredictedOption(this.Nk.lN, "creative") ? null : qF.b.remove(FF, 1, this.inven.getItemAtIdx(FF).name)),
+               AF = null !== (KF = this.Nk.UKF) && void 0 !== KF ? KF : this.Nk.camera.ccF();
+             this.bloxd.useGliderFuel(this.Nk.lN, AF, bF.e.getFirecrackerBoostMultiplier(this.pD)), this.bloxd.startGliderFuelCooldown(this.Nk.lN, IF, bF.e.getFirecrackerCooldownMultiplier(this.pD));
```

#### 684. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5886-L5891` → after: `L5935-L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5935-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5935-L5940) · [Before (L5886-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5886-L5891)

```diff
-               Xs = this.bloxd.getLifeformEyePos(this.lq.I5, !0);
-             Xs[1] += 2, Os().gq(Ys, Xs, Gs, 6), (0, ps.sendColyMessage)(us.Ik, {
-               iB: Ys,
-               OB: ss,
-               pB: Gs,
-               uB: Bs
+               iF = this.bloxd.getLifeformEyePos(this.Nk.lN, !0);
+             iF[1] += 2, SF().pk(uF, iF, AF, 6), (0, VF.sendColyMessage)(tF.rk, {
+               Qi: uF,
+               Yi: FF,
+               au: AF,
+               Gu: sF
```

#### 685. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5893` → after: `L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5942) · [Before (L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5893)

```diff
-             const Es = 8 * Os().len(ds.RL);
+             const oF = 8 * SF().len(cF.TB);
```

#### 686. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5897` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5946) · [Before (L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5897)

```diff
-             this.bloxd.client.meshCreator.newSingleBurstParticleSystem(dj), gs.b.play((0, es.e)("bow"), 1).rate(.6 + .2 * Math.random())
+             this.bloxd.client.meshCreator.newSingleBurstParticleSystem(Fc), RF.c.play((0, pF.h)("bow"), 1).rate(.6 + .2 * Math.random())
```

#### 687. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5909` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5958) · [Before (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5909)

```diff
-           xs = this.bloxd.playerCanChangePos(this.lq.I5, ...this.gB);
+           IF = this.bloxd.playerCanChangePos(this.Nk.lN, ...this.Zu);
```

#### 688. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5911-L5912` → after: `L5960-L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5960-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5960-L5961) · [Before (L5911-L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5911-L5912)

```diff
-         if ("Board" === ds && xs && !ws.singleLineBoardActions.has(null === (Bs = this.bloxd.blockDataOwner.getBlockData(...this.gB)) || void 0 === Bs ? void 0 : Bs.persisted.shared.text.split("\n")[0].toLowerCase())) return Rs.k.EE("EditBoard", {
-           pos: this.gB
+         if ("Board" === cF && IF && !QF.singleLineBoardActions.has(null === (sF = this.bloxd.blockDataOwner.getBlockData(...this.Zu)) || void 0 === sF ? void 0 : sF.persisted.shared.text.split("\n")[0].toLowerCase())) return fF.k.YG("EditBoard", {
+           pos: this.Zu
```

#### 689. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5918-L5919` → after: `L5967-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5967-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5967-L5968) · [Before (L5918-L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5918-L5919)

```diff
-         if ((0, qs.i)(this.targetBlock) && xs && !Ns.j.includes(null === (ss = this.YH) || void 0 === ss ? void 0 : ss.name) && !this.lq.uH.vJs(this.lq.I5).crouching) return Rs.k.EE("EditBoard", {
-           pos: this.gB
+         if ((0, rF.g)(this.targetBlock) && IF && !GF.f.includes(null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name) && !this.Nk.dD.tsF(this.Nk.lN).crouching) return fF.k.YG("EditBoard", {
+           pos: this.Zu
```

#### 690. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5926-L5928` → after: `L5975-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5975-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5975-L5977) · [Before (L5926-L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5926-L5928)

```diff
-           const ss = this.lq.oR.canEditCode && xs;
-           return ss || this.lq.uH.vJs(this.lq.I5).crouching ? (Rs.k.EE("EditCodeBlock", {
-             pos: this.gB,
+           const FF = this.Nk.mV.canEditCode && IF;
+           return FF || this.Nk.dD.tsF(this.Nk.lN).crouching ? (fF.k.YG("EditCodeBlock", {
+             pos: this.Zu,
```

#### 691. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5940-L5941` → after: `L5989-L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5989-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5989-L5990) · [Before (L5940-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5940-L5941)

```diff
-         if ("Custom Lobby Block" === ds && xs) return Rs.k.EE("EditCustomLobbyBlock", {
-           pos: this.gB
+         if ("Custom Lobby Block" === cF && IF) return fF.k.YG("EditCustomLobbyBlock", {
+           pos: this.Zu
```

#### 692. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5947-L5948` → after: `L5996-L5997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5996-L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L5996-L5997) · [Before (L5947-L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5947-L5948)

```diff
-         if ((0, Vs.z)(ds, xs)) return Rs.k.EE("OpenIronChest", {
-           pos: this.gB
+         if ((0, zF.w)(cF, IF)) return fF.k.YG("OpenIronChest", {
+           pos: this.Zu
```

#### 693. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5954-L5957` → after: `L6003-L6006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6003-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6003-L6006) · [Before (L5954-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5954-L5957)

```diff
-         const Gs = (0, as.g)(ds);
-         if (Gs) return this.lq.oR.canCraft ? (Rs.k.EE("toggleMenu", `inventory|${Gs.name}`), "Enchanting Table" === Gs.name && Rs.k.EE("enchantingTable", {
-           Yr: this.targetBlock,
-           position: this.gB
+         const AF = (0, lF.e)(cF);
+         if (AF) return this.Nk.mV.canCraft ? (fF.k.YG("toggleMenu", `inventory|${AF.name}`), "Enchanting Table" === AF.name && fF.k.YG("enchantingTable", {
+           Ur: this.targetBlock,
+           position: this.Zu
```

#### 694. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5966` → after: `L6015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6015) · [Before (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5966)

```diff
-         if ((0, Vs.k)(ds)) return this.sendAltAction(us.Xf), {
+         if ((0, zF.g)(cF)) return this.sendAltAction(tF.Xf), {
```

#### 695. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5971` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6020) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5971)

```diff
-         if (ls.b.beds.includes(ds)) return this.sendAltAction(us.qg), {
+         if (HF.b.beds.includes(cF)) return this.sendAltAction(tF.og), {
```

#### 696. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5976` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6025) · [Before (L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5976)

```diff
-         if (("Vending Machine" === ds || "_Vending Machine Top" === ds) && this.bloxd.getItemStat(this.lq.I5, this.targetBlock, "altActionable")) return this.sendAltAction(us.qg), {
+         if (("Vending Machine" === cF || "_Vending Machine Top" === cF) && this.bloxd.getItemStat(this.Nk.lN, this.targetBlock, "altActionable")) return this.sendAltAction(tF.og), {
```

#### 697. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5981` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6030) · [Before (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5981)

```diff
-         if ((0, os.g)(ds) && this.bloxd.getItemStat(this.lq.I5, this.targetBlock, "altActionable")) return this.sendAltAction(us.qg), {
+         if ((0, OF.f)(cF) && this.bloxd.getItemStat(this.Nk.lN, this.targetBlock, "altActionable")) return this.sendAltAction(tF.og), {
```

#### 698. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5986` → after: `L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6035) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5986)

```diff
-         if ((0, Es.n)((0, Es.d)(this.targetBlock))) {
+         if ((0, oF.r)((0, oF.f)(this.targetBlock))) {
```

#### 699. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5989-L5990` → after: `L6038-L6039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6038-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6038-L6039) · [Before (L5989-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5989-L5990)

```diff
-           } = (0, Fs.d)().swapDoorTypeOpenClosed(this.lq.I5, ...this.gB, this.targetBlock);
-           return ss || console.error("swapDoorTypeOpenClosed did not succeed but should always succeed on client"), this.sendAltAction(us.ag), {
+           } = (0, BF.d)().swapDoorTypeOpenClosed(this.Nk.lN, ...this.Zu, this.targetBlock);
+           return FF || console.error("swapDoorTypeOpenClosed did not succeed but should always succeed on client"), this.sendAltAction(tF.bg), {
```

#### 700. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5999-L6000` → after: `L6048-L6049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6048-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6048-L6049) · [Before (L5999-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L5999-L6000)

```diff
-           if (null !== ss && ss < fs.e.bookshelfBookCount && "Book" === (null === (Ys = this.YH) || void 0 === Ys ? void 0 : Ys.name)) {
-             this.lq.uH.TJs(this.lq.I5).setItemSlot(this.selectedSlot, "Air", null)
+           if (null !== FF && FF < KF.g.bookshelfBookCount && "Book" === (null === (uF = this.pD) || void 0 === uF ? void 0 : uF.name)) {
+             this.Nk.dD.psF(this.Nk.lN).setItemSlot(this.selectedSlot, "Air", null)
```

#### 701. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6009-L6011` → after: `L6058-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6058-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6058-L6060) · [Before (L6009-L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6009-L6011)

```diff
-           const ss = null === (Xs = this.bloxd.blockDataOwner.getBlockData(...this.gB)) || void 0 === Xs || null === (rs = Xs.persisted) || void 0 === rs ? void 0 : rs.mail;
-           if (void 0 !== ss && ss < fs.e.mailboxBookCount && "Book" === (null === (Ks = this.YH) || void 0 === Ks ? void 0 : Ks.name)) {
-             this.lq.uH.TJs(this.lq.I5).setItemSlot(this.selectedSlot, "Air", null)
+           const FF = null === (iF = this.bloxd.blockDataOwner.getBlockData(...this.Zu)) || void 0 === iF || null === (bF = iF.persisted) || void 0 === bF ? void 0 : bF.mail;
+           if (void 0 !== FF && FF < KF.g.mailboxBookCount && "Book" === (null === (kF = this.pD) || void 0 === kF ? void 0 : kF.name)) {
+             this.Nk.dD.psF(this.Nk.lN).setItemSlot(this.selectedSlot, "Air", null)
```

#### 702. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6022` → after: `L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6071) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6022)

```diff
-         return "Cranberries_stage2" === ss ? (this.bloxd.jV(...this.gB, (0, Es.j)("Cranberries_stage1")), this.sendAltAction(us.fg), {
+         return "Cranberries_stage2" === FF ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Cranberries_stage1")), this.sendAltAction(tF.dg), {
```

#### 703. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6025` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6074) · [Before (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6025)

```diff
-         }) : "Cotton_stage3" === ss ? (this.bloxd.jV(...this.gB, (0, Es.j)("Cotton_stage2")), this.sendAltAction(us.fg), {
+         }) : "Cotton_stage3" === FF ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Cotton_stage2")), this.sendAltAction(tF.dg), {
```

#### 704. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6028` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6077) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6028)

```diff
-         }) : this.targetBlock === (0, Es.j)("Chili Pepper Plant|FreshlyGrown") ? (this.bloxd.jV(...this.gB, (0, Es.j)("Chili Pepper Plant_stage2")), this.sendAltAction(us.fg), {
+         }) : this.targetBlock === (0, oF.k)("Chili Pepper Plant|FreshlyGrown") ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Chili Pepper Plant_stage2")), this.sendAltAction(tF.dg), {
```

#### 705. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6031` → after: `L6080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6080) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6031)

```diff
-         }) : this.targetBlock === (0, Es.j)("Chili Pepper Plant|Lava|FreshlyGrown") ? (this.bloxd.jV(...this.gB, (0, Es.j)("Chili Pepper Plant_stage2|Lava")), this.sendAltAction(us.fg), {
+         }) : this.targetBlock === (0, oF.k)("Chili Pepper Plant|Lava|FreshlyGrown") ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Chili Pepper Plant_stage2|Lava")), this.sendAltAction(tF.dg), {
```

#### 706. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6034` → after: `L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6083) · [Before (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6034)

```diff
-         }) : this.targetBlock === (0, Es.j)("Corn Plant|FreshlyGrown") ? (this.bloxd.jV(...this.gB, (0, Es.j)("Corn Plant_stage3")), this.sendAltAction(us.fg), {
+         }) : this.targetBlock === (0, oF.k)("Corn Plant|FreshlyGrown") ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Corn Plant_stage3")), this.sendAltAction(tF.dg), {
```

#### 707. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6041` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6090) · [Before (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6041)

```diff
-         if (this.YH) return Ys.k.includes(this.YH.name) ? (this.sendConsumableAltAction(null), {
+         if (this.pD) return uF.k.includes(this.pD.name) ? (this.sendConsumableAltAction(null), {
```

#### 708. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6044` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6093) · [Before (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6044)

```diff
-         }) : null !== (ss = this.YH) && void 0 !== ss && ss.name.includes("Crossbow Charged") ? (this.sendConsumableAltAction(Ts.b.replace(this.selectedSlot, this.YH.name, this.YH.name.split(" Charged")[0])), {
+         }) : null !== (FF = this.pD) && void 0 !== FF && FF.name.includes("Crossbow Charged") ? (this.sendConsumableAltAction(qF.b.replace(this.selectedSlot, this.pD.name, this.pD.name.split(" Charged")[0])), {
```

#### 709. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6050-L6051` → after: `L6099-L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6099-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6099-L6100) · [Before (L6050-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6050-L6051)

```diff
-         if (!this.YH) return;
-         const ss = (0, zs.e)(this.YH.name);
+         if (!this.pD) return;
+         const FF = (0, yF.e)(this.pD.name);
```

#### 710. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6054` → after: `L6103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6103) · [Before (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6054)

```diff
-           return this.lq.uH.qJs(this.lq.I5).physicsState.type !== ss.physicsState.type && (this.bloxd.useConsumableVehicle(this.YH.name), ds = Ts.b.remove(this.selectedSlot, 1, this.YH.name)), this.sendConsumableAltAction(ds), {
+           return this.Nk.dD.csF(this.Nk.lN).physicsState.type !== FF.physicsState.type && (this.bloxd.useConsumableVehicle(this.pD.name), cF = qF.b.remove(this.selectedSlot, 1, this.pD.name)), this.sendConsumableAltAction(cF), {
```

#### 711. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6061` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6110) · [Before (L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6061)

```diff
-         if (this.targetBlock) return (0, Fs.d)().getItemStat(this.lq.I5, this.targetBlock, "altActionable") ? (this.sendAltAction(us.qg), {
+         if (this.targetBlock) return (0, BF.d)().getItemStat(this.Nk.lN, this.targetBlock, "altActionable") ? (this.sendAltAction(tF.og), {
```

#### 712. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6068` → after: `L6117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6117) · [Before (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6068)

```diff
-         (0, ps.sendColyMessage)(us.Yf, {
+         (0, VF.sendColyMessage)(tF.$f, {
```

#### 713. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6070` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6119) · [Before (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6070)

```diff
-           uB: ds
+           Gu: cF
```

#### 714. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6074` → after: `L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6123) · [Before (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6074)

```diff
-         (0, ps.sendColyMessage)(ss, this.altActionPayload()), ss === us.qg && this.triggerClientsideGameCallback()
+         (0, VF.sendColyMessage)(FF, this.altActionPayload()), FF === tF.og && this.triggerClientsideGameCallback()
```

#### 715. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6079` → after: `L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6128) · [Before (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6079)

```diff
-           Ys = null !== (ss = null !== (ds = null !== (xs = null !== ms.p && void 0 !== ms.p ? ms.p : Is.b) && void 0 !== xs ? xs : Gs) && void 0 !== ds ? ds : Qs.currentUrl.c) && void 0 !== ss ? ss : "0";
+           uF = null !== (FF = null !== (cF = null !== (IF = null !== UF.q && void 0 !== UF.q ? UF.q : hF.b) && void 0 !== IF ? IF : AF) && void 0 !== cF ? cF : mF.currentUrl.c) && void 0 !== FF ? FF : "0";
```

#### 716. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6081-L6085` → after: `L6130-L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6130-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6130-L6134) · [Before (L6081-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6081-L6085)

```diff
-           gB: null !== (fs = this.gB) && void 0 !== fs ? fs : null,
-           eB: this.hitEId,
-           pB: null !== (Bs = this.lq.sJs) && void 0 !== Bs ? Bs : this.lq.camera.Gds(),
-           RB: fj(this.bloxd, this.YH),
-           SB: Ys
+           Zu: null !== (KF = this.Zu) && void 0 !== KF ? KF : null,
+           ju: this.hitEId,
+           au: null !== (sF = this.Nk.UKF) && void 0 !== sF ? sF : this.Nk.camera.ccF(),
+           wu: Ic(this.bloxd, this.pD),
+           Eu: uF
```

#### 717. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6090` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6139) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6090)

```diff
-         this.bloxd.client.triggerGameCallback("onPlayerAltAction", this.lq.I5, null === (ss = this.gB) || void 0 === ss ? void 0 : ss[0], null === (ds = this.gB) || void 0 === ds ? void 0 : ds[1], null === (xs = this.gB) || void 0 === xs ? void 0 : xs[2], this.targetBlock ? (0, E … [truncated]
+         this.bloxd.client.triggerGameCallback("onPlayerAltAction", this.Nk.lN, null === (FF = this.Zu) || void 0 === FF ? void 0 : FF[0], null === (cF = this.Zu) || void 0 === cF ? void 0 : cF[1], null === (IF = this.Zu) || void 0 === IF ? void 0 : IF[2], this.targetBlock ? (0, o … [truncated]
```

#### 718. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6094` → after: `L6143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6143) · [Before (L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6094)

```diff
-     const Jj = ["length", 3, 60, 0, 4, 1, 33554432, 2, 67108864, "c", "d", 79, 5, "a", "b", "e", null, 175, 51, 10, "string", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", "': ", 212];
+     const Kc = ["length", 0, "a", 3, 1, 6, 5, 2, "b", 4, null, 232, 52, 154, void 0, !1, 210, !0, 237, 64, 98, "c"];
```

#### 719. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6100-L6148` → after: `L6149-L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6149-L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6149-L6162) · [Before (L6100-L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6100-L6148)

```diff
-     }
-     "iFoNBI" in Bj && function(...ss) {
-       ss[Jj[0]] = Jj[3]
-     }(), ((...ss) => {
-       ss[Jj[0]] = Jj[3], "BMsnj93" in Bj && function(...ss) {
-         function ds(...ss) {
-           return ss[Jj[0]] = Jj[5], ss[Jj[3]][Jj[5]] * Jj[8] + (ss[Jj[3]][Jj[3]] < Jj[3] ? Jj[6] | ss[Jj[3]][Jj[3]] : ss[Jj[3]][Jj[3]])
-         }
- 
-         function xs(...ss) {
-           switch (ss[Jj[0]] = Jj[5], ((ss[Jj[3]] & Jj[6]) !== Jj[3]) * Jj[5] + (ss[Jj[3]] < Jj[3]) * Jj[7]) {
-             case Jj[3]:
-               return [ss[Jj[3]] % Jj[6], Math.trunc(ss[Jj[3]] / Jj[8])];
-             case Jj[5]:
-               return [ss[Jj[3]] % Jj[6] - Jj[6], Math.trunc(ss[Jj[3]] / Jj[8]) + Jj[5]];
-             case Jj[7]:
- ... (33 more removed lines; see GitHub link above)
+     }((...FF) => {
+       FF[Kc[0]] = Kc[1], "CDhn8rT" in sc && function(...FF) {
+         Ac(FF[Kc[0]] = Kc[1], FF[Kc[2]] = function(...cF) {
+           return Ac(cF[Kc[0]] = Kc[7], cF[Kc[2]] = [], cF[Kc[3]] = cF[Kc[1]].length, cF[Kc[1]].sort(((FF, cF) => FF - cF)), FF[Kc[4]](cF[Kc[2]], [], Kc[1], cF[Kc[3]], cF[Kc[1]], cF[Kc[4]])), cF[Kc[2]]
+         }, FF[Kc[4]] = function(...cF) {
+           if (Ac(cF[Kc[0]] = Kc[5], cF[Kc[5]] = Kc[10]), !(cF[Kc[6]] < Kc[1])) {
+             if (cF[Kc[6]] === Kc[1]) return cF[Kc[1]].push(cF[Kc[4]]);
+             for (cF[Kc[8]] = cF[Kc[7]]; cF[Kc[8]] < cF[Kc[3]] && !(cF[Kc[9]][cF[Kc[8]]] > cF[Kc[6]]); cF[Kc[8]]++) cF[Kc[8]] > cF[Kc[7]] && cF[Kc[9]][cF[Kc[8]]] === cF[Kc[9]][cF[Kc[8]] - Kc[4]] || Ac(cF[Kc[5]] = Array.from(cF[Kc[4]]), cF[Kc[5]].push(cF[Kc[9]][cF[Kc[8]]]), FF[Kc[4 … [truncated]
+           }
+         }, console.log(FF[Kc[2]]))
+       }(), Ac(FF[Kc[2]] = Kc[1], Ic = (...cF) => {
+         if (Ac(cF[Kc[0]] = Kc[7], cF[Kc[7]] = cF[Kc[1]].getItemId(cF[Kc[4]] === Kc[10] || cF[Kc[4]] === void Kc[1] ? void Kc[1] : cF[Kc[4]].name), cF[Kc[7]] = cF[Kc[7]] << Kc[3]), (Kc[1], VF.isInitSendColyMessage)(VF.sendColyMessage))
+           if (MF.d) cF[Kc[7]] = cF[Kc[7]] | Kc[9];
+           else {
```

#### 720. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6150` → after: `L6164-L6175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6164-L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6164-L6175) · [Before (L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6150)

```diff
-               ss[Jj[0]] = Jj[3]
+               Ac(FF[Kc[0]] = Kc[1], FF[Kc[8]] = function(...cF) {
+                 return cF[Kc[0]] = Kc[7], FF[-Kc[11]]({}, cF[Kc[1]], cF[Kc[4]])
+               }, FF[-Kc[11]] = function(...cF) {
+                 if (Ac(cF[Kc[0]] = Kc[3], cF[-Kc[13]] = {}), cF[Kc[1]][cF[Kc[4]] + cF[Kc[7]]] !== Kc[14]) return cF[Kc[1]][cF[Kc[4]] + cF[Kc[7]]];
+                 if (cF[Kc[4]] === cF[Kc[7]]) return Kc[17];
+                 for (cF[Kc[12]] = Kc[1]; cF[Kc[12]] < cF[Kc[4]].length; cF[Kc[12]]++) cF[-Kc[13]][cF[Kc[4]][cF[Kc[12]]]] === Kc[14] && (cF[-Kc[13]][cF[Kc[4]][cF[Kc[12]]]] = Kc[1]), cF[-Kc[13]][cF[Kc[7]][cF[Kc[12]]]] === Kc[14] && (cF[-Kc[13]][cF[Kc[7]][cF[Kc[12]]]] = Kc[1]), Ac(c … [truncated]
+                 for (cF[Kc[6]] in cF[-Kc[13]])
+                   if (cF[-Kc[13]][cF[Kc[6]]] !== Kc[1]) return cF[Kc[1]][cF[Kc[4]] + cF[Kc[7]]] = Kc[15], Kc[15];
+                 for (cF[Kc[16]] = Kc[4]; cF[Kc[16]] < cF[Kc[4]].length; cF[Kc[16]]++)
+                   if (FF[-Kc[11]](cF[Kc[1]], cF[Kc[4]].substr(Kc[1], cF[Kc[16]]), cF[Kc[7]].substr(Kc[1], cF[Kc[16]])) && FF[-Kc[11]](cF[Kc[1]], cF[Kc[4]].substr(cF[Kc[16]]), cF[Kc[7]].substr(cF[Kc[16]])) || FF[-Kc[11]](cF[Kc[1]], cF[Kc[4]].substr(Kc[1], cF[Kc[16]]), cF[Kc[7]].su … [truncated]
+                 return cF[Kc[1]][cF[Kc[4]] + cF[Kc[7]]] = Kc[15], Kc[15]
+               }, console.log(FF[Kc[8]]))
```

#### 721. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6152` → after: `L6177-L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6177-L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6177-L6178) · [Before (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6152)

```diff
-             if ("bDCpCG" + Jj[13] in Bj && Bs(), ps.butto) {
+             if ("bD7atm" in sc && IF(), VF.butto) cF[Kc[7]] = cF[Kc[7]] | Kc[6];
+             else if (FF[Kc[2]]++ === Kc[9]) {
```

#### 722. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6154-L6205` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6180) · [Before (L6154-L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6154-L6205)

```diff
-                 ss[Jj[0]] = Jj[3]
-               }
-               "e9UtW8D" in Bj && Gs(), ds[Jj[13]] = ds[Jj[13]] | Jj[12]
-             } else if (ss[Jj[9]]++ === Jj[4]) {
-               function Ys() {
-                 const ss = require("big-integer");
-                 module.exports = class {
-                   static randomPrime(...ds) {
-                     ds[Jj[0]] = Jj[5];
-                     const xs = ss.one.shiftLeft(ds[Jj[3]] - Jj[5]),
-                       fs = ss.one.shiftLeft(ds[Jj[3]]).prev();
-                     for (;;) {
-                       let ds = ss.randBetween(xs, fs);
-                       if (ds.isProbablePrime(256)) return ds
-                     }
-                   }
- ... (36 more removed lines; see GitHub link above)
+                 FF[Kc[0]] = Kc[1]
```

#### 723. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6207` → after: `L6182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6182) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6207)

```diff
-               "fhR_ySs" in Bj && Ys(), Gj(ss[Jj[9]] = Jj[3], ds[Jj[13]] = ds[Jj[13]] | Jj[7])
+               "mDL2Ady" in sc && KF(), Ac(FF[Kc[2]] = Kc[1], cF[Kc[7]] = cF[Kc[7]] | Kc[7])
```

#### 724. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6210` → after: `L6185-L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6185-L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6185-L6189) · [Before (L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6210)

```diff
-                 ss[Jj[0]] = Jj[3]
+                 Ac(FF[Kc[0]] = Kc[1], FF[Kc[2]] = function(...FF) {
+                   for (Ac(FF[Kc[0]] = Kc[4], FF[Kc[20]] = FF[Kc[1]].length, FF[Kc[7]] = [], FF[Kc[21]] = Kc[1]), FF[Kc[19]] = Kc[1]; FF[Kc[19]] < FF[Kc[20]]; FF[Kc[19]]++) FF[Kc[7]].push(FF[Kc[19]] !== Kc[1] && FF[Kc[1]][FF[Kc[19]]] > FF[Kc[1]][FF[Kc[19]] - Kc[4]] ? FF[Kc[7]][FF[ … [truncated]
+                   for (FF[Kc[6]] = FF[Kc[20]] - Kc[4]; FF[Kc[6]] >= Kc[1]; FF[Kc[6]]--) FF[Kc[6]] !== FF[Kc[20]] - Kc[4] && FF[Kc[1]][FF[Kc[6]]] > FF[Kc[1]][FF[Kc[6]] + Kc[4]] && (FF[Kc[7]][FF[Kc[6]]] = Math.max(FF[Kc[7]][FF[Kc[6]]], FF[Kc[7]][FF[Kc[6]] + Kc[4]] + Kc[4])), FF[Kc[ … [truncated]
+                   return FF[Kc[21]]
+                 }, console.log(FF[Kc[2]]))
```

#### 725. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6212` → after: `L6191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6191) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6212)

```diff
-               "o7h5FhZ" in Bj && Xs(), ds[Jj[13]] = ds[Jj[13]] | Jj[1]
+               "TIRuMsI" in sc && sF(), cF[Kc[7]] = cF[Kc[7]] | Kc[3]
```

#### 726. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6215-L6216` → after: `L6194-L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6194-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6194-L6195) · [Before (L6215-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6215-L6216)

```diff
-         } else ds[Jj[13]] = ds[Jj[13]] | Jj[5];
-         return ds[Jj[13]]
+         else cF[Kc[7]] = cF[Kc[7]] | Kc[4];
+         return cF[Kc[7]]
```

#### 727. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6220` → after: `L6199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6199) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6220)

```diff
-   41268: (ss, ds, xs) => {
+   41001: (FF, cF, IF) => {
```

#### 728. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6228` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6207) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6228)

```diff
-   41260: (ss, ds, xs) => {
+   40993: (FF, cF, IF) => {
```

#### 729. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6230` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6209) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6230)

```diff
-       e: () => ps
+       d: () => VF
```

#### 730. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6232` → after: `L6211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6211) · [Before (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6232)

```diff
-     var fs = xs(467),
+     var KF = IF(462),
```

#### 731. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6234-L6244` → after: `L6213-L6223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6213-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6213-L6223) · [Before (L6234-L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6234-L6244)

```diff
-       Gs = xs(41268),
-       Ys = xs(2807),
-       Xs = xs(2793),
-       rs = xs(40821),
-       Es = xs(2912),
-       qs = xs(856),
-       Ns = xs(40387),
-       Ks = xs(40271),
-       ws = xs(40380),
-       Ls = xs(41274),
-       Vs = xs(41142);
+       AF = IF(41001),
+       uF = IF(2707),
+       iF = IF(2694),
+       bF = IF(40602),
+       oF = IF(2811),
+       rF = IF(879),
+       GF = IF(40175),
+       kF = IF(40068),
+       QF = IF(40173),
+       YF = IF(41009),
+       zF = IF(40889);
```

#### 732. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6250` → after: `L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6229) · [Before (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6250)

```diff
-         this.lq = void 0, this._playerEId = void 0, this.entityRayStart = [0, 0, 0], this.entityRayOrigin = new Ks.kK, this.entityRayDirection = new Ks.kK, this.entityRay = new ws.d(this.entityRayOrigin, this.entityRayDirection), this.entityHitEId = null, this.lq = ss, this._play … [truncated]
+         this.Nk = void 0, this._playerEId = void 0, this.entityRayStart = [0, 0, 0], this.entityRayOrigin = new kF.vY, this.entityRayDirection = new kF.vY, this.entityRay = new QF.f(this.entityRayOrigin, this.entityRayDirection), this.entityHitEId = null, this.Nk = FF, this._play … [truncated]
```

#### 733. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6254-L6255` → after: `L6233-L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6233-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6233-L6234) · [Before (L6254-L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6254-L6255)

```diff
-         const xs = this.doPickAction(null !== (ds = this.lq.sJs) && void 0 !== ds ? ds : this.lq.camera.Gds(), ss);
-         return this._attackWasBlocked(xs) && xs.localHitPosition && xs.Ess ? {
+         const IF = this.doPickAction(null !== (cF = this.Nk.UKF) && void 0 !== cF ? cF : this.Nk.camera.ccF(), FF);
+         return this._attackWasBlocked(IF) && IF.localHitPosition && IF.i_ ? {
```

#### 734. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6257` → after: `L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6236) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6257)

```diff
-           normal: xs.Ess
+           normal: IF.i_
```

#### 735. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6263` → after: `L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6242) · [Before (L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6263)

```diff
-           Gs = fs.gJs(fs.getLifeformEyePos(this._playerEId, !1)),
+           AF = KF.ksF(KF.getLifeformEyePos(this._playerEId, !1)),
```

#### 736. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6267` → after: `L6246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6246) · [Before (L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6267)

```diff
-           const xs = this._tryDoPick(rs, ss, ds, Xs ? Fs : null),
+           const IF = this._tryDoPick(bF, FF, cF, iF ? BF : null),
```

#### 737. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6270` → after: `L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6249) · [Before (L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6270)

```diff
-           xs.localHitPosition ? Ys = xs.localHitPosition : (Bs().normalize(ss, ss), Ys = Bs().create(), Bs().gq(Ys, rs, ss, 1e3)), Bs().subtract(fs, Ys, Gs), Bs().normalize(fs, fs);
+           IF.localHitPosition ? uF = IF.localHitPosition : (sF().normalize(FF, FF), uF = sF().create(), sF().pk(uF, bF, FF, 1e3)), sF().subtract(KF, uF, AF), sF().normalize(KF, KF);
```

#### 738. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6272` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6251) · [Before (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6272)

```diff
-             ...this._tryDoPick(Gs, fs, ds, Xs ? is : null),
+             ...this._tryDoPick(AF, KF, cF, iF ? JF : null),
```

#### 739. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6276` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6255) · [Before (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6276)

```diff
-         return this._tryDoPick(Gs, ss, ds, Xs ? is : null)
+         return this._tryDoPick(AF, FF, cF, iF ? JF : null)
```

#### 740. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6280` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6259) · [Before (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6280)

```diff
-           fs = xs.gJs(xs.getLifeformEyePos(this._playerEId, !1)),
+           KF = IF.ksF(IF.getLifeformEyePos(this._playerEId, !1)),
```

#### 741. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6282-L6283` → after: `L6261-L6262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6261-L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6261-L6262) · [Before (L6282-L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6282-L6283)

```diff
-           rs = null !== Xs && void 0 !== Xs ? Xs : fs,
-           Es = this._tryDoPick(rs, ss, ds + (Xs ? Bs().FX(Xs, fs) : 0));
+           bF = null !== iF && void 0 !== iF ? iF : KF,
+           oF = this._tryDoPick(bF, FF, cF + (iF ? sF().wr(iF, KF) : 0));
```

#### 742. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6285` → after: `L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6264) · [Before (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6285)

```diff
-         const qs = Bs().FX(Es.localHitPosition, fs);
+         const rF = sF().wr(oF.localHitPosition, KF);
```

#### 743. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6293-L6295` → after: `L6272-L6274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6272-L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6272-L6274) · [Before (L6293-L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6293-L6295)

```diff
-         if (this._playerEId !== this.lq.I5 || 0 === this.lq.camera.Rjs) return null;
-         const xs = null !== (ss = null === (ds = this.lq.CE.mBs()) || void 0 === ds ? void 0 : ds.eye) && void 0 !== ss ? ss : this.lq.CE.camera.globalPosition.cGs();
-         return Bs().sq(xs[0], xs[1], xs[2])
+         if (this._playerEId !== this.Nk.lN || 0 === this.Nk.camera.eFF) return null;
+         const IF = null !== (FF = null === (cF = this.Nk.UG.lAF()) || void 0 === cF ? void 0 : cF.eye) && void 0 !== FF ? FF : this.Nk.UG.camera.globalPosition.fuF();
+         return sF().fi(IF[0], IF[1], IF[2])
```

#### 744. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6306` → after: `L6285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6285) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6306)

```diff
-               ...this._tryDoPick(ss.localOrigin, ds, xs, !0 === fs.visualiseRaycasts ? is : null), localRayOrigin: ss.localOrigin, globalRayOrigin: ss.globalOrigin
+               ...this._tryDoPick(FF.localOrigin, cF, IF, !0 === KF.visualiseRaycasts ? JF : null), localRayOrigin: FF.localOrigin, globalRayOrigin: FF.globalOrigin
```

#### 745. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6311-L6314` → after: `L6290-L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6290-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6290-L6293) · [Before (L6311-L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6311-L6314)

```diff
-         if (this._playerEId === this.lq.I5 && this.lq.camera.ejs < .01) return this.getDefaultWeaponRay();
-         if (!this.lq.uH.HEs(this._playerEId)) return null;
-         const ss = this.lq.uH.RJs(this._playerEId),
-           ds = null === ss || void 0 === ss ? void 0 : ss.Y_;
+         if (this._playerEId === this.Nk.lN && this.Nk.camera.MFF < .01) return this.getDefaultWeaponRay();
+         if (!this.Nk.dD.ArF(this._playerEId)) return null;
+         const FF = this.Nk.dD.YsF(this._playerEId),
+           cF = null === FF || void 0 === FF ? void 0 : FF.Xw;
```

#### 746. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6316` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6295) · [Before (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6316)

```diff
-         const xs = this.lq.CE.B_;
+         const IF = this.Nk.UG.Jw;
```

#### 747. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6322` → after: `L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6301) · [Before (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6322)

```diff
-           Xs = Ks.kK.TransformNormal(new Ks.kK(0, 0, 1), Gs);
+           iF = kF.vY.TransformNormal(new kF.vY(0, 0, 1), AF);
```

#### 748. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6327` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6306) · [Before (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6327)

```diff
-         return this.lq.xds(rs, Es), {
+         return this.Nk.gFF(bF, oF), {
```

#### 749. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6338` → after: `L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6317) · [Before (L6338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6338)

```diff
-             return null !== (ds = this.getHeadRay()) && void 0 !== ds ? ds : this.getDefaultWeaponRay();
+             return null !== (cF = this.getHeadRay()) && void 0 !== cF ? cF : this.getDefaultWeaponRay();
```

#### 750. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6347` → after: `L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6326) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6347)

```diff
-           localOrigin: ss.gJs(ds),
+           localOrigin: FF.ksF(cF),
```

#### 751. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6349` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6328) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6349)

```diff
-           direction: rs.b.copyAimDirection(this.lq, [0, 0, 0]),
+           direction: bF.e.copyAimDirection(this.Nk, [0, 0, 0]),
```

#### 752. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6359` → after: `L6338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6338) · [Before (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6359)

```diff
-           Ess: Ys,
+           i_: uF,
```

#### 753. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6361-L6362` → after: `L6340-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6340-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6340-L6341) · [Before (L6361-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6361-L6362)

```diff
-         } = this.doPickAction(ss, qs.e.entityInteractReach);
-         return ds === Gs.c.HIT_ENTITY ? xs : null
+         } = this.doPickAction(FF, rF.g.entityInteractReach);
+         return cF === AF.c.HIT_ENTITY ? IF : null
```

#### 754. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6366-L6367` → after: `L6345-L6346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6345-L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6345-L6346) · [Before (L6366-L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6366-L6367)

```diff
-         const Gs = null !== (fs = null === (Bs = this.lq.uH.vJs(this._playerEId)) || void 0 === Bs ? void 0 : Bs.ridingVehicleEId) && void 0 !== fs ? fs : null,
-           Ys = this.lq.gJs(ss, null, this.entityRayStart);
+         const AF = null !== (KF = null === (sF = this.Nk.dD.tsF(this._playerEId)) || void 0 === sF ? void 0 : sF.ridingVehicleEId) && void 0 !== KF ? KF : null,
+           uF = this.Nk.ksF(FF, null, this.entityRayStart);
```

#### 755. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6388` → after: `L6367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6367) · [Before (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6388)

```diff
-         const Bs = (0, Ls.d)(this.lq.CE, this.entityRay),
+         const sF = (0, YF.c)(this.Nk.UG, this.entityRay),
```

#### 756. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6390` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6369) · [Before (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6390)

```diff
-           Ys = this.lq.CE.B_.RN(this.entityRayOrigin, this.entityRayDirection, null !== Gs && void 0 !== Gs ? Gs : ss);
+           uF = this.Nk.UG.Jw.qQ(this.entityRayOrigin, this.entityRayDirection, null !== AF && void 0 !== AF ? AF : FF);
```

#### 757. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6392` → after: `L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6371) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6392)

```diff
-         const Xs = null !== (ds = null === Bs || void 0 === Bs || null === (xs = Bs.pickedMesh) || void 0 === xs || null === (fs = xs.metadata) || void 0 === fs ? void 0 : fs.eId) && void 0 !== ds ? ds : null;
+         const iF = null !== (cF = null === sF || void 0 === sF || null === (IF = sF.pickedMesh) || void 0 === IF || null === (KF = IF.metadata) || void 0 === KF ? void 0 : KF.eId) && void 0 !== cF ? cF : null;
```

#### 758. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6411-L6412` → after: `L6390-L6391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6390-L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6390-L6391) · [Before (L6411-L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6411-L6412)

```diff
-         const xs = null !== (ss = null === (ds = this.lq.uH.RJs(this._playerEId)) || void 0 === ds ? void 0 : ds.Y_) && void 0 !== ss ? ss : null,
-           fs = this.lq.CE.B_;
+         const IF = null !== (FF = null === (cF = this.Nk.dD.YsF(this._playerEId)) || void 0 === cF ? void 0 : cF.Xw) && void 0 !== FF ? FF : null,
+           KF = this.Nk.UG.Jw;
```

#### 759. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6416` → after: `L6395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6395) · [Before (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6416)

```diff
-         null !== ss && this.lq.CE.B_.setPickable(ss, !0)
+         null !== FF && this.Nk.UG.Jw.setPickable(FF, !0)
```

#### 760. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6420` → after: `L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6399) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6420)

```diff
-           Ys = fs ? Bs().FX(ss, fs.rJs) : xs,
+           uF = KF ? sF().wr(FF, KF.WKF) : IF,
```

#### 761. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6426` → after: `L6405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6405) · [Before (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6426)

```diff
-           qs = null !== rs ? Bs().sq(Xs.pickedPoint.x, Xs.pickedPoint.y, Xs.pickedPoint.z) : null,
+           rF = null !== bF ? sF().fi(iF.pickedPoint.x, iF.pickedPoint.y, iF.pickedPoint.z) : null,
```

#### 762. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6428` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6407) · [Before (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6428)

```diff
-         null !== qs && Es.lq.xds(qs, Ns);
+         null !== rF && oF.Nk.gFF(rF, GF);
```

#### 763. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6431` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6410) · [Before (L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6431)

```diff
-           const ss = Bs().sq(Xs.pickedPoint.x, Xs.pickedPoint.y, Xs.pickedPoint.z),
+           const FF = sF().fi(iF.pickedPoint.x, iF.pickedPoint.y, iF.pickedPoint.z),
```

#### 764. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6433` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6412) · [Before (L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6433)

```diff
-           Es.lq.xds(ss, xs);
+           oF.Nk.gFF(FF, IF);
```

#### 765. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6440` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6419) · [Before (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6440)

```diff
-             Ess: fs,
+             i_: KF,
```

#### 766. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6446` → after: `L6425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6425) · [Before (L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6446)

```diff
-           Bs().copy(ds, fs.rJs);
+           sF().copy(cF, KF.WKF);
```

#### 767. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6452` → after: `L6431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6431) · [Before (L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6452)

```diff
-             distanceTravelled: Bs().FX(ss, fs.rJs),
+             distanceTravelled: sF().wr(FF, KF.WKF),
```

#### 768. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6455` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6434) · [Before (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6455)

```diff
-             Ess: Ys,
+             i_: uF,
```

#### 769. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6464` → after: `L6443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6443) · [Before (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6464)

```diff
-           Ess: null,
+           i_: null,
```

#### 770. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6471-L6476` → after: `L6450-L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6450-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6450-L6455) · [Before (L6471-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6471-L6476)

```diff
-         const Xs = new Ks.kK(ss[0], ss[1], ss[2]),
-           rs = new Ks.kK(ds[0], ds[1], ds[2]),
-           Es = new ws.d(Xs, rs, xs),
-           qs = (0, Ls.d)(this.lq.CE, Es),
-           Ns = null !== (fs = null === (Bs = qs.pickedMesh) || void 0 === Bs || null === (Gs = Bs.metadata) || void 0 === Gs ? void 0 : Gs.eId) && void 0 !== fs ? fs : null,
-           Vs = this.lq.CE.B_.RN(Xs, rs, null !== (Ys = null !== qs && void 0 !== qs && qs.hit ? qs.distance : null) && void 0 !== Ys ? Ys : xs);
+         const iF = new kF.vY(FF[0], FF[1], FF[2]),
+           bF = new kF.vY(cF[0], cF[1], cF[2]),
+           oF = new QF.f(iF, bF, IF),
+           rF = (0, YF.c)(this.Nk.UG, oF),
+           GF = null !== (KF = null === (sF = rF.pickedMesh) || void 0 === sF || null === (AF = sF.metadata) || void 0 === AF ? void 0 : AF.eId) && void 0 !== KF ? KF : null,
+           zF = this.Nk.UG.Jw.qQ(iF, bF, null !== (uF = null !== rF && void 0 !== rF && rF.hit ? rF.distance : null) && void 0 !== uF ? uF : IF);
```

#### 771. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6483-L6484` → after: `L6462-L6463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6462-L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6462-L6463) · [Before (L6483-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6483-L6484)

```diff
-         const fs = this.lq.mE;
-         return this.lq.vss(ss, ds, xs, ((ss, ds, xs, Bs) => fs.Bjs(ds, xs, Bs)))
+         const KF = this.Nk.NG;
+         return this.Nk.q_(FF, cF, IF, ((FF, cF, IF, sF) => KF.uFF(cF, IF, sF)))
```

#### 772. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6491-L6492` → after: `L6470-L6471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6470-L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6470-L6471) · [Before (L6491-L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6491-L6492)

```diff
-         const Bs = new Ks.kK(ss[0], ss[1], ss[2]),
-           Gs = new Ks.kK(ds[0], ds[1], ds[2]);
+         const sF = new kF.vY(FF[0], FF[1], FF[2]),
+           AF = new kF.vY(cF[0], cF[1], cF[2]);
```

#### 773. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6496-L6497` → after: `L6475-L6476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6475-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6475-L6476) · [Before (L6496-L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6496-L6497)

```diff
-           Xs = (0, Vs.n)(this.lq.CE, "gunRaycastTrace_" + Os++, {
-             positions: [...Bs.cGs(), ...Ys.cGs()],
+           iF = (0, zF.j)(this.Nk.UG, "gunRaycastTrace_" + SF++, {
+             positions: [...sF.fuF(), ...uF.fuF()],
```

#### 774. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6500-L6501` → after: `L6479-L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6479-L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6479-L6480) · [Before (L6500-L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6500-L6501)

```diff
-         Xs.color = fs, Xs.QK = !0, Xs.jL = !1, this.lq.CE.xL(Xs, !1, this.lq.fN), setTimeout((() => {
-           Xs.vy() || Xs.dispose()
+         iF.color = KF, iF.WY = !0, iF.rB = !1, this.Nk.UG.kB(iF, !1, this.Nk.rQ), setTimeout((() => {
+           iF.Ix() || iF.dispose()
```

#### 775. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6506` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6485) · [Before (L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6506)

```diff
-     const vs = [2, 0, 1, 8, "c", "a", "i", "g", 5, 6, "d", 255, "length", 128, "f", 4, "undefined", "e", 15, 63, "fromCodePoint", 7, 12, "push", 200, 143, "h", 181, 9, 123, 91, 189, 8191, 88, 13, 14, 71, 53, null, "b", 165, 10, 107, 223, 87, 100, 33, 242, 161, 127, 3, 168, 42, vo … [truncated]
+     const xF = [99, 0, 1, 8, "c", 104, 212, 16, 5, 173, "d", 255, "length", 117, 71, 4, "undefined", void 0, 187, "b", 238, 63, 6, "fromCodePoint", 7, 12, "push", 3, "h", "i", 91, 8191, 88, 13, 14, !1, 2, 9, "g", "e", "f", "a", "Q", 146, 78, !0, 214, 11, 236, 56, 249, 50, 32, 23, … [truncated]
```

#### 776. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6510-L6512` → after: `L6489-L6491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6489-L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6489-L6491) · [Before (L6510-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6510-L6512)

```diff
-         for (Zs(ss[vs[12]] = vs[2], ss[vs[5]] = 'ABWxvVrYHC^Sc[P1uRZlL!ty6`_iT*{ejI"<b>QmX$q|n+a]h}=JM5dpD@3o7f)G8sFK:kw;4&9zEN(2OU#?.~%/0g,', ss[vs[0]] = "" + (ss[vs[1]] || ""), ss[vs[4]] = ss[vs[0]].length, ss[vs[10]] = [], ss[vs[8]] = vs[1], ss[vs[9]] = vs[1], ss[vs[7]] = -vs[ … [truncated]
-           if (ss[vs[6]] = ss[vs[5]].indexOf(ss[vs[0]][ss[vs[3]]]), ss[vs[6]] !== -vs[2])
-             if (ss[vs[7]] < vs[1]) ss[vs[7]] = ss[vs[6]];
+         for (TF(FF[xF[12]] = xF[2], FF[-xF[5]] = 'ALX6Vlqy!SD[s`7]bfhEBZv.wd<25$|4PC^>c1gk*e~+{(Nm":T},H@j&8)iWuKF;?nG3z#/x%_M9t=Op0IJUaQorRY', FF[-xF[0]] = "" + (FF[xF[1]] || ""), FF[xF[4]] = FF[-xF[0]].length, FF[xF[10]] = [], FF[xF[8]] = xF[1], FF[-xF[9]] = xF[1], FF[xF[7]] =  … [truncated]
+           if (FF[-xF[6]] = FF[-xF[5]].indexOf(FF[-xF[0]][FF[xF[3]]]), FF[-xF[6]] !== -xF[2])
+             if (FF[xF[7]] < xF[1]) FF[xF[7]] = FF[-xF[6]];
```

#### 777. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6514` → after: `L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6493) · [Before (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6514)

```diff
-               Zs(ss[vs[7]] += ss[vs[6]] * vs[30], ss[vs[8]] |= ss[vs[7]] << ss[vs[9]], ss[vs[9]] += (ss[vs[7]] & vs[32]) > vs[33] ? vs[34] : vs[35]);
+               TF(FF[xF[7]] += FF[-xF[6]] * xF[30], FF[xF[8]] |= FF[xF[7]] << FF[-xF[9]], FF[-xF[9]] += (FF[xF[7]] & xF[31]) > xF[32] ? xF[33] : xF[34]);
```

#### 778. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6516-L6517` → after: `L6495-L6496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6495-L6496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6495-L6496) · [Before (L6516-L6517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6516-L6517)

```diff
-                 Zs(ss[vs[10]].push(ss[vs[8]] & vs[11]), ss[vs[8]] >>= vs[3], ss[vs[9]] -= vs[3])
-               } while (ss[vs[9]] > vs[21]);
+                 TF(FF[xF[10]].push(FF[xF[8]] & xF[11]), FF[xF[8]] >>= xF[3], FF[-xF[9]] -= xF[3])
+               } while (FF[-xF[9]] > xF[24]);
```

#### 779. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6519` → after: `L6498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6498) · [Before (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6519)

```diff
-             } return ss[vs[7]] > -vs[2] && ss[vs[10]].push((ss[vs[8]] | ss[vs[7]] << ss[vs[9]]) & vs[11]), Ts(ss[vs[10]])
+             } return FF[xF[7]] > -xF[2] && FF[xF[10]].push((FF[xF[8]] | FF[xF[7]] << FF[-xF[9]]) & xF[11]), qF(FF[xF[10]])
```

#### 780. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6532-L6533` → after: `L6511-L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6511-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6511-L6512) · [Before (L6532-L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6532-L6533)

```diff
-     Zs(us = {}, gs = ['udJ^D2o]eG{RMig"dR6}jMy<GZ_J>4c', '%RA(v"p*8@*pgO>6Cj=i0@@]*!zO|Q~<xG:5_@06k[mTB', 'b@^JY"6bFcYx&7Wbh;~MUI5BF1x3z_Tbqr9H+zd9d3G}H;9`', "?s[pbz89v", 'QR8&/?g*(Z;&"W4_$cyI$O+]AGk7]WyTIdY{p"V/u7Q)>u>Q61_4JwB5GH', '<:gry(&JzPuzg},ttdF*%+j{U@3P"fB>QdHITQ3Zi)Cdsv … [truncated]
-       Zs(ss[vs[12]] = vs[1], ss[vs[4]] = [function() {
+     TF(tF = {}, RF = ["05M$Qz)*u[e7@u9E6SGl7_$>(nu%3WGf*/XxPmELCW}hYdywwL", "s:It,&p^=F]KWiVhDL", "2NO:v=E>5fm,|l", 'H*F9T1#|sf``32>hh*fqb0OL!`E"/)1E|1x@wmOL', "iiOq&W>EPWpFB]|wP@u9O9``q", "2.+tP,)h6WPx62o*", '>}DPt9;wWfS"RVZ>N8l,Bz[ESf!SU]/E9Bqy', "+?xS(MHa(ijycJLwc3[tX_I,rB^z>6 … [truncated]
+       TF(FF[xF[12]] = xF[1], FF[xF[14]] = [function() {
```

#### 781. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6541` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6520) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6541)

```diff
-       }], ss[-vs[13]] = vs[53], ss[vs[0]] = []);
+       }], FF[xF[13]] = xF[17], FF[xF[4]] = []);
```

#### 782. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6543` → after: `L6522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6522) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6543)

```diff
-         Zs(ss[-vs[13]] = Object, ss[vs[0]][vs[23]]("".__proto__.constructor.name))
+         TF(FF[xF[13]] = Object, FF[xF[4]][xF[26]]("".__proto__.constructor.name))
```

#### 783. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6545-L6548` → after: `L6524-L6527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6524-L6527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6524-L6527) · [Before (L6545-L6548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6545-L6548)

```diff
-       ss: for (ss[vs[14]] = vs[1]; ss[vs[14]] < ss[vs[4]][vs[12]]; ss[vs[14]]++) try {
-         for (ss[-vs[13]] = ss[vs[4]][ss[vs[14]]](), ss[vs[15]] = vs[1]; ss[vs[15]] < ss[vs[0]][vs[12]]; ss[vs[15]]++)
-           if (typeof ss[-vs[13]][ss[vs[0]][ss[vs[15]]]] === vs[16]) continue ss;
-         return ss[-vs[13]]
+       FF: for (FF[xF[10]] = xF[1]; FF[xF[10]] < FF[xF[14]][xF[12]]; FF[xF[10]]++) try {
+         for (FF[xF[13]] = FF[xF[14]][FF[xF[10]]](), FF[xF[15]] = xF[1]; FF[xF[15]] < FF[xF[4]][xF[12]]; FF[xF[15]]++)
+           if (typeof FF[xF[13]][FF[xF[4]][FF[xF[15]]]] === xF[16]) continue FF;
+         return FF[xF[13]]
```

#### 784. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6550-L6556` → after: `L6529-L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6529-L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6529-L6535) · [Before (L6550-L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6550-L6556)

```diff
-       return ss[-vs[13]] || this
-     }() || {}, Rs = es.TextDecoder, Ss = es.Uint8Array, bs = es.qE, Ws = es.String || String, cs = es.Array || Array, Hs = function(...ss) {
-       return Zs(ss[vs[12]] = vs[1], ss[-vs[18]] = new cs(vs[13]), ss[-vs[24]] = Ws[vs[20]] || Ws.fromCharCode, ss[vs[17]] = []),
-         function(ds) {
-           var xs, fs, Bs, Gs;
-           for (Zs(fs = void 0, Bs = ds[vs[12]], ss[vs[17]][vs[12]] = vs[1]), Gs = vs[1]; Gs < Bs;) Zs(fs = ds[Gs++], fs <= vs[49] ? xs = fs : fs <= vs[43] ? xs = (31 & fs) << vs[9] | ds[Gs++] & vs[19] : fs <= 239 ? xs = (fs & vs[18]) << vs[22] | (ds[Gs++] & vs[19]) << vs[9] | ds[ … [truncated]
-           return ss[vs[17]].join("")
+       return FF[xF[13]] || this
+     }() || {}, fF = pF.TextDecoder, MF = pF.Uint8Array, eF = pF.zG, DF = pF.String || String, LF = pF.Array || Array, CF = function() {
+       var FF, cF, IF = new LF(xF[58]);
+       return TF(FF = DF[xF[23]] || DF.fromCharCode, cF = []),
+         function(...KF) {
+           for (TF(KF[xF[12]] = xF[2], KF[xF[20]] = xF[17], KF[xF[19]] = xF[17], KF[xF[4]] = KF[xF[1]][xF[12]], cF[xF[12]] = xF[1]), KF[-xF[18]] = xF[1]; KF[-xF[18]] < KF[xF[4]];) TF(KF[xF[19]] = KF[xF[1]][KF[-xF[18]]++], KF[xF[19]] <= xF[57] ? KF[xF[20]] = KF[xF[19]] : KF[xF[19]] … [truncated]
+           return cF.join("")
```

#### 785. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6558-L6559` → after: `L6537-L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6537-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6537-L6561) · [Before (L6558-L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6558-L6559)

```diff
-     }()), (() => {
-       if (vs[54]) {
+     }()), aF(118) + xF[42] in PF && (module.exports = async (FF = () => {
+       throw new Error(aF(119))
+     }) => {
+       function cF(...FF) {
+         for (TF(FF[xF[12]] = xF[2], FF[xF[2]] = 'xy@0?4|GF<id"T}AKCbept,/:sDuQM67rZ>{nq=2]Hf*E;k9v(o^aJ1IBPLhzO5jw#!3[cg&`8WV)R%$m~X+YUSNl._', FF[xF[19]] = "" + (FF[xF[1]] || ""), FF[xF[27]] = FF[xF[19]].length, FF[xF[10]] = [], FF[xF[8]] = xF[1], FF[xF[22]] = xF[1], FF[xF[24]] = … [truncated]
+           if (FF[xF[29]] = FF[xF[2]].indexOf(FF[xF[19]][FF[xF[28]]]), FF[xF[29]] !== -xF[2])
+             if (FF[xF[24]] < xF[1]) FF[xF[24]] = FF[xF[29]];
+             else {
+               TF(FF[xF[24]] += FF[xF[29]] * xF[30], FF[xF[8]] |= FF[xF[24]] << FF[xF[22]], FF[xF[22]] += (FF[xF[24]] & xF[31]) > xF[32] ? xF[33] : xF[34]);
+               do {
+                 TF(FF[xF[10]].push(FF[xF[8]] & xF[11]), FF[xF[8]] >>= xF[3], FF[xF[22]] -= xF[3])
+               } while (FF[xF[22]] > xF[24]);
+               FF[xF[24]] = -xF[2]
+             } return FF[xF[24]] > -xF[2] && FF[xF[10]].push((FF[xF[8]] | FF[xF[24]] << FF[xF[22]]) & xF[11]), qF(FF[xF[10]])
+       }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 786. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6561-L6563` → after: `L6563-L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6563-L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6563-L6565) · [Before (L6561-L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6561-L6563)

```diff
-           for (Zs(ss[vs[12]] = vs[2], ss[vs[43]] = '@NMhKAitTRlma$E~*n"=<gb>I&Z_JxwF;rjYcD!GOoHsC,{)U65d37S2pW9P%k/+Lq^.8`0Vev[y4]Bfu#Q(X}1:?z|', ss[vs[39]] = "" + (ss[vs[1]] || ""), ss[vs[4]] = ss[vs[39]].length, ss[-vs[45]] = [], ss[vs[8]] = vs[1], ss[vs[44]] = vs[1], ss[vs[21] … [truncated]
-             if (ss[vs[6]] = ss[vs[43]].indexOf(ss[vs[39]][ss[vs[26]]]), ss[vs[6]] !== -vs[2])
-               if (ss[vs[21]] < vs[1]) ss[vs[21]] = ss[vs[6]];
+           for (TF(FF[xF[12]] = xF[2], FF[xF[2]] = 'LdgXUTGfrQtqREhFbeBjmlsVDWYSoHaKkAcPZCON:p<n]IJM>uw)_{0(93|v[?75/;z%1!#&}~26+"@i^=y`$.*4x,8', FF[xF[36]] = "" + (FF[xF[1]] || ""), FF[xF[27]] = FF[xF[36]].length, FF[xF[15]] = [], FF[xF[39]] = xF[1], FF[xF[40]] = xF[1], FF[xF[38] … [truncated]
+             if (FF[xF[37]] = FF[xF[2]].indexOf(FF[xF[36]][FF[xF[28]]]), FF[xF[37]] !== -xF[2])
+               if (FF[xF[38]] < xF[1]) FF[xF[38]] = FF[xF[37]];
```

#### 787. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6565` → after: `L6567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6567) · [Before (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6565)

```diff
-                 Zs(ss[vs[21]] += ss[vs[6]] * vs[30], ss[vs[8]] |= ss[vs[21]] << ss[vs[44]], ss[vs[44]] += (ss[vs[21]] & vs[32]) > vs[33] ? vs[34] : vs[35]);
+                 TF(FF[xF[38]] += FF[xF[37]] * xF[30], FF[xF[39]] |= FF[xF[38]] << FF[xF[40]], FF[xF[40]] += (FF[xF[38]] & xF[31]) > xF[32] ? xF[33] : xF[34]);
```

#### 788. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6567-L6570` → after: `L6569-L6572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6569-L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6569-L6572) · [Before (L6567-L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6567-L6570)

```diff
-                   Zs(ss[-vs[45]].push(ss[vs[8]] & vs[11]), ss[vs[8]] >>= vs[3], ss[vs[44]] -= vs[3])
-                 } while (ss[vs[44]] > vs[21]);
-                 ss[vs[21]] = -vs[2]
-               } return ss[vs[21]] > -vs[2] && ss[-vs[45]].push((ss[vs[8]] | ss[vs[21]] << ss[vs[44]]) & vs[11]), Ts(ss[-vs[45]])
+                   TF(FF[xF[15]].push(FF[xF[39]] & xF[11]), FF[xF[39]] >>= xF[3], FF[xF[40]] -= xF[3])
+                 } while (FF[xF[40]] > xF[24]);
+                 FF[xF[38]] = -xF[2]
+               } return FF[xF[38]] > -xF[2] && FF[xF[15]].push((FF[xF[39]] | FF[xF[38]] << FF[xF[40]]) & xF[11]), qF(FF[xF[15]])
```

#### 789. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6578-L6592` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6612) · [Before (L6578-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6578-L6592)

```diff
-           function ds(...ss) {
-             return ss[vs[12]] = vs[2], typeof us[ss[vs[1]]] === vs[16] ? us[ss[vs[1]]] = function(...ss) {
-               for (Zs(ss[vs[12]] = vs[2], ss[vs[5]] = ',~{<F>ld!Jk:h$Y`AtBy1]Tb%/m*sXeHpfGx=|(Vj2KNrz}@.96)wCcIZQgW+?v"^;5M4#[aO_7nDSRL&iqo0uEPU83', ss[vs[39]] = "" + (ss[vs[1]] || ""), ss[-vs[46]] = ss[vs[39]].length, ss[vs[48]] = [], ss[vs[47]] = vs[1], ss[vs[14]] = vs[1], ss[v … [truncated]
-                 if (ss[vs[6]] = ss[vs[5]].indexOf(ss[vs[39]][ss[vs[26]]]), ss[vs[6]] !== -vs[2])
-                   if (ss[vs[21]] < vs[1]) ss[vs[21]] = ss[vs[6]];
-                   else {
-                     Zs(ss[vs[21]] += ss[vs[6]] * vs[30], ss[vs[47]] |= ss[vs[21]] << ss[vs[14]], ss[vs[14]] += (ss[vs[21]] & vs[32]) > vs[33] ? vs[34] : vs[35]);
-                     do {
-                       Zs(ss[vs[48]].push(ss[vs[47]] & vs[11]), ss[vs[47]] >>= vs[3], ss[vs[14]] -= vs[3])
-                     } while (ss[vs[14]] > vs[21]);
-                     ss[vs[21]] = -vs[2]
-                   } return ss[vs[21]] > -vs[2] && ss[vs[48]].push((ss[vs[47]] | ss[vs[21]] << ss[vs[14]]) & vs[11]), Ts(ss[vs[48]])
-             }(gs[ss[vs[1]]]) : us[ss[vs[1]]]
-           }
-           ss[vs[12]] = vs[1], Zs(ss[vs[5]] = ds(121) + ds(122) + ds(vs[29]) + ds(124), ss[vs[39]] = ds(125) + ds(126) + ds(vs[49]) + "?", ss[vs[35]] = ds(vs[13]) + ds(129) + ds(130) + ")", ss[vs[5]].match(ss[vs[39]] + ss[vs[35]]))
+           return FF[xF[12]] = xF[2], typeof tF[FF[xF[1]]] === xF[16] ? tF[FF[xF[1]]] = cF(RF[FF[xF[1]]]) : tF[FF[xF[1]]]
```

#### 790. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6594-L6595` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6614) · [Before (L6594-L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6594-L6595)

```diff
-         Us(120) + "1" in ys && xs();
-         let fs = vs[55];
+         let KF = xF[35];
```

#### 791. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6597-L6601` → after: `L6616-L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6616-L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6616-L6624) · [Before (L6597-L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6597-L6601)

```diff
-           if (!fs && (0, Ys[vs[17]])()) {
-             function ss(...ss) {
-               for (Zs(ss[vs[12]] = vs[2], ss[vs[31]] = '=jToHNnbIMXrYLQw;)&%W}v^Ce[J"G|@/a`4<7U:PO1KR+]hF{sf,B$c2Atlp>S_y(689gZ5qV30?izu!#d~xmD*Ek.', ss[vs[0]] = "" + (ss[vs[1]] || ""), ss[vs[50]] = ss[vs[0]].length, ss[-vs[52]] = [], ss[vs[8]] = vs[1], ss[vs[14]] = vs[1], ss[vs[ … [truncated]
-                 if (ss[vs[28]] = ss[vs[31]].indexOf(ss[vs[0]][ss[vs[26]]]), ss[vs[28]] !== -vs[2])
-                   if (ss[vs[51]] < vs[1]) ss[vs[51]] = ss[vs[28]];
+           if (FF(126) in PF && function(...FF) {
+               FF[xF[12]] = xF[1]
+             }(), !KF && (0, uF[xF[28]])()) {
+             function cF(FF) {
+               var cF, IF, KF, sF, AF, uF, iF;
+               for (TF(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = xF[1], AF = xF[1], uF = -xF[2]), iF = xF[1]; iF < IF; iF++) {
+                 var bF = '87GA]mMJIoSxQ%D#HO4dajK1>`C<fZ=u|;r)Rl5b0T*hFL[eps/k@WyP,z.$tN}&cv6~Ewi_(q^{ng2XB3U!Y:"?9+V'.indexOf(cF[iF]);
+                 if (bF !== -xF[2])
+                   if (uF < xF[1]) uF = bF;
```

#### 792. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6603` → after: `L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6626) · [Before (L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6603)

```diff
-                     Zs(ss[vs[51]] += ss[vs[28]] * vs[30], ss[vs[8]] |= ss[vs[51]] << ss[vs[14]], ss[vs[14]] += (ss[vs[51]] & vs[32]) > vs[33] ? vs[34] : vs[35]);
+                     TF(uF += bF * xF[30], sF |= uF << AF, AF += (uF & xF[31]) > xF[32] ? xF[33] : xF[34]);
```

#### 793. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6605-L6608` → after: `L6628-L6633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6628-L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6628-L6633) · [Before (L6605-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6605-L6608)

```diff
-                       Zs(ss[-vs[52]].push(ss[vs[8]] & vs[11]), ss[vs[8]] >>= vs[3], ss[vs[14]] -= vs[3])
-                     } while (ss[vs[14]] > vs[21]);
-                     ss[vs[51]] = -vs[2]
-                   } return ss[vs[51]] > -vs[2] && ss[-vs[52]].push((ss[vs[8]] | ss[vs[51]] << ss[vs[14]]) & vs[11]), Ts(ss[-vs[52]])
+                       TF(KF.push(sF & xF[11]), sF >>= xF[3], AF -= xF[3])
+                     } while (AF > xF[24]);
+                     uF = -xF[2]
+                   }
+               }
+               return uF > -xF[2] && KF.push((sF | uF << AF) & xF[11]), qF(KF)
```

#### 794. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6614-L6615` → after: `L6639-L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6639-L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6639-L6710) · [Before (L6614-L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6614-L6615)

```diff
-             let xs = vs[53];
-             Zs(fs = vs[54], (0, Xs[ds(131)])(Es.jj, xs))
+             IF(129) + "k" in PF && (module.exports = async (FF = (...FF) => {
+               throw FF[xF[12]] = xF[1], new Error(function(...FF) {
+                 if (FF[xF[12]] = xF[2], typeof tF[FF[xF[1]]] === xF[16]) return tF[FF[xF[1]]] = function(...FF) {
+                   for (TF(FF[xF[12]] = xF[2], FF[xF[41]] = '&BbfEcnVeRmLsiIoUJd:k(|<57OlM9`2/Ygq%#~1;)>3zHw@P6xCQ{[rS.]+v!KD$hX_^"y=TaAZN}*j8G?WuFpt0,4', FF[xF[59]] = "" + (FF[xF[1]] || ""), FF[xF[4]] = FF[xF[59]].length, FF[xF[62]] = [], FF[xF[39]] = xF[1], FF[xF[22]] = xF[1], F … [truncated]
+                     if (FF[xF[37]] = FF[xF[41]].indexOf(FF[xF[59]][FF[xF[60]]]), FF[xF[37]] !== -xF[2])
+                       if (FF[xF[61]] < xF[1]) FF[xF[61]] = FF[xF[37]];
+                       else {
+                         TF(FF[xF[61]] += FF[xF[37]] * xF[30], FF[xF[39]] |= FF[xF[61]] << FF[xF[22]], FF[xF[22]] += (FF[xF[61]] & xF[31]) > xF[32] ? xF[33] : xF[34]);
+                         do {
+                           TF(FF[xF[62]].push(FF[xF[39]] & xF[11]), FF[xF[39]] >>= xF[3], FF[xF[22]] -= xF[3])
+                         } while (FF[xF[22]] > xF[24]);
+                         FF[xF[61]] = -xF[2]
+                       } FF[xF[61]] > -xF[2] && FF[xF[62]].push((FF[xF[39]] | FF[xF[61]] << FF[xF[22]]) & xF[11]);
+                   return qF(FF[xF[62]])
+                 }(RF[FF[xF[1]]]);
+                 return tF[FF[xF[1]]]
+ ... (56 more added lines; see GitHub link above)
```

#### 795. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6617-L6618` → after: `L6712-L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6712-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6712-L6728) · [Before (L6617-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6617-L6618)

```diff
-         }), 7248), (0, Xs[ds(132) + ds(133)])((() => {
-           fs = vs[55]
+         }), 3533), (0, iF[IF(164) + IF(xF[60])])((() => {
+           (function(...FF) {
+             return FF[xF[12]] = xF[2], typeof tF[FF[xF[1]]] === xF[16] ? tF[FF[xF[1]]] = function(...FF) {
+               for (TF(FF[xF[12]] = xF[2], FF[xF[41]] = '*AdpYXDLfkcBJ>n8E[=7@)NCSIlvG2~|./3oHx}VjQb<,yWmsTO6"`$egRt&#w:?Fu!9q1i(5zKUM4h0^+]a%_{rPZ;', FF[xF[36]] = "" + (FF[xF[1]] || ""), FF[xF[4]] = FF[xF[36]].length, FF[xF[10]] = [], FF[-xF[70]] = xF[1], FF[xF[40]] = xF[1], FF[x … [truncated]
+                 if (FF[xF[37]] = FF[xF[41]].indexOf(FF[xF[36]][FF[xF[3]]]), FF[xF[37]] !== -xF[2])
+                   if (FF[xF[38]] < xF[1]) FF[xF[38]] = FF[xF[37]];
+                   else {
+                     TF(FF[xF[38]] += FF[xF[37]] * xF[30], FF[-xF[70]] |= FF[xF[38]] << FF[xF[40]], FF[xF[40]] += (FF[xF[38]] & xF[31]) > xF[32] ? xF[33] : xF[34]);
+                     do {
+                       TF(FF[xF[10]].push(FF[-xF[70]] & xF[11]), FF[-xF[70]] >>= xF[3], FF[xF[40]] -= xF[3])
+                     } while (FF[xF[40]] > xF[24]);
+                     FF[xF[38]] = -xF[2]
+                   } return FF[xF[38]] > -xF[2] && FF[xF[10]].push((FF[-xF[70]] | FF[xF[38]] << FF[xF[40]]) & xF[11]), qF(FF[xF[10]])
+             }(RF[FF[xF[1]]]) : tF[FF[xF[1]]]
+           })(166) in PF && function(...FF) {
+             FF[xF[12]] = xF[1]
+ ... (1 more added lines; see GitHub link above)
```

#### 796. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6623` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6733) · [Before (L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6623)

```diff
-   41419: (ss, ds, xs) => {
+   41153: (FF, cF, IF) => {
```

#### 797. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6631` → after: `L6742-L6743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6742-L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6742-L6743) · [Before (L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6631)

```diff
-       o: () => ps,
+       m: () => SF,
+       q: () => JF,
```

#### 798. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6633-L6636` → after: `L6745-L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6745-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6745-L6746) · [Before (L6633-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6633-L6636)

```diff
-       v: () => is,
-       w: () => ws,
-       y: () => Fs,
-       z: () => rs
+       t: () => BF,
+       w: () => bF
```

#### 799. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6638-L6641` → after: `L6748-L6751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6748-L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6748-L6751) · [Before (L6638-L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6638-L6641)

```diff
-     var fs = xs(41426),
-       Bs = xs(8215),
-       Gs = xs(41433),
-       Ys = xs(3405);
+     var KF = IF(41161),
+       sF = IF(8275),
+       AF = IF(41168),
+       uF = IF(3332);
```

#### 800. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6656` → after: `L6766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6766) · [Before (L6656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6656)

```diff
-       return ss.physicsState.type === Bs.p.GLIDER && ss.movementType === Bs.l.GLIDING && Es(ds)
+       return FF.physicsState.type === sF.n.GLIDER && FF.movementType === sF.m.GLIDING && oF(cF)
```

#### 801. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6665-L6667` → after: `L6775-L6777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6775-L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6775-L6777) · [Before (L6665-L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6665-L6667)

```diff
-       const xs = ss.uH.UJs(ss.I5),
-         fs = ss.uH.qJs(ss.I5);
-       return ss.oR.canAltAction && void 0 !== xs && void 0 !== fs && qs(fs, null === (ds = xs.selectedItem) || void 0 === ds ? void 0 : ds.name) ? (0, Gs.e)(xs.inventory) : 0
+       const IF = FF.dD.RsF(FF.lN),
+         KF = FF.dD.csF(FF.lN);
+       return FF.mV.canAltAction && void 0 !== IF && void 0 !== KF && rF(KF, null === (cF = IF.selectedItem) || void 0 === cF ? void 0 : cF.name) ? (0, AF.d)(IF.inventory) : 0
```

#### 802. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6673` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6783) · [Before (L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6673)

```diff
-     const Ls = new Map(Object.entries(Ys.g).map((ss => {
+     const YF = new Map(Object.entries(uF.e).map((FF => {
```

#### 803. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6683` → after: `L6793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6793) · [Before (L6683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6683)

```diff
-       } = xs, qs = (null !== Xs && void 0 !== Xs ? Xs : []).map((ss => {
+       } = IF, rF = (null !== iF && void 0 !== iF ? iF : []).map((FF => {
```

#### 804. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6691` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6801) · [Before (L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6691)

```diff
-         food: new Set([...null !== Bs && void 0 !== Bs ? Bs : [], ...null !== Gs && void 0 !== Gs ? Gs : [], ...null !== Ys && void 0 !== Ys ? Ys : [], ...qs]),
+         food: new Set([...null !== sF && void 0 !== sF ? sF : [], ...null !== AF && void 0 !== AF ? AF : [], ...null !== uF && void 0 !== uF ? uF : [], ...rF]),
```

#### 805. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6693` → after: `L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6803) · [Before (L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6693)

```diff
-         saddle: rs ? null !== Es && void 0 !== Es ? Es : "Saddle" : null
+         saddle: bF ? null !== oF && void 0 !== oF ? oF : "Saddle" : null
```

#### 806. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6723` → after: `L6833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6833) · [Before (L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6723)

```diff
-   41027: (ss, ds, xs) => {
+   40780: (FF, cF, IF) => {
```

#### 807. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6725` → after: `L6835-L6836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6835-L6836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6835-L6836) · [Before (L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6725)

```diff
-       c: () => hj,
+       b: () => Ec,
+       d: () => gc,
```

#### 808. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6727-L6728` → after: `L6838-L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6838-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6838-L6839) · [Before (L6727-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6727-L6728)

```diff
-       j: () => Fj,
-       l: () => ej,
+       i: () => pc,
+       m: () => Jc,
```

#### 809. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6731-L6732` → after: `L6842-L6843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6842-L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6842-L6843) · [Before (L6731-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6731-L6732)

```diff
-       t: () => xd,
-       u: () => Ij,
+       r: () => hc,
+       s: () => II,
```

#### 810. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6735-L6737` → after: `L6846-L6847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6846-L6847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6846-L6847) · [Before (L6735-L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6735-L6737)

```diff
-       C: () => Yd,
-       D: () => mj,
-       E: () => Sj
+       z: () => Uc,
+       C: () => Mc
```

#### 811. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6739-L6742` → after: `L6849-L6852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6849-L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6849-L6852) · [Before (L6739-L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6739-L6742)

```diff
-     var fs = xs(11351),
-       Bs = xs(41050);
-     const Gs = fs.f.Water.id,
-       Ys = fs.f.Ice.id,
+     var KF = IF(11284),
+       sF = IF(40804);
+     const AF = KF.g.Water.id,
+       uF = KF.g.Ice.id,
```

#### 812. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6753-L6769` → after: `L6863-L6879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6863-L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6863-L6879) · [Before (L6753-L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6753-L6769)

```diff
-       return (null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.meta.rootId) === Gs
-     }
-     var Es = xs(41235),
-       qs = xs(856),
-       Ns = xs(41237),
-       Ks = xs(41248),
-       ws = xs(456),
-       Ls = xs(439),
-       Vs = xs(40190),
-       Fs = xs(5860),
-       is = xs(5900),
-       Os = xs(5046),
-       ps = xs(41035),
-       us = xs(41091),
-       gs = xs(41042),
-       es = xs(41100),
- ... (1 more removed lines; see GitHub link above)
+       return (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta.rootId) === AF
+     }
+     var oF = IF(40970),
+       rF = IF(879),
+       GF = IF(40978),
+       kF = IF(40988),
+       QF = IF(450),
+       YF = IF(432),
+       zF = IF(40013),
+       BF = IF(5791),
+       JF = IF(5818),
+       SF = IF(4970),
+       VF = IF(40787),
+       tF = IF(40837),
+       RF = IF(40789),
+       pF = IF(40841),
+ ... (1 more added lines; see GitHub link above)
```

#### 813. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6771-L6788` → after: `L6881-L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6881-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6881-L6898) · [Before (L6771-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6771-L6788)

```diff
-       bs = xs(2793),
-       Ws = xs(41102),
-       cs = xs(39488),
-       Hs = xs(39486),
-       vs = xs(41106),
-       Us = xs(2912),
-       Ts = xs(19),
-       ys = xs(41112),
-       Zs = xs(41121),
-       Cs = xs(40469),
-       As = xs(41164),
-       zs = xs(5051),
-       as = xs(1429),
-       ls = xs(41178),
-       os = xs(41185),
-       ms = xs(40505),
- ... (2 more removed lines; see GitHub link above)
+       eF = IF(2694),
+       DF = IF(40846),
+       LF = IF(39344),
+       CF = IF(39339),
+       xF = IF(40855),
+       aF = IF(2811),
+       qF = IF(34),
+       PF = IF(40860),
+       TF = IF(40868),
+       dF = IF(40286),
+       XF = IF(40907),
+       yF = IF(4973),
+       lF = IF(1400),
+       HF = IF(40911),
+       OF = IF(40922),
+       UF = IF(40321),
+ ... (2 more added lines; see GitHub link above)
```

#### 814. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6791-L6812` → after: `L6901-L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6901-L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6901-L6922) · [Before (L6791-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6791-L6812)

```diff
-     var ns = xs(40426),
-       Ms = xs(40422),
-       ts = xs(41180),
-       hs = xs(40375),
-       Ds = xs(40833),
-       sj = xs(40704);
-     var jj = xs(41196),
-       dj = xs(40380),
-       xj = xs(41142),
-       fj = xs(40542),
-       Jj = xs(40699),
-       Bj = xs(40434),
-       Gj = xs(40546),
-       Yj = xs(40451),
-       Xj = xs(40737),
-       rj = xs(2807),
- ... (6 more removed lines; see GitHub link above)
+     var jF = IF(40231),
+       NF = IF(40225),
+       wF = IF(40918),
+       EF = IF(40169),
+       gF = IF(40611),
+       WF = IF(40491);
+     var vF = IF(40936),
+       Fc = IF(40173),
+       cc = IF(40889),
+       Ic = IF(40358),
+       Kc = IF(40489),
+       sc = IF(40239),
+       Ac = IF(40360),
+       uc = IF(40253),
+       ic = IF(40522),
+       bc = IF(2707),
+ ... (6 more added lines; see GitHub link above)
```

#### 815. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6814-L6818` → after: `L6924-L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6924-L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6924-L6928) · [Before (L6814-L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6814-L6818)

```diff
-         Helmet: xs(41200),
-         Chestplate: xs(41208),
-         Leggings: xs(41211),
-         Boots: xs(41220),
-         Gauntlets: xs(41226)
+         Helmet: IF(40943),
+         Chestplate: IF(40951),
+         Leggings: IF(40958),
+         Boots: IF(40963),
+         Gauntlets: IF(40966)
```

#### 816. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6823` → after: `L6933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6933) · [Before (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6823)

```diff
-       Ts.k.EE("localBlockMined");
+       qF.k.YG("localBlockMined");
```

#### 817. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6825` → after: `L6935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6935) · [Before (L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6825)

```diff
-         Es = xs.kF(ss[0], ss[1], ss[2]);
+         oF = IF.kS(FF[0], FF[1], FF[2]);
```

#### 818. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6828` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6938) · [Before (L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6828)

```diff
-         Ns = null === (ds = fs.f[qs].solid) || void 0 === ds || ds,
+         GF = null === (cF = KF.g[rF].solid) || void 0 === cF || cF,
```

#### 819. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6830-L6831` → after: `L6940-L6941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6940-L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6940-L6941) · [Before (L6830-L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6830-L6831)

```diff
-       As.k.emit(50, {
-         ...(0, Nj.d)(ss, fs.f[Es].uL, .05, .95),
+       XF.j.emit(50, {
+         ...(0, Gc.b)(FF, KF.g[oF].aB, .05, .95),
```

#### 820. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6838-L6840` → after: `L6948-L6950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6948-L6950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L6948-L6950) · [Before (L6838-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L6838-L6840)

```diff
-       const ws = xs.getClientPredictedOption((0, rj.e)().I5, "fillBrokenBlocksWithWater") ? function(ss, ds, xs, Es, qs) {
-           const Ns = fs.f[qs];
-           if (0 === qs || Ns.UN || qs in Bs.b) return 0;
+       const QF = IF.getClientPredictedOption((0, bc.h)().lN, "fillBrokenBlocksWithWater") ? function(FF, cF, IF, oF, rF) {
+           const GF = KF.g[rF];
+           if (0 === rF || GF.HQ || rF in sF.d) return 0;
```
