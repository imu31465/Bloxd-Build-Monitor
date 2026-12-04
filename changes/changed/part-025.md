# Changed — Bundle Modifications Report (Part 025 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `25 / 167` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (3960 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 653. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5106-L5119` → after: `L5107-L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5107-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5107-L5120) · [Before (L5106-L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5106-L5119)

```diff
-           var gU = this.MtU;
-           ep(this, aU, gU), this.qtU = gU
-         } else this.qtU = null;
-         const pU = this.NaU(),
-           nU = this.qtU;
-         if (nU && !pU(nU.vuU, nU.position[0], nU.position[1], nU.position[2]) && (aU = this.R7(FU, tU, null, pU)), aU) {
-           const UU = this.RtU;
-           ep(this, aU, UU), this.stU = UU
-         } else this.stU = null;
-         (Lp(this.XtU, this.qtU) || UU) && this.emit("targetBlockChanged", this.qtU), (Lp(this.ftU, this.stU) || UU) && this.emit("miningTargetBlockChanged", this.stU)
-       }
-       vtU() {
-         if (this.MtU.vuU = this.fo.aUU(this.MtU.position[0], this.MtU.position[1], this.MtU.position[2]), 0 === this.MtU.vuU && (this.qtU = null, this.CtU = !0), this.stU) {
-           const UU = this.stU,
+           var Gs = this.fJs;
+           OB(this, Bs, Gs), this.Zfs = Gs
+         } else this.Zfs = null;
+         const Ys = this.eJs(),
+           Xs = this.Zfs;
+         if (Xs && !Ys(Xs.vds, Xs.position[0], Xs.position[1], Xs.position[2]) && (Bs = this.vss(xs, fs, null, Ys)), Bs) {
+           const ss = this.BJs;
+           OB(this, Bs, ss), this.lfs = ss
+         } else this.lfs = null;
+         (iB(this.JJs, this.Zfs) || ss) && this.emit("targetBlockChanged", this.Zfs), (iB(this.GJs, this.lfs) || ss) && this.emit("miningTargetBlockChanged", this.lfs)
+       }
+       Afs() {
+         if (this.fJs.vds = this.mE.Jjs(this.fJs.position[0], this.fJs.position[1], this.fJs.position[2]), 0 === this.fJs.vds && (this.Zfs = null, this.Cfs = !0), this.lfs) {
+           const ss = this.lfs,
```

#### 654. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5121-L5122` → after: `L5122-L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5122-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5122-L5123) · [Before (L5121-L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5121-L5122)

```diff
-           UU.vuU = this.fo.aUU(uU[0], uU[1], uU[2]);
-           this.NaU()(UU.vuU, uU[0], uU[1], uU[2]) || (this.stU = null)
+           ss.vds = this.mE.Jjs(ds[0], ds[1], ds[2]);
+           this.eJs()(ss.vds, ds[0], ds[1], ds[2]) || (this.lfs = null)
```

#### 655. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5125-L5126` → after: `L5126-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5126-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5126-L5127) · [Before (L5125-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5125-L5126)

```diff
-       PtU(UU) {
-         this.htU = UU, this.ctU(this.stU)
+       mfs(ss) {
+         this.Ifs = ss, this.Pfs(this.lfs)
```

#### 656. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5128-L5129` → after: `L5129-L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5129-L5130) · [Before (L5128-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5128-L5129)

```diff
-       EtU(UU) {
-         this.ytU = UU, this.ctU?.(this.stU)
+       Qfs(ss) {
+         this.kfs = ss, this.Pfs?.(this.lfs)
```

#### 657. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5131-L5132` → after: `L5132-L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5132-L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5132-L5133) · [Before (L5131-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5131-L5132)

```diff
-       NaU() {
-         return this.GtU || this.btU || this.Co.gUU
+       eJs() {
+         return this.ofs || this.yfs || this.pE.Bjs
```

#### 658. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5144-L5147` → after: `L5145-L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5145-L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5145-L5148) · [Before (L5144-L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5144-L5147)

```diff
-         S_: null,
-         Q_: null,
-         r_: null,
-         B5: () => xp(UU.engine, UU.test, UU.origin, UU.direction, UU.maxDistance, UU.S_, UU.Q_, UU.r_)
+         Xss: null,
+         Ess: null,
+         qss: null,
+         Sss: () => FB(ss.engine, ss.test, ss.origin, ss.direction, ss.maxDistance, ss.Xss, ss.Ess, ss.qss)
```

#### 659. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5154-L5155` → after: `L5155-L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5155-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5155-L5156) · [Before (L5154-L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5154-L5155)

```diff
-       var NU = UU.fo,
-         dU = UU.aK,
+       var rs = ss.mE,
+         Es = ss.fN,
```

#### 660. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5157-L5158` → after: `L5158-L5159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5158-L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5158-L5159) · [Before (L5157-L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5157-L5158)

```diff
-           var gU = NU.aUU(FU + dU[0], tU + dU[1], aU + dU[2]);
-           return uU(gU, FU + dU[0], tU + dU[1], aU + dU[2]) && (UU.Co.Y5(gU) ?? !0)
+           var Gs = rs.Jjs(xs + Es[0], fs + Es[1], Bs + Es[2]);
+           return ds(Gs, xs + Es[0], fs + Es[1], Bs + Es[2]) && (ss.pE.bss(Gs) ?? !0)
```

#### 661. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5160-L5161` → after: `L5161-L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5161-L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5161-L5162) · [Before (L5160-L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5160-L5161)

```diff
-           var aU = NU.aUU(uU + dU[0], FU + dU[1], tU + dU[2]);
-           return UU.Co.IK(aU)
+           var Bs = rs.Jjs(ds + Es[0], xs + Es[1], fs + Es[2]);
+           return ss.pE.CN(Bs)
```

#### 662. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5214-L5215` → after: `L5215-L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5215-L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5215-L5216) · [Before (L5214-L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5214-L5215)

```diff
-       } = uU, aU = 1 !== UU[0] || UU[1] !== FU[0] || UU[2] !== FU[1] || UU[3] !== FU[2] || UU[4] !== uU.vuU || UU[5] !== tU[0] || UU[6] !== tU[1] || UU[7] !== tU[2];
-       return UU[0] = 1, UU[1] = FU[0], UU[2] = FU[1], UU[3] = FU[2], UU[4] = uU.vuU, UU[5] = tU[0], UU[6] = tU[1], UU[7] = tU[2], aU
+       } = ds, Bs = 1 !== ss[0] || ss[1] !== xs[0] || ss[2] !== xs[1] || ss[3] !== xs[2] || ss[4] !== ds.vds || ss[5] !== fs[0] || ss[6] !== fs[1] || ss[7] !== fs[2];
+       return ss[0] = 1, ss[1] = xs[0], ss[2] = xs[1], ss[3] = xs[2], ss[4] = ds.vds, ss[5] = fs[0], ss[6] = fs[1], ss[7] = fs[2], Bs
```

#### 663. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5219` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5220) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5219)

```diff
-       qU().copy(FU.position, uU.HtU), qU().copy(FU.normal, uU.normal), qU().add(FU.Qe, FU.position, FU.normal), qU().copy(FU.S_, uU.position), FU.vuU = UU.fo.aUU(FU.position[0], FU.position[1], FU.position[2])
+       Os().copy(xs.position, ds.EJs), Os().copy(xs.normal, ds.normal), Os().add(xs.OL, xs.position, xs.normal), Os().copy(xs.Xss, ds.position), xs.vds = ss.mE.Jjs(xs.position[0], xs.position[1], xs.position[2])
```

#### 664. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5223-L5242` → after: `L5224-L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5224-L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5224-L5243) · [Before (L5223-L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5223-L5242)

```diff
-       Cp = FU(2863),
-       vp = FU(42102),
-       ip = FU(39061),
-       sp = FU(39051),
-       Gp = FU(2869),
-       Pp = FU(2873),
-       hp = FU(39068),
-       Ep = FU(39035),
-       yp = FU(39032),
-       cp = FU(2880),
-       zp = FU(6279),
-       Jp = FU(39007),
-       Sp = FU(2857),
-       Zp = FU(4770),
-       jp = FU(2204),
-       Qp = FU(36544),
- ... (4 more removed lines; see GitHub link above)
+       gB = xs(2822),
+       eB = xs(42050),
+       RB = xs(38903),
+       SB = xs(38897),
+       bB = xs(2827),
+       WB = xs(2839),
+       cB = xs(38911),
+       HB = xs(38887),
+       vB = xs(38881),
+       UB = xs(2850),
+       TB = xs(6460),
+       yB = xs(38862),
+       ZB = xs(2817),
+       CB = xs(4656),
+       AB = xs(2156),
+       zB = xs(36458),
+ ... (4 more added lines; see GitHub link above)
```

#### 665. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5249` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5250) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5249)

```diff
-           } = await Promise.all([FU.e(658), FU.e(270)]).then((() => FU(56737)));
+           } = await Promise.all([xs.e(658), xs.e(270)]).then((() => xs(56561)));
```

#### 666. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5261-L5262` → after: `L5262-L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5262-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5262-L5263) · [Before (L5261-L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5261-L5262)

```diff
-                 gC: uU,
-                 iL: UU,
+                 LO: ds,
+                 Ew: ss,
```

#### 667. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5269` → after: `L5270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5270) · [Before (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5269)

```diff
-                   return null !== (uU = null === (FU = UU.skyProgramName) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : null
+                   return null !== (ds = null === (xs = ss.skyProgramName) || void 0 === xs ? void 0 : xs.call(ss)) && void 0 !== ds ? ds : null
```

#### 668. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5276` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5277) · [Before (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5276)

```diff
-                   (0, kp.u)(UU.gpuDevice);
+                   (0, oB.v)(ss.gpuDevice);
```

#### 669. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5310-L5311` → after: `L5311-L5312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5311-L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5311-L5312) · [Before (L5310-L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5310-L5311)

```diff
-           pU = null !== (aU = null !== tU && void 0 !== tU ? tU : null === FU || void 0 === FU ? void 0 : FU.message) && void 0 !== aU ? aU : String(FU);
-         (0, Bp.d)("Lite pipeline failed", new Error(`${UU}${gU?` ${gU}`:""}: ${pU} [${uU}]`))
+           Ys = null !== (Bs = null !== fs && void 0 !== fs ? fs : null === xs || void 0 === xs ? void 0 : xs.message) && void 0 !== Bs ? Bs : String(xs);
+         (0, mB.c)("Lite pipeline failed", new Error(`${ss}${Gs?` ${Gs}`:""}: ${Ys} [${ds}]`))
```

#### 670. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5315-L5330` → after: `L5316-L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5316-L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5316-L5332) · [Before (L5315-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5315-L5330)

```diff
-     var lp = FU(380),
-       Op = FU(42122),
-       Tp = FU(22),
-       Hp = FU(4676),
-       mp = FU(5902),
-       wp = FU(364),
-       Yp = FU(36631),
-       Vp = FU(147),
-       Dp = FU(5775),
-       Un = FU(2129),
-       un = FU(5907),
-       Fn = FU(5900),
-       tn = FU(4542),
-       an = FU(4736),
-       gn = FU(39287),
-       pn = FU(4544);
+     var nB = xs(989),
+       MB = xs(42069),
+       tB = xs(16),
+       hB = xs(4575),
+       DB = xs(5770),
+       sG = xs(980),
+       jG = xs(36538),
+       dG = xs(1621),
+       xG = xs(803),
+       fG = xs(5600),
+       JG = xs(2078),
+       BG = xs(5779),
+       GG = xs(5762),
+       YG = xs(4470),
+       XG = xs(4622),
+       rG = xs(39141),
+ ... (1 more added lines; see GitHub link above)
```

#### 671. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5341` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5343) · [Before (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5341)

```diff
-               } = (0, rp.r)(), pU = null === (UU = (0, HU.i)()) || void 0 === UU ? void 0 : UU.Io, nU = null === pU || void 0 === pU ? void 0 : pU.engine, NU = nU ? (0, an.c)(nU) : null, dU = (0, wp.c)();
+               } = (0, aB.p)(), Ys = null === (ss = (0, Ms.e)()) || void 0 === ss ? void 0 : ss.CE, Xs = null === Ys || void 0 === Ys ? void 0 : Ys.engine, rs = Xs ? (0, XG.h)(Xs) : null, Es = (0, sG.g)();
```

#### 672. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5346-L5351` → after: `L5348-L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5348-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5348-L5353) · [Before (L5346-L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5346-L5351)

```diff
-                 budgetBasis: (0, gn.f)(),
-                 renderBackend: pU && nU ? (0, pn.b)(pU) : null,
-                 antiAliasing: (0, an.b)(tn.b.getRendererMsaa(), !1),
-                 pixelScale: (0, an.l)(),
-                 canvasSizeLargest: null !== (uU = null === NU || void 0 === NU ? void 0 : NU.largest) && void 0 !== uU ? uU : null,
-                 canvasSizeSmallest: null !== (FU = null === NU || void 0 === NU ? void 0 : NU.smallest) && void 0 !== FU ? FU : null,
+                 budgetBasis: (0, rG.h)(),
+                 renderBackend: Ys && Xs ? (0, EG.c)(Ys) : null,
+                 antiAliasing: (0, XG.e)(YG.e.getRendererMsaa(), !1),
+                 pixelScale: (0, XG.r)(),
+                 canvasSizeLargest: null !== (ds = null === rs || void 0 === rs ? void 0 : rs.largest) && void 0 !== ds ? ds : null,
+                 canvasSizeSmallest: null !== (xs = null === rs || void 0 === rs ? void 0 : rs.smallest) && void 0 !== xs ? xs : null,
```

#### 673. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5363` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5365) · [Before (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5363)

```diff
-       (0, un.b)(UU, uU, FU, (0, Fn.b)(tU), aU)
+       (0, BG.e)(ss, ds, xs, (0, GG.c)(fs), Bs)
```

#### 674. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5369-L5370` → after: `L5371-L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5371-L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5371-L5372) · [Before (L5369-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5369-L5370)

```diff
-       const uU = bu.i.getItem(dn);
-       return !("number" === typeof uU && Date.now() - uU < 3e5) && UU.canRejoin() && bu.i.setItem(dn, Date.now())
+       const ds = ij.m.getItem(KG);
+       return !("number" === typeof ds && Date.now() - ds < 3e5) && ss.canRejoin() && ij.m.setItem(KG, Date.now())
```

#### 675. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5373` → after: `L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5375) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5373)

```diff
-       bo(UU, uU) {
+       iE(ss, ds) {
```

#### 676. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5382` → after: `L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5384) · [Before (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5382)

```diff
-         return !0 === (null === (UU = (0, HU.e)()) || void 0 === UU ? void 0 : UU.client.isConnectedToServer())
+         return !0 === (null === (ss = (0, Ms.d)()) || void 0 === ss ? void 0 : ss.client.isConnectedToServer())
```

#### 677. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5386` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5388) · [Before (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5386)

```diff
-         return !0 === (null === (UU = (0, HU.e)()) || void 0 === UU ? void 0 : UU.client.isReplayMode())
+         return !0 === (null === (ss = (0, Ms.d)()) || void 0 === ss ? void 0 : ss.client.isReplayMode())
```

#### 678. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5390` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5392) · [Before (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5390)

```diff
-         return !(0, Vp.isDiscordClient)() && null !== (null !== (UU = null === (uU = (0, HU.e)().client.getConnectionInfo()) || void 0 === uU ? void 0 : uU.lobbyName) && void 0 !== UU ? UU : null)
+         return !(0, xG.isDiscordClient)() && !(0, dG.j)() && null !== (null !== (ss = null === (ds = (0, Ms.d)().client.getConnectionInfo()) || void 0 === ds ? void 0 : ds.lobbyName) && void 0 !== ss ? ss : null)
```

#### 679. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5393` → after: `L5395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5395) · [Before (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5393)

```diff
-         (0, Dp.g)(), (0, HU.e)().client.leaveGameUnwanted({
+         (0, fG.h)(), (0, Ms.d)().client.leaveGameUnwanted({
```

#### 680. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5404` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5406) · [Before (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5404)

```diff
-         (0, Hp.d)(Nn)
+         (0, hB.c)(NG)
```

#### 681. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5410` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5412) · [Before (L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5410)

```diff
-         const uU = (0, wp.c)();
+         const ds = (0, sG.g)();
```

#### 682. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5414` → after: `L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5416) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5414)

```diff
-         return (0, Un.n)(UU)
+         return (0, JG.o)(ss)
```

#### 683. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5437` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5439) · [Before (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5437)

```diff
-         this.actions.bo(`webgl_restored_${uU}_${(0,mp.f)(UU-this.lostAt)}`, `WebGL${this.webGlVersion} context restored (${uU})`), this.lostAt = null, this.restoredAt = UU, this.clearTimers()
+         this.actions.iE(`webgl_restored_${ds}_${(0,DB.m)(ss-this.lostAt)}`, `WebGL${this.webGlVersion} context restored (${ds})`), this.lostAt = null, this.restoredAt = ss, this.clearTimers()
```

#### 684. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5448-L5449` → after: `L5450-L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5450-L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5450-L5451) · [Before (L5448-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5448-L5449)

```diff
-         } = (0, mp.t)("webgl_lost", this.startedAt, UU), aU = `webgl${this.webGlVersion} ${FU} up${(0,mp.d)(UU-this.startedAt)}: ${uU}`;
-         (0, Bp.d)(mp.c.WebGL2, new Error(aU)), this.actions.reportLoss(tU, `WebGL${this.webGlVersion} context lost: ${aU}`)
+         } = (0, DB.A)("webgl_lost", this.startedAt, ss), Bs = `webgl${this.webGlVersion} ${xs} up${(0,DB.g)(ss-this.startedAt)}: ${ds}`;
+         (0, mB.c)(DB.e.WebGL2, new Error(Bs)), this.actions.reportLoss(fs, `WebGL${this.webGlVersion} context lost: ${Bs}`)
```

#### 685. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5479` → after: `L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5481) · [Before (L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5479)

```diff
-         if (!this.actions.inGame()) return this.waiting || (this.waiting = !0, this.actions.bo(`webgl_waiting_${uU}`, `WebGL${this.webGlVersion} context not restored: waiting for a game`)), this.restoreDidNotHold = !1, void this.armTimers(UU);
+         if (!this.actions.inGame()) return this.waiting || (this.waiting = !0, this.actions.iE(`webgl_waiting_${ds}`, `WebGL${this.webGlVersion} context not restored: waiting for a game`)), this.restoreDidNotHold = !1, void this.armTimers(ss);
```

#### 686. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5481-L5483` → after: `L5483-L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5483-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5483-L5485) · [Before (L5481-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5481-L5483)

```diff
-         const FU = (0, mp.f)(performance.now() - UU);
-         if (An(this.actions)) return this.actions.bo(`webgl_rejoin_${uU}_${FU}`, `WebGL${this.webGlVersion} context not restored: rejoining`), void this.actions.rejoin();
-         this.actions.bo(`webgl_end_${uU}_${FU}`, `WebGL${this.webGlVersion} context not restored: game ended`), this.actions.end()
+         const xs = (0, DB.m)(performance.now() - ss);
+         if (wG(this.actions)) return this.actions.iE(`webgl_rejoin_${ds}_${xs}`, `WebGL${this.webGlVersion} context not restored: rejoining`), void this.actions.rejoin();
+         this.actions.iE(`webgl_end_${ds}_${xs}`, `WebGL${this.webGlVersion} context not restored: game ended`), this.actions.end()
```

#### 687. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5491-L5493` → after: `L5493-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5493-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5493-L5495) · [Before (L5491-L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5491-L5493)

```diff
-     var Ln = FU(888),
-       en = FU(4437),
-       bn = FU(6031);
+     var iG = xs(1176),
+       OG = xs(4348),
+       pG = xs(5924);
```

#### 688. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5505` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5507) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5505)

```diff
-       } = UU.iL;
+       } = ss.Ew;
```

#### 689. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5507-L5508` → after: `L5509-L5510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5509-L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5509-L5510) · [Before (L5507-L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5507-L5508)

```diff
-         (0, kp.e)(FU) || ((0, Yp.h)(), (0, en.q)("webgpuloss") && (0, bn.c)((UU => {
-           UU.noteWebGpuLoss("js", !0 === tU.framesRefused ? `${tU.reason} frames refused` : tU.reason, tU.message)
+         (0, oB.d)(xs) || ((0, jG.c)(), (0, OG.p)("webgpuloss") && (0, pG.c)((ss => {
+           ss.noteWebGpuLoss("js", !0 === fs.framesRefused ? `${fs.reason} frames refused` : fs.reason, fs.message)
```

#### 690. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5513` → after: `L5515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5515) · [Before (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5513)

```diff
-             pU = (0, mp.l)(!0 === FU.framesRefused, FU.message, "destroyed" === FU.reason),
+             Ys = (0, DB.r)(!0 === xs.framesRefused, xs.message, "destroyed" === xs.reason),
```

#### 691. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5518` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5520) · [Before (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5518)

```diff
-           Tp.d.turnOffWebGpuAfterDeviceLoss(void 0, !1, (0, lp.r)(!0 === FU.framesRefused ? "frames_refused" : FU.reason, FU.message)), NU || (Cn.gaveUp = !0);
+           tB.c.turnOffWebGpuAfterDeviceLoss(void 0, !1, (0, nB.o)(!0 === xs.framesRefused ? "frames_refused" : xs.reason, xs.message)), rs || (gG.gaveUp = !0);
```

#### 692. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5526` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5528) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5526)

```diff
-             } = (0, mp.t)(FU, tU, aU);
+             } = (0, DB.A)(xs, fs, Bs);
```

#### 693. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5528` → after: `L5530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5530) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5528)

```diff
-               detail: `${FU} ${gU} up${(0,mp.d)(aU-tU)} ${(0,mp.j)(UU.adapterInfo)}: ${uU}`,
+               detail: `${xs} ${Gs} up${(0,DB.g)(Bs-fs)} ${(0,DB.n)(ss.adapterInfo)}: ${ds}`,
```

#### 694. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5532` → after: `L5534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5534) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5532)

```diff
-           if ((0, Bp.d)(mp.c.WebGPU, oU), nn(oU, AU), NU) return Cn.restores++, void
+           if ((0, mB.c)(DB.e.WebGPU, Ns), qG(Ns, qs), rs) return gG.restores++, void
```

#### 695. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5535` → after: `L5537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5537) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5535)

```diff
-               "no_adapter" === (0, Op.c)(uU) ? (console.warn("Lite could not be built again: no WebGPU adapter"), UU.bo(`${tU}_restore_no_adapter`, "WebGPU device lost to the browser: no adapter to restore on", !0)) : uU instanceof Ln.c ? (console.warn(uU.message), UU.bo(`${tU}_r … [truncated]
+               "no_adapter" === (0, MB.b)(ds) ? (console.warn("Lite could not be built again: no WebGPU adapter"), ss.iE(`${fs}_restore_no_adapter`, "WebGPU device lost to the browser: no adapter to restore on", !0)) : ds instanceof iG.e ? (console.warn(ds.message), ss.iE(`${fs}_r … [truncated]
```

#### 696. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5538` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5540) · [Before (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5538)

```diff
-               (0, Ln.h)(FU(), qn, "Lite was not built again in 15 s", (UU => {
+               (0, iG.j)(xs(), uG, "Lite was not built again in 15 s", (ss => {
```

#### 697. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5554` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5556) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5554)

```diff
-                   UU.bo(`${tU}_restored_${(0,mp.f)(nU-aU)}_t${(0,mp.f)(uU-nU)}`, "WebGPU device lost to the browser: restored")
+                   ss.iE(`${fs}_restored_${(0,DB.m)(Xs-Bs)}_t${(0,DB.m)(ds-Xs)}`, "WebGPU device lost to the browser: restored")
```

#### 698. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5562` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5564) · [Before (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5562)

```diff
-           (0, Hp.d)(Nn)
+           (0, hB.c)(NG)
```

#### 699. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5572` → after: `L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5574) · [Before (L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5572)

```diff
-         if (!aU && !UU.replaying()) return tU || UU.bo(`${uU}_waiting`, "WebGPU device lost to the browser: waiting for a game", !0), void setTimeout((() => {
+         if (!Bs && !ss.replaying()) return fs || ss.iE(`${ds}_waiting`, "WebGPU device lost to the browser: waiting for a game", !0), void setTimeout((() => {
```

#### 700. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5575-L5577` → after: `L5577-L5579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5577-L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5577-L5579) · [Before (L5575-L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5575-L5577)

```diff
-         const gU = (0, mp.f)(performance.now() - FU);
-         if (aU && An(UU)) return UU.bo(`${uU}_rejoin_${gU}`, "WebGPU device lost to the browser: rejoining", !0), void UU.rejoin();
-         UU.bo(`${uU}_end_${gU}`, "WebGPU device lost to the browser: game ended", !0), UU.end()
+         const Gs = (0, DB.m)(performance.now() - xs);
+         if (Bs && wG(ss)) return ss.iE(`${ds}_rejoin_${Gs}`, "WebGPU device lost to the browser: rejoining", !0), void ss.rejoin();
+         ss.iE(`${ds}_end_${Gs}`, "WebGPU device lost to the browser: game ended", !0), ss.end()
```

#### 701. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5601` → after: `L5603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5603) · [Before (L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5601)

```diff
-       const uU = null === (UU = (0, HU.e)()) || void 0 === UU ? void 0 : UU.client;
+       const ds = null === (ss = (0, Ms.d)()) || void 0 === ss ? void 0 : ss.client;
```

#### 702. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5612` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5614) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5612)

```diff
-       eU.h.ao("unrecoverableError", hn)
+       Fs.k.EE("unrecoverableError", WG)
```

#### 703. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5614-L5615` → after: `L5616-L5617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5616-L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5616-L5617) · [Before (L5614-L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5614-L5615)

```diff
-     var zn = FU(41759),
-       Jn = FU(39721);
+     var UG = xs(41692),
+       TG = xs(39551);
```

#### 704. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5647-L5648` → after: `L5649-L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5649-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5649-L5650) · [Before (L5647-L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5647-L5648)

```diff
-         vy: function(uU, FU) {
-           FU.speedMultiplier = new Jn.h, FU.jumpMultiplier = new Jn.h, FU.cameraDirection = qU().create(),
+         pH: function(ds, xs) {
+           xs.speedMultiplier = new TG.k, xs.jumpMultiplier = new TG.k, xs.cameraDirection = Os().create(),
```

#### 705. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5652` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5654) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5652)

```diff
-                 FU.pose = uU, tU && qU().set(FU.meshOffset, tU[0], tU[1], tU[2]), aU && UU.bloxd.removeFromEyeHeightCache(FU.GV)
+                 xs.pose = ds, fs && Os().set(xs.meshOffset, fs[0], fs[1], fs[2]), Bs && ss.bloxd.removeFromEyeHeightCache(xs.e_)
```

#### 706. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5655` → after: `L5657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5657) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5655)

```diff
-                 qU().set(FU.meshOffset, uU, tU, aU), gU && UU.bloxd.removeFromEyeHeightCache(FU.GV)
+                 Os().set(xs.meshOffset, ds, fs, Bs), Gs && ss.bloxd.removeFromEyeHeightCache(xs.e_)
```

#### 707. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5657` → after: `L5659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5659) · [Before (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5657)

```diff
-                 FU.crouching !== uU && (FU.crouching = uU, UU.bloxd.removeFromEyeHeightCache(FU.GV))
+                 xs.crouching !== ds && (xs.crouching = ds, ss.bloxd.removeFromEyeHeightCache(xs.e_))
```

#### 708. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5659` → after: `L5661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5661) · [Before (L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5659)

```diff
-                 uU === UU.pY && (FU.armSwinging = !0, FU._armSwungLastTick = !0, FU._renderTickSinceSwing = !1, FU._tickSinceSwing = !1)
+                 ds === ss.I5 && (xs.armSwinging = !0, xs._armSwungLastTick = !0, xs._renderTickSinceSwing = !1, xs._tickSinceSwing = !1)
```

#### 709. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5663` → after: `L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5665) · [Before (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5663)

```diff
-         qT: null,
+         rD: null,
```

#### 710. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5665` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5667) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5665)

```diff
-           for (const tU of FU) tU.GV === UU.pY && (!tU._armSwungLastTick && tU._tickSinceSwing && tU._renderTickSinceSwing && (tU.armSwinging = !1), tU._tickSinceSwing = !0, tU._armSwungLastTick = !1, tU.hitInPrevTick = !1)
+           for (const fs of xs) fs.e_ === ss.I5 && (!fs._armSwungLastTick && fs._tickSinceSwing && fs._renderTickSinceSwing && (fs.armSwinging = !1), fs._tickSinceSwing = !0, fs._armSwungLastTick = !1, fs.hitInPrevTick = !1)
```

#### 711. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5667-L5668` → after: `L5669-L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5669-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5669-L5670) · [Before (L5667-L5668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5667-L5668)

```diff
-         Py: function(uU, FU) {
-           for (const tU of FU) tU.GV === UU.pY && (tU._renderTickSinceSwing = !0)
+         UH: function(ds, xs) {
+           for (const fs of xs) fs.e_ === ss.I5 && (fs._renderTickSinceSwing = !0)
```

#### 712. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5672-L5673` → after: `L5674-L5675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5674-L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5674-L5675) · [Before (L5672-L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5672-L5673)

```diff
-     var Zn = FU(41540),
-       jn = FU(41336);
+     var ZG = xs(41449),
+       CG = xs(41237);
```

#### 713. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5686-L5687` → after: `L5688-L5689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5688-L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5688-L5689) · [Before (L5686-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5686-L5687)

```diff
-         vy: function(uU, FU) {
-           if (FU.inventory || (FU.inventory = new jn.e(UU, FU, rU.s)), !FU.opWrapper) {
+         pH: function(ds, xs) {
+           if (xs.inventory || (xs.inventory = new CG.c(ss, xs, As.u)), !xs.opWrapper) {
```

#### 714. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5691` → after: `L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5693) · [Before (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5691)

```diff
-             FU.opWrapper = new Zn.b(UU, FU.inventory, {
+             xs.opWrapper = new ZG.e(ss, xs.inventory, {
```

#### 715. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5696` → after: `L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5698) · [Before (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5696)

```diff
-         qT: null,
+         rD: null,
```

#### 716. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5710` → after: `L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5712) · [Before (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5710)

```diff
-           tt: !1,
+           Ls: !1,
```

#### 717. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5716-L5719` → after: `L5718-L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5718-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5718-L5721) · [Before (L5716-L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5716-L5719)

```diff
-     var In = FU(4742),
-       kn = FU(42118),
-       Bn = FU(139),
-       Mn = FU(326);
+     var aG = xs(4630),
+       lG = xs(42067),
+       oG = xs(801),
+       mG = xs(930);
```

#### 718. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5835` → after: `L5837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5837) · [Before (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5835)

```diff
-           return !0 === (null === UU || void 0 === UU ? void 0 : UU[wg.f]) ? "terrain" : !0 === (null === UU || void 0 === UU ? void 0 : UU[yt.t]) ? "objectBlocks" : !0 === (null === UU || void 0 === UU ? void 0 : UU[yt.C]) ? "textPlanes" : -1 === uU ? "sky" : "other"
+           return !0 === (null === ss || void 0 === ss ? void 0 : ss[jB.i]) ? "terrain" : !0 === (null === ss || void 0 === ss ? void 0 : ss[Hx.r]) ? "objectBlocks" : !0 === (null === ss || void 0 === ss ? void 0 : ss[Hx.F]) ? "textPlanes" : -1 === ds ? "sky" : "other"
```

#### 719. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5837` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5839) · [Before (L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5837)

```diff
-         "other" === WU && oU.saU && (WU = "entityParts");
+         "other" === Ks && Ns.zJs && (Ks = "entityParts");
```

#### 720. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5839` → after: `L5841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5841) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5839)

```diff
-             return "terrain" === UU ? FU ? `${null===tU||void 0===tU?void 0:tU[wg.c]}:${null===tU||void 0===tU?void 0:tU[wg.e]}` : "(all)" : "textPlanes" === UU ? "(all)" : "objectBlocks" === UU || "entityParts" === UU ? uU : (aU = uU).split(/[|:#]/)[0].replace(/\d+$/, "") || aU;
+             return "terrain" === ss ? xs ? `${null===fs||void 0===fs?void 0:fs[jB.f]}:${null===fs||void 0===fs?void 0:fs[jB.g]}` : "(all)" : "textPlanes" === ss ? "(all)" : "objectBlocks" === ss || "entityParts" === ss ? ds : (Bs = ds).split(/[|:#]/)[0].replace(/\d+$/, "") || Bs;
```

#### 721. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5842` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5844) · [Before (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5842)

```diff
-           xU = `${WU}\0${KU}`;
+           Ls = `${Ks}\0${ws}`;
```

#### 722. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5853` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5855) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5853)

```diff
-         const eU = null !== (aU = oU.iFU) && void 0 !== aU ? aU : 0;
+         const Fs = null !== (Bs = Ns.Axs) && void 0 !== Bs ? Bs : 0;
```

#### 723. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5855-L5856` → after: `L5857-L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5857-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5857-L5858) · [Before (L5855-L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5855-L5856)

```diff
-           dU++, nU.add(`${null===AU||void 0===AU?void 0:AU[wg.c]}:${null===AU||void 0===AU?void 0:AU[wg.e]}`);
-           const UU = null === AU || void 0 === AU ? void 0 : AU[yt.w];
+           Es++, Xs.add(`${null===qs||void 0===qs?void 0:qs[jB.f]}:${null===qs||void 0===qs?void 0:qs[jB.g]}`);
+           const ss = null === qs || void 0 === qs ? void 0 : qs[Hx.v];
```

#### 724. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5858` → after: `L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5860) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5858)

```diff
-           if (UU) NU.set(UU, (null !== (bU = NU.get(UU)) && void 0 !== bU ? bU : 0) + 1)
+           if (ss) rs.set(ss, (null !== (is = rs.get(ss)) && void 0 !== is ? is : 0) + 1)
```

#### 725. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5875` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5877) · [Before (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5875)

```diff
-       return (0, pn.g)(UU.Io).backendName
+       return (0, EG.k)(ss.CE).backendName
```

#### 726. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5902` → after: `L5904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5904) · [Before (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5902)

```diff
-       return null !== (uU = null === (FU = UU.Io.iL) || void 0 === FU ? void 0 : FU.LFU) && void 0 !== uU ? uU : null
+       return null !== (ds = null === (xs = ss.CE.Ew) || void 0 === xs ? void 0 : xs.Uxs) && void 0 !== ds ? ds : null
```

#### 727. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5907` → after: `L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5909) · [Before (L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5907)

```diff
-       return null !== (uU = null === (FU = UU.Io.iL) || void 0 === FU ? void 0 : FU.modelMeshes) && void 0 !== uU ? uU : null
+       return null !== (ds = null === (xs = ss.CE.Ew) || void 0 === xs ? void 0 : xs.modelMeshes) && void 0 !== ds ? ds : null
```

#### 728. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5912` → after: `L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5914) · [Before (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5912)

```diff
-       return UU.Io.vY().getActiveMeshes().length + (null !== (uU = null === (FU = Vn(UU)) || void 0 === FU ? void 0 : FU.drawStats().selected) && void 0 !== uU ? uU : 0) + (null !== (tU = null === (aU = Dn(UU)) || void 0 === aU ? void 0 : aU.selectedCount) && void 0 !== tU ? tU : … [truncated]
+       return ss.CE.x_().getActiveMeshes().length + (null !== (ds = null === (xs = sY(ss)) || void 0 === xs ? void 0 : xs.drawStats().selected) && void 0 !== ds ? ds : 0) + (null !== (fs = null === (Bs = jY(ss)) || void 0 === Bs ? void 0 : Bs.selectedCount) && void 0 !== fs ? fs : … [truncated]
```

#### 729. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5916-L5917` → after: `L5918-L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5918-L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5918-L5919) · [Before (L5916-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5916-L5917)

```diff
-       const uU = UU.Io.vY(),
-         FU = Rn(UU.Io.engine),
+       const ds = ss.CE.x_(),
+         xs = QG(ss.CE.engine),
```

#### 730. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5931` → after: `L5933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5933) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5931)

```diff
-         return null !== (UU = (0, Ip.o)(mn)) && void 0 !== UU && UU
+         return null !== (ss = (0, lB.q)(tG)) && void 0 !== ss && ss
```

#### 731. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5933` → after: `L5935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5935) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5933)

```diff
-       uU && !UU.Io.iL && function(UU) {
+       ds && !ss.CE.Ew && function(ss) {
```

#### 732. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5962` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5964) · [Before (L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5962)

```diff
-       }(UU.Io.engine);
+       }(ss.CE.engine);
```

#### 733. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5967` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5969) · [Before (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5967)

```diff
-         const aU = Hn(UU.Io.vY(), null !== (uU = tU.terrainByChunk) && void 0 !== uU && uU, Vn(UU), Dn(UU));
+         const Bs = MG(ss.CE.x_(), null !== (ds = fs.terrainByChunk) && void 0 !== ds && ds, sY(ss), jY(ss));
```

#### 734. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5972-L5974` → after: `L5974-L5976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5974-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5974-L5976) · [Before (L5972-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5972-L5974)

```diff
-           } = uU, pU = null === FU.residual ? "not counted (?drawcalls=1)" : `${FU.residual>=0?"+":""}${FU.residual}`;
-           console.info(`${FU.backend} \xb7 ${uU.dispatched.total} dispatched \xb7 ${FU.activeMeshes} active meshes \xb7 residual ${pU}`), console.table(uU.rows.slice(0, tU));
-           const nU = UU.DL.TFU.length,
+           } = ds, Ys = null === xs.residual ? "not counted (?drawcalls=1)" : `${xs.residual>=0?"+":""}${xs.residual}`;
+           console.info(`${xs.backend} \xb7 ${ds.dispatched.total} dispatched \xb7 ${xs.activeMeshes} active meshes \xb7 residual ${Ys}`), console.table(ds.rows.slice(0, fs));
+           const Xs = ss.mw.Yfs.length,
```

#### 735. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5976-L5977` → after: `L5978-L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5978-L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5978-L5979) · [Before (L5976-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5976-L5977)

```diff
-           console.info([`terrain      ${aU.meshes} meshes \xb7 ${aU.chunkColumns} chunk columns \xb7 ${aU.octreeBlocks} octree blocks \xb7 max ${aU.maxMeshesPerOctreeBlock}/block \xb7 ${NU} meshes/block`, `objectBlocks ${gU.objectBlocks.draws} of ${nU} base meshes drawn \xb7 ${gU … [truncated]
-         }(UU, aU, uN(UU), null !== (FU = tU.limit) && void 0 !== FU ? FU : 20), aU
+           console.info([`terrain      ${Bs.meshes} meshes \xb7 ${Bs.chunkColumns} chunk columns \xb7 ${Bs.octreeBlocks} octree blocks \xb7 max ${Bs.maxMeshesPerOctreeBlock}/block \xb7 ${rs} meshes/block`, `objectBlocks ${Gs.objectBlocks.draws} of ${Xs} base meshes drawn \xb7 ${Gs … [truncated]
+         }(ss, Bs, xY(ss), null !== (xs = fs.limit) && void 0 !== xs ? xs : 20), Bs
```

#### 736. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5986` → after: `L5988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5988) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5986)

```diff
-             dU = null !== (tU = null === (aU = Rn(UU.Io.engine)) || void 0 === aU ? void 0 : aU.draws) && void 0 !== tU ? tU : 0;
+             Es = null !== (fs = null === (Bs = QG(ss.CE.engine)) || void 0 === Bs ? void 0 : Bs.draws) && void 0 !== fs ? fs : 0;
```

#### 737. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L5988-L5989` → after: `L5990-L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5990-L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L5990-L5991) · [Before (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L5988-L5989)

```diff
-             NU++, gU.add(Tn(UU.Io.vY(), Vn(UU), Dn(UU)).total), nU.add(UN(UU));
-             const uU = Rn(UU.Io.engine);
+             rs++, Gs.add(nG(ss.CE.x_(), sY(ss), jY(ss)).total), Xs.add(dY(ss));
+             const ds = QG(ss.CE.engine);
```

#### 738. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6001` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6003) · [Before (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6001)

```diff
-             0 === tU.frames && console.warn(`drawCalls.watch(${uU}) saw no frames - the tab was hidden or noa was paused. Nothing measured.`), console.info(`drawCalls.watch(${uU}) over ${tU.frames} frames on ${tU.backend}`, tU), FU(tU)
+             0 === fs.frames && console.warn(`drawCalls.watch(${ds}) saw no frames - the tab was hidden or noa was paused. Nothing measured.`), console.info(`drawCalls.watch(${ds}) over ${fs.frames} frames on ${fs.backend}`, fs), xs(fs)
```

#### 739. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6004` → after: `L6006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6006) · [Before (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6004)

```diff
-       }, window.drawCalls = FU, HU.k.drawCallDebugEntries = () => function(UU) {
+       }, window.drawCalls = xs, Ms.g.drawCallDebugEntries = () => function(ss) {
```

#### 740. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6010` → after: `L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6012) · [Before (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6010)

```diff
-         } = Hn(UU.Io.vY(), !1, Vn(UU), Dn(UU)), {
+         } = MG(ss.CE.x_(), !1, sY(ss), jY(ss)), {
```

#### 741. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6015` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6017) · [Before (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6015)

```diff
-         } = uN(UU), oU = null === (uU = UU.Io.iL) || void 0 === uU || null === (FU = uU.terrain) || void 0 === FU ? void 0 : FU.drawStats(), WU = null === (tU = Vn(UU)) || void 0 === tU ? void 0 : tU.drawStats(), KU = Object.entries(aU.byGroup).map((UU => {
+         } = xY(ss), Ns = null === (ds = ss.CE.Ew) || void 0 === ds || null === (xs = ds.terrain) || void 0 === xs ? void 0 : xs.drawStats(), Ks = null === (fs = sY(ss)) || void 0 === fs ? void 0 : fs.drawStats(), ws = Object.entries(Bs.byGroup).map((ss => {
```

#### 742. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6017` → after: `L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6019) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6017)

```diff
-           return `${uU}:${FU.total}`
+           return `${ds}:${xs.total}`
```

#### 743. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6024` → after: `L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6026) · [Before (L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6024)

```diff
-           value: `${aU.total}`
+           value: `${Bs.total}`
```

#### 744. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6027` → after: `L6029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6029) · [Before (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6027)

```diff
-           value: `${aU.opaque} / ${aU.alphaTest} / ${aU.transparent}`
+           value: `${Bs.opaque} / ${Bs.alphaTest} / ${Bs.transparent}`
```

#### 745. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6033` → after: `L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6035) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6033)

```diff
-           value: `${oU.drawn} of ${oU.loaded} meshes (${nU})`
+           value: `${Ns.drawn} of ${Ns.loaded} meshes (${Xs})`
```

#### 746. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6036` → after: `L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6038) · [Before (L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6036)

```diff
-           value: `${gU.meshes} (${gU.chunkColumns} chunks, ${gU.octreeBlocks} blocks, max ${gU.maxMeshesPerOctreeBlock})`
+           value: `${Gs.meshes} (${Gs.chunkColumns} chunks, ${Gs.octreeBlocks} blocks, max ${Gs.maxMeshesPerOctreeBlock})`
```

#### 747. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6039` → after: `L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6041) · [Before (L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6039)

```diff
-           value: `${pU.objectBlocks.draws} (${pU.objectBlocks.instances} inst)`
+           value: `${Ys.objectBlocks.draws} (${Ys.objectBlocks.instances} inst)`
```

#### 748. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6042` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6044) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6042)

```diff
-           value: `${pU.entityParts.draws} / ${pU.textPlanes.draws}`
+           value: `${Ys.entityParts.draws} / ${Ys.textPlanes.draws}`
```

#### 749. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6045` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6047) · [Before (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6045)

```diff
-           value: `${WU.drawn} draws of ${WU.ld} meshes (${nU})`
+           value: `${Ks.drawn} draws of ${Ks.er} meshes (${Xs})`
```

#### 750. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6048` → after: `L6050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6050) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6048)

```diff
-           value: `${pU.sky.draws} / ${pU.other.draws}`
+           value: `${Ys.sky.draws} / ${Ys.other.draws}`
```

#### 751. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6051` → after: `L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6053) · [Before (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6051)

```diff
-           value: `${NU}`
+           value: `${rs}`
```

#### 752. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6054` → after: `L6056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6056) · [Before (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6054)

```diff
-           value: dU ? `${dU.lastFrameDraws} (${AU} residual)` : "- (?drawcalls=1)"
+           value: Es ? `${Es.lastFrameDraws} (${qs} residual)` : "- (?drawcalls=1)"
```

#### 753. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6056-L6067` → after: `L6058-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6058-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6058-L6069) · [Before (L6056-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6056-L6067)

```diff
-       }(UU), uU && console.info(`Draw call counting on via ?${mn}=1; call drawCalls(), drawCalls.why() or drawCalls.watch(10).`)
-     }
-     var tN = FU(40946),
-       aN = FU(41708),
-       gN = FU(41066),
-       pN = FU(42142),
-       nN = FU(42151),
-       NN = FU(41068),
-       dN = FU(42156),
-       AN = FU(42163),
-       oN = FU(40379);
-     var WN = FU(2944);
+       }(ss), ds && console.info(`Draw call counting on via ?${tG}=1; call drawCalls(), drawCalls.why() or drawCalls.watch(10).`)
+     }
+     var JY = xs(40847),
+       BY = xs(41639),
+       GY = xs(40973),
+       YY = xs(42090),
+       XY = xs(42098),
+       rY = xs(40981),
+       EY = xs(42105),
+       qY = xs(42108),
+       NY = xs(40256);
+     var KY = xs(2912);
```

#### 754. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6069` → after: `L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6071) · [Before (L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6069)

```diff
-     var xN = FU(42187);
+     var LY = xs(42129);
```

#### 755. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6072` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6074) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6072)

```diff
-       const uU = UU.Io.vY();
+       const ds = ss.CE.x_();
```

#### 756. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6076-L6077` → after: `L6078-L6079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6078-L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6078-L6079) · [Before (L6076-L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6076-L6077)

```diff
-             Gy: FU
-           } = UU, tU = FU.oV(FU.names.Wy), aU = FU.oV("lineToEntity");
+             uH: xs
+           } = ss, fs = xs.F_(xs.names.iH), Bs = xs.F_("lineToEntity");
```

#### 757. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6079-L6081` → after: `L6081-L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6081-L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6081-L6083) · [Before (L6079-L6081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6079-L6081)

```diff
-             if (!(0, NN.chainSkipsSmoothing)(UU, gU.Qx)) continue;
-             const tU = FU.daU(gU.GV);
-             null === (null === tU || void 0 === tU ? void 0 : tU.rY) && (0, NN.meshOnScreen)(tU.mesh, uU) && (0, NN.catchUpSkippedSmoothing)(UU, gU.Qx)
+             if (!(0, rY.chainSkipsSmoothing)(ss, Gs.SK)) continue;
+             const fs = xs.RJs(Gs.e_);
+             null === (null === fs || void 0 === fs ? void 0 : fs.Y_) && (0, rY.meshOnScreen)(fs.mesh, ds) && (0, rY.catchUpSkippedSmoothing)(ss, Gs.SK)
```

#### 758. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6083` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6085) · [Before (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6083)

```diff
-           for (const gU of aU)((0, NN.chainSkipsSmoothing)(UU, gU.GV) || (0, NN.chainSkipsSmoothing)(UU, gU._targetEId)) && (0, NN.meshOnScreen)(gU._line, uU) && ((0, NN.catchUpSkippedSmoothing)(UU, gU.GV), (0, NN.catchUpSkippedSmoothing)(UU, gU._targetEId), (0, xN.updateLineTran … [truncated]
+           for (const Gs of Bs)((0, rY.chainSkipsSmoothing)(ss, Gs.e_) || (0, rY.chainSkipsSmoothing)(ss, Gs._targetEId)) && (0, rY.meshOnScreen)(Gs._line, ds) && ((0, rY.catchUpSkippedSmoothing)(ss, Gs.e_), (0, rY.catchUpSkippedSmoothing)(ss, Gs._targetEId), (0, LY.updateLineTran … [truncated]
```

#### 759. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6087-L6091` → after: `L6089-L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6089-L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6089-L6093) · [Before (L6087-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6087-L6091)

```diff
-     var eN = FU(41111),
-       bN = FU(2060),
-       qN = FU(41010),
-       CN = FU(2430),
-       vN = FU(36663);
+     var FY = xs(41027),
+       iY = xs(2017),
+       OY = xs(40912),
+       pY = xs(2396),
+       uY = xs(36572);
```

#### 760. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6095` → after: `L6097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6097) · [Before (L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6095)

```diff
-       UU.Io.ZaU = UU => {
+       ss.CE.tJs = ss => {
```

#### 761. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6097` → after: `L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6099) · [Before (L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6097)

```diff
-         uU && (0, sU.M)(UU), (0, RU.b)(UU), uU && (0, sU.l)(UU)
+         ds && (0, es.I)(ss), (0, Is.e)(ss), ds && (0, es.i)(ss)
```

#### 762. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6099` → after: `L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6101) · [Before (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6099)

```diff
-         xG: CN.d.values
+         oR: pY.c.values
```

#### 763. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6101-L6104` → after: `L6103-L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6103-L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6103-L6106) · [Before (L6101-L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6101-L6104)

```diff
-       let tU = UU.cb;
-       CN.d.subscribe("blockReach", (() => {
-           const uU = UU.bloxd.getBlockReach(UU.pY);
-           UU.cb === tU && (UU.cb = uU), tU = uU
+       let fs = ss.RV;
+       pY.c.subscribe("blockReach", (() => {
+           const ds = ss.bloxd.getBlockReach(ss.I5);
+           ss.RV === fs && (ss.RV = ds), fs = ds
```

#### 764. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6107-L6109` → after: `L6109-L6111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6109-L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6109-L6111) · [Before (L6107-L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6107-L6109)

```diff
-           for (const FU of [zn.b, Sn, Qn, rn]) {
-             const uU = UU.Gy.QaU(FU(UU));
-             UU.Gy.names[uU] = uU
+           for (const xs of [UG.e, yG, AG, zG]) {
+             const ds = ss.uH.DJs(xs(ss));
+             ss.uH.names[ds] = ds
```

#### 765. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6113-L6115` → after: `L6115-L6117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6115-L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6115-L6117) · [Before (L6113-L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6113-L6115)

```diff
-             const uU = null !== (UU = eU.h.bq.playerKilled > 1 ? 1 : void 0) && void 0 !== UU ? UU : 5;
-             (0, IU.sendColyMessage)(WN.Ag, {
-               sA: uU
+             const ds = null !== (ss = Fs.k.mV.playerKilled > 1 ? 1 : void 0) && void 0 !== ss ? ss : 5;
+             (0, zs.sendColyMessage)(KY.wg, {
+               Tr: ds
```

#### 766. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6118` → after: `L6120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6120) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6118)

```diff
-           const uU = FU(42196);
+           const ds = xs(42131);
```

#### 767. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6121` → after: `L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6123) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6121)

```diff
-             if (tU.default && (tU = tU.default), "function" !== typeof tU) throw new Error(`components/${FU.replace(/^\.\//,"")} is under components/ but does not export a component factory - move it elsewhere`);
+             if (fs.default && (fs = fs.default), "function" !== typeof fs) throw new Error(`components/${xs.replace(/^\.\//,"")} is under components/ but does not export a component factory - move it elsewhere`);
```

#### 768. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6123-L6124` → after: `L6125-L6126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6125-L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6125-L6126) · [Before (L6123-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6123-L6124)

```diff
-               gU = UU.Gy.QaU(aU);
-             UU.Gy.names[gU] = gU
+               Gs = ss.uH.DJs(Bs);
+             ss.uH.names[Gs] = Gs
```

#### 769. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6127` → after: `L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6129) · [Before (L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6127)

```diff
-             Gy: tU
+             uH: fs
```

#### 770. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6129-L6131` → after: `L6131-L6133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6131-L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6131-L6133) · [Before (L6129-L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6129-L6131)

```diff
-           tU.JaU = tU.xaU("genericLifeform"), tU.raU = tU.xaU("genericLifeformState");
-           const aU = tU.xaU("Fy");
-           tU.IaU = aU, tU.kaU = UU => {
+           fs.nJs = fs.HJs("genericLifeform"), fs.sBs = fs.HJs("genericLifeformState");
+           const Bs = fs.HJs("YH");
+           fs.jBs = Bs, fs.dBs = ss => {
```

#### 771. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6133-L6136` → after: `L6135-L6138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6135-L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6135-L6138) · [Before (L6133-L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6133-L6136)

```diff
-             return null === (uU = aU(UU)) || void 0 === uU ? void 0 : uU.Fy
-           }, tU.BaU = tU.xaU("entityName"), tU.MaU = tU.xaU("humanoidMesh"), tU.XaU = tU.xaU("fourLeggedMesh"), tU.RaU = tU.xaU("proximityFade");
-           const gU = tU.xaU("movementInputs");
-           tU.laU = () => gU(UU.pY)
+             return null === (ds = Bs(ss)) || void 0 === ds ? void 0 : ds.YH
+           }, fs.xBs = fs.HJs("entityName"), fs.fBs = fs.HJs("humanoidMesh"), fs.JBs = fs.HJs("fourLeggedMesh"), fs.BBs = fs.HJs("proximityFade");
+           const Gs = fs.HJs("movementInputs");
+           fs.GBs = () => Gs(ss.I5)
```

#### 772. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6139` → after: `L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6141) · [Before (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6139)

```diff
-           UU.Io.ZY.onCatchUpCulled = (uU, FU) => {
+           ss.CE.B_.onCatchUpCulled = (ds, xs) => {
```

#### 773. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6142-L6144` → after: `L6144-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6144-L6146) · [Before (L6142-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6142-L6144)

```diff
-               if ((0, NN.catchUpSkippedSmoothing)(UU, uU), (null === (tU = UU.Gy.getState(uU, UU.Gy.names.Xo)) || void 0 === tU ? void 0 : tU._thinObjectId) === FU) return;
-               (0, dN.catchUpAutoRotate)(UU, uU, FU), (0, tN.getCaughtUpMeshRotation)(UU, uU), (0, gN.catchUpWalkingState)(UU, uU), (0, pN.catchUpHumanoidPose)(UU, uU), (0, nN.catchUpFourLeggedPose)(UU, uU), null === (aU = UU.Gy.getState(uU, "animator")) || void 0 === aU || aU.cat … [truncated]
-               const gU = UU.Gy.JaU(uU);
+               if ((0, rY.catchUpSkippedSmoothing)(ss, ds), (null === (fs = ss.uH.getState(ds, ss.uH.names.lE)) || void 0 === fs ? void 0 : fs._thinObjectId) === xs) return;
+               (0, EY.catchUpAutoRotate)(ss, ds, xs), (0, JY.getCaughtUpMeshRotation)(ss, ds), (0, GY.catchUpWalkingState)(ss, ds), (0, YY.catchUpHumanoidPose)(ss, ds), (0, XY.catchUpFourLeggedPose)(ss, ds), null === (Bs = ss.uH.getState(ds, "animator")) || void 0 === Bs || Bs.cat … [truncated]
+               const Gs = ss.uH.nJs(ds);
```

#### 774. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6150` → after: `L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6152) · [Before (L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6150)

```diff
-           UU.btU = uU => 0 !== uU && !UU.Co.kuU(uU), (0, Ou.e)(UU.btU);
+           ss.yfs = ds => 0 !== ds && !ss.pE.jxs(ds), (0, Pj.f)(ss.yfs);
```

#### 775. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6152` → after: `L6154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6154) · [Before (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6152)

```diff
-             Gy: uU
+             uH: ds
```

#### 776. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6154-L6156` → after: `L6156-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6156-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6156-L6158) · [Before (L6154-L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6154-L6156)

```diff
-           uU.mtU = uU.xaU("movement"), uU.LaU = uU.xaU("moveState");
-           const FU = uU.xaU("inventory");
-           uU.eaU = FU, uU.baU = UU => {
+           ds.qJs = ds.HJs("movement"), ds.vJs = ds.HJs("moveState");
+           const xs = ds.HJs("inventory");
+           ds.UJs = xs, ds.TJs = ss => {
```

#### 777. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6159-L6160` → after: `L6161-L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6161-L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6161-L6162) · [Before (L6159-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6159-L6160)

```diff
-           }, uU.qaU = UU => FU(UU).opWrapper, uU.CaU = uU.vaU("inventory")
-         }(UU), UU.GtU = (uU, FU, tU, aU) => UU.btU(uU) && (UU.Co.gUU(uU) || UU.fo.StU(FU, tU, aU)),
+           }, ds.yJs = ss => xs(ss).opWrapper, ds.ZJs = ds.CJs("inventory")
+         }(ss), ss.ofs = (ds, xs, fs, Bs) => ss.yfs(ds) && (ss.pE.Bjs(ds) || ss.mE.Mfs(xs, fs, Bs)),
```

#### 778. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6165-L6168` → after: `L6167-L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6167-L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6167-L6170) · [Before (L6165-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6165-L6168)

```diff
-             } = UU.Io,
-             tU = (0, kn.e)(uU),
-             aU = new In.e(tU, (() => {
-               UU.Io.resize()
+             } = ss.CE,
+             fs = (0, lG.f)(ds),
+             Bs = new aG.c(fs, (() => {
+               ss.CE.resize()
```

#### 779. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6174-L6175` → after: `L6176-L6177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6176-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6176-L6177) · [Before (L6174-L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6174-L6175)

```diff
-             } = Tp.d.get("clientEscMenuOptions");
-             uU.style.imageRendering = (0, In.O)((0, In.C)(gU));
+             } = tB.c.get("clientEscMenuOptions");
+             ds.style.imageRendering = (0, aG.G)((0, aG.q)(Gs));
```

#### 780. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6181-L6182` → after: `L6183-L6184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6183-L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6183-L6184) · [Before (L6181-L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6181-L6182)

```diff
-                   uU.style.width = `${UU.width}px`, uU.style.height = `${UU.height}px`
-                 } else(0, In.h)(uU, UU.grid);
+                   ds.style.width = `${ss.width}px`, ds.style.height = `${ss.height}px`
+                 } else(0, aG.e)(ds, ss.grid);
```

#### 781. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6186` → after: `L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6188) · [Before (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6186)

```diff
-             UU.Io.resize = pU, UU.container.WJ.eC = pU, pU()
+             ss.CE.resize = Ys, ss.container.Av.Qp = Ys, Ys()
```

#### 782. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6189-L6192` → after: `L6191-L6194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6191-L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6191-L6194) · [Before (L6189-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6189-L6192)

```diff
-             UU.Io.resize()
-           })), (0, Mn.r)((() => {
-             UU.Io.resize()
-           })), gU(), eU.h.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+             ss.CE.resize()
+           })), (0, mG.j)((() => {
+             ss.CE.resize()
+           })), Gs(), Fs.k.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 783. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6195-L6205` → after: `L6197-L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6197-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6197-L6207) · [Before (L6195-L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6195-L6205)

```diff
-         }(UU), (0, bN.l)(UU.inputs);
-       const aU = UU.Io.engine.getInfo();
-       (0, jU.seedGpuVendor)(aU.vendor), "webgl2" === (0, pn.d)() && (0, Bn.D)(aU.vendor, aU.renderer), FN(UU), (0, eN.E)(UU), null === (uU = qN.c.noaReady) || void 0 === uU || uU.call(qN.c, UU)
-     }
-     var sN = FU(6208),
-       GN = FU(41022),
-       PN = FU(41013),
-       hN = FU(42342),
-       EN = FU(41008),
-       yN = FU(41028),
-       cN = FU(42422);
+         }(ss), (0, iY.o)(ss.inputs);
+       const Bs = ss.CE.engine.getInfo();
+       (0, Zs.seedGpuVendor)(Bs.vendor), "webgl2" === (0, EG.g)() && (0, oG.G)(Bs.vendor, Bs.renderer), fY(ss), (0, FY.D)(ss), null === (ds = OY.e.noaReady) || void 0 === ds || ds.call(OY.e, ss)
+     }
+     var eY = xs(6126),
+       RY = xs(40930),
+       SY = xs(40921),
+       bY = xs(42288),
+       WY = xs(40909),
+       cY = xs(40933),
+       HY = xs(42389);
```

#### 784. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6207-L6208` → after: `L6209-L6210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6209-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6209-L6210) · [Before (L6207-L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6207-L6208)

```diff
-     eU.h.subscribe("noaTick", (() => {
-       Date.now() - zN > 9200 && ((0, IU.sendColyMessage)(WN.Jg, (0, kU.e)(), !0), zN = Date.now())
+     Fs.k.subscribe("noaTick", (() => {
+       Date.now() - vY > 9200 && ((0, zs.sendColyMessage)(KY.Lg, (0, as.f)(), !0), vY = Date.now())
```

#### 785. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6210-L6218` → after: `L6212-L6221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6212-L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6212-L6221) · [Before (L6210-L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6210-L6218)

```diff
-     var JN = FU(42467),
-       SN = FU(807),
-       ZN = FU(39648),
-       jN = FU(4815),
-       QN = FU(41454),
-       rN = FU(40488),
-       IN = FU(41533),
-       kN = FU(40920),
-       BN = FU(42473);
+     var UY = xs(42431),
+       TY = xs(1079),
+       yY = xs(39486),
+       ZY = xs(4706),
+       CY = xs(41347),
+       AY = xs(39540),
+       zY = xs(40354),
+       aY = xs(41445),
+       lY = xs(40812),
+       oY = xs(42435);
```

#### 786. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6221` → after: `L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6224) · [Before (L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6221)

```diff
-         this.fo = UU, this.seen = new WeakMap, this.lastToken = 0
+         this.mE = ss, this.seen = new WeakMap, this.lastToken = 0
```

#### 787. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6224` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6227) · [Before (L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6224)

```diff
-         const tU = this.fo.ML.XL(UU, uU, FU);
+         const fs = this.mE.Ww.Hw(ss, ds, xs);
```

#### 788. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6230` → after: `L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6233) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6230)

```diff
-             voxelVersion: tU.bL,
+             voxelVersion: fs.Gw,
```

#### 789. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6234` → after: `L6237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6237) · [Before (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6234)

```diff
-         return aU.voxelVersion !== tU.bL && (aU.voxelVersion = tU.bL, aU.token = ++this.lastToken), aU.token
+         return Bs.voxelVersion !== fs.Gw && (Bs.voxelVersion = fs.Gw, Bs.token = ++this.lastToken), Bs.token
```

#### 790. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6237-L6238` → after: `L6240-L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6240-L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6240-L6241) · [Before (L6237-L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6237-L6238)

```diff
-         const dU = this.fo.ML;
-         (0, BN.e)(((UU, uU, FU) => dU.XL(UU, uU, FU)), 65535, UU, uU, FU, tU, aU, gU, pU, nU, NU)
+         const Es = this.mE.Ww;
+         (0, oY.b)(((ss, ds, xs) => Es.Hw(ss, ds, xs)), 65535, ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs)
```

#### 791. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6241-L6242` → after: `L6244-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6244-L6245) · [Before (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6241-L6242)

```diff
-         const NU = xU.e.Eo,
-           dU = this.fo.ML;
+         const rs = Ls.e.SE,
+           Es = this.mE.Ww;
```

#### 792. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6251` → after: `L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6254) · [Before (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6251)

```diff
-               const eU = dU.XL(aU, oU, tU);
+               const Fs = Es.Hw(Bs, Ns, fs);
```

#### 793. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6257-L6258` → after: `L6260-L6261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6260-L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6260-L6261) · [Before (L6257-L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6257-L6258)

```diff
-                 iU = eU.gx,
-                 sU = eU.NK,
+                 gs = Fs.dK,
+                 es = Fs.YN,
```

#### 794. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6284-L6286` → after: `L6287-L6289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6287-L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6287-L6289) · [Before (L6284-L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6284-L6286)

```diff
-     var XN = FU(39997),
-       RN = FU(36680),
-       fN = FU(42480);
+     var IY = xs(39850),
+       QY = xs(36595),
+       kY = xs(42440);
```

#### 795. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6289` → after: `L6292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6292) · [Before (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6289)

```diff
-         this.XW = UU, this.bloxd = uU, this.userContext = FU, this.output = tU, this.sounds = aU, this.chunks = void 0, this.actionRay = {
+         this.lq = ss, this.bloxd = ds, this.userContext = xs, this.output = fs, this.sounds = Bs, this.chunks = void 0, this.actionRay = {
```

#### 796. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6293-L6294` → after: `L6296-L6297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6296-L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6296-L6297) · [Before (L6293-L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6293-L6294)

```diff
-           (0, IU.sendColyMessage)(WN.yh, UU)
-         }), IU.isConnectionSuspended, fN.e), this.chunks = new MN(UU.fo)
+           (0, zs.sendColyMessage)(KY.Gh, ss)
+         }), zs.isConnectionSuspended, kY.e), this.chunks = new mY(ss.mE)
```

#### 797. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6301-L6302` → after: `L6304-L6305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6304-L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6304-L6305) · [Before (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6301-L6302)

```diff
-         const FU = null === (uU = this.XW.Gy.sUU(this.toLocalId(UU))) || void 0 === uU ? void 0 : uU.position;
-         if (!FU) throw new Error(`Entity ${UU} has no replicated position`);
+         const xs = null === (ds = this.lq.uH.gjs(this.toLocalId(ss))) || void 0 === ds ? void 0 : ds.position;
+         if (!xs) throw new Error(`Entity ${ss} has no replicated position`);
```

#### 798. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6306` → after: `L6309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6309) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6306)

```diff
-         return !!this.bloxd.client.isClientGameSessionActive() && (null === UU || void 0 === UU || Boolean(this.XW.Gy.sUU(this.toLocalId(UU))))
+         return !!this.bloxd.client.isClientGameSessionActive() && (null === ss || void 0 === ss || Boolean(this.lq.uH.gjs(this.toLocalId(ss))))
```

#### 799. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6310` → after: `L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6313) · [Before (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6310)

```diff
-         return !1 !== (null === (uU = this.XW.Gy.raU(this.toLocalId(UU))) || void 0 === uU ? void 0 : uU.isAlive)
+         return !1 !== (null === (ds = this.lq.uH.sBs(this.toLocalId(ss))) || void 0 === ds ? void 0 : ds.isAlive)
```

#### 800. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6314` → after: `L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6317) · [Before (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6314)

```diff
-         return null === tU || tU !== this.XW.pY && "Player" !== this.getEntityType(tU) ? this.bloxd.getDefaultItemStat(uU, FU) : this.bloxd.getItemStat(tU, uU, FU)
+         return null === fs || fs !== this.lq.I5 && "Player" !== this.getEntityType(fs) ? this.bloxd.getDefaultItemStat(ds, xs) : this.bloxd.getItemStat(fs, ds, xs)
```

#### 801. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6317` → after: `L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6320) · [Before (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6317)

```diff
-         if (UU !== this.XW.pY && UU !== this.XW.FY) throw new Error("Attempted to get a client option for a player that is not the local player");
+         if (ss !== this.lq.I5 && ss !== this.lq.B5) throw new Error("Attempted to get a client option for a player that is not the local player");
```

#### 802. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6323` → after: `L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6326) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6323)

```diff
-         this.assertLocalPlayer(UU, "open shop"), eU.h.ao("showShopFromServer", {
+         this.assertLocalPlayer(ss, "open shop"), Fs.k.EE("showShopFromServer", {
```

#### 803. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6325` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6328) · [Before (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6325)

```diff
-           ht: FU
+           Xf: xs
```

#### 804. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6334` → after: `L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6337) · [Before (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6334)

```diff
-         }]), eU.h.ao("chat", {
+         }]), Fs.k.EE("chat", {
```

#### 805. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6360` → after: `L6363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6363) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6360)

```diff
-         this.assertLocalPlayer(UU, "set an other-entity setting"), (0, rN.h)(uU), (0, rN.e)(uU, FU, tU)
+         this.assertLocalPlayer(ss, "set an other-entity setting"), (0, zY.g)(ds), (0, zY.c)(ds, xs, fs)
```

#### 806. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6363` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6366) · [Before (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6363)

```diff
-         return this.XW.Gy.mC(UU)
+         return this.lq.uH.JR(ss)
```

#### 807. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6367` → after: `L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6370) · [Before (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6367)

```diff
-         const tU = null === (FU = this.XW.Gy.sUU(this.toLocalId(UU))) || void 0 === FU ? void 0 : FU.XUU;
+         const fs = null === (xs = this.lq.uH.gjs(this.toLocalId(ss))) || void 0 === xs ? void 0 : xs.Pjs;
```

#### 808. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6369` → after: `L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6372) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6369)

```diff
-         const aU = this.XW.aK;
+         const Bs = this.lq.fN;
```

#### 809. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6376` → after: `L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6379) · [Before (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6376)

```diff
-         return this.XW.Gy.sUU(tU) && null !== (uU = null === (FU = (0, tN.getCaughtUpMeshRotation)(this.XW, tU)) || void 0 === FU ? void 0 : FU.renderRotation[1]) && void 0 !== uU ? uU : null
+         return this.lq.uH.gjs(fs) && null !== (ds = null === (xs = (0, JY.getCaughtUpMeshRotation)(this.lq, fs)) || void 0 === xs ? void 0 : xs.renderRotation[1]) && void 0 !== ds ? ds : null
```

#### 810. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6380` → after: `L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6383) · [Before (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6380)

```diff
-         return this.XW.Gy.raU(uU) && this.XW.Gy.sUU(uU) ? this.bloxd.getLifeformEyeHeight(uU) : null
+         return this.lq.uH.sBs(ds) && this.lq.uH.gjs(ds) ? this.bloxd.getLifeformEyeHeight(ds) : null
```

#### 811. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6384` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6387) · [Before (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6384)

```diff
-         return Boolean(null === (FU = (0, JU.i)(this.toLocalId(UU))[uU]) || void 0 === FU ? void 0 : FU.itemName)
+         return Boolean(null === (xs = (0, Us.e)(this.toLocalId(ss))[ds]) || void 0 === xs ? void 0 : xs.itemName)
```

#### 812. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6389-L6390` → after: `L6392-L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6392-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6392-L6393) · [Before (L6389-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6389-L6390)

```diff
-           gU = this.XW.Gy.raU(aU);
-         return !(!gU || !1 === (null === (uU = gU.meshEnabledCombinator) || void 0 === uU ? void 0 : uU._getTotalBooleanVal()) || gU.drawnHidden) && !0 !== (null === (FU = this.XW.tb[this.XW.pY]) || void 0 === FU || null === (tU = FU[aU]) || void 0 === tU ? void 0 : tU._invisible … [truncated]
+           Gs = this.lq.uH.sBs(Bs);
+         return !(!Gs || !1 === (null === (ds = Gs.meshEnabledCombinator) || void 0 === ds ? void 0 : ds._getTotalBooleanVal()) || Gs.drawnHidden) && !0 !== (null === (xs = this.lq.sV[this.lq.I5]) || void 0 === xs || null === (fs = xs[Bs]) || void 0 === fs ? void 0 : fs._invisible … [truncated]
```

#### 813. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6397` → after: `L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6400) · [Before (L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6397)

```diff
-         return null !== (uU = QN.e[UU]) && void 0 !== uU ? uU : null
+         return null !== (ds = CY.e[ss]) && void 0 !== ds ? ds : null
```

#### 814. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6401` → after: `L6404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6404) · [Before (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6401)

```diff
-         const uU = this.XW.Gy.mtU(this.XW.pY);
+         const ds = this.lq.uH.qJs(this.lq.I5);
```

#### 815. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6404` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6407) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6404)

```diff
-           jumpHeld: !0 === (null === (UU = this.XW.Gy.LaU(this.XW.pY)) || void 0 === UU ? void 0 : UU.jumping)
+           jumpHeld: !0 === (null === (ss = this.lq.uH.vJs(this.lq.I5)) || void 0 === ss ? void 0 : ss.jumping)
```

#### 816. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6408-L6409` → after: `L6411-L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6411-L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6411-L6412) · [Before (L6408-L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6408-L6409)

```diff
-         const UU = this.XW.Gy.mtU(this.XW.pY);
-         return !!UU && (0, YU.u)(UU.physicsState.type)
+         const ss = this.lq.uH.qJs(this.lq.I5);
+         return !!ss && (0, Ds.D)(ss.physicsState.type)
```

#### 817. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6411` → after: `L6414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6414) · [Before (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6411)

```diff
-       kaU(UU) {
+       dBs(ss) {
```

#### 818. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6413` → after: `L6416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6416) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6413)

```diff
-         return this.isLocalPlayer(UU) && null !== (uU = null === (FU = this.XW.Gy.eaU(this.XW.pY)) || void 0 === FU ? void 0 : FU.selectedItem) && void 0 !== uU ? uU : null
+         return this.isLocalPlayer(ss) && null !== (ds = null === (xs = this.lq.uH.UJs(this.lq.I5)) || void 0 === xs ? void 0 : xs.selectedItem) && void 0 !== ds ? ds : null
```

#### 819. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6416` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6419) · [Before (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6416)

```diff
-         return this.XW.Gy.baU(this.XW.pY).getItems()
+         return this.lq.uH.TJs(this.lq.I5).getItems()
```

#### 820. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6420-L6421` → after: `L6423-L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6423-L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6423-L6424) · [Before (L6420-L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6420-L6421)

```diff
-         const tU = null === (UU = this.XW.Gy.IaU(this.XW.pY)) || void 0 === UU ? void 0 : UU.Fy;
-         return null !== tU && void 0 !== tU && tU.isGun() ? null !== (uU = null === (FU = tU.inaccuracyCalculator) || void 0 === FU ? void 0 : FU.getInaccuracy()) && void 0 !== uU ? uU : 0 : null
+         const fs = null === (ss = this.lq.uH.jBs(this.lq.I5)) || void 0 === ss ? void 0 : ss.YH;
+         return null !== fs && void 0 !== fs && fs.isGun() ? null !== (ds = null === (xs = fs.inaccuracyCalculator) || void 0 === xs ? void 0 : xs.getInaccuracy()) && void 0 !== ds ? ds : 0 : null
```

#### 821. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6425` → after: `L6428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6428) · [Before (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6425)

```diff
-         const tU = (0, XN.e)(Tp.d.get("crosshairGameView"), Tp.d.get("crosshairShownOverride"));
+         const fs = (0, IY.b)(tB.c.get("crosshairGameView"), tB.c.get("crosshairShownOverride"));
```

#### 822. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6427-L6428` → after: `L6430-L6431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6430-L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6430-L6431) · [Before (L6427-L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6427-L6428)

```diff
-         const aU = null === (UU = this.XW.Gy.IaU(this.XW.pY)) || void 0 === UU ? void 0 : UU.Fy,
-           gU = this.bloxd.getClientPredictedOption(this.XW.pY, "gunshotOrigin"),
+         const Bs = null === (ss = this.lq.uH.jBs(this.lq.I5)) || void 0 === ss ? void 0 : ss.YH,
+           Gs = this.bloxd.getClientPredictedOption(this.lq.I5, "gunshotOrigin"),
```

#### 823. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6431` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6434) · [Before (L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6431)

```diff
-         return (0, XN.m)({
+         return (0, IY.i)({
```

#### 824. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6434` → after: `L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6437) · [Before (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6434)

```diff
-         }, this.XW.camera.GUU > 1, (0, RN.c)(), gU)
+         }, this.lq.camera.ejs > 1, (0, QY.c)(), Gs)
```

#### 825. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6437` → after: `L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6440) · [Before (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6437)

```diff
-         Tp.d.set({
+         tB.c.set({
```

#### 826. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6442` → after: `L6445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6445) · [Before (L6442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6442)

```diff
-         return this.isLocalPlayer(UU) ? this.XW.Gy.baU(this.XW.pY).getFreeSlotCount() : null
+         return this.isLocalPlayer(ss) ? this.lq.uH.TJs(this.lq.I5).getFreeSlotCount() : null
```

#### 827. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6445` → after: `L6448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6448) · [Before (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6445)

```diff
-         return this.isLocalPlayer(UU) ? this.XW.Gy.baU(this.XW.pY).getSelectedSlotIndex() : null
+         return this.isLocalPlayer(ss) ? this.lq.uH.TJs(this.lq.I5).getSelectedSlotIndex() : null
```

#### 828. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6448` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6451) · [Before (L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6448)

```diff
-         return this.isLocalPlayer(UU) ? this.XW.Gy.qaU(this.XW.pY).getItemAtIdx(uU) : null
+         return this.isLocalPlayer(ss) ? this.lq.uH.yJs(this.lq.I5).getItemAtIdx(ds) : null
```

#### 829. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6451` → after: `L6454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6454) · [Before (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6451)

```diff
-         return IN.e.swapPosClient(this.XW.Gy.qaU(this.XW.pY), UU, uU)
+         return aY.c.swapPosClient(this.lq.uH.yJs(this.lq.I5), ss, ds)
```

#### 830. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6454` → after: `L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6457) · [Before (L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6454)

```diff
-         return this.XW.Gy.LaU(this.toLocalId(UU)).crouching
+         return this.lq.uH.vJs(this.toLocalId(ss)).crouching
```

#### 831. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6458` → after: `L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6461) · [Before (L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6458)

```diff
-         const uU = null === (UU = this.XW.Gy.IaU(this.XW.pY)) || void 0 === UU ? void 0 : UU.fistItem;
+         const ds = null === (ss = this.lq.uH.jBs(this.lq.I5)) || void 0 === ss ? void 0 : ss.fistItem;
```

#### 832. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6463` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6466) · [Before (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6463)

```diff
-         return !0 === (null === (UU = this.XW.Gy.IaU(this.XW.pY)) || void 0 === UU || null === (uU = UU.fistItem) || void 0 === uU ? void 0 : uU.attemptingToBreak)
+         return !0 === (null === (ss = this.lq.uH.jBs(this.lq.I5)) || void 0 === ss || null === (ds = ss.fistItem) || void 0 === ds ? void 0 : ds.attemptingToBreak)
```

#### 833. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6466` → after: `L6469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6469) · [Before (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6466)

```diff
-         return this.XW.qtU
+         return this.lq.Zfs
```

#### 834. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6470-L6471` → after: `L6473-L6474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6473-L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6473-L6474) · [Before (L6470-L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6470-L6471)

```diff
-         this.XW.TUU(null !== (UU = this.XW.QtU) && void 0 !== UU ? UU : this.XW.camera.MUU(), this.actionRay.origin);
-         const FU = null !== (uU = this.XW.rtU) && void 0 !== uU ? uU : this.XW.camera.YUU();
+         this.lq.xds(null !== (ss = this.lq.Dfs) && void 0 !== ss ? ss : this.lq.camera.kjs(), this.actionRay.origin);
+         const xs = null !== (ds = this.lq.sJs) && void 0 !== ds ? ds : this.lq.camera.Gds();
```

#### 835. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6476` → after: `L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6479) · [Before (L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6476)

```diff
-         return this.bloxd.posSatisfiesModifyConstraints(this.XW.pY, UU, uU, FU)
+         return this.bloxd.posSatisfiesModifyConstraints(this.lq.I5, ss, ds, xs)
```

#### 836. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6479` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6482) · [Before (L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6479)

```diff
-         return this.XW.Co.gUU(UU) && !this.XW.fo.E1.has(UU)
+         return this.lq.pE.Bjs(ss) && !this.lq.mE.Wss.has(ss)
```

#### 837. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6483` → after: `L6486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6486) · [Before (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6483)

```diff
-         return (0, AU.l)(UU, uU)
+         return (0, qs.j)(ss, ds)
```

#### 838. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6486` → after: `L6489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6489) · [Before (L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6486)

```diff
-         return (0, AU.h)(UU)
+         return (0, qs.d)(ss)
```

#### 839. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6488-L6489` → after: `L6491-L6492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6491-L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6491-L6492) · [Before (L6488-L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6488-L6489)

```diff
-       paU(UU, uU, FU, tU, aU) {
-         return this.XW.Gy.paU(UU, uU, FU, this.XW.Co.Y5(tU), aU)
+       uJs(ss, ds, xs, fs, Bs) {
+         return this.lq.uH.uJs(ss, ds, xs, this.lq.pE.bss(fs), Bs)
```

#### 840. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6504` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6507) · [Before (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6504)

```diff
-         return this.bloxd.nUU(UU, uU, FU)
+         return this.bloxd.Yjs(ss, ds, xs)
```

#### 841. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6507` → after: `L6510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6510) · [Before (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6507)

```diff
-         return this.bloxd.ZC(UU, uU, FU)
+         return this.bloxd.kF(ss, ds, xs)
```

#### 842. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6512-L6513` → after: `L6515-L6516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6515-L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6515-L6516) · [Before (L6512-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6512-L6513)

```diff
-         const pU = this.sounds.play(uU, FU, null === aU || void 0 === aU ? void 0 : aU.lg, null === aU || void 0 === aU ? void 0 : aU.maxHearDist, null === aU || void 0 === aU ? void 0 : aU.refDistance, gU);
-         return 1 === tU ? pU : pU.rate(tU)
+         const Ys = this.sounds.play(ds, xs, null === Bs || void 0 === Bs ? void 0 : Bs.Us, null === Bs || void 0 === Bs ? void 0 : Bs.maxHearDist, null === Bs || void 0 === Bs ? void 0 : Bs.refDistance, Gs);
+         return 1 === fs ? Ys : Ys.rate(fs)
```

#### 843. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6519` → after: `L6525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6525) · [Before (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6519)

```diff
-         this.bloxd.gb(UU, uU, FU, tU)
+         this.bloxd.jV(ss, ds, xs, fs)
```

#### 844. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6573` → after: `L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6579) · [Before (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6573)

```diff
-         return (0, kN.e)(UU)
+         return (0, lY.g)(ss)
```

#### 845. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6576` → after: `L6582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6582) · [Before (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6576)

```diff
-         return null !== UU && void 0 !== UU && this.toLocalId(UU) === this.XW.pY
+         return null !== ss && void 0 !== ss && this.toLocalId(ss) === this.lq.I5
```

#### 846. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6580-L6581` → after: `L6586-L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6586-L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6586-L6587) · [Before (L6580-L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6580-L6581)

```diff
-         const FU = this.XW.Gy.getState(UU, "lineToEntity");
-         return null !== (uU = null === FU || void 0 === FU ? void 0 : FU.lineToEId) && void 0 !== uU ? uU : null
+         const xs = this.lq.uH.getState(ss, "lineToEntity");
+         return null !== (ds = null === xs || void 0 === xs ? void 0 : xs.lineToEId) && void 0 !== ds ? ds : null
```

#### 847. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6584` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6590) · [Before (L6584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6584)

```diff
-         return this.XW.camera.mC()
+         return this.lq.camera.JR()
```

#### 848. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6587` → after: `L6593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6593) · [Before (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6587)

```diff
-         return this.XW.Io.puU().far
+         return this.lq.CE.Lds().far
```

#### 849. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6596` → after: `L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6602) · [Before (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6596)

```diff
-         const uU = this.XW.Gy.getState(UU, "itemState");
+         const ds = this.lq.uH.getState(ss, "itemState");
```

#### 850. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6603` → after: `L6609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6609) · [Before (L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6603)

```diff
-         return UU === this.XW.FY ? this.XW.pY : UU
+         return ss === this.lq.B5 ? this.lq.I5 : ss
```

#### 851. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6606` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6612) · [Before (L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6606)

```diff
-         if (UU !== this.XW.pY) throw new Error(`Attempted to ${uU} for a player that is not the local player`)
+         if (ss !== this.lq.I5) throw new Error(`Attempted to ${ds} for a player that is not the local player`)
```

#### 852. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6609` → after: `L6615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6615) · [Before (L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6609)

```diff
-     var ON = FU(42489);
+     var nY = xs(42442);
```

#### 853. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6614` → after: `L6620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6620) · [Before (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6614)

```diff
-         const uU = (0, sU.j)(UU, "groundArrowPathTex", {
+         const ds = (0, es.h)(ss, "groundArrowPathTex", {
```

#### 854. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6618` → after: `L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6624) · [Before (L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6618)

```diff
-             samplingMode: vU.j.nearestNearestMipLinear,
+             samplingMode: us.i.nearestNearestMipLinear,
```

#### 855. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6635` → after: `L6641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6641) · [Before (L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6635)

```diff
-         return (0, sU.N)(uU, !0, !1), uU
+         return (0, es.J)(ds, !0, !1), ds
```

#### 856. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6637` → after: `L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6643) · [Before (L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6637)

```diff
-       return (0, lU.d)({
+       return (0, ks.e)({
```

#### 857. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6639` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6645) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6639)

```diff
-         de: UU,
+         Dw: ss,
```

#### 858. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6644` → after: `L6650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6650) · [Before (L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6644)

```diff
-           emissiveColor: (0, ON.c)(uU),
+           emissiveColor: (0, nY.d)(ds),
```

#### 859. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6659-L6660` → after: `L6665-L6666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6665-L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6665-L6666) · [Before (L6659-L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6659-L6660)

```diff
-       wN = null !== UU && void 0 !== UU ? UU : mN;
-       for (const uU of YN)(0, lU.f)(uU, {
+       DY = null !== ss && void 0 !== ss ? ss : hY;
+       for (const ds of sX)(0, ks.g)(ds, {
```

#### 860. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6667` → after: `L6673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6673) · [Before (L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6667)

```diff
-         this.XW = UU, this.buffers = uU, this.positions = void 0, this.uvs = void 0, this.cachedIndices = void 0, this.edgeResult = {
+         this.lq = ss, this.buffers = ds, this.positions = void 0, this.uvs = void 0, this.cachedIndices = void 0, this.edgeResult = {
```

#### 861. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6674-L6675` → after: `L6680-L6681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6680-L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6680-L6681) · [Before (L6674-L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6674-L6675)

```diff
-           (0, lU.f)(UU, {
-             emissiveColor: (0, ON.c)(uU)
+           (0, ks.g)(ss, {
+             emissiveColor: (0, nY.d)(ds)
```

#### 862. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6680` → after: `L6686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6686) · [Before (L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6680)

```diff
-         this.uvOffset = (this.uvOffset + uU / 1e3 * .55) % 3, this.material && (0, sU.F)(this.material, -this.uvOffset);
+         this.uvOffset = (this.uvOffset + ds / 1e3 * .55) % 3, this.material && (0, es.x)(this.material, -this.uvOffset);
```

#### 863. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6686` → after: `L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6692) · [Before (L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6686)

```diff
-         null === (UU = this.mesh) || void 0 === UU || UU.QG(!1)
+         null === (ss = this.mesh) || void 0 === ss || ss.dW(!1)
```

#### 864. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6757` → after: `L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6763) · [Before (L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6757)

```diff
-         this.material || (this.material = HN(this.XW.Io.vY(), this.colour, wN.alpha), YN.add(this.material));
+         this.material || (this.material = tY(this.lq.CE.x_(), this.colour, DY.alpha), sX.add(this.material));
```

#### 865. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6777` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6783) · [Before (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6777)

```diff
-           this.mesh ? (0, CU.c)(this.mesh, tU) : (this.mesh = (0, CU.s)(this.XW.Io, "groundArrowPath", tU), this.mesh.material = this.material, this.mesh.oe = !1, this.mesh.receiveShadows = !1, this.mesh.FL = !0, this.XW.Io.xe(this.mesh, !1, this.XW.aK))
+           this.mesh ? (0, ps.e)(this.mesh, fs) : (this.mesh = (0, ps.x)(this.lq.CE, "groundArrowPath", fs), this.mesh.material = this.material, this.mesh.jL = !1, this.mesh.receiveShadows = !1, this.mesh.QK = !0, this.lq.CE.xL(this.mesh, !1, this.lq.fN))
```

#### 866. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6779` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6785) · [Before (L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6779)

```diff
-         (0, zU.q)(this.mesh, 0, 0, 0), this.mesh.QG(!0)
+         (0, vs.s)(this.mesh, 0, 0, 0), this.mesh.dW(!0)
```

#### 867. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6789` → after: `L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6795) · [Before (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6789)

```diff
-       const gU = ((FU > 0 ? aU : tU) - UU) / FU;
+       const Gs = ((xs > 0 ? Bs : fs) - ss) / xs;
```

#### 868. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6792` → after: `L6798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6798) · [Before (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6792)

```diff
-     var Fd = FU(42261);
+     var JX = xs(42198);
```

#### 869. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6798` → after: `L6804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6804) · [Before (L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6798)

```diff
-       const tU = null !== FU && void 0 !== FU ? FU : UU.childrenNodeParams,
+       const fs = null !== xs && void 0 !== xs ? xs : ss.childrenNodeParams,
```

#### 870. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6807` → after: `L6813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6813) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6807)

```diff
-         this.XW = UU, this.nametagBases = new WeakMap, this.nametags = new Map, this.rotations = new Set
+         this.lq = ss, this.nametagBases = new WeakMap, this.nametags = new Map, this.rotations = new Set
```

#### 871. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6810` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6816) · [Before (L6810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6810)

```diff
-         const FU = this.XW.Gy.BaU(UU);
+         const xs = this.lq.uH.xBs(ss);
```

#### 872. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6815` → after: `L6821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6821) · [Before (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6815)

```diff
-         const gU = (null !== aU && void 0 !== aU ? aU : Fd.b) + uU;
+         const Gs = (null !== Bs && void 0 !== Bs ? Bs : JX.e) + ds;
```

#### 873. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6828` → after: `L6834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6834) · [Before (L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6828)

```diff
-           FU && this.XW.Gy.BaU(UU) === uU && uU.nameYOffset === FU.written && (uU.nameYOffset = FU.base), this.nametagBases.delete(uU)
+           xs && this.lq.uH.xBs(ss) === ds && ds.nameYOffset === xs.written && (ds.nameYOffset = xs.base), this.nametagBases.delete(ds)
```

#### 874. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6839` → after: `L6845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6845) · [Before (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6839)

```diff
-         return null !== (uU = this.XW.Gy.getState(UU, "meshRotation")) && void 0 !== uU ? uU : null
+         return null !== (ds = this.lq.uH.getState(ss, "meshRotation")) && void 0 !== ds ? ds : null
```

#### 875. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6842` → after: `L6848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6848) · [Before (L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6842)

```diff
-     var nd = FU(41845);
+     var XX = xs(41790);
```

#### 876. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6845` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6851) · [Before (L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6845)

```diff
-         this.XW = UU, this.meshes = new Map, this.materials = new Map, this.nextKey = 1
+         this.lq = ss, this.meshes = new Map, this.materials = new Map, this.nextKey = 1
```

#### 877. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6849-L6850` → after: `L6855-L6856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6855-L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6855-L6856) · [Before (L6849-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6849-L6850)

```diff
-           aU = this.XW.Io,
-           gU = (0, CU.q)(aU, `gameMesh${tU}`, {
+           Bs = this.lq.CE,
+           Gs = (0, ps.q)(Bs, `gameMesh${fs}`, {
```

#### 878. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6858` → after: `L6864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6864) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6858)

```diff
-         return gU.material = pU, gU.oe = !1, gU.receiveShadows = !1, gU.FL = !0, aU.xe(gU, !1, FU), this.meshes.set(tU, {
+         return Gs.material = Ys, Gs.jL = !1, Gs.receiveShadows = !1, Gs.QK = !0, Bs.xL(Gs, !1, xs), this.meshes.set(fs, {
```

#### 879. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6861` → after: `L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6867) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6861)

```diff
-           scrolls: (0, nd.d)(uU)
+           scrolls: (0, XX.h)(ds)
```

#### 880. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6873` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6879) · [Before (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6873)

```diff
-         nU && (FU && nU.node.position.Ao(this.XW.naU(FU, null, [])), void 0 !== tU && nU.node.QG(tU), aU && nU.scrolls && (0, sU.F)(nU.material, aU[1]), void 0 !== gU && (nU.node.visibility = gU), pU && nU.node.Qo.set(pU[0], pU[1], pU[2]))
+         Xs && (xs && Xs.node.position.NE(this.lq.gJs(xs, null, [])), void 0 !== fs && Xs.node.dW(fs), Bs && Xs.scrolls && (0, es.x)(Xs.material, Bs[1]), void 0 !== Gs && (Xs.node.visibility = Gs), Ys && Xs.node.yE.set(Ys[0], Ys[1], Ys[2]))
```

#### 881. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6893` → after: `L6899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6899) · [Before (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6893)

```diff
-               return UU.opaque ? `flat ${UU.rgb.join(" ")} opaque` : `flat ${UU.rgb.join(" ")} ${UU.alpha}${UU.onTop?" onTop":""}`;
+               return ss.opaque ? `flat ${ss.rgb.join(" ")} opaque` : `flat ${ss.rgb.join(" ")} ${ss.alpha}${ss.onTop?" onTop":""}`;
```

#### 882. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6895` → after: `L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6901) · [Before (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6895)

```diff
-               return `chevrons ${UU.colour} ${UU.alpha}`;
+               return `chevrons ${ss.colour} ${ss.alpha}`;
```

#### 883. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6917` → after: `L6923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6923) · [Before (L6917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6917)

```diff
-             const uU = HN(this.XW.Io.vY(), UU.colour, UU.alpha);
+             const ds = tY(this.lq.CE.x_(), ss.colour, ss.alpha);
```

#### 884. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6938` → after: `L6944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6944) · [Before (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6938)

```diff
-         const uU = this.XW.Io.vY(),
+         const ds = this.lq.CE.x_(),
```

#### 885. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6944` → after: `L6950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6950) · [Before (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6944)

```diff
-           tU = (0, vU.x)(uU, {
+           fs = (0, us.r)(ds, {
```

#### 886. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6948` → after: `L6954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6954) · [Before (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6948)

```diff
-             samplingMode: vU.j.nearest,
+             samplingMode: us.i.nearest,
```

#### 887. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6951` → after: `L6957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6957) · [Before (L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6951)

```diff
-         return null === (UU = this.XW.Io.iL) || void 0 === UU || UU.prepareTexture(tU), (0, lU.d)({
+         return null === (ss = this.lq.CE.Ew) || void 0 === ss || ss.prepareTexture(fs), (0, ks.e)({
```

#### 888. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6953` → after: `L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6959) · [Before (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6953)

```diff
-           de: uU,
+           Dw: ds,
```

#### 889. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6955-L6956` → after: `L6961-L6962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6961-L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6961-L6962) · [Before (L6955-L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6955-L6956)

```diff
-             ...sU.d,
-             transparencyMode: EU.p.alphaTest,
+             ...es.b,
+             transparencyMode: Ws.s.alphaTest,
```

#### 890. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6968` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6974) · [Before (L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6968)

```diff
-           transparencyMode: EU.p.alphaBlend,
+           transparencyMode: Ws.s.alphaBlend,
```

#### 891. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6970` → after: `L6976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6976) · [Before (L6970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6970)

```diff
-           depthFunction: tU ? EU.j.always : 0
+           depthFunction: fs ? Ws.l.always : 0
```

#### 892. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6972` → after: `L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6978) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6972)

```diff
-         return (0, lU.d)({
+         return (0, ks.e)({
```

#### 893. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6974` → after: `L6980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6980) · [Before (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6974)

```diff
-           de: this.XW.Io.vY(),
+           Dw: this.lq.CE.x_(),
```

#### 894. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6987` → after: `L6993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6993) · [Before (L6987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6987)

```diff
-     var dd = FU(42493);
+     var EX = xs(42446);
```

#### 895. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6991` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L6997) · [Before (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6991)

```diff
-         this.XW = UU, this.pools = new Set, this.ctx = {
+         this.lq = ss, this.pools = new Set, this.ctx = {
```

#### 896. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L6999` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7005) · [Before (L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L6999)

```diff
-           UU.budget = 24, UU.frame++, UU.lit = this.XW.Io.te;
+           ss.budget = 24, ss.frame++, ss.lit = this.lq.CE.Pw;
```

#### 897. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7004` → after: `L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7010) · [Before (L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7004)

```diff
-         const FU = HU.k.itemsClient[UU.item];
+         const xs = Ms.g.itemsClient[ss.item];
```

#### 898. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7006` → after: `L7012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7012) · [Before (L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7006)

```diff
-         const tU = new Wd(this.XW, FU, UU, uU, (UU => {
+         const fs = new KX(this.lq, xs, ss, ds, (ss => {
```

#### 899. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7009` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7015) · [Before (L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7009)

```diff
-         return 0 === this.pools.size && this.XW.on("beforeRender", this.onBeforeRender), this.pools.add(tU), tU
+         return 0 === this.pools.size && this.lq.on("beforeRender", this.onBeforeRender), this.pools.add(fs), fs
```

#### 900. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7015` → after: `L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7021) · [Before (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7015)

```diff
-         this.pools.delete(UU) && 0 === this.pools.size && this.XW.off("beforeRender", this.onBeforeRender)
+         this.pools.delete(ss) && 0 === this.pools.size && this.lq.off("beforeRender", this.onBeforeRender)
```

#### 901. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7020-L7021` → after: `L7026-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7026-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7026-L7027) · [Before (L7020-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7020-L7021)

```diff
-         this.XW = UU, this.type = uU, this.model = FU, this.onDispose = aU, this.capacity = void 0, this.records = void 0, this.count = 0, this.origin = [0, 0, 0], this.placedOffset = [0, 0, 0], this.wasLit = !1, this.dirtyList = [], this.isDirty = void 0, this.dirtyAll = !1, thi … [truncated]
-         const gU = UU.aK;
+         this.lq = ss, this.type = ds, this.model = xs, this.onDispose = Bs, this.capacity = void 0, this.records = void 0, this.count = 0, this.origin = [0, 0, 0], this.placedOffset = [0, 0, 0], this.wasLit = !1, this.dirtyList = [], this.isDirty = void 0, this.dirtyAll = !1, thi … [truncated]
+         const Gs = ss.fN;
```

#### 902. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7031` → after: `L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7037) · [Before (L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7031)

```diff
-         !this.Rx && UU >= 0 && UU < this.capacity && this.NL(UU, UU + 1)
+         !this.UK && ss >= 0 && ss < this.capacity && this.hK(ss, ss + 1)
```

#### 903. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7034` → after: `L7040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7040) · [Before (L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7034)

```diff
-         this.Rx || (UU = Math.min(Math.max(UU, 0), this.capacity)) !== this.count && (this.NL(Math.min(UU, this.count), Math.max(UU, this.count)), this.count = UU)
+         this.UK || (ss = Math.min(Math.max(ss, 0), this.capacity)) !== this.count && (this.hK(Math.min(ss, this.count), Math.max(ss, this.count)), this.count = ss)
```

#### 904. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7037` → after: `L7043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7043) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7037)

```diff
-         (UU = Math.ceil(UU)) <= this.capacity || this.Rx || (this.records = (0, dd.c)(this.records, new Float32Array(UU * nd.b)), this.ids = (0, dd.c)(this.ids, new Int32Array(UU)), this.isDirty = (0, dd.c)(this.isDirty, new Uint8Array(UU)), this.state = (0, dd.c)(this.state, new … [truncated]
+         (ss = Math.ceil(ss)) <= this.capacity || this.UK || (this.records = (0, EX.e)(this.records, new Float32Array(ss * XX.c)), this.ids = (0, EX.e)(this.ids, new Int32Array(ss)), this.isDirty = (0, EX.e)(this.isDirty, new Uint8Array(ss)), this.state = (0, EX.e)(this.state, new … [truncated]
```

#### 905. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7040-L7041` → after: `L7046-L7047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7046-L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7046-L7047) · [Before (L7040-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7040-L7041)

```diff
-         if (!this.Rx) {
-           this.Rx = !0;
+         if (!this.UK) {
+           this.UK = !0;
```

#### 906. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7045` → after: `L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7051) · [Before (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7045)

```diff
-             UU.length > 0 && this.XW.Io.ZY.delete(...UU)
+             ss.length > 0 && this.lq.CE.B_.delete(...ss)
```

#### 907. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7052-L7053` → after: `L7058-L7059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7058-L7059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7058-L7059) · [Before (L7052-L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7052-L7053)

```diff
-         if (this.Rx) return;
-         const uU = this.XW.aK,
+         if (this.UK) return;
+         const ds = this.lq.fN,
```

#### 908. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7075` → after: `L7081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7081) · [Before (L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7075)

```diff
-         return UU < this.count && 0 === this.records[UU * nd.b + nd.c]
+         return ss < this.count && 0 === this.records[ss * XX.c + XX.g]
```

#### 909. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7078-L7079` → after: `L7084-L7085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7084-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7084-L7085) · [Before (L7078-L7079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7078-L7079)

```diff
-         const FU = this.XW.Io.ZY;
-         if (!this.visible(UU)) return void(this.shown[UU] && (FU.QG(this.ids[UU], !1), this.shown[UU] = 0));
+         const xs = this.lq.CE.B_;
+         if (!this.visible(ss)) return void(this.shown[ss] && (xs.dW(this.ids[ss], !1), this.shown[ss] = 0));
```

#### 910. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7083` → after: `L7089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7089) · [Before (L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7083)

```diff
-           gU = UU * nd.b,
+           Gs = ss * XX.c,
```

#### 911. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7104` → after: `L7110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7110) · [Before (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7104)

```diff
-         WU && (FU.QG(aU, !0), this.shown[UU] = 1)
+         Ks && (xs.dW(Bs, !0), this.shown[ss] = 1)
```

#### 912. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7109` → after: `L7115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7115) · [Before (L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7109)

```diff
-         const aU = (0, VU.h)(this.XW, Ad),
+         const Bs = (0, sj.k)(this.lq, qX),
```

#### 913. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7119` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7125) · [Before (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7119)

```diff
-         this.litFrame[UU] = uU, nU && this.XW.Io.ZY.set(this.ids[UU], "aLightLevels", gU[pU], gU[pU + 1], gU[pU + 2], gU[pU + 3])
+         this.litFrame[ss] = ds, Xs && this.lq.CE.B_.set(this.ids[ss], "aLightLevels", Gs[Ys], Gs[Ys + 1], Gs[Ys + 2], Gs[Ys + 3])
```

#### 914. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7144-L7145` → after: `L7150-L7151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7150-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7150-L7151) · [Before (L7144-L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7144-L7145)

```diff
-         const tU = this.XW.Io.ZY;
-         if (this.Rx) return void tU.delete(uU);
+         const fs = this.lq.CE.B_;
+         if (this.UK) return void fs.delete(ds);
```

#### 915. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7153` → after: `L7159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7159) · [Before (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7153)

```diff
-           lit: this.XW.Io.te
+           lit: this.lq.CE.Pw
```

#### 916. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7169` → after: `L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7175) · [Before (L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7169)

```diff
-         this.XW = UU, this.gameFar = null, this.engineFar = 0
+         this.lq = ss, this.gameFar = null, this.engineFar = 0
```

#### 917. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7172` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7178) · [Before (L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7172)

```diff
-         const uU = this.XW.Io.puU(),
+         const ds = this.lq.CE.Lds(),
```

#### 918. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7175` → after: `L7181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7181) · [Before (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7175)

```diff
-         null !== UU ? !Number.isFinite(UU) || UU <= uU.near || (FU || (this.engineFar = uU.far), this.gameFar = UU, uU.far !== UU && (uU.far = UU, null === (tU = (aU = this.XW.Io).OaU) || void 0 === tU || tU.call(aU))) : (FU && (uU.far = this.engineFar, null === (gU = (pU = this. … [truncated]
+         null !== ss ? !Number.isFinite(ss) || ss <= ds.near || (xs || (this.engineFar = ds.far), this.gameFar = ss, ds.far !== ss && (ds.far = ss, null === (fs = (Bs = this.lq.CE).YBs) || void 0 === fs || fs.call(Bs))) : (xs && (ds.far = this.engineFar, null === (Gs = (Ys = this. … [truncated]
```

#### 919. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7178-L7182` → after: `L7184-L7188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7184-L7188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7184-L7188) · [Before (L7178-L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7178-L7182)

```diff
-     var xd = FU(717),
-       Ld = FU(41780),
-       ed = FU(40634),
-       bd = FU(42500),
-       qd = FU(40844);
+     var LX = xs(735),
+       VX = xs(41714),
+       FX = xs(40499),
+       iX = xs(42455),
+       OX = xs(40745);
```

#### 920. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7184-L7185` → after: `L7190-L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7190-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7190-L7191) · [Before (L7184-L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7184-L7185)

```diff
-       vd = new wU.tL,
-       sd = new wU.tL,
+       uX = new hs.kK,
+       gX = new hs.kK,
```

#### 921. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7187` → after: `L7193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7193) · [Before (L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7187)

```diff
-       Pd = new wU.tL;
+       RX = new hs.kK;
```

#### 922. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7190` → after: `L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7196) · [Before (L7190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7190)

```diff
-         this.XW = UU, this.modelId = uU, this.toLocalId = FU, this.drawnPos = new wU.tL, this.drawnRotation = new wU.Quaternion, this.drawn = !1, this.perch = null, this.easeFromMs = -1 / 0, this.easing = !1, this.fromPos = new wU.tL, this.fromRotation = new wU.Quaternion
+         this.lq = ss, this.modelId = ds, this.toLocalId = xs, this.drawnPos = new hs.kK, this.drawnRotation = new hs.Quaternion, this.drawn = !1, this.perch = null, this.easeFromMs = -1 / 0, this.easing = !1, this.fromPos = new hs.kK, this.fromRotation = new hs.Quaternion
```

#### 923. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7194` → after: `L7200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7200) · [Before (L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7194)

```diff
-         (null === UU || void 0 === UU ? void 0 : UU.yU) !== (null === (uU = this.perch) || void 0 === uU ? void 0 : uU.yU) && this.drawn && (this.fromPos.XM(this.drawnPos), this.fromRotation.XM(this.drawnRotation), this.easeFromMs = this.XW.bR, this.easing = !0), this.perch = UU
+         (null === ss || void 0 === ss ? void 0 : ss.wJ) !== (null === (ds = this.perch) || void 0 === ds ? void 0 : ds.wJ) && this.drawn && (this.fromPos.Xk(this.drawnPos), this.fromRotation.Xk(this.drawnRotation), this.easeFromMs = this.lq.Zk, this.easing = !0), this.perch = ss
```

#### 924. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7204` → after: `L7210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7210) · [Before (L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7204)

```diff
-         const tU = (this.XW.bR - this.easeFromMs) / 250;
+         const fs = (this.lq.Zk - this.easeFromMs) / 250;
```

#### 925. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7207` → after: `L7213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7213) · [Before (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7207)

```diff
-           wU.tL.LerpToRef(this.fromPos, this.drawnPos, UU, this.drawnPos), wU.Quaternion.SlerpToRef(this.fromRotation, this.drawnRotation, UU, this.drawnRotation)
+           hs.kK.LerpToRef(this.fromPos, this.drawnPos, ss, this.drawnPos), hs.Quaternion.SlerpToRef(this.fromRotation, this.drawnRotation, ss, this.drawnRotation)
```

#### 926. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7213-L7215` → after: `L7219-L7221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7219-L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7219-L7221) · [Before (L7213-L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7213-L7215)

```diff
-         const aU = this.toLocalId(UU.yU),
-           gU = null !== (FU = null === (tU = this.XW.Gy.daU(aU)) || void 0 === tU ? void 0 : tU.rY) && void 0 !== FU ? FU : null,
-           pU = this.XW.Io.ZY;
+         const Bs = this.toLocalId(ss.wJ),
+           Gs = null !== (xs = null === (fs = this.lq.uH.RJs(Bs)) || void 0 === fs ? void 0 : fs.Y_) && void 0 !== xs ? xs : null,
+           Ys = this.lq.CE.B_;
```

#### 927. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7220-L7221` → after: `L7226-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7226-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7226-L7227) · [Before (L7220-L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7220-L7221)

```diff
-         wU.tL.TransformNormalFromFloatsToRef(0, 1, 0, NU, vd), wU.tL.TransformNormalFromFloatsToRef(0, 0, -1, NU, sd), wU.Quaternion.FromLookDirectionLHToRef(sd.normalize(), vd.normalize(), Cd), wU.tL.TransformCoordinatesFromFloatsToRef(0, .5625, 0, NU, this.drawnPos), Pd.set(UU. … [truncated]
-         const [dU, AU, oU] = this.XW.aK;
+         hs.kK.TransformNormalFromFloatsToRef(0, 1, 0, rs, uX), hs.kK.TransformNormalFromFloatsToRef(0, 0, -1, rs, gX), hs.Quaternion.FromLookDirectionLHToRef(gX.normalize(), uX.normalize(), pX), hs.kK.TransformCoordinatesFromFloatsToRef(0, .5625, 0, rs, this.drawnPos), RX.set(ss. … [truncated]
+         const [Es, qs, Ns] = this.lq.fN;
```

#### 928. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7227` → after: `L7233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7233) · [Before (L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7227)

```diff
-         this.XW = UU, this.models = new Set, this.cosmeticLoads = new Set, this.brokenCosmetics = new Set, this.typeClips = new Map, this.ctx = {
+         this.lq = ss, this.models = new Set, this.cosmeticLoads = new Set, this.brokenCosmetics = new Set, this.typeClips = new Map, this.ctx = {
```

#### 929. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7236` → after: `L7242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7242) · [Before (L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7236)

```diff
-           UU.frame++, UU.lit = this.XW.Io.te, UU.offset = this.XW.aK, UU.timeS = this.XW.bR / 1e3;
+           ss.frame++, ss.lit = this.lq.CE.Pw, ss.offset = this.lq.fN, ss.timeS = this.lq.Zk / 1e3;
```

#### 930. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7246-L7247` → after: `L7252-L7253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7252-L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7252-L7253) · [Before (L7246-L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7246-L7247)

```diff
-         const tU = this.XW.Io.ZY;
-         if (aU = UU, !xd.q.includes(aU) || !tU.hasType(UU)) return null;
+         const fs = this.lq.CE.B_;
+         if (Bs = ss, !LX.n.includes(Bs) || !fs.hasType(ss)) return null;
```

#### 931. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7249` → after: `L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7255) · [Before (L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7249)

```diff
-         const gU = (0, JU.j)(UU, uU, !1),
+         const Gs = (0, Us.i)(ss, ds, !1),
```

#### 932. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7252` → after: `L7258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7258) · [Before (L7252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7252)

```diff
-           } = JU.e[UU];
+           } = Us.b[ss];
```

#### 933. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7254` → after: `L7260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7260) · [Before (L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7254)

```diff
-         const nU = null !== (FU = Ld.b[UU].meshMetadata.modelYRotationOffset) && void 0 !== FU ? FU : 0;
+         const Xs = null !== (xs = VX.e[ss].meshMetadata.modelYRotationOffset) && void 0 !== xs ? xs : 0;
```

#### 934. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7263-L7264` → after: `L7269-L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7269-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7269-L7270) · [Before (L7263-L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7263-L7264)

```diff
-         const aU = this.XW.Io.ZY,
-           gU = `${UU}|${bd.e}`;
+         const Bs = this.lq.CE.B_,
+           Gs = `${ss}|${iX.c}`;
```

#### 935. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7266-L7268` → after: `L7272-L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7272-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7272-L7274) · [Before (L7266-L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7266-L7268)

```diff
-             const tU = [FU, ...FU.getChildTransformNodes()].find((UU => UU.name === bd.e));
-             if (!tU) return console.error(`Cosmetic model ${uU} has no ${bd.e} node`), !1;
-             const aU = UU.Io.ZY;
+             const fs = [xs, ...xs.getChildTransformNodes()].find((ss => ss.name === iX.c));
+             if (!fs) return console.error(`Cosmetic model ${ds} has no ${iX.c} node`), !1;
+             const Bs = ss.CE.B_;
```

#### 936. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7279-L7280` → after: `L7285-L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7285-L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7285-L7286) · [Before (L7279-L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7279-L7280)

```diff
-             }), (0, Uu.n)(FU), aU.setPickableForType(uU, !1);
-             for (const gU of tU.getChildMeshes()) gU.material && UU.Io.tV(gU);
+             }), (0, dj.r)(xs), Bs.setPickableForType(ds, !1);
+             for (const Gs of fs.getChildMeshes()) Gs.material && ss.CE.L_(Gs);
```

#### 937. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7282` → after: `L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7288) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7282)

```diff
-           }(this.XW, gU, tU)) return this.brokenCosmetics.add(UU), null;
+           }(this.lq, Gs, fs)) return this.brokenCosmetics.add(ss), null;
```

#### 938. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7285` → after: `L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7291) · [Before (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7285)

```diff
-         nU || (nU = new qd.d(aU, gU, (0, qd.n)(aU, pU)), this.typeClips.set(gU, nU)), aU.setScale(pU, uU, uU, uU), aU.set(pU, "aOpacity", 1), aU.set(pU, "aOverlayColour", 0, 0, 0, 0), aU.set(pU, "aHueColour", 0, 0, 0, 0), aU.set(pU, "aLightLevels", VU.b), aU.setPickable(pU, !1),  … [truncated]
+         Xs || (Xs = new OX.c(Bs, Gs, (0, OX.h)(Bs, Ys)), this.typeClips.set(Gs, Xs)), Bs.setScale(Ys, ds, ds, ds), Bs.set(Ys, "aOpacity", 1), Bs.set(Ys, "aOverlayColour", 0, 0, 0, 0), Bs.set(Ys, "aHueColour", 0, 0, 0, 0), Bs.set(Ys, "aLightLevels", sj.e), Bs.setPickable(Ys, !1),  … [truncated]
```

#### 939. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7288` → after: `L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7294) · [Before (L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7288)

```diff
-           perch: new hd(this.XW, pU, FU)
+           perch: new SX(this.lq, Ys, xs)
```

#### 940. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7295` → after: `L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7301) · [Before (L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7295)

```diff
-         this.cosmeticLoads.has(UU) || (this.cosmeticLoads.add(UU), (0, ed.d)(this.XW, UU, void 0, {
+         this.cosmeticLoads.has(ss) || (this.cosmeticLoads.add(ss), (0, FX.b)(this.lq, ss, void 0, {
```

#### 941. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7299` → after: `L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7305) · [Before (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7299)

```diff
-           this.brokenCosmetics.add(UU), console.error(`Failed to load cosmetic model ${UU}:`, uU)
+           this.brokenCosmetics.add(ss), console.error(`Failed to load cosmetic model ${ss}:`, ds)
```

#### 942. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7303` → after: `L7309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7309) · [Before (L7303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7303)

```diff
-         const aU = new yd(this.XW, UU, uU, FU, tU, (UU => {
+         const Bs = new WX(this.lq, ss, ds, xs, fs, (ss => {
```

#### 943. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7306` → after: `L7312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7312) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7306)

```diff
-         return 0 === this.models.size && this.XW.on("beforeRender", this.onBeforeRender), this.models.add(aU), aU
+         return 0 === this.models.size && this.lq.on("beforeRender", this.onBeforeRender), this.models.add(Bs), Bs
```

#### 944. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7312` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7318) · [Before (L7312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7312)

```diff
-         this.models.delete(UU) && 0 === this.models.size && this.XW.off("beforeRender", this.onBeforeRender)
+         this.models.delete(ss) && 0 === this.models.size && this.lq.off("beforeRender", this.onBeforeRender)
```

#### 945. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7317` → after: `L7323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7323) · [Before (L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7317)

```diff
-         this.XW = UU, this.id = uU, this.yawOffset = FU, this.cosmetic = tU, this.writeLight = aU, this.onDispose = gU, this.pos = [0, 0, 0], this.yaw = 0, this.posed = !1, this.visible = !1, this.needsPlace = !1, this.needsRelight = !1, this.placedOffset = [NaN, NaN, NaN], this. … [truncated]
+         this.lq = ss, this.id = ds, this.yawOffset = xs, this.cosmetic = fs, this.writeLight = Bs, this.onDispose = Gs, this.pos = [0, 0, 0], this.yaw = 0, this.posed = !1, this.visible = !1, this.needsPlace = !1, this.needsRelight = !1, this.placedOffset = [NaN, NaN, NaN], this. … [truncated]
```

#### 946. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7320` → after: `L7326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7326) · [Before (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7320)

```diff
-         this.Rx || (this.posed && UU[0] === this.pos[0] && UU[1] === this.pos[1] && UU[2] === this.pos[2] || (this.pos[0] = UU[0], this.pos[1] = UU[1], this.pos[2] = UU[2], this.needsRelight = !0), this.yaw = uU, this.posed = !0, this.needsPlace = !0)
+         this.UK || (this.posed && ss[0] === this.pos[0] && ss[1] === this.pos[1] && ss[2] === this.pos[2] || (this.pos[0] = ss[0], this.pos[1] = ss[1], this.pos[2] = ss[2], this.needsRelight = !0), this.yaw = ds, this.posed = !0, this.needsPlace = !0)
```

#### 947. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7323` → after: `L7329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7329) · [Before (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7323)

```diff
-         if (!this.Rx && UU !== this.visible) {
+         if (!this.UK && ss !== this.visible) {
```

#### 948. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7331-L7333` → after: `L7337-L7339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7337-L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7337-L7339) · [Before (L7331-L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7331-L7333)

```diff
-         if (this.Rx || UU === this.clip) return;
-         const aU = this.XW.Io.ZY;
-         null === (uU = this.playing) || void 0 === uU || uU.writeRest(aU, this.id), this.clip = UU, this.playing = null === UU ? null : null !== (FU = null === (tU = this.cosmetic) || void 0 === tU ? void 0 : tU.clips.get(UU)) && void 0 !== FU ? FU : null
+         if (this.UK || ss === this.clip) return;
+         const Bs = this.lq.CE.B_;
+         null === (ds = this.playing) || void 0 === ds || ds.writeRest(Bs, this.id), this.clip = ss, this.clipStartS = Number.NaN, this.playing = null === ss ? null : null !== (xs = null === (fs = this.cosmetic) || void 0 === fs ? void 0 : fs.clips.get(ss)) && void 0 !== xs ? xs : … [truncated]
```

#### 949. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7337` → after: `L7343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7343) · [Before (L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7337)

```diff
-         this.Rx || (null === (uU = this.cosmetic) || void 0 === uU || uU.perch.set(UU), this.needsPlace = !0)
+         this.UK || (null === (ds = this.cosmetic) || void 0 === ds || ds.perch.set(ss), this.needsPlace = !0)
```

#### 950. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7340` → after: `L7346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7346) · [Before (L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7340)

```diff
-         this.Rx || (this.Rx = !0, this.XW.Io.ZY.delete(this.id), this.onDispose(this))
+         this.UK || (this.UK = !0, this.lq.CE.B_.delete(this.id), this.onDispose(this))
```

#### 951. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7344-L7345` → after: `L7350-L7351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7350-L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7350-L7351) · [Before (L7344-L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7344-L7345)

```diff
-         const FU = this.XW.Io.ZY;
-         if (!(this.visible && this.posed)) return void(this.needsPlace && (FU.QG(this.id, !1), this.needsPlace = !1));
+         const xs = this.lq.CE.B_;
+         if (!(this.visible && this.posed)) return void(this.needsPlace && (xs.dW(this.id, !1), this.needsPlace = !1));
```

#### 952. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7363` → after: `L7369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7369) · [Before (L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7363)

```diff
-           FU.QG(this.id, !0), this.needsPlace = !1
+           xs.dW(this.id, !0), this.needsPlace = !1
```

#### 953. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7365` → after: `L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7371) · [Before (L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7365)

```diff
-         this.playing && FU.getNodeActuallyVisible(this.id, 0) && this.playing.write(FU, this.id, UU.timeS), UU.lit && (this.needsRelight || UU.frame - this.litFrame >= 60) && (this.needsRelight = !1, this.litFrame = UU.frame, this.relight())
+         this.playing && (Number.isNaN(this.clipStartS) && (this.clipStartS = ss.timeS), xs.getNodeActuallyVisible(this.id, 0) && this.playing.write(xs, this.id, ss.timeS - this.clipStartS)), ss.lit && (this.needsRelight || ss.frame - this.litFrame >= 60) && (this.needsRelight = ! … [truncated]
```

#### 954. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7368` → after: `L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7374) · [Before (L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7368)

```diff
-         const [UU, uU, FU] = this.pos, tU = (0, VU.h)(this.XW, [UU, uU + .25, FU]), {
+         const [ss, ds, xs] = this.pos, fs = (0, sj.k)(this.lq, [ss, ds + .25, xs]), {
```

#### 955. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7379` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7385) · [Before (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7379)

```diff
-     var cd = FU(42088);
+     var cX = xs(42044);
```

#### 956. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7382` → after: `L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7388) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7382)

```diff
-     class Sd extends cd.b {
+     class UX extends cX.c {
```

#### 957. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7391` → after: `L7397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7397) · [Before (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7391)

```diff
-         if (this.cursor >= this.length) return this.speed = 0, void wU.tL.TransformCoordinatesFromFloatsToRef(0, -1e3, 0, UU, uU);
+         if (this.cursor >= this.length) return this.speed = 0, void hs.kK.TransformCoordinatesFromFloatsToRef(0, -1e3, 0, ss, ds);
```

#### 958. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7393` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7399) · [Before (L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7393)

```diff
-         this.cursor++, this.speed = this.queue[aU + 3], wU.tL.TransformCoordinatesFromFloatsToRef(this.queue[aU], this.queue[aU + 1], this.queue[aU + 2], UU, uU)
+         this.cursor++, this.speed = this.queue[Bs + 3], hs.kK.TransformCoordinatesFromFloatsToRef(this.queue[Bs], this.queue[Bs + 1], this.queue[Bs + 2], ss, ds)
```

#### 959. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7404` → after: `L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7410) · [Before (L7404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7404)

```diff
-     var Zd = FU(42507);
+     var TX = xs(42457);
```

#### 960. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7409-L7413` → after: `L7415-L7419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7415-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7415-L7419) · [Before (L7409-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7409-L7413)

```diff
-         this.XW = UU, this.system = uU, this.onFree = aU, this.box = void 0, this.points = null, this.boxAt = new wU.tL, this.pointsAt = new wU.tL, this.lifeMs = void 0, this.capacity = void 0, this.stopTimer = null, this.stopAt = 0, this.running = !1, this.idle = !0, this.stoppe … [truncated]
-         const NU = null !== (gU = FU.dir1) && void 0 !== gU ? gU : jd,
-           dU = null !== (pU = FU.dir2) && void 0 !== pU ? pU : jd,
-           AU = null !== (nU = tU.half) && void 0 !== nU ? nU : [0, 0, 0];
-         this.box = uU.createBoxEmitter(new wU.tL(NU[0], NU[1], NU[2]), new wU.tL(dU[0], dU[1], dU[2]), new wU.tL(-AU[0], -AU[1], -AU[2]), new wU.tL(AU[0], AU[1], AU[2])), this.boxAt.set(tU.pos[0], tU.pos[1], tU.pos[2]), uU.emitter = this.boxAt, uU.manualEmitCount = 0, uU.onAnimat … [truncated]
+         this.lq = ss, this.system = ds, this.onFree = Bs, this.box = void 0, this.points = null, this.boxAt = new hs.kK, this.pointsAt = new hs.kK, this.lifeMs = void 0, this.capacity = void 0, this.stopTimer = null, this.stopAt = 0, this.running = !1, this.idle = !0, this.stoppe … [truncated]
+         const rs = null !== (Gs = xs.dir1) && void 0 !== Gs ? Gs : yX,
+           Es = null !== (Ys = xs.dir2) && void 0 !== Ys ? Ys : yX,
+           qs = null !== (Xs = fs.half) && void 0 !== Xs ? Xs : [0, 0, 0];
+         this.box = ds.createBoxEmitter(new hs.kK(rs[0], rs[1], rs[2]), new hs.kK(Es[0], Es[1], Es[2]), new hs.kK(-qs[0], -qs[1], -qs[2]), new hs.kK(qs[0], qs[1], qs[2])), this.boxAt.set(fs.pos[0], fs.pos[1], fs.pos[2]), ds.emitter = this.boxAt, ds.manualEmitCount = 0, ds.onAnimat … [truncated]
```

#### 961. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7417` → after: `L7423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7423) · [Before (L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7417)

```diff
-         }, (0, ZU.v)(UU, uU), this.setEmitRate(FU.emitRate)
+         }, (0, ys.r)(ss, ds), this.setEmitRate(xs.emitRate)
```

#### 962. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7420` → after: `L7426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7426) · [Before (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7420)

```diff
-         this.stopped || (this.boxAt.set(UU[0], UU[1], UU[2]), uU && (this.box.minEmitBox.set(-uU[0], -uU[1], -uU[2]), this.box.maxEmitBox.set(uU[0], uU[1], uU[2])), (0, ZU.v)(this.XW, this.system))
+         this.stopped || (this.boxAt.set(ss[0], ss[1], ss[2]), ds && (this.box.minEmitBox.set(-ds[0], -ds[1], -ds[2]), this.box.maxEmitBox.set(ds[0], ds[1], ds[2])), (0, ys.r)(this.lq, this.system))
```

#### 963. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7423` → after: `L7429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7429) · [Before (L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7423)

```diff
-         this.stopped || (this.system.emitRate = UU, UU > 0 && (this.useBox(), this.system.manualEmitCount = -1, this.clearStopTimer(), this.start(), (0, ZU.v)(this.XW, this.system)))
+         this.stopped || (this.system.emitRate = ss, ss > 0 && (this.useBox(), this.system.manualEmitCount = -1, this.clearStopTimer(), this.start(), (0, ys.r)(this.lq, this.system)))
```

#### 964. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7458` → after: `L7464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7464) · [Before (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7458)

```diff
-         (0, ZU.v)(this.XW, this.system), this.start(), this.system.emitRate > 0 || this.stopAfterLifetime()
+         (0, ys.r)(this.lq, this.system), this.start(), this.system.emitRate > 0 || this.stopAfterLifetime()
```

#### 965. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7477` → after: `L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7483) · [Before (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7477)

```diff
-         this.XW = UU, this.live = new Set, this.textures = new Map
+         this.lq = ss, this.live = new Set, this.textures = new Map
```

#### 966. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7480` → after: `L7486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7486) · [Before (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7480)

```diff
-         return this.XW.Io.vY().particlesEnabled
+         return this.lq.CE.x_().particlesEnabled
```

#### 967. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7485` → after: `L7491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7491) · [Before (L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7485)

```diff
-           aU = this.XW.Io.lV(`game|${tU}`, UU.capacity);
+           Bs = this.lq.CE.v_(`game|${fs}`, ss.capacity);
```

#### 968. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7487` → after: `L7493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7493) · [Before (L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7487)

```diff
-         const gU = new Qd(this.XW, aU, UU, uU, (UU => {
+         const Gs = new ZX(this.lq, Bs, ss, ds, (ss => {
```

#### 969. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7493` → after: `L7499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7499) · [Before (L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7493)

```diff
-         (0, SU.r)(this.XW, UU)
+         (0, Ts.s)(this.lq, ss)
```

#### 970. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7496` → after: `L7502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7502) · [Before (L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7496)

```diff
-         "critical" === UU && (0, SU.n)(this.XW, SU.s, [uU[0], uU[1], uU[2]], FU)
+         "critical" === ss && (0, Ts.o)(this.lq, Ts.u, [ds[0], ds[1], ds[2]], xs)
```

#### 971. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7501` → after: `L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7507) · [Before (L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7501)

```diff
-         for (const UU of this.textures.values())(0, vU.G)(UU);
+         for (const ss of this.textures.values())(0, us.z)(ss);
```

#### 972. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7505` → after: `L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7511) · [Before (L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7505)

```diff
-         const FU = "string" === typeof UU ? `${UU}|${uU?"mips":"flat"}` : `|${UU.kind}`;
+         const xs = "string" === typeof ss ? `${ss}|${ds?"mips":"flat"}` : `|${ss.kind}`;
```

#### 973. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7508-L7509` → after: `L7514-L7515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7514-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7514-L7515) · [Before (L7508-L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7508-L7509)

```diff
-           const aU = this.XW.Io.vY();
-           tU = "string" === typeof UU ? (0, vU.t)(aU, (0, LU.h)(UU), uU) : function(UU) {
+           const Bs = this.lq.CE.x_();
+           fs = "string" === typeof ss ? (0, us.o)(Bs, (0, Vs.f)(ss), ds) : function(ss) {
```

#### 974. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7515` → after: `L7521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7521) · [Before (L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7515)

```diff
-                 samplingMode: vU.j.nearest,
+                 samplingMode: us.i.nearest,
```

#### 975. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7518` → after: `L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7524) · [Before (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7518)

```diff
-               tU = (0, sU.j)(UU, "smokePuff", FU),
+               fs = (0, es.h)(ss, "smokePuff", xs),
```

#### 976. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7522` → after: `L7528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7528) · [Before (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7522)

```diff
-             })), (0, sU.N)(tU, !0, !1), (0, vU.X)(tU), tU
+             })), (0, es.J)(fs, !0, !1), (0, us.S)(fs), fs
```

#### 977. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7531-L7532` → after: `L7537-L7538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7537-L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7537-L7538) · [Before (L7531-L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7531-L7532)

```diff
-         this.XW = UU, this.node = null, this.material = null, this.look = "", this.offset = 0, this.slide = UU => {
-           this.offset = (this.offset + Math.min(UU, 250) / 1e3 * 1.2 * Id) % 1, (0, sU.F)(this.material, -this.offset)
+         this.lq = ss, this.node = null, this.material = null, this.look = "", this.offset = 0, this.slide = ss => {
+           this.offset = (this.offset + Math.min(ss, 250) / 1e3 * 1.2 * AX) % 1, (0, es.x)(this.material, -this.offset)
```

#### 978. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7537` → after: `L7543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7543) · [Before (L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7537)

```diff
-         const uU = this.XW.Io,
+         const ds = this.lq.CE,
```

#### 979. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7558` → after: `L7564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7564) · [Before (L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7558)

```diff
-         FU.material = this.materialFor(UU.colour, UU.alpha), FU.oe = !1, FU.receiveShadows = !1, FU.FL = !0, uU.xe(FU, !1, UU.cells[0].pos), this.node = FU, this.XW.on("afterRender", this.slide)
+         xs.material = this.materialFor(ss.colour, ss.alpha), xs.jL = !1, xs.receiveShadows = !1, xs.QK = !0, ds.xL(xs, !1, ss.cells[0].pos), this.node = xs, this.lq.on("afterRender", this.slide)
```

#### 980. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7565` → after: `L7571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7571) · [Before (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7565)

```diff
-         this.node && (this.XW.off("afterRender", this.slide), this.node.dispose(), this.node = null)
+         this.node && (this.lq.off("afterRender", this.slide), this.node.dispose(), this.node = null)
```

#### 981. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7568` → after: `L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7574) · [Before (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7568)

```diff
-         const FU = `${UU} ${uU}`;
+         const xs = `${ss} ${ds}`;
```

#### 982. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7570` → after: `L7576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7576) · [Before (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7570)

```diff
-         this.material && this.look === FU || (null === (tU = this.material) || void 0 === tU || tU.dispose(!0, !0), this.material = HN(this.XW.Io.vY(), UU, uU), this.look = FU);
+         this.material && this.look === xs || (null === (fs = this.material) || void 0 === fs || fs.dispose(!0, !0), this.material = tY(this.lq.CE.x_(), ss, ds), this.look = xs);
```

#### 983. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7574` → after: `L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7580) · [Before (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7574)

```diff
-     var Bd = FU(40027);
+     var aX = xs(39868);
```

#### 984. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7585-L7586` → after: `L7591-L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7591-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7591-L7592) · [Before (L7585-L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7585-L7586)

```diff
-         this.target.heading = tU, this.target.pitch = aU, (0, Bd.l)([UU[0], UU[1], UU[2]], this.target);
-         const gU = uU > 0 ? uU : 0;
+         this.target.heading = fs, this.target.pitch = Bs, (0, aX.j)([ss[0], ss[1], ss[2]], this.target);
+         const Gs = ds > 0 ? ds : 0;
```

#### 985. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7602` → after: `L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7608) · [Before (L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7602)

```diff
-           gU = aU >= 1 ? 1 : (0, Bd.o)(aU),
+           Gs = Bs >= 1 ? 1 : (0, aX.k)(Bs),
```

#### 986. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7613` → after: `L7619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7619) · [Before (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7613)

```diff
-         this.XW = UU, this.followsPlayer = uU, this.now = FU, this.turn = new Md, this.by = [0, 0], this.listening = !1, this.onFrame = () => {
+         this.lq = ss, this.followsPlayer = ds, this.now = xs, this.turn = new lX, this.by = [0, 0], this.listening = !1, this.onFrame = () => {
```

#### 987. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7618-L7619` → after: `L7624-L7625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7624-L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7624-L7625) · [Before (L7618-L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7618-L7619)

```diff
-             } = this.XW;
-           uU.heading = (0, Bd.t)(uU.heading + this.by[0]), uU.pitch = (0, Bd.j)(uU.pitch + this.by[1]), uU.FuU(), UU || this.stopListening()
+             } = this.lq;
+           ds.heading = (0, aX.r)(ds.heading + this.by[0]), ds.pitch = (0, aX.f)(ds.pitch + this.by[1]), ds.qds(), ss || this.stopListening()
```

#### 988. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7625-L7626` → after: `L7631-L7632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7631-L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7631-L7632) · [Before (L7625-L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7625-L7626)

```diff
-         } = this.XW;
-         this.followsPlayer() && this.turn.start(UU, uU, this.now(), FU.heading, FU.pitch) && (this.listening || (this.listening = !0, this.XW.on("beforeInputs", this.onFrame)))
+         } = this.lq;
+         this.followsPlayer() && this.turn.start(ss, ds, this.now(), xs.heading, xs.pitch) && (this.listening || (this.listening = !0, this.lq.on("beforeInputs", this.onFrame)))
```

#### 989. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7632` → after: `L7638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7638) · [Before (L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7632)

```diff
-         this.listening && (this.listening = !1, this.XW.off("beforeInputs", this.onFrame))
+         this.listening && (this.listening = !1, this.lq.off("beforeInputs", this.onFrame))
```

#### 990. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7635` → after: `L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7641) · [Before (L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7635)

```diff
-     var Rd = FU(40931);
+     var mX = xs(40821);
```

#### 991. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7638` → after: `L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7644) · [Before (L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7638)

```diff
-         this.particles = void 0, this.meshes = void 0, this.pools = void 0, this.routeChevrons = void 0, this.entityPresentation = void 0, this.mobModels = void 0, this.cameraFar = void 0, this.cameraTurn = void 0, this.particles = new rd(UU), this.meshes = new Nd(UU), this.pools … [truncated]
+         this.particles = void 0, this.meshes = void 0, this.pools = void 0, this.routeChevrons = void 0, this.entityPresentation = void 0, this.mobModels = void 0, this.cameraFar = void 0, this.cameraTurn = void 0, this.particles = new CX(ss), this.meshes = new rX(ss), this.pools … [truncated]
```

#### 992. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7641` → after: `L7647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7647) · [Before (L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7641)

```diff
-         return Boolean(LU.e.getModelOverride(UU))
+         return Boolean(Vs.c.getModelOverride(ss))
```

#### 993. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7673-L7677` → after: `L7679-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7679-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7679-L7682) · [Before (L7673-L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7673-L7677)

```diff
-     var ld = FU(1646),
-       Od = FU(5964),
-       Td = FU(42365),
-       Hd = FU(2255),
-       md = FU(2226);
+     var QX = xs(5836),
+       kX = xs(42333),
+       PX = xs(2209),
+       nX = xs(2180);
```

#### 994. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7801` → after: `L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7806) · [Before (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7801)

```diff
-         super(`${wd.name} has been mutated during iteration`)
+         super(`${MX.name} has been mutated during iteration`)
```

#### 995. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7812-L7813` → after: `L7817-L7818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7817-L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7817-L7818) · [Before (L7812-L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7812-L7813)

```diff
-         const gU = (0, HU.e)().blockDataOwner.getBlockData(UU[0], UU[1], UU[2]),
-           pU = null !== (uU = null === gU || void 0 === gU || null === (FU = gU.persisted) || void 0 === FU || null === (tU = FU.shared) || void 0 === tU ? void 0 : tU.passkeyLastUpdated) && void 0 !== uU ? uU : 0;
+         const Gs = (0, Ms.d)().blockDataOwner.getBlockData(ss[0], ss[1], ss[2]),
+           Ys = null !== (ds = null === Gs || void 0 === Gs || null === (xs = Gs.persisted) || void 0 === xs || null === (fs = xs.shared) || void 0 === fs ? void 0 : fs.passkeyLastUpdated) && void 0 !== ds ? ds : 0;
```

#### 996. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7823-L7831` → after: `L7828-L7836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7828-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7828-L7836) · [Before (L7823-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7823-L7831)

```diff
-     var aA = FU(42519),
-       gA = FU(42546),
-       pA = FU(42548),
-       nA = FU(5940),
-       NA = FU(6014),
-       dA = FU(1640),
-       AA = FU(42552),
-       oA = FU(5952),
-       WA = FU(5891);
+     var fr = xs(42468),
+       Jr = xs(42493),
+       Br = xs(42502),
+       Gr = xs(5813),
+       Yr = xs(5902),
+       Xr = xs(1607),
+       rr = xs(42505),
+       Er = xs(5821),
+       qr = xs(5758);
```

#### 997. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7834-L7836` → after: `L7839-L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7839-L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7839-L7841) · [Before (L7834-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7834-L7836)

```diff
-         this.XW = UU, this.temporaryThirdPersonTimeout = null, this.startedTemporaryThirdPersonFromFirstPerson = !1, this.locked = !1, this.lockedZoom = 0, this.deferredZoom = null, this.deferredThirdPersonEndsAt = null, this.thirdPersonHeld = !1, this.zoomKeysHeld = new Set, thi … [truncated]
-           const FU = this.XW.camera.GUU;
-           this.XW.Gy.kaU(this.XW.pY).cameraZoomChanged(uU, UU), 0 !== FU && 0 === this.XW.camera.GUU && this.disableFrontFacing()
+         this.lq = ss, this.temporaryThirdPersonTimeout = null, this.startedTemporaryThirdPersonFromFirstPerson = !1, this.locked = !1, this.lockedZoom = 0, this.deferredZoom = null, this.deferredThirdPersonEndsAt = null, this.thirdPersonHeld = !1, this.zoomKeysHeld = new Set, thi … [truncated]
+           const xs = this.lq.camera.ejs;
+           this.lq.uH.dBs(this.lq.I5).cameraZoomChanged(ds, ss), 0 !== xs && 0 === this.lq.camera.ejs && this.disableFrontFacing()
```

#### 998. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7838` → after: `L7843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7843) · [Before (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7838)

```diff
-         const uU = eU.h.subscribe("SwapCameraZoom", (() => {
+         const ds = Fs.k.subscribe("SwapCameraZoom", (() => {
```

#### 999. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7841` → after: `L7846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7846) · [Before (L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7841)

```diff
-           FU = CN.d.subscribe("playerZoom", (UU => {
+           xs = pY.c.subscribe("playerZoom", (ss => {
```

#### 1000. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7844` → after: `L7849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7849) · [Before (L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7844)

```diff
-           tU = CN.d.subscribe("holdThirdPerson", (UU => {
+           fs = pY.c.subscribe("holdThirdPerson", (ss => {
```

#### 1001. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7848` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7853) · [Before (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7848)

```diff
-           this.endTemporaryThirdPerson(), this.XW.camera.EUU.reset(), eU.h.unsubscribe(uU), FU(), tU()
+           this.endTemporaryThirdPerson(), this.lq.camera.bjs.reset(), Fs.k.unsubscribe(ds), xs(), fs()
```

#### 1002. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7856` → after: `L7861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7861) · [Before (L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7856)

```diff
-         if (UU) return this.endTemporaryThirdPerson(), this.disableFrontFacing(), this.lockedZoom = this.XW.camera.GUU, void(this.locked = !0);
+         if (ss) return this.endTemporaryThirdPerson(), this.disableFrontFacing(), this.lockedZoom = this.lq.camera.ejs, void(this.locked = !0);
```

#### 1003. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7867` → after: `L7872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7872) · [Before (L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7867)

```diff
-         return this.locked ? null !== (UU = null === (uU = this.deferredZoom) || void 0 === uU ? void 0 : uU.zoom) && void 0 !== UU ? UU : this.lockedZoom : this.XW.camera.GUU
+         return this.locked ? null !== (ss = null === (ds = this.deferredZoom) || void 0 === ds ? void 0 : ds.zoom) && void 0 !== ss ? ss : this.lockedZoom : this.lq.camera.ejs
```

#### 1004. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7873-L7874` → after: `L7878-L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7878-L7879) · [Before (L7873-L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7873-L7874)

```diff
-             const UU = this.XW.Gy.getState(this.XW.pY, "cameraShake").frontFacing;
-             if (!(0 === this.XW.camera.GUU && !UU)) return;
+             const ss = this.lq.uH.getState(this.lq.I5, "cameraShake").frontFacing;
+             if (!(0 === this.lq.camera.ejs && !ss)) return;
```

#### 1005. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7886` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7891) · [Before (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7886)

```diff
-         uU ? this.zoomKeysHeld.add(UU) : this.zoomKeysHeld.delete(UU), this.XW.Gy.getState(this.XW.pY, "playerCameraAdjustment").zoomKeyPressed = this.zoomKeysHeld.size > 0, uU && !this.XW.xG.canUseZoomKey && eU.h.ao("showBottomMessage", {
+         ds ? this.zoomKeysHeld.add(ss) : this.zoomKeysHeld.delete(ss), this.lq.uH.getState(this.lq.I5, "playerCameraAdjustment").zoomKeyPressed = this.zoomKeysHeld.size > 0, ds && !this.lq.oR.canUseZoomKey && Fs.k.EE("showBottomMessage", {
```

#### 1006. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7900` → after: `L7905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7905) · [Before (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7900)

```diff
-         const uU = UU - this.XW.camera.GUU;
+         const ds = ss - this.lq.camera.ejs;
```

#### 1007. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7908-L7909` → after: `L7913-L7914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7913-L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7913-L7914) · [Before (L7908-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7908-L7909)

```diff
-         const uU = this.XW.camera.GUU;
-         UU < 0 ? this.XW.camera.GUU = 0 : UU > (this.XW.xG.maxPlayerZoom || 10) ? this.XW.camera.GUU = this.XW.xG.maxPlayerZoom || 10 : this.XW.camera.GUU = UU, this.onCameraZoomSet(uU, UU)
+         const ds = this.lq.camera.ejs;
+         ss < 0 ? this.lq.camera.ejs = 0 : ss > (this.lq.oR.maxPlayerZoom || 10) ? this.lq.camera.ejs = this.lq.oR.maxPlayerZoom || 10 : this.lq.camera.ejs = ss, this.onCameraZoomSet(ds, ss)
```

#### 1008. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7912` → after: `L7917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7917) · [Before (L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7912)

```diff
-         this.XW.Gy.kaU(this.XW.pY).shouldChangeCameraZoom(UU) && (0 === this.XW.camera.GUU && 1 === UU ? UU++ : 2 === this.XW.camera.GUU && -1 === UU && UU--, this.setCameraZoomNoValidation(this.XW.camera.GUU + UU))
+         this.lq.uH.dBs(this.lq.I5).shouldChangeCameraZoom(ss) && (0 === this.lq.camera.ejs && 1 === ss ? ss++ : 2 === this.lq.camera.ejs && -1 === ss && ss--, this.setCameraZoomNoValidation(this.lq.camera.ejs + ss))
```

#### 1009. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7915` → after: `L7920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7920) · [Before (L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7915)

```diff
-         this.locked || (this.XW.Gy.getState(this.XW.pY, "cameraShake").frontFacing ? (this.disableFrontFacing(), this.setCameraZoom(0)) : 0 === this.XW.camera.GUU ? this.setCameraZoom(this.XW.xG.zoomOutDistance || 3) : (this.setCameraZoom(this.XW.xG.zoomOutDistance || 3), 0 !== t … [truncated]
+         this.locked || (this.lq.uH.getState(this.lq.I5, "cameraShake").frontFacing ? (this.disableFrontFacing(), this.setCameraZoom(0)) : 0 === this.lq.camera.ejs ? this.setCameraZoom(this.lq.oR.zoomOutDistance || 3) : (this.setCameraZoom(this.lq.oR.zoomOutDistance || 3), 0 !== t … [truncated]
```

#### 1010. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7918` → after: `L7923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7923) · [Before (L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7918)

```diff
-         this.XW.Gy.getState(this.XW.pY, "cameraShake").frontFacing = !1, this.XW.camera.je[0] = 0, this.XW.camera.je[1] = 0, this.XW.camera.je[2] = 0
+         this.lq.uH.getState(this.lq.I5, "cameraShake").frontFacing = !1, this.lq.camera.iL[0] = 0, this.lq.camera.iL[1] = 0, this.lq.camera.iL[2] = 0
```

#### 1011. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7921` → after: `L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7926) · [Before (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7921)

```diff
-         this.XW.Gy.getState(this.XW.pY, "cameraShake").frontFacing = !0, this.XW.camera.je[0] = Math.PI, this.XW.camera.je[1] = 0, this.XW.camera.je[2] = Math.PI
+         this.lq.uH.getState(this.lq.I5, "cameraShake").frontFacing = !0, this.lq.camera.iL[0] = Math.PI, this.lq.camera.iL[1] = 0, this.lq.camera.iL[2] = Math.PI
```

#### 1012. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7924` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7929) · [Before (L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7924)

```diff
-         this.XW.Gy.kaU(this.XW.pY).cameraZoomSet(UU, uU), eU.h.ao("cameraZoomSet", this.XW.camera.GUU), 0 === this.XW.camera.GUU && this.disableFrontFacing()
+         this.lq.uH.dBs(this.lq.I5).cameraZoomSet(ss, ds), Fs.k.EE("cameraZoomSet", this.lq.camera.ejs), 0 === this.lq.camera.ejs && this.disableFrontFacing()
```

#### 1013. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7927-L7928` → after: `L7932-L7933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7932-L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7932-L7933) · [Before (L7927-L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7927-L7928)

```diff
-     var xA = FU(39912),
-       LA = FU(42554);
+     var Kr = xs(39763),
+       wr = xs(42507);
```

#### 1014. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7938` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7943) · [Before (L7938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7938)

```diff
-         this.XW = UU, this.pointerLockWrapper = uU, this.active = !1, this.hasPoint = !1, this.clientX = 0, this.clientY = 0, this.tapListener = null, this.onPointerMove = UU => {
+         this.lq = ss, this.pointerLockWrapper = ds, this.active = !1, this.hasPoint = !1, this.clientX = 0, this.clientY = 0, this.tapListener = null, this.onPointerMove = ss => {
```

#### 1015. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7942` → after: `L7947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7947) · [Before (L7942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7942)

```diff
-           "mouse" !== UU.pointerType ? "pen" !== UU.pointerType && !iA(UU) || !this.XW.container.element.contains(UU.target) || (0, xA.n)(UU.target) || null === (uU = this.tapListener) || void 0 === uU || uU.call(this, UU.clientX, UU.clientY) : this.followPoint(UU.clientX, UU.cli … [truncated]
+           "mouse" !== ss.pointerType ? "pen" !== ss.pointerType && !pr(ss) || !this.lq.container.element.contains(ss.target) || (0, Kr.j)(ss.target) || null === (ds = this.tapListener) || void 0 === ds || ds.call(this, ss.clientX, ss.clientY) : this.followPoint(ss.clientX, ss.cli … [truncated]
```

#### 1016. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7946` → after: `L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7951) · [Before (L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7946)

```diff
-         UU !== this.active && (this.active = UU, this.XW.container.n_(!UU), UU ? (window.addEventListener("pointermove", this.onPointerMove), window.addEventListener("pointerdown", this.onPointerDown), this.pointerLockWrapper.requestFreeCursor(CA)) : (window.removeEventListener(" … [truncated]
+         ss !== this.active && (this.active = ss, this.lq.container.W9(!ss), ss ? (window.addEventListener("pointermove", this.onPointerMove), window.addEventListener("pointerdown", this.onPointerDown), this.pointerLockWrapper.requestFreeCursor(ir)) : (window.removeEventListener(" … [truncated]
```

#### 1017. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7958` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7963) · [Before (L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7958)

```diff
-         const tU = this.XW.container.canvas.getBoundingClientRect();
+         const fs = this.lq.container.canvas.getBoundingClientRect();
```

#### 1018. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7972` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7977) · [Before (L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7972)

```diff
-       return "mouse" === UU.pointerType || !Tp.d.get("isTouchScreen")
+       return "mouse" === ss.pointerType || !tB.c.get("isTouchScreen")
```

#### 1019. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7974-L7977` → after: `L7979-L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7979-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7979-L7982) · [Before (L7974-L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7974-L7977)

```diff
-     var sA = FU(8139),
-       GA = FU(2371),
-       PA = FU(42560),
-       hA = FU(42438);
+     var ur = xs(8207),
+       gr = xs(2330),
+       er = xs(42514),
+       Rr = xs(42404);
```

#### 1020. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7980` → after: `L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7985) · [Before (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7980)

```diff
-         this.XW = UU, this.enabled = !1, this.movesFlyIt = !1, this.canUsefreeCam = !1, this.blocked = !1, this.tickHandler = null, this.inputs = {
+         this.lq = ss, this.enabled = !1, this.movesFlyIt = !1, this.canUsefreeCam = !1, this.blocked = !1, this.tickHandler = null, this.inputs = {
```

#### 1021. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7990-L7991` → after: `L7995-L7996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7995-L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7995-L7996) · [Before (L7990-L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7990-L7991)

```diff
-         }, this.flyAccel = new sA.b, this.flyVertMoveDir = 0, this.toggles = new Jn.f((UU => {
-           this.canUsefreeCam = UU, this.enabled && !this.canUsefreeCam && this.QG(!1), eU.h.ao("freeCameraChanged")
+         }, this.flyAccel = new ur.c, this.flyVertMoveDir = 0, this.toggles = new TG.i((ss => {
+           this.canUsefreeCam = ss, this.enabled && !this.canUsefreeCam && this.dW(!1), Fs.k.EE("freeCameraChanged")
```

#### 1022. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7993` → after: `L7998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R7998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L7998) · [Before (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7993)

```diff
-         const uU = eU.h.subscribe("userContextUpdated", (UU => {
+         const ds = Fs.k.subscribe("userContextUpdated", (ss => {
```

#### 1023. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L7997` → after: `L8002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8002) · [Before (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L7997)

```diff
-           eU.h.unsubscribe(uU), this.QG(!1);
+           Fs.k.unsubscribe(ds), this.dW(!1);
```

#### 1024. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8014` → after: `L8019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8019) · [Before (L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8014)

```diff
-         this.QG(!this.enabled)
+         this.dW(!this.enabled)
```

#### 1025. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8018` → after: `L8023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8023) · [Before (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8018)

```diff
-         return this.panelMovesFly() || this.enabled && !(null === (UU = this.XW.bloxd.client) || void 0 === UU || !UU.isReplayMode())
+         return this.panelMovesFly() || this.enabled && !(null === (ss = this.lq.bloxd.client) || void 0 === ss || !ss.isReplayMode())
```

#### 1026. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8024` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8029) · [Before (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8024)

```diff
-         UU ? (this.QG(!0), this.enabled && !this.movesFlyIt && (this.movesFlyIt = !0, eU.h.ao("freeCameraChanged"))) : this.movesFlyIt && this.QG(!1)
+         ss ? (this.dW(!0), this.enabled && !this.movesFlyIt && (this.movesFlyIt = !0, Fs.k.EE("freeCameraChanged"))) : this.movesFlyIt && this.dW(!1)
```

#### 1027. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8027` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8032) · [Before (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8027)

```diff
-         UU !== this.blocked && (this.blocked = UU, UU && this.QG(!1), eU.h.ao("freeCameraChanged"))
+         ss !== this.blocked && (this.blocked = ss, ss && this.dW(!1), Fs.k.EE("freeCameraChanged"))
```

#### 1028. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8038` → after: `L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8043) · [Before (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8038)

```diff
-           if (UU === tU) return !(0, hA.b)() && (this.inputs[tU] = FU, FU);
+           if (ss === fs) return !(0, Rr.c)() && (this.inputs[fs] = xs, xs);
```

#### 1029. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8045` → after: `L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8050) · [Before (L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8045)

```diff
-         for (const tU of GA.f) {
+         for (const fs of gr.o) {
```

#### 1030. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8047` → after: `L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8052) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8047)

```diff
-           if (null !== (FU = GA.s[tU]) && void 0 !== FU && FU.includes(uU)) return !0
+           if (null !== (xs = gr.v[fs]) && void 0 !== xs && xs.includes(ds)) return !0
```

#### 1031. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8052` → after: `L8057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8057) · [Before (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8052)

```diff
-         (Rd.d.isCameraDetachedFromPlayer(this.XW) || Rd.d.detachCamera(this.XW)) && (this.tickHandler = UU => {
+         (mX.b.isCameraDetachedFromPlayer(this.lq) || mX.b.detachCamera(this.lq)) && (this.tickHandler = ss => {
```

#### 1032. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8054` → after: `L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8059) · [Before (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8054)

```diff
-         }, this.XW.on("renderTickBegin", this.tickHandler), this.enabled = !0, this.notifyStateChanged(!0))
+         }, this.lq.on("renderTickBegin", this.tickHandler), this.enabled = !0, this.notifyStateChanged(!0))
```

#### 1033. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8058-L8060` → after: `L8063-L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8063-L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8063-L8065) · [Before (L8058-L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8058-L8060)

```diff
-         this.tickHandler && (this.XW.off("renderTickBegin", this.tickHandler), this.tickHandler = null), !Rd.d.isCameraDetachedFromPlayer(this.XW) || null !== (UU = this.XW.bloxd.client) && void 0 !== UU && UU.isReplayMode() || Rd.d.reattachCamera(this.XW), this.clearMovementInpu … [truncated]
-         const FU = null !== (uU = this.XW.bloxd.client) && void 0 !== uU && uU.isReplayMode() ? void 0 : this.XW.Gy.laU();
-         for (const tU of ["forward", "backward", "left", "right"]) FU && this.XW.inputs.state[tU] && (FU[tU] = !0);
+         this.tickHandler && (this.lq.off("renderTickBegin", this.tickHandler), this.tickHandler = null), !mX.b.isCameraDetachedFromPlayer(this.lq) || null !== (ss = this.lq.bloxd.client) && void 0 !== ss && ss.isReplayMode() || mX.b.reattachCamera(this.lq), this.clearMovementInpu … [truncated]
+         const xs = null !== (ds = this.lq.bloxd.client) && void 0 !== ds && ds.isReplayMode() ? void 0 : this.lq.uH.GBs();
+         for (const fs of ["forward", "backward", "left", "right"]) xs && this.lq.inputs.state[fs] && (xs[fs] = !0);
```

#### 1034. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8087` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8092) · [Before (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8087)

```diff
-         if ((null === (uU = this.XW.bloxd.client) || void 0 === uU || !uU.isReplayMode()) && !this.XW.Gy.raU(this.XW.pY).isAlive) return void this.QG(!1);
+         if ((null === (ds = this.lq.bloxd.client) || void 0 === ds || !ds.isReplayMode()) && !this.lq.uH.sBs(this.lq.I5).isAlive) return void this.dW(!1);
```

#### 1035. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8090-L8091` → after: `L8095-L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8095-L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8095-L8096) · [Before (L8090-L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8090-L8091)

```diff
-           aU = tU * this.XW.pb,
-           gU = this.XW.camera.heading,
+           Bs = fs * this.lq.dV,
+           Gs = this.lq.camera.heading,
```

#### 1036. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8108` → after: `L8113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8113) · [Before (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8108)

```diff
-         const eU = (0, sA.d)(this.flyAccel, KU, xU, LU, aU);
+         const Fs = (0, ur.j)(this.flyAccel, ws, Ls, Vs, Bs);
```

#### 1037. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8110` → after: `L8115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8115) · [Before (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8110)

```diff
-         const bU = 12 * (1 + this.flyAccel.ft);
+         const is = 12 * (1 + this.flyAccel.Ed);
```

#### 1038. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8114` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8119) · [Before (L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8114)

```diff
-           const UU = (WU > 1 ? 1 / WU : 1) * bU * tU;
+           const ss = (Ks > 1 ? 1 / Ks : 1) * is * fs;
```

#### 1039. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8119-L8120` → after: `L8124-L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8124-L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8124-L8125) · [Before (L8119-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8119-L8120)

```diff
-         const iU = this.XW.Gy.mC(this.XW.camera.vUU);
-         this.XW.Gy.setPosition(this.XW.camera.vUU, [iU[0] + qU, iU[1] + vU, iU[2] + CU])
+         const gs = this.lq.uH.JR(this.lq.camera.pjs);
+         this.lq.uH.setPosition(this.lq.camera.pjs, [gs[0] + Os, gs[1] + us, gs[2] + ps])
```

#### 1040. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8124-L8135` → after: `L8129-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8129-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8129-L8140) · [Before (L8124-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8124-L8135)

```diff
-         eU.h.ao("freeCameraChanged"), (0, PA.e)(UU), null !== (uU = this.XW.bloxd.client) && void 0 !== uU && uU.isReplayMode() && eU.h.ao("replayViewer|uiRefresh")
-       }
-     }
-     var yA = FU(2358),
-       cA = FU(42567),
-       zA = FU(42582),
-       JA = FU(40925),
-       SA = FU(40953),
-       ZA = FU(42249),
-       jA = FU(42579),
-       QA = FU(42307),
-       rA = FU(895);
+         Fs.k.EE("freeCameraChanged"), (0, er.e)(ss), null !== (ds = this.lq.bloxd.client) && void 0 !== ds && ds.isReplayMode() && Fs.k.EE("replayViewer|uiRefresh")
+       }
+     }
+     var br = xs(2304),
+       Wr = xs(42521),
+       cr = xs(42533),
+       Hr = xs(40814),
+       vr = xs(40855),
+       Ur = xs(42189),
+       Tr = xs(42531),
+       yr = xs(42252),
+       Zr = xs(1183);
```

#### 1041. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8139-L8141` → after: `L8144-L8146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8144-L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8144-L8146) · [Before (L8139-L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8139-L8141)

```diff
-       aU.heading = uU + UU.je[1] + (tU ? UU.cameraRotationOffset[1] : 0);
-       const gU = FU + UU.je[0] + (tU ? UU.cameraRotationOffset[0] : 0);
-       (0, Bd.l)((0, Bd.g)(aU.heading, gU, IA), aU)
+       Bs.heading = ds + ss.iL[1] + (fs ? ss.cameraRotationOffset[1] : 0);
+       const Gs = xs + ss.iL[0] + (fs ? ss.cameraRotationOffset[0] : 0);
+       (0, aX.j)((0, aX.d)(Bs.heading, Gs, Cr), Bs)
```

#### 1042. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8147` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8152) · [Before (L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8147)

```diff
-       return Rd.d.copyReattachedTargetPosition(UU, BA) ? UU.camera.tuU(BA, uU, FU, Rd.d.getSavedZoomDistance(UU), tU) : null
+       return mX.b.copyReattachedTargetPosition(ss, zr) ? ss.camera.Nds(zr, ds, xs, mX.b.getSavedZoomDistance(ss), fs) : null
```

#### 1043. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8151` → after: `L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8156) · [Before (L8151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8151)

```diff
-       return (0, jA.e)(UU) ? (0, kU.d)(UU) : null
+       return (0, Tr.g)(ss) ? (0, as.c)(ss) : null
```

#### 1044. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8155` → after: `L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8160) · [Before (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8155)

```diff
-         this.XW = UU, this.view = uU, this.pickEntity = FU, this.defaultPose = (0, LA.k)(), this.feet = [0, 0, 0], this.aim = [0, 0, 0], this.localFrom = [0, 0, 0], this.pastBlocks = [0, 0, 0], this.cameraHiddenPlayer = null, this.pickTargetedBlock = (UU, uU, FU) => this.pickDist … [truncated]
+         this.lq = ss, this.view = ds, this.pickEntity = xs, this.defaultPose = (0, wr.j)(), this.feet = [0, 0, 0], this.aim = [0, 0, 0], this.localFrom = [0, 0, 0], this.pastBlocks = [0, 0, 0], this.cameraHiddenPlayer = null, this.pickTargetedBlock = (ss, ds, xs) => this.pickDist … [truncated]
```

#### 1045. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8158-L8159` → after: `L8163-L8164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8163-L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8163-L8164) · [Before (L8158-L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8158-L8159)

```diff
-             pU = this.XW.Io.ZY,
-             nU = null === this.cameraHiddenPlayer ? null : null !== (tU = null === (aU = this.XW.Gy.daU(this.cameraHiddenPlayer)) || void 0 === aU ? void 0 : aU.rY) && void 0 !== tU ? tU : null,
+             Ys = this.lq.CE.B_,
+             Xs = null === this.cameraHiddenPlayer ? null : null !== (fs = null === (Bs = this.lq.uH.RJs(this.cameraHiddenPlayer)) || void 0 === Bs ? void 0 : Bs.Y_) && void 0 !== fs ? fs : null,
```

#### 1046. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8164` → after: `L8169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8169) · [Before (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8164)

```diff
-             return null !== (dU = this.pickEntity(UU, uU, null !== gU && void 0 !== gU ? gU : FU)) && void 0 !== dU ? dU : gU
+             return null !== (Es = this.pickEntity(ss, ds, null !== Gs && void 0 !== Gs ? Gs : xs)) && void 0 !== Es ? Es : Gs
```

#### 1047. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8168` → after: `L8173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8173) · [Before (L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8168)

```diff
-         }, this.isUntargeted = UU => !this.XW.btU(UU)
+         }, this.isUntargeted = ss => !this.lq.yfs(ss)
```

#### 1048. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8171` → after: `L8176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8176) · [Before (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8171)

```diff
-         return this.XW.FY
+         return this.lq.B5
```

#### 1049. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8175` → after: `L8180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8180) · [Before (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8175)

```diff
-         return null !== uU && this.XW.Gy.sUU(uU) ? (0, NN.getDrawnPosition)(this.XW, uU, this.feet) : null
+         return null !== ds && this.lq.uH.gjs(ds) ? (0, rY.getDrawnPosition)(this.lq, ds, this.feet) : null
```

#### 1050. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8180-L8181` → after: `L8185-L8186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8185-L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8185-L8186) · [Before (L8180-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8180-L8181)

```diff
-           return UU.Gy.sUU(uU) ? ((0, NN.getDrawnPosition)(UU, uU, FU), null !== UU.bloxd.getLifeformType(uU) && (FU[1] += UU.bloxd.getLifeformEyeHeight(uU)), FU) : null
-         }(this.XW, uU, this.aim)
+           return ss.uH.gjs(ds) ? ((0, rY.getDrawnPosition)(ss, ds, xs), null !== ss.bloxd.getLifeformType(ds) && (xs[1] += ss.bloxd.getLifeformEyeHeight(ds)), xs) : null
+         }(this.lq, ds, this.aim)
```

#### 1051. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8186` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8191) · [Before (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8186)

```diff
-         return null === gU ? null : gU === this.XW.pY ? this.view.heading : null !== (uU = null !== (FU = null === (tU = (0, tN.getCaughtUpMeshRotation)(this.XW, gU)) || void 0 === tU ? void 0 : tU.renderRotation[1]) && void 0 !== FU ? FU : null === (aU = this.XW.Gy.LaU(gU)) || v … [truncated]
+         return null === Gs ? null : Gs === this.lq.I5 ? this.view.heading : null !== (ds = null !== (xs = null === (fs = (0, JY.getCaughtUpMeshRotation)(this.lq, Gs)) || void 0 === fs ? void 0 : fs.renderRotation[1]) && void 0 !== xs ? xs : null === (Bs = this.lq.uH.vJs(Gs)) || v … [truncated]
```

#### 1052. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8191` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8196) · [Before (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8191)

```diff
-         return null === tU || tU === this.XW.pY || null === this.XW.bloxd.getLifeformType(tU) ? null : null !== (uU = null === (FU = this.XW.Gy.LaU(tU)) || void 0 === FU ? void 0 : FU.cameraPitch) && void 0 !== uU ? uU : null
+         return null === fs || fs === this.lq.I5 || null === this.lq.bloxd.getLifeformType(fs) ? null : null !== (ds = null === (xs = this.lq.uH.vJs(fs)) || void 0 === xs ? void 0 : xs.cameraPitch) && void 0 !== ds ? ds : null
```

#### 1053. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8196-L8198` → after: `L8201-L8203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8201-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8201-L8203) · [Before (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8196-L8198)

```diff
-         if (null === tU || tU === this.XW.pY || null === this.XW.bloxd.getLifeformType(tU)) return null;
-         const aU = (0, tN.getCaughtUpMeshRotation)(this.XW, tU);
-         return aU ? (0, tN.getRemoteTargetHeading)(this.XW, aU) : null !== (uU = null === (FU = this.XW.Gy.LaU(tU)) || void 0 === FU ? void 0 : FU.heading) && void 0 !== uU ? uU : null
+         if (null === fs || fs === this.lq.I5 || null === this.lq.bloxd.getLifeformType(fs)) return null;
+         const Bs = (0, JY.getCaughtUpMeshRotation)(this.lq, fs);
+         return Bs ? (0, JY.getRemoteTargetHeading)(this.lq, Bs) : null !== (ds = null === (xs = this.lq.uH.vJs(fs)) || void 0 === xs ? void 0 : xs.heading) && void 0 !== ds ? ds : null
```

#### 1054. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8202` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8207) · [Before (L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8202)

```diff
-         if (null === FU || FU === this.XW.pY || "Player" !== this.XW.bloxd.getLifeformType(FU)) return null;
+         if (null === xs || xs === this.lq.I5 || "Player" !== this.lq.bloxd.getLifeformType(xs)) return null;
```

#### 1055. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8204` → after: `L8209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8209) · [Before (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8204)

```diff
-           aU = this.XW.Gy.sUU(FU);
+           Bs = this.lq.uH.gjs(xs);
```

#### 1056. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8207` → after: `L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8212) · [Before (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8207)

```diff
-         return Math.abs(uU[0] - tU[0]) < gU && Math.abs(uU[2] - tU[2]) < gU && uU[1] > tU[1] && uU[1] < tU[1] + aU.height ? FU : null
+         return Math.abs(ds[0] - fs[0]) < Gs && Math.abs(ds[2] - fs[2]) < Gs && ds[1] > fs[1] && ds[1] < fs[1] + Bs.height ? xs : null
```

#### 1057. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8211-L8213` → after: `L8216-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8216-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8216-L8218) · [Before (L8211-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8211-L8213)

```diff
-           XW: tU
-         } = this, aU = tU.camera.auU(tU.naU(UU, null, this.localFrom), uU, FU);
-         return aU < FU - 1e-6 ? aU : null
+           lq: fs
+         } = this, Bs = fs.camera.Kds(fs.gJs(ss, null, this.localFrom), ds, xs);
+         return Bs < xs - 1e-6 ? Bs : null
```

#### 1058. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8226` → after: `L8231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8231) · [Before (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8226)

```diff
-         const aU = this.XW.hK(UU, uU, FU, tU);
+         const Bs = this.lq.RN(ss, ds, xs, fs);
```

#### 1059. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8230` → after: `L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8235) · [Before (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8230)

```diff
-         return (0, yA.E)(this.XW.Io.puU().fov)
+         return (0, br.I)(this.lq.CE.Lds().fov)
```

#### 1060. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8233` → after: `L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8238) · [Before (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8233)

```diff
-         return (0, yA.E)((0, QA.getSettingsFov)())
+         return (0, br.I)((0, yr.getSettingsFov)())
```

#### 1061. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8236` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8241) · [Before (L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8236)

```diff
-         return (0, rA.o)(this.XW.Io.engine)
+         return (0, Zr.s)(this.lq.CE.engine)
```

#### 1062. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8240` → after: `L8245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8245) · [Before (L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8240)

```diff
-           XW: UU
+           lq: ss
```

#### 1063. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L8244-L8246` → after: `L8249-L8251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8249-L8251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/119.js#L8249-L8251) · [Before (L8244-L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/119.js#L8244-L8246)

```diff
-         if (FU.fov = this.getDefaultFov(), Rd.d.isCameraDetachedFromPlayer(UU)) return function(UU, uU) {
-           const FU = Rd.d.getPlayerFacingHeading(UU),
-             tU = Rd.d.getPlayerFacingPitch(UU),
+         if (xs.fov = this.getDefaultFov(), mX.b.isCameraDetachedFromPlayer(ss)) return function(ss, ds) {
+           const xs = mX.b.getPlayerFacingHeading(ss),
+             fs = mX.b.getPlayerFacingPitch(ss),
```
