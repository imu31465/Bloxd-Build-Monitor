# Changed — Bundle Modifications Report (Part 159 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `159 / 235` (**403** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 158](part-158.md) · [Part 160 →](part-160.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (5915 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 505. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3517` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3517) · [Before (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3517)

```diff
-     function zF(FF, cF, IF, KF, sF) {
+     function Os(ss, Ms, qs, Ps, as) {
```

#### 506. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3520-L3521` → after: `L3520-L3521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3520-L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3520-L3521) · [Before (L3520-L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3520-L3521)

```diff
-           iF = IF[uF] - KF[uF] * sF;
-         FF.min[AF] = Math.ceil((cF[AF] - iF) / sF), FF.max[AF] = Math.floor((cF[AF] + iF) / sF)
+           gs = qs[bs] - Ps[bs] * as;
+         ss.min[Ys] = Math.ceil((Ms[Ys] - gs) / as), ss.max[Ys] = Math.floor((Ms[Ys] + gs) / as)
```

#### 507. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3532-L3533` → after: `L3532-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3532-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3532-L3533) · [Before (L3532-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3532-L3533)

```diff
-         for (var sF = 0; sF <= KF; sF++)
-           for (var AF = 0; AF <= cF[1]; AF++) IF(KF, AF, sF) && FF.add(KF, AF, sF)
+         for (var as = 0; as <= Ps; as++)
+           for (var Ys = 0; Ys <= Ms[1]; Ys++) qs(Ps, Ys, as) && ss.add(Ps, Ys, as)
```

#### 508. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3536-L3541` → after: `L3536-L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3536-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3536-L3541) · [Before (L3536-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3536-L3541)

```diff
-       qG: 32,
-       lV: [2, 2],
-       ZH: [3, 3],
-       KsF: !1,
-       iAF: !1,
-       LO: null
+       bX: 32,
+       bZ: [2, 2],
+       JR: [3, 3],
+       Qas: !1,
+       xYs: !1,
+       fR: null
```

#### 509. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3543` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3543) · [Before (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3543)

```diff
-     class VF extends(sF()) {
+     class Gs extends(as()) {
```

#### 510. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3545-L3547` → after: `L3545-L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3545-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3545-L3547) · [Before (L3545-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3545-L3547)

```diff
-         super(), cF = Object.assign({}, SF, cF), this.Nk = FF, this.ssF = !1, this.Ez = !1, this.aG = uF.c, this.iAF = !!cF.iAF, this.LO = cF.LO, this.KsF = !!cF.KsF, this.zsF = 50, this.BsF = 50, this.UGF = 3, this.hGF = 2, this.JsF = this.hGF / this.UGF, this.SsF = 3, this.PG = … [truncated]
-         var IF = this.PG;
-         this.IuF = UF, this.IkF = hF, this.KkF = mF, this.skF = nF, 0 === (IF & IF - 1) && (this.AkF = 0 | Math.log2(IF), this.ukF = IF - 1 | 0, this.KkF = ZF, this.skF = jF), this.YAF = new Set, this.zAF = new Set, this.BAF = [], this.JAF = new Set, this.SAF = new Set, this.VAF  … [truncated]
+         super(), Ms = Object.assign({}, ts, Ms), this.Wd = ss, this.Eas = !1, this.RO = !1, this.YX = bs.e, this.xYs = !!Ms.xYs, this.fR = Ms.fR, this.Qas = !!Ms.Qas, this.yas = 50, this.Cas = 50, this.Sds = 3, this.pds = 2, this.eas = this.pds / this.Sds, this.Nas = 3, this.gX = … [truncated]
+         var qs = this.gX;
+         this.Sbs = ys, this.hds = Cs, this.Nds = es, this.uds = hs, 0 === (qs & qs - 1) && (this.Vds = 0 | Math.log2(qs), this.wds = qs - 1 | 0, this.Nds = Ns, this.uds = us), this.RYs = new Set, this.yYs = new Set, this.CYs = [], this.eYs = new Set, this.hYs = new Set, this.NYs  … [truncated]
```

#### 511. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3550-L3552` → after: `L3550-L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3550-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3550-L3552) · [Before (L3550-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3550-L3552)

```diff
-     VF.prototype.okF = function(FF, cF, IF) {
-       return this.lz.Oz(this.KkF(FF), this.KkF(cF), this.KkF(IF))
-     }, VF.prototype.AFF = function() {
+     Gs.prototype.mds = function(ss, Ms, qs) {
+       return this.HO.KO(this.Nds(ss), this.Nds(Ms), this.Nds(qs))
+     }, Gs.prototype.Xss = function() {
```

#### 512. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3556-L3558` → after: `L3556-L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3556-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3556-L3558) · [Before (L3556-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3556-L3558)

```diff
-       var KF = this.okF(FF, cF, IF);
-       return KF ? KF.YQ.get(this.skF(FF), this.skF(cF), this.skF(IF)) : 0
-     }, VF.prototype.uFF = function() {
+       var Ps = this.mds(ss, Ms, qs);
+       return Ps ? Ps.Vd.get(this.uds(ss), this.uds(Ms), this.uds(qs)) : 0
+     }, Gs.prototype.dss = function() {
```

#### 513. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3562-L3563` → after: `L3562-L3563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3562-L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3562-L3563) · [Before (L3562-L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3562-L3563)

```diff
-       return !!this.kQ(FF, cF, IF)
-     }, VF.prototype.kQ = function() {
+       return !!this.Nd(ss, Ms, qs)
+     }, Gs.prototype.Nd = function() {
```

#### 514. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3567` → after: `L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3567) · [Before (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3567)

```diff
-       var KF = this.okF(FF, cF, IF);
+       var Ps = this.mds(ss, Ms, qs);
```

#### 515. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3569-L3571` → after: `L3569-L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3569-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3569-L3571) · [Before (L3569-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3569-L3571)

```diff
-       const sF = KF.get(this.skF(FF), this.skF(cF), this.skF(IF));
-       return fF(FF, cF, IF, sF, this.Nk.DG.mQ(sF), this.L_, this.Qc, this.x_)
-     }, VF.prototype.UcF = function() {
+       const as = Ps.get(this.uds(ss), this.uds(Ms), this.uds(qs));
+       return Ws(ss, Ms, qs, as, this.Wd.MX.Io(as), this.y_, this.GM, this.N_)
+     }, Gs.prototype.Yqs = function() {
```

#### 516. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3575-L3577` → after: `L3575-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3575-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3575-L3577) · [Before (L3575-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3575-L3577)

```diff
-       var KF = this.AFF(FF, cF, IF);
-       return this.Nk.DG.UcF(KF)
-     }, VF.prototype.hcF = function() {
+       var Ps = this.Xss(ss, Ms, qs);
+       return this.Wd.MX.Yqs(Ps)
+     }, Gs.prototype.bqs = function() {
```

#### 517. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3581-L3583` → after: `L3581-L3583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3581-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3581-L3583) · [Before (L3581-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3581-L3583)

```diff
-       var KF = this.AFF(FF, cF, IF);
-       return this.Nk.DG.hcF(KF)
-     }, VF.prototype.rkF = function() {
+       var Ps = this.Xss(ss, Ms, qs);
+       return this.Wd.MX.bqs(Ps)
+     }, Gs.prototype.Mos = function() {
```

#### 518. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3587-L3589` → after: `L3587-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3587-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3587-L3589) · [Before (L3587-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3587-L3589)

```diff
-       var KF = this.AFF(FF, cF, IF);
-       return this.Nk.DG.ncF(KF)
-     }, VF.prototype.h_ = function() {
+       var Ps = this.Xss(ss, Ms, qs);
+       return this.Wd.MX.vqs(Ps)
+     }, Gs.prototype.I5 = function() {
```

#### 519. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3594-L3596` → after: `L3594-L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3594-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3594-L3596) · [Before (L3594-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3594-L3596)

```diff
-       var sF = this.okF(cF, IF, KF);
-       if (sF) return sF.set(this.skF(cF), this.skF(IF), this.skF(KF), FF)
-     }, VF.prototype.Qq = function(FF) {
+       var as = this.mds(Ms, qs, Ps);
+       if (as) return as.set(this.uds(Ms), this.uds(qs), this.uds(Ps), ss)
+     }, Gs.prototype.JI = function(ss) {
```

#### 520. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3598-L3605` → after: `L3598-L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3598-L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3598-L3605) · [Before (L3598-L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3598-L3605)

```diff
-       var IF = cF ? cF.m_ : (FF, cF, IF, KF) => {
-           this.h_(KF, FF, cF, IF)
-         },
-         KF = (0, bF.mb)(FF);
-       this.VKF && (0, bF.lb)(FF, bF.fb) >= bF.fb && (KF = this.VKF.Qq(this, FF, cF, IF)), KF && (0, bF.nb)(FF, KF, IF)
-     }, VF.prototype.bFF = function(FF, cF, IF) {
-       return !!this.okF(FF, cF, IF)
-     }, VF.prototype.QkF = function(FF) {
+       var qs = Ms ? Ms.Z2 : (ss, Ms, qs, Ps) => {
+           this.I5(Ps, ss, Ms, qs)
+         },
+         Ps = (0, vs.kb)(ss);
+       this.lPs && (0, vs.jb)(ss, vs.cb) >= vs.cb && (Ps = this.lPs.JI(this, ss, Ms, qs)), Ps && (0, vs.nb)(ss, Ps, qs)
+     }, Gs.prototype.Oss = function(ss, Ms, qs) {
+       return !!this.mds(ss, Ms, qs)
+     }, Gs.prototype.bos = function(ss) {
```

#### 521. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3607` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3607) · [Before (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3607)

```diff
-         for (var sF = Math.floor(cF[1]); sF < IF[1] + 1; sF++)
+         for (var as = Math.floor(Ms[1]); as < qs[1] + 1; as++)
```

#### 522. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3609` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3609) · [Before (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3609)

```diff
-             if (this.uFF(KF, sF, AF)) return !1;
+             if (this.dss(Ps, as, Ys)) return !1;
```

#### 523. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3611-L3612` → after: `L3611-L3612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3611-L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3611-L3612) · [Before (L3611-L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3611-L3612)

```diff
-     }, VF.prototype.YC = function(FF, cF) {
-       return function(FF, cF, IF, KF, sF, AF) {
+     }, Gs.prototype.UH = function(ss, Ms) {
+       return function(ss, Ms, qs, Ps, as, Ys) {
```

#### 524. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3614-L3617` → after: `L3614-L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3614-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3614-L3617) · [Before (L3614-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3614-L3617)

```diff
-         if (FF.qsF.remove(iF, bF, oF), rF !== FF.Nk.zKF) return lF(FF, IF);
-         if (!FF.SB.includes(iF, bF, oF)) return lF(FF, IF);
-         if (FF.jz.includes(iF, bF, oF)) return lF(FF, IF);
-         var GF = FF.Vz;
+         if (ss.gYs.remove(gs, vs, Fs), zs !== ss.Wd.kPs) return As(ss, qs);
+         if (!ss.FJ.includes(gs, vs, Fs)) return As(ss, qs);
+         if (ss.TO.includes(gs, vs, Fs)) return As(ss, qs);
+         var Xs = ss.XO;
```

#### 525. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3619` → after: `L3619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3619) · [Before (L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3619)

```diff
-         var kF = FF.lz.Oz(iF, bF, oF);
+         var ds = ss.HO.KO(gs, vs, Fs);
```

#### 526. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3621` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3621) · [Before (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3621)

```diff
-           var QF = kF.YQ;
+           var os = ds.Vd;
```

#### 527. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3623` → after: `L3623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3623) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3623)

```diff
-             kF.Sz(IF, sF, AF)
+             ds.zO(qs, as, Ys)
```

#### 528. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3625` → after: `L3625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3625) · [Before (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3625)

```diff
-             QF !== IF && GF.release(kF.YQ === IF ? QF : IF)
+             os !== qs && Xs.release(ds.Vd === qs ? os : qs)
```

#### 529. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3628` → after: `L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3628) · [Before (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3628)

```diff
-           var YF = FF.PG;
+           var Bs = ss.gX;
```

#### 530. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3630` → after: `L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3630) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3630)

```diff
-             kF = new uF.c(FF.Nk, cF, iF, bF, oF, YF, IF, KF, sF, AF)
+             ds = new bs.e(ss.Wd, Ms, gs, vs, Fs, Bs, qs, Ps, as, Ys)
```

#### 531. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3634` → after: `L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3634) · [Before (L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3634)

```diff
-           FF.lz.Fy(iF, bF, oF, kF), GF.Aq(iF, bF, oF, IF), FF.Nk.UG.oGF(kF), FF.emit("chunkAdded", kF)
+           ss.HO.YL(gs, vs, Fs, ds), Xs.jK(gs, vs, Fs, qs), ss.Wd.OX.hXs(ds), ss.emit("chunkAdded", ds)
```

#### 532. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3636-L3644` → after: `L3636-L3644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3636-L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3636-L3644) · [Before (L3636-L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3636-L3644)

```diff
-           var sF = cF + "|" + KF,
-             AF = FF.ikF.get(sF);
-           (void 0 === AF || IF > AF) && FF.ikF.set(sF, IF)
-         })(FF, iF, bF, oF), kF.dY && function(FF, cF) {
-           for (var [IF, KF, sF] of HF) {
-             var AF = FF.lz.Oz(cF.i + IF, cF.j + KF, cF.k + sF);
-             if (AF && !AF.dY) {
-               var uF = IF + KF + sF < 0 ? cF : AF;
-               uF.Xz = !0, uF.hz = !0
+           var as = Ms + "|" + Ps,
+             Ys = ss.rds.get(as);
+           (void 0 === Ys || qs > Ys) && ss.rds.set(as, qs)
+         })(ss, gs, vs, Fs), ds.HB && function(ss, Ms) {
+           for (var [qs, Ps, as] of fs) {
+             var Ys = ss.HO.KO(Ms.i + qs, Ms.j + Ps, Ms.k + as);
+             if (Ys && !Ys.HB) {
+               var bs = qs + Ps + as < 0 ? Ms : Ys;
+               bs.SO = !0, bs.IO = !0
```

#### 533. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3648-L3656` → after: `L3648-L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3648-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3648-L3656) · [Before (L3648-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3648-L3656)

```diff
-         yF(FF, kF), EF(FF, iF, bF, oF, kF), FF.FkF.size > 0 && FF.FkF.delete(iF + "|" + bF + "|" + oF) && kF.bq(kF.dY);
-         return Fc("OG"), !0
-       }(this, FF, cF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uF.g, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null)
-     }, VF.prototype.zB = function(FF, cF, IF) {
-       var [KF, sF, AF, uF] = tF(FF);
-       if (uF !== this.Nk.zKF) return !1;
-       var iF = this.lz.Oz(KF, sF, AF);
-       return !!iF && (this.Nk.sL.YB(iF, cF, IF), !0)
-     }, VF.prototype.jH = function() {
+         ls(ss, ds), rs(ss, gs, vs, Fs, ds), ss.Cds.size > 0 && ss.Cds.delete(gs + "|" + vs + "|" + Fs) && ds.fn(ds.HB);
+         return qM("BX"), !0
+       }(this, ss, Ms, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bs.f, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null)
+     }, Gs.prototype.bJ = function(ss, Ms, qs) {
+       var [Ps, as, Ys, bs] = Zs(ss);
+       if (bs !== this.Wd.kPs) return !1;
+       var gs = this.HO.KO(Ps, as, Ys);
+       return !!gs && (this.Wd.uE.YJ(gs, Ms, qs), !0)
+     }, Gs.prototype.pR = function() {
```

#### 534. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3659-L3664` → after: `L3659-L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3659-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3659-L3664) · [Before (L3659-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3659-L3664)

```diff
-       var IF = Array.isArray(FF) ? FF : [FF, FF],
-         KF = Array.isArray(cF) ? cF : [cF, cF];
-       KF[0] < IF[0] + 1 && (KF[0] = IF[0] + 1), KF[1] < IF[1] + 1 && (KF[1] = IF[1] + 1), this.lH = IF, this.boF = KF, this.mGF = gF(IF[0], IF[1]), this.nGF = gF(KF[0], KF[1]), JF(this.fGF, IF, this.mGF), NF(this, this.fGF, 0, 0, 0, !0), this.ckF.XGF(IF, 1, gF), NF(this, this.ckF … [truncated]
-     }, VF.prototype.vsF = function(FF) {
-       this.ckF.EoF(FF, this)
-     }, VF.prototype.YkF = function() {
+       var qs = Array.isArray(ss) ? ss : [ss, ss],
+         Ps = Array.isArray(Ms) ? Ms : [Ms, Ms];
+       Ps[0] < qs[0] + 1 && (Ps[0] = qs[0] + 1), Ps[1] < qs[1] + 1 && (Ps[1] = qs[1] + 1), this.jT = qs, this.CFs = Ps, this.Hds = ms(qs[0], qs[1]), this.Kds = ms(Ps[0], Ps[1]), Ds(this.vds, qs, this.Hds), Vs(this, this.vds, 0, 0, 0, !0), this.eds.Uds(qs, 1, ms), Vs(this, this.eds … [truncated]
+     }, Gs.prototype.cYs = function(ss) {
+       this.eds.nzs(ss, this)
+     }, Gs.prototype.gos = function() {
```

#### 535. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3668-L3672` → after: `L3668-L3672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3668-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3668-L3672) · [Before (L3668-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3668-L3672)

```diff
-       var [KF, sF, AF] = this.IuF(FF, cF, IF);
-       this.ckF.lGF(KF, sF, AF)
-     }, VF.prototype.WGF = function(FF) {
-       var [cF, IF, KF, sF] = tF(FF);
-       this.qsF.remove(cF, IF, KF), sF === this.Nk.zKF && this.SB.includes(cF, IF, KF) && !this.lz.Oz(cF, IF, KF) && (OF(this, cF, IF, KF), this.asF.remove(cF, IF, KF), this.vGF.set(cF + "|" + IF + "|" + KF, performance.now()))
+       var [Ps, as, Ys] = this.Sbs(ss, Ms, qs);
+       this.eds.Wds(Ps, as, Ys)
+     }, Gs.prototype.Rds = function(ss) {
+       var [Ms, qs, Ps, as] = Zs(ss);
+       this.gYs.remove(Ms, qs, Ps), as === this.Wd.kPs && this.FJ.includes(Ms, qs, Ps) && !this.HO.KO(Ms, qs, Ps) && (Rs(this, Ms, qs, Ps), this.bYs.remove(Ms, qs, Ps), this.yds.set(Ms + "|" + qs + "|" + Ps, performance.now()))
```

#### 536. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3679-L3681` → after: `L3679-L3681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3679-L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3679-L3681) · [Before (L3679-L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3679-L3681)

```diff
-     VF.prototype.zkF = function() {
-       0 !== this.vGF.size && (this.vGF.clear(), this.NGF = 0)
-     }, VF.prototype.BkF = function(FF) {
+     Gs.prototype.vos = function() {
+       0 !== this.yds.size && (this.yds.clear(), this.Lds = 0)
+     }, Gs.prototype.Fos = function(ss) {
```

#### 537. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3683-L3686` → after: `L3683-L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3683-L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3683-L3686) · [Before (L3683-L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3683-L3686)

```diff
-         for (var IF = FF.IuF(cF.base[0], cF.base[1], cF.base[2]), KF = FF.IuF(cF.max[0], cF.max[1], cF.max[2]), sF = 0; sF < 3; sF++) Number.isFinite(cF.base[sF]) || (IF[sF] = cF.base[sF]), Number.isFinite(cF.max[sF]) || (KF[sF] = cF.max[sF]);
-         FF.SB.forEach((cF => {
-           var [sF, AF, uF] = cF;
-           sF < IF[0] || sF > KF[0] || AF < IF[1] || AF > KF[1] || uF < IF[2] || uF > KF[2] || (FF.Nz.add(sF, AF, uF), FF.jz.remove(sF, AF, uF), FF.asF.remove(sF, AF, uF), XF(FF, sF, AF, uF))
+         for (var qs = ss.Sbs(Ms.base[0], Ms.base[1], Ms.base[2]), Ps = ss.Sbs(Ms.max[0], Ms.max[1], Ms.max[2]), as = 0; as < 3; as++) Number.isFinite(Ms.base[as]) || (qs[as] = Ms.base[as]), Number.isFinite(Ms.max[as]) || (Ps[as] = Ms.max[as]);
+         ss.FJ.forEach((Ms => {
+           var [as, Ys, bs] = Ms;
+           as < qs[0] || as > Ps[0] || Ys < qs[1] || Ys > Ps[1] || bs < qs[2] || bs > Ps[2] || (ss.lO.add(as, Ys, bs), ss.TO.remove(as, Ys, bs), ss.bYs.remove(as, Ys, bs), Ts(ss, as, Ys, bs))
```

#### 538. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3689` → after: `L3689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3689) · [Before (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3689)

```diff
-         FF.NGF = 0
+         ss.Lds = 0
```

#### 539. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3691` → after: `L3691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3691) · [Before (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3691)

```diff
-     }, VF.prototype.oAF = function() {
+     }, Gs.prototype.LYs = function() {
```

#### 540. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3695-L3698` → after: `L3695-L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3695-L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3695-L3698) · [Before (L3695-L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3695-L3698)

```diff
-       if (!this.iAF) throw RF;
-       var [KF, sF, AF] = this.IuF(FF, cF, IF);
-       aF(this, KF, sF, AF), this.SB.add(KF, sF, AF), this.asF.add(KF, sF, AF)
-     }, VF.prototype.QAF = function() {
+       if (!this.xYs) throw Us;
+       var [Ps, as, Ys] = this.Sbs(ss, Ms, qs);
+       ns(this, Ps, as, Ys), this.FJ.add(Ps, as, Ys), this.bYs.add(Ps, as, Ys)
+     }, Gs.prototype.fYs = function() {
```

#### 541. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3702-L3705` → after: `L3702-L3705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3702-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3702-L3705) · [Before (L3702-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3702-L3705)

```diff
-       var [KF, sF, AF] = this.IuF(FF, cF, IF);
-       this.jz.add(KF, sF, AF), this.asF.remove(KF, sF, AF), XF(this, KF, sF, AF), this.qsF.remove(KF, sF, AF);
-       for (var uF = KF + "|" + sF + "|" + AF, iF = !!this.lz.Oz(KF, sF, AF) || this.FkF.has(uF); !TF(this););
-       iF && this.FkF.add(uF), this.NGF = 0
+       var [Ps, as, Ys] = this.Sbs(ss, Ms, qs);
+       this.TO.add(Ps, as, Ys), this.bYs.remove(Ps, as, Ys), Ts(this, Ps, as, Ys), this.gYs.remove(Ps, as, Ys);
+       for (var bs = Ps + "|" + as + "|" + Ys, gs = !!this.HO.KO(Ps, as, Ys) || this.Cds.has(bs); !xs(this););
+       gs && this.Cds.add(bs), this.Lds = 0
```

#### 542. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3710-L3711` → after: `L3710-L3711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3710-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3710-L3711) · [Before (L3710-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3710-L3711)

```diff
-       let [sF, AF, uF, iF, bF, oF] = KF;
-       return FF >= sF && cF >= AF && IF >= uF && FF <= iF && cF <= bF && IF <= oF
+       let [as, Ys, bs, gs, vs, Fs] = Ps;
+       return ss >= as && Ms >= Ys && qs >= bs && ss <= gs && Ms <= vs && qs <= Fs
```

#### 543. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3714-L3715` → after: `L3714-L3715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3714-L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3714-L3715) · [Before (L3714-L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3714-L3715)

```diff
-     function fF(FF, cF, IF, KF, sF, AF, uF, iF) {
-       if (!sF && 0 === iF.length) return !1;
+     function Ws(ss, Ms, qs, Ps, as, Ys, bs, gs) {
+       if (!as && 0 === gs.length) return !1;
```

#### 544. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3721) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3721)

```diff
-       return sF || !1
+       return as || !1
```

#### 545. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3724-L3726` → after: `L3724-L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3724-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3724-L3726) · [Before (L3724-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3724-L3726)

```diff
-     function MF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
-       const GF = `${FF}|${cF}|${IF}`;
-       if (sF.has(GF)) return rF;
+     function Es(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
+       const Xs = `${ss}|${Ms}|${qs}`;
+       if (as.has(Xs)) return zs;
```

#### 546. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3732` → after: `L3732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3732) · [Before (L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3732)

```diff
-       return uF.has(KF) ? rF : (iF.has(KF), !rF)
+       return bs.has(Ps) ? zs : (gs.has(Ps), !zs)
```

#### 547. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3736-L3738` → after: `L3736-L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3736-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3736-L3738) · [Before (L3736-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3736-L3738)

```diff
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.Nk.entities.VV(FF.Nk.lN);
-       var [IF, KF, sF] = cF;
-       return FF.IuF(Math.floor(IF), Math.floor(KF), Math.floor(sF))
+       let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.Wd.entities.wG(ss.Wd.iN);
+       var [qs, Ps, as] = Ms;
+       return ss.Sbs(Math.floor(qs), Math.floor(Ps), Math.floor(as))
```

#### 548. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3740-L3742` → after: `L3740-L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3740-L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3740-L3742) · [Before (L3740-L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3740-L3742)

```diff
-     VF.prototype.yKF = function(FF, cF, IF) {
-       return this.Nk.mV.canChange ? MF(FF, cF, IF, this.AFF(FF, cF, IF), this.JAF, this.YAF, this.SAF, this.zAF, this.VAF, this.BAF, !1) : MF(FF, cF, IF, this.AFF(FF, cF, IF), this.YAF, this.JAF, this.zAF, this.SAF, this.BAF, this.VAF, !0)
-     }, VF.prototype.mG = function() {
+     Gs.prototype.qas = function(ss, Ms, qs) {
+       return this.Wd.eZ.canChange ? Es(ss, Ms, qs, this.Xss(ss, Ms, qs), this.eYs, this.RYs, this.hYs, this.yYs, this.NYs, this.CYs, !1) : Es(ss, Ms, qs, this.Xss(ss, Ms, qs), this.RYs, this.eYs, this.yYs, this.hYs, this.CYs, this.NYs, !0)
+     }, Gs.prototype.iX = function() {
```

#### 549. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3744-L3747` → after: `L3744-L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3744-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3744-L3747) · [Before (L3744-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3744-L3747)

```diff
-         cF = this.Nk.entities.VV(this.Nk.lN),
-         [IF, KF, sF] = eF(this, cF),
-         AF = this.jGF;
-       if ((IF !== AF[0] || KF !== AF[1] || sF !== AF[2]) && (this.emit("playerEnteredChunk", IF, KF, sF), this.jGF = [IF, KF, sF], this.NGF = 0, this.zkF()), this.vGF.size > 0 && function(FF, cF) {
+         Ms = this.Wd.entities.wG(this.Wd.iN),
+         [qs, Ps, as] = cs(this, Ms),
+         Ys = this.xds;
+       if ((qs !== Ys[0] || Ps !== Ys[1] || as !== Ys[2]) && (this.emit("playerEnteredChunk", qs, Ps, as), this.xds = [qs, Ps, as], this.Lds = 0, this.vos()), this.yds.size > 0 && function(ss, Ms) {
```

#### 550. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3749-L3754` → after: `L3749-L3754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3749-L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3749-L3754) · [Before (L3749-L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3749-L3754)

```diff
-           FF.vGF.forEach(((KF, sF) => {
-             cF - KF >= 1e3 && (FF.vGF.delete(sF), IF = !0)
-           })), IF && (FF.NGF = 0)
-         }(this, FF), this.ZGF !== this.Nk.zKF && (this.vGF.clear(), this.iAF || (this.uAF(), this.NGF = 0, TF(this)), this.ZGF = this.Nk.zKF), vF("start"), Fc("start"), this.iAF || (this.ckF.isActive() && (this.ckF.DGF(cF, [IF, KF, sF], this.LO, this.PG), function(FF, cF, IF, KF) … [truncated]
-           var sF = FF.nGF,
-             AF = FF.ckF,
+           ss.yds.forEach(((Ps, as) => {
+             Ms - Ps >= 1e3 && (ss.yds.delete(as), qs = !0)
+           })), qs && (ss.Lds = 0)
+         }(this, ss), this.kds !== this.Wd.kPs && (this.yds.clear(), this.xYs || (this.kYs(), this.Lds = 0, xs(this)), this.kds = this.Wd.kPs), MM("start"), qM("start"), this.xYs || (this.eds.isActive() && (this.eds.Xds(Ms, [qs, Ps, as], this.fR, this.gX), function(ss, Ms, qs, Ps) … [truncated]
+           var as = ss.Kds,
+             Ys = ss.eds,
```

#### 551. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3756-L3762` → after: `L3756-L3762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3756-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3756-L3762) · [Before (L3756-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3756-L3762)

```diff
-           AF.tGF(((iF, bF, oF) => {
-             FF.SB.includes(iF, bF, oF) && !FF.jz.includes(iF, bF, oF) && (sF(iF - cF, bF - IF, oF - KF) || AF.VG(iF, bF, oF) || (FF.jz.add(iF, bF, oF), FF.asF.remove(iF, bF, oF), XF(FF, iF, bF, oF), uF = !0))
-           })), uF && NF(FF, FF.jz, cF, IF, KF)
-         }(this, IF, KF, sF)), function(FF, cF, IF, KF) {
-           var sF = FF.nGF,
-             AF = FF.jz,
-             uF = AF.count() + FF.Nz.count(),
+           Ys.Yds(((gs, vs, Fs) => {
+             ss.FJ.includes(gs, vs, Fs) && !ss.TO.includes(gs, vs, Fs) && (as(gs - Ms, vs - qs, Fs - Ps) || Ys.Vz(gs, vs, Fs) || (ss.TO.add(gs, vs, Fs), ss.bYs.remove(gs, vs, Fs), Ts(ss, gs, vs, Fs), bs = !0))
+           })), bs && Vs(ss, ss.TO, Ms, qs, Ps)
+         }(this, qs, Ps, as)), function(ss, Ms, qs, Ps) {
+           var as = ss.Kds,
+             Ys = ss.TO,
+             bs = Ys.count() + ss.lO.count(),
```

#### 552. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3765` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3765) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3765)

```diff
-           var bF = FF.SB.pG;
+           var vs = ss.FJ.rz;
```

#### 553. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3768` → after: `L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3768) · [Before (L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3768)

```diff
-             var kF = bF[FF.EGF++ % bF.length],
+             var ds = vs[ss.lds++ % vs.length],
```

#### 554. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3772` → after: `L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3772) · [Before (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3772)

```diff
-             if (!AF.includes(QF, YF, zF) && (!sF(QF - cF, YF - IF, zF - KF) && !FF.ckF.VG(QF, YF, zF) && (FF.jz.add(QF, YF, zF), FF.asF.remove(QF, YF, zF), XF(FF, QF, YF, zF), rF = !0, ++uF > iF))) break
+             if (!Ys.includes(os, Bs, Os) && (!as(os - Ms, Bs - qs, Os - Ps) && !ss.eds.Vz(os, Bs, Os) && (ss.TO.add(os, Bs, Os), ss.bYs.remove(os, Bs, Os), Ts(ss, os, Bs, Os), zs = !0, ++bs > gs))) break
```

#### 555. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3774-L3778` → after: `L3774-L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3774-L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3774-L3778) · [Before (L3774-L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3774-L3778)

```diff
-           FF.EGF = FF.EGF % bF.length, rF && NF(FF, AF, cF, IF, KF)
-         }(this, IF, KF, sF), vF("remQueue"), function(FF, cF, IF, KF) {
-           var sF = FF.asF;
-           if (sF.count() >= DF) return;
-           for (var AF = FF.ckF, uF = AF.pB, iF = 0; iF < uF.length && sF.count() < DF; iF++) {
+           ss.lds = ss.lds % vs.length, zs && Vs(ss, Ys, Ms, qs, Ps)
+         }(this, qs, Ps, as), MM("remQueue"), function(ss, Ms, qs, Ps) {
+           var as = ss.bYs;
+           if (as.count() >= Ss) return;
+           for (var Ys = ss.eds, bs = Ys.BJ, gs = 0; gs < bs.length && as.count() < Ss; gs++) {
```

#### 556. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3780` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3780) · [Before (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3780)

```diff
-             bF.soF = LF(FF, AF.RGF.pG, bF.soF, bF.i, bF.j, bF.k, AF.MGF)
+             vs.AFs = ps(ss, Ys.bds.rz, vs.AFs, vs.i, vs.j, vs.k, Ys.Fds)
```

#### 557. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3782-L3784` → after: `L3782-L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3782-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3782-L3784) · [Before (L3782-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3782-L3784)

```diff
-           sF.count() < DF && (FF.NGF = LF(FF, FF.fGF.pG, FF.NGF, cF, IF, KF, null));
-           AF.HGF(sF, wF, cF, IF, KF)
-         }(this, IF, KF, sF), vF("addQueue")), this.Nk.sL.Zz(), this.OGF > 0) this.OGF--;
+           as.count() < Ss && (ss.Lds = ps(ss, ss.vds.rz, ss.Lds, Ms, qs, Ps, null));
+           Ys.Eds(as, ws, Ms, qs, Ps)
+         }(this, qs, Ps, as), MM("addQueue")), this.Wd.uE.LO(), this.cds > 0) this.cds--;
```

#### 558. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3789` → after: `L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3789) · [Before (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3789)

```diff
-             IF = FF.PsF.count() + FF.dsF.count() + FF.XsF.count();
+             qs = ss.vYs.count() + ss.FYs.count() + ss.zYs.count();
```

#### 559. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3791` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3791) · [Before (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3791)

```diff
-           var KF = FF.SB.pG;
+           var Ps = ss.FJ.rz;
```

#### 560. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3793-L3794` → after: `L3793-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3793-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3793-L3794) · [Before (L3793-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3793-L3794)

```diff
-           for (var sF = Math.min(50, KF.length / 10), AF = 0; AF < sF; AF++) {
-             var uF = KF[FF.gGF++ % KF.length],
+           for (var as = Math.min(50, Ps.length / 10), Ys = 0; Ys < as; Ys++) {
+             var bs = Ps[ss.fds++ % Ps.length],
```

#### 561. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3798` → after: `L3798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3798) · [Before (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3798)

```diff
-               rF = FF.lz.Oz(iF, bF, oF);
+               zs = ss.HO.KO(gs, vs, Fs);
```

#### 562. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3802` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3802) · [Before (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3802)

```diff
-           FF.gGF %= KF.length
+           ss.fds %= Ps.length
```

#### 563. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3805` → after: `L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3805) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3805)

```diff
-           bF = uF + this.bkF;
+           vs = bs + this.jds;
```

#### 564. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3809` → after: `L3809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3809) · [Before (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3809)

```diff
-         this.bkF -= FF, this.bkF <= 0 ? (this.OGF = this.UGF - 1, this.bkF = this.hGF) : this.bkF = Math.min(this.bkF + this.JsF, this.hGF)
+         this.jds -= ss, this.jds <= 0 ? (this.cds = this.Sds - 1, this.jds = this.pds) : this.jds = Math.min(this.jds + this.eas, this.pds)
```

#### 565. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3811-L3812` → after: `L3811-L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3811-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3811-L3812) · [Before (L3811-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3811-L3812)

```diff
-       var kF = this.lz.Oz(IF, KF, sF);
-       this.ssF = !!kF, Fc("end", this), vF("end")
+       var ds = this.HO.KO(qs, Ps, as);
+       this.Eas = !!ds, qM("end", this), MM("end")
```

#### 566. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3815-L3817` → after: `L3815-L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3815-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3815-L3817) · [Before (L3815-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3815-L3817)

```diff
-         cF = FF + this.SsF,
-         [IF, KF, sF] = eF(this);
-       this.Nk.sL.Uz(cF, IF, KF, sF);
+         Ms = ss + this.Nas,
+         [qs, Ps, as] = cs(this);
+       this.Wd.uE.nO(Ms, qs, Ps, as);
```

#### 567. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3822` → after: `L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3822) · [Before (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3822)

```diff
-     }, VF.prototype.HAF = function() {
+     }, Gs.prototype.zbs = function() {
```

#### 568. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3826-L3829` → after: `L3826-L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3826-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3826-L3829) · [Before (L3826-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3826-L3829)

```diff
-       var [KF, sF, AF] = this.IuF(FF, cF, IF);
-       return this.lz.Oz(KF, sF, AF)
-     }, VF.prototype.yz = function(FF, cF) {
-       this.Nk.sL.zz(FF), yF(this, FF, cF)
+       var [Ps, as, Ys] = this.Sbs(ss, Ms, qs);
+       return this.HO.KO(Ps, as, Ys)
+     }, Gs.prototype.pO = function(ss, Ms) {
+       this.Wd.uE.gO(ss), ls(this, ss, Ms)
```

#### 569. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3833` → after: `L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3833) · [Before (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3833)

```diff
-     function LF(FF, cF, IF, KF, sF, AF, uF) {
+     function ps(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 570. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3839` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3839) · [Before (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3839)

```diff
-         if (CF(FF, KF, sF, AF, GF, kF, QF, uF), FF.asF.count() >= DF) break
+         if (Hs(ss, Ps, as, Ys, Xs, ds, os, bs), ss.bYs.count() >= Ss) break
```

#### 571. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3843-L3844` → after: `L3843-L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3843-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3843-L3844) · [Before (L3843-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3843-L3844)

```diff
-     var CF = (FF, cF, IF, KF, sF, AF, uF, iF) => {
-         xF(FF, cF + sF, IF + AF, KF + uF, iF), sF !== uF && xF(FF, cF + uF, IF + AF, KF + sF, iF), sF > 0 && CF(FF, cF, IF, KF, -sF, AF, uF, iF), AF > 0 && CF(FF, cF, IF, KF, sF, -AF, uF, iF), uF > 0 && CF(FF, cF, IF, KF, sF, AF, -uF, iF)
+     var Hs = (ss, Ms, qs, Ps, as, Ys, bs, gs) => {
+         Ks(ss, Ms + as, qs + Ys, Ps + bs, gs), as !== bs && Ks(ss, Ms + bs, qs + Ys, Ps + as, gs), as > 0 && Hs(ss, Ms, qs, Ps, -as, Ys, bs, gs), Ys > 0 && Hs(ss, Ms, qs, Ps, as, -Ys, bs, gs), bs > 0 && Hs(ss, Ms, qs, Ps, as, Ys, -bs, gs)
```

#### 572. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3846-L3847` → after: `L3846-L3847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3846-L3847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3846-L3847) · [Before (L3846-L3847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3846-L3847)

```diff
-       xF = (FF, cF, IF, KF, sF) => {
-         sF && !BF(sF, cF, IF, KF) || FF.SB.includes(cF, IF, KF) || FF.vGF.size > 0 && FF.vGF.has(cF + "|" + IF + "|" + KF) || sF && FF.ckF.AoF(cF, IF, KF) || (aF(FF, cF, IF, KF), FF.SB.add(cF, IF, KF), FF.asF.add(cF, IF, KF, !0))
+       Ks = (ss, Ms, qs, Ps, as) => {
+         as && !is(as, Ms, qs, Ps) || ss.FJ.includes(Ms, qs, Ps) || ss.yds.size > 0 && ss.yds.has(Ms + "|" + qs + "|" + Ps) || as && ss.eds.fFs(Ms, qs, Ps) || (ns(ss, Ms, qs, Ps), ss.FJ.add(Ms, qs, Ps), ss.bYs.add(Ms, qs, Ps, !0))
```

#### 573. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3851-L3854` → after: `L3851-L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3851-L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3851-L3854) · [Before (L3851-L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3851-L3854)

```diff
-       var sF = FF.SB.Uy(cF, IF, KF);
-       if (sF) {
-         var [AF, uF, iF] = sF;
-         AF === cF && uF === IF && iF === KF || (FF.asF.remove(AF, uF, iF), FF.qsF.remove(AF, uF, iF), FF.Nz.remove(AF, uF, iF), OF(FF, AF, uF, iF))
+       var as = ss.FJ.cL(Ms, qs, Ps);
+       if (as) {
+         var [Ys, bs, gs] = as;
+         Ys === Ms && bs === qs && gs === Ps || (ss.bYs.remove(Ys, bs, gs), ss.gYs.remove(Ys, bs, gs), ss.lO.remove(Ys, bs, gs), Rs(ss, Ys, bs, gs))
```

#### 574. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3860-L3866` → after: `L3860-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3860-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3860-L3866) · [Before (L3860-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3860-L3866)

```diff
-       var cF = FF.asF;
-       if (cF.dG()) return !0;
-       var IF = FF.qsF.count(),
-         KF = FF.PsF.count();
-       if (IF >= FF.zsF) return !0;
-       if (KF >= FF.BsF) return !0;
-       var [sF, AF, uF] = cF.pop();
+       var Ms = ss.bYs;
+       if (Ms.FX()) return !0;
+       var qs = ss.gYs.count(),
+         Ps = ss.vYs.count();
+       if (qs >= ss.yas) return !0;
+       if (Ps >= ss.Cas) return !0;
+       var [as, Ys, bs] = Ms.pop();
```

#### 575. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3868-L3870` → after: `L3868-L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3868-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3868-L3870) · [Before (L3868-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3868-L3870)

```diff
-         var sF = FF.PG,
-           AF = FF.Vz.JkF(),
-           uF = FF.Nk.zKF,
+         var as = ss.gX,
+           Ys = ss.XO.zos(),
+           bs = ss.Wd.kPs,
```

#### 576. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3872-L3878` → after: `L3872-L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3872-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3872-L3878) · [Before (L3872-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3872-L3878)

```diff
-           bF = cF * sF,
-           oF = IF * sF,
-           rF = KF * sF,
-           GF = FF.qsF.Uy(cF, IF, KF);
-         !GF || GF[0] === cF && GF[1] === IF && GF[2] === KF || FF.qsF.remove(GF[0], GF[1], GF[2]);
-         FF.qsF.add(cF, IF, KF), FF.emit("worldDataNeeded", iF, AF, bF, oF, rF, uF), Fc("request")
-       }(FF, sF, AF, uF), cF.dG()
+           vs = Ms * as,
+           Fs = qs * as,
+           zs = Ps * as,
+           Xs = ss.gYs.cL(Ms, qs, Ps);
+         !Xs || Xs[0] === Ms && Xs[1] === qs && Xs[2] === Ps || ss.gYs.remove(Xs[0], Xs[1], Xs[2]);
+         ss.gYs.add(Ms, qs, Ps), ss.emit("worldDataNeeded", gs, Ys, vs, Fs, zs, bs), qM("request")
+       }(ss, as, Ys, bs), Ms.FX()
```

#### 577. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3882-L3885` → after: `L3882-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3882-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3882-L3885) · [Before (L3882-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3882-L3885)

```diff
-       var cF = FF.Nz;
-       if (cF.dG() && (cF = FF.jz), cF.dG()) return !0;
-       var [IF, KF, sF] = cF.pop();
-       return OF(FF, IF, KF, sF), cF.dG()
+       var Ms = ss.lO;
+       if (Ms.FX() && (Ms = ss.TO), Ms.FX()) return !0;
+       var [qs, Ps, as] = Ms.pop();
+       return Rs(ss, qs, Ps, as), Ms.FX()
```

#### 578. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3889` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3889) · [Before (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3889)

```diff
-       var IF = FF.XsF.pG,
+       var qs = ss.zYs.rz,
```

#### 579. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3891-L3894` → after: `L3891-L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3891-L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3891-L3894) · [Before (L3891-L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3891-L3894)

```diff
-         sF = KF ? FF.lz.Oz(KF[0], KF[1], KF[2]) : null;
-       if (FF.Nk.sL.qz(!(sF && sF.Jz))) return !0;
-       var AF = FF.XsF;
-       if (AF.dG() && (AF = FF.dsF), AF.dG() && !cF && (AF = FF.PsF), AF.dG()) return !0;
+         as = Ps ? ss.HO.KO(Ps[0], Ps[1], Ps[2]) : null;
+       if (ss.Wd.uE.QO(!(as && as.FO))) return !0;
+       var Ys = ss.zYs;
+       if (Ys.FX() && (Ys = ss.FYs), Ys.FX() && !Ms && (Ys = ss.vYs), Ys.FX()) return !0;
```

#### 580. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3896-L3897` → after: `L3896-L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3896-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3896-L3897) · [Before (L3896-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3896-L3897)

```diff
-       if (!FF.jz.includes(uF, iF, bF)) {
-         var oF = FF.lz.Oz(uF, iF, bF);
+       if (!ss.TO.includes(bs, gs, vs)) {
+         var Fs = ss.HO.KO(bs, gs, vs);
```

#### 581. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3899` → after: `L3899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3899) · [Before (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3899)

```diff
-           XF(FF, cF.i, cF.j, cF.k), cF.pT(), Fc("mesh")
+           Ts(ss, Ms.i, Ms.j, Ms.k), Ms.Wk(), qM("mesh")
```

#### 582. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3905` → after: `L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3905) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3905)

```diff
-       FF.PsF.remove(cF, IF, KF), FF.dsF.remove(cF, IF, KF), FF.XsF.remove(cF, IF, KF)
+       ss.vYs.remove(Ms, qs, Ps), ss.FYs.remove(Ms, qs, Ps), ss.zYs.remove(Ms, qs, Ps)
```

#### 583. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3909-L3917` → after: `L3909-L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3909-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3909-L3917) · [Before (L3909-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3909-L3917)

```diff
-       if (!cF.Xz && !cF.Bx) return !1;
-       if (FF.XsF.includes(cF.i, cF.j, cF.k)) return !1;
-       if (IF) return FF.PsF.remove(cF.i, cF.j, cF.k), FF.dsF.remove(cF.i, cF.j, cF.k), FF.XsF.add(cF.i, cF.j, cF.k), !0;
-       if (FF.PsF.includes(cF.i, cF.j, cF.k)) return !1;
-       if (FF.dsF.includes(cF.i, cF.j, cF.k)) return !1;
-       var KF = 26 === cF.vx ? FF.dsF : FF.PsF;
-       if (KF.add(cF.i, cF.j, cF.k), FF.wGF++, FF.wGF > 20) {
-         var [sF, AF, uF] = eF(FF);
-         FF.ckF.HGF(KF, wF, sF, AF, uF), FF.wGF = 0
+       if (!Ms.SO && !Ms.lK) return !1;
+       if (ss.zYs.includes(Ms.i, Ms.j, Ms.k)) return !1;
+       if (qs) return ss.vYs.remove(Ms.i, Ms.j, Ms.k), ss.FYs.remove(Ms.i, Ms.j, Ms.k), ss.zYs.add(Ms.i, Ms.j, Ms.k), !0;
+       if (ss.vYs.includes(Ms.i, Ms.j, Ms.k)) return !1;
+       if (ss.FYs.includes(Ms.i, Ms.j, Ms.k)) return !1;
+       var Ps = 26 === Ms.hK ? ss.FYs : ss.vYs;
+       if (Ps.add(Ms.i, Ms.j, Ms.k), ss.Tds++, ss.Tds > 20) {
+         var [as, Ys, bs] = cs(ss);
+         ss.eds.Eds(Ps, ws, as, Ys, bs), ss.Tds = 0
```

#### 584. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3923` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3923) · [Before (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3923)

```diff
-       return FF.Vz.release(cF), !1
+       return ss.XO.release(Ms), !1
```

#### 585. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3925-L3927` → after: `L3925-L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3925-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3925-L3927) · [Before (L3925-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3925-L3927)

```diff
-     VF.prototype.uAF = function() {
-       for (this.Nz.vy(this.SB), this.jz.empty(), this.asF.empty(), this.PsF.empty(), this.dsF.empty(), this.XsF.empty(), this.ikF.clear(), this.vGF.clear(), this.FkF.clear(), this.Ez = !1; !TF(this););
-       this.NGF = 0
+     Gs.prototype.kYs = function() {
+       for (this.lO.uL(this.FJ), this.TO.empty(), this.bYs.empty(), this.vYs.empty(), this.FYs.empty(), this.zYs.empty(), this.rds.clear(), this.yds.clear(), this.Cds.clear(), this.RO = !1; !xs(this););
+       this.Lds = 0
```

#### 586. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3939-L3942` → after: `L3939-L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3939-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3939-L3942) · [Before (L3939-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3939-L3942)

```diff
-       var sF = FF.lz.Oz(cF, IF, KF);
-       if (sF) {
-         var AF = sF.YQ;
-         FF.emit("chunkBeingRemoved", sF.Fz, sF.YQ, sF.WC), FF.Nk.UG.rGF(sF), sF.dispose(), FF.Vz.release(AF), Fc("dispose"), EF(FF, cF, IF, KF, null)
+       var as = ss.HO.KO(Ms, qs, Ps);
+       if (as) {
+         var Ys = as.Vd;
+         ss.emit("chunkBeingRemoved", as.VB, as.Vd, as.iK), ss.Wd.OX.NXs(as), as.dispose(), ss.XO.release(Ys), qM("dispose"), rs(ss, Ms, qs, Ps, null)
```

#### 587. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3944` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3944) · [Before (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3944)

```diff
-       FF.lz.Gy(cF, IF, KF), FF.SB.remove(cF, IF, KF), FF.FkF.size > 0 && FF.FkF.delete(cF + "|" + IF + "|" + KF), FF.jz.remove(cF, IF, KF), XF(FF, cF, IF, KF),
+       ss.HO.dL(Ms, qs, Ps), ss.FJ.remove(Ms, qs, Ps), ss.Cds.size > 0 && ss.Cds.delete(Ms + "|" + qs + "|" + Ps), ss.TO.remove(Ms, qs, Ps), Ts(ss, Ms, qs, Ps),
```

#### 588. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3946-L3947` → after: `L3946-L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3946-L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3946-L3947) · [Before (L3946-L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3946-L3947)

```diff
-           var sF = cF + "|" + KF,
-             AF = FF.ikF.get(sF);
+           var as = Ms + "|" + Ps,
+             Ys = ss.rds.get(as);
```

#### 589. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3951` → after: `L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3951) · [Before (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3951)

```diff
-           FF.SB.pG.forEach((function(FF) {
+           ss.FJ.rz.forEach((function(ss) {
```

#### 590. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3953-L3954` → after: `L3953-L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3953-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3953-L3954) · [Before (L3953-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3953-L3954)

```diff
-           })), null !== uF ? FF.ikF.set(sF, uF) : FF.ikF.delete(sF)
-         }(FF, cF, IF, KF), FF.Nk.eKF()
+           })), null !== bs ? ss.rds.set(as, bs) : ss.rds.delete(as)
+         }(ss, Ms, qs, Ps), ss.Wd.ePs()
```

#### 591. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3958` → after: `L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3958) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3958)

```diff
-       return [this.KkF(FF), this.KkF(cF), this.KkF(IF)]
+       return [this.Nds(ss), this.Nds(Ms), this.Nds(qs)]
```

#### 592. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3962` → after: `L3962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3962) · [Before (L3962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3962)

```diff
-       return [this.skF(FF), this.skF(cF), this.skF(IF)]
+       return [this.uds(ss), this.uds(Ms), this.uds(qs)]
```

#### 593. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3966` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3966) · [Before (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3966)

```diff
-       return 0 | Math.floor(FF / this.PG)
+       return 0 | Math.floor(ss / this.gX)
```

#### 594. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3970` → after: `L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3970) · [Before (L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3970)

```diff
-       var cF = this.PG,
+       var Ms = this.gX,
```

#### 595. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3976` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3976) · [Before (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3976)

```diff
-       return FF >> this.AkF
+       return ss >> this.Vds
```

#### 596. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3980` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3980) · [Before (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3980)

```diff
-       return FF & this.ukF
+       return ss & this.wds
```

#### 597. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3983` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3983) · [Before (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3983)

```diff
-     function NF(FF, cF, IF, KF, sF) {
+     function Vs(ss, Ms, qs, Ps, as) {
```

#### 598. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3985` → after: `L3985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3985) · [Before (L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3985)

```diff
-       void 0 === IF && ([IF, KF, sF] = eF(FF)), cF.IH(((FF, cF, AF) => wF(IF - FF, KF - cF, sF - AF)), AF)
+       void 0 === qs && ([qs, Ps, as] = cs(ss)), Ms.aT(((ss, Ms, Ys) => ws(qs - ss, Ps - Ms, as - Ys)), Ys)
```

#### 599. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3989-L3990` → after: `L3989-L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3989-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3989-L3990) · [Before (L3989-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3989-L3990)

```diff
-     function EF(FF, cF, IF, KF, sF) {
-       for (var AF = !sF || sF && !sF.dY, uF = -1; uF <= 1; uF++)
+     function rs(ss, Ms, qs, Ps, as) {
+       for (var Ys = !as || as && !as.HB, bs = -1; bs <= 1; bs++)
```

#### 600. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3994` → after: `L3994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3994) · [Before (L3994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3994)

```diff
-               var oF = FF.lz.Oz(cF + uF, IF + iF, KF + bF);
+               var Fs = ss.HO.KO(Ms + bs, qs + gs, Ps + vs);
```

#### 601. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L3996-L3998` → after: `L3996-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R3996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L3996-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L3996-L3998) · [Before (L3996-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L3996-L3998)

```diff
-                 AF && (oF.Xz = !0, oF.hz = !0, FF.Nk.sL.zz(oF)), sF && !sF.HY.get(uF, iF, bF) && (sF.vx++, sF.HY.set(uF, iF, bF, oF));
-                 var rF = oF.HY.get(-uF, -iF, -bF);
-                 sF && !rF && (oF.vx++, oF.HY.set(-uF, -iF, -bF, sF), 26 === oF.vx && yF(FF, oF)), !sF && rF && (oF.vx--, oF.HY.set(-uF, -iF, -bF, null))
+                 Ys && (Fs.SO = !0, Fs.IO = !0, ss.Wd.uE.gO(Fs)), as && !as.xB.get(bs, gs, vs) && (as.hK++, as.xB.set(bs, gs, vs, Fs));
+                 var zs = Fs.xB.get(-bs, -gs, -vs);
+                 as && !zs && (Fs.hK++, Fs.xB.set(-bs, -gs, -vs, as), 26 === Fs.hK && ls(ss, Fs)), !as && zs && (Fs.hK--, Fs.xB.set(-bs, -gs, -vs, null))
```

#### 602. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4006-L4007` → after: `L4006-L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4006-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4006-L4007) · [Before (L4006-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4006-L4007)

```diff
-       return FF === cF ? (FF, cF, KF) => FF * FF + cF * cF + KF * KF <= IF : FF > cF ? (FF, KF, sF) => !(Math.abs(KF) > cF) && FF * FF + KF * KF + sF * sF <= IF : (FF, cF, sF) => {
-         var AF = FF * FF + sF * sF;
+       return ss === Ms ? (ss, Ms, Ps) => ss * ss + Ms * Ms + Ps * Ps <= qs : ss > Ms ? (ss, Ps, as) => !(Math.abs(Ps) > Ms) && ss * ss + Ps * Ps + as * as <= qs : (ss, Ms, as) => {
+         var Ys = ss * ss + as * as;
```

#### 603. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4013` → after: `L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4013) · [Before (L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4013)

```diff
-       var sF = 0,
+       var as = 0,
```

#### 604. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4019-L4020` → after: `L4019-L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4019-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4019-L4020) · [Before (L4019-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4019-L4020)

```diff
-         var IF = FF.lz.Oz(cF[0], cF[1], cF[2]);
-         IF && (uF++, bF.push(IF.BB), IF.aY && sF++, IF.dY && AF++, 26 === IF.vx && iF++)
+         var qs = ss.HO.KO(Ms[0], Ms[1], Ms[2]);
+         qs && (bs++, vs.push(qs.gJ), qs.EB && as++, qs.HB && Ys++, 26 === qs.hK && gs++)
```

#### 605. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4023` → after: `L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4023) · [Before (L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4023)

```diff
-       if (oF += ("exist: " + uF).padEnd(12), oF += ("full: " + sF).padEnd(12), oF += ("empty: " + AF).padEnd(12), oF += ("surr: " + iF).padEnd(12), KF) {
+       if (Fs += ("exist: " + bs).padEnd(12), Fs += ("full: " + as).padEnd(12), Fs += ("empty: " + Ys).padEnd(12), Fs += ("surr: " + gs).padEnd(12), Ps) {
```

#### 606. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4031` → after: `L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4031) · [Before (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4031)

```diff
-     VF.prototype.OY = function(FF, cF) {
+     Gs.prototype.LB = function(ss, Ms) {
```

#### 607. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4033-L4036` → after: `L4033-L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4033-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4033-L4036) · [Before (L4033-L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4033-L4036)

```diff
-         KF = this.ikF.get(IF);
-       return void 0 !== KF ? KF : null
-     }, VF.prototype.MG = function() {
-       console.log("World report - playerChunkLoaded: ", this.ssF), WF(this, "  known:     ", this.SB.pG, !0), WF(this, "  to request:", this.asF.pG, 0), WF(this, "  to remove: ", this.jz.pG, 0), WF(this, "  invalid:   ", this.Nz.pG, 0), WF(this, "  creating:  ", this.qsF.pG, 0),  … [truncated]
+         Ps = this.rds.get(qs);
+       return void 0 !== Ps ? Ps : null
+     }, Gs.prototype.mz = function() {
+       console.log("World report - playerChunkLoaded: ", this.Eas), sM(this, "  known:     ", this.FJ.rz, !0), sM(this, "  to request:", this.bYs.rz, 0), sM(this, "  to remove: ", this.TO.rz, 0), sM(this, "  invalid:   ", this.lO.rz, 0), sM(this, "  creating:  ", this.gYs.rz, 0),  … [truncated]
```

#### 608. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4041` → after: `L4041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4041) · [Before (L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4041)

```diff
-   39690: (FF, cF, IF) => {
+   39631: (ss, Ms, qs) => {
```

#### 609. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4043-L4044` → after: `L4043-L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4043-L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4043-L4044) · [Before (L4043-L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4043-L4044)

```diff
-       e: () => zF,
-       f: () => pF
+       d: () => Os,
+       h: () => Qs
```

#### 610. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4046-L4058` → after: `L4046-L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4046-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4046-L4058) · [Before (L4046-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4046-L4058)

```diff
-     IF(36405);
-     var KF = IF(83),
-       sF = IF(1710),
-       AF = IF(2300),
-       uF = IF(2361),
-       iF = IF(26),
-       bF = IF(3761),
-       oF = IF(39697),
-       rF = IF(39704),
-       GF = IF(36380),
-       kF = IF(36397),
-       QF = IF(36420),
-       YF = IF(1490);
+     qs(36387);
+     var Ps = qs(60),
+       as = qs(1777),
+       Ys = qs(2375),
+       bs = qs(2431),
+       gs = qs(25),
+       vs = qs(3819),
+       Fs = qs(39636),
+       zs = qs(39645),
+       Xs = qs(36368),
+       ds = qs(36381),
+       os = qs(36396),
+       Bs = qs(1552);
```

#### 611. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4067-L4068` → after: `L4067-L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4067-L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4067-L4068) · [Before (L4067-L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4067-L4068)

```diff
-       } = (0, iF.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), SF = (0, bF.e)("gunshotOrigin"), VF = (0, KF.useRef)(null), tF = (0, KF.useRef)(!1), [RF, fF] = (0, KF.useState)(BF);
-       (0, sF.e)("cameraZoomSet", fF), (0, KF.useEffect)((() => {
+       } = (0, gs.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), ts = (0, vs.i)("gunshotOrigin"), Gs = (0, Ps.useRef)(null), Zs = (0, Ps.useRef)(!1), [Us, Ws] = (0, Ps.useState)(is);
+       (0, as.f)("cameraZoomSet", Ws), (0, Ps.useEffect)((() => {
```

#### 612. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4073` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4073) · [Before (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4073)

```diff
-         LF = (0, QF.g)(),
+         ps = (0, os.d)(),
```

#### 613. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4077` → after: `L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4077) · [Before (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4077)

```diff
-       (0, KF.useEffect)((() => (0, rF.e)("crosshairAccuracy", pF)), []), (0, sF.e)("mouseState", (FF => {
+       (0, Ps.useEffect)((() => (0, zs.i)("crosshairAccuracy", Qs)), []), (0, as.f)("mouseState", (ss => {
```

#### 614. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4081` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4081) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4081)

```diff
-         tF.current = cF, VF.current && (VF.current.style.transform = (0, kF.i)(cF, CF.current.growOnClick)), "shapes" === CF.current.style && aF(cF)
+         Zs.current = Ms, Gs.current && (Gs.current.style.transform = (0, ds.e)(Ms, Hs.current.growOnClick)), "shapes" === Hs.current.style && ns(Ms)
```

#### 615. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4084` → after: `L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4084) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4084)

```diff
-       return (null !== (FF = (0, oF.e)(JF, zF)) && void 0 !== FF ? FF : (0, oF.g)(MF, RF > 1, qF, SF)) ? "movement" === AF || "cursor" === AF ? null : (0, YF.jsxs)(YF.Fragment, {
+       return (null !== (ss = (0, Fs.c)(Ds, Os)) && void 0 !== ss ? ss : (0, Fs.h)(Es, Us > 1, Is, ts)) ? "movement" === Ys || "cursor" === Ys ? null : (0, Bs.jsxs)(Bs.Fragment, {
```

#### 616. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4086` → after: `L4086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4086) · [Before (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4086)

```diff
-           custom: LF.forGuns && "shapes" === LF.style ? LF : null,
+           custom: ps.forGuns && "shapes" === ps.style ? ps : null,
```

#### 617. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4088` → after: `L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4088) · [Before (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4088)

```diff
-         }), !DF && (0, YF.jsx)(kF.e, {
+         }), !Ss && (0, Bs.jsx)(ds.c, {
```

#### 618. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4092` → after: `L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4092) · [Before (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4092)

```diff
-           pressed: "shapes" === LF.style ? xF : tF.current
+           pressed: "shapes" === ps.style ? Ks : Zs.current
```

#### 619. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4129-L4130` → after: `L4129-L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4129-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4129-L4130) · [Before (L4129-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4129-L4130)

```diff
-         const cF = `${(0,oF.f)(FF)}vh`;
-         JF[0].current.style.transform = `translateX(calc(0px - ${cF}))`, JF[1].current.style.transform = `translateX(calc(0px + ${cF}))`, JF[2].current.style.transform = `translateY(calc(0px - ${cF}))`, JF[3].current.style.transform = `translateY(calc(0px + ${cF}))`
+         const Ms = `${(0,Fs.f)(ss)}vh`;
+         Ds[0].current.style.transform = `translateX(calc(0px - ${Ms}))`, Ds[1].current.style.transform = `translateX(calc(0px + ${Ms}))`, Ds[2].current.style.transform = `translateY(calc(0px - ${Ms}))`, Ds[3].current.style.transform = `translateY(calc(0px + ${Ms}))`
```

#### 620. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4132` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4132) · [Before (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4132)

```diff
-       SF.current && (SF.current.style.filter = `blur(${Math.round(FF/10)}px)`)
+       ts.current && (ts.current.style.filter = `blur(${Math.round(ss/10)}px)`)
```

#### 621. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4140` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4140) · [Before (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4140)

```diff
-       const AF = (0, sF.g)("aimingOverlay", "none"),
+       const Ys = (0, as.i)("aimingOverlay", "none"),
```

#### 622. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4169` → after: `L4169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4169) · [Before (L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4169)

```diff
-           children: [cF && (0, YF.jsx)(kF.e, {
+           children: [Ms && (0, Bs.jsx)(ds.c, {
```

#### 623. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4216` → after: `L4216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4216) · [Before (L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4216)

```diff
-   36397: (FF, cF, IF) => {
+   36381: (ss, Ms, qs) => {
```

#### 624. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4218-L4219` → after: `L4218-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4218-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4218-L4219) · [Before (L4218-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4218-L4219)

```diff
-       e: () => zF,
-       i: () => YF
+       c: () => Os,
+       e: () => Bs
```

#### 625. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4221-L4225` → after: `L4221-L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4221-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4221-L4225) · [Before (L4221-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4221-L4225)

```diff
-     IF(36405);
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(83),
-       uF = IF(36388);
+     qs(36387);
+     var Ps = qs(1345),
+       as = qs.n(Ps),
+       Ys = qs(60),
+       bs = qs(36377);
```

#### 626. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4238` → after: `L4238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4238) · [Before (L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4238)

```diff
-         sF = rF(FF.lineThickness * IF, KF),
+         as = zs(ss.lineThickness * qs, Ps),
```

#### 627. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4244` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4244) · [Before (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4244)

```diff
-           x: sF + uF,
+           x: as + bs,
```

#### 628. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4247` → after: `L4247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4247) · [Before (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4247)

```diff
-           h: sF,
+           h: as,
```

#### 629. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4253` → after: `L4253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4253) · [Before (L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4253)

```diff
-           h: sF,
+           h: as,
```

#### 630. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4257-L4258` → after: `L4257-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4257-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4257-L4258) · [Before (L4257-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4257-L4258)

```diff
-           y: sF + uF,
-           w: sF,
+           y: as + bs,
+           w: as,
```

#### 631. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4264` → after: `L4264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4264) · [Before (L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4264)

```diff
-           w: sF,
+           w: as,
```

#### 632. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4270-L4271` → after: `L4270-L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4270-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4270-L4271) · [Before (L4270-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4270-L4271)

```diff
-           w: sF,
-           h: sF
+           w: as,
+           h: as
```

#### 633. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4274-L4275` → after: `L4274-L4275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4274-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4274-L4275) · [Before (L4274-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4274-L4275)

```diff
-           AF = FF.lines && 0 === uF && FF.dotSize > FF.lineThickness ? Math.max(cF, sF + 2) : cF,
-           iF = (sF - AF) / 2;
+           Ys = ss.lines && 0 === bs && ss.dotSize > ss.lineThickness ? Math.max(Ms, as + 2) : Ms,
+           gs = (as - Ys) / 2;
```

#### 634. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4297` → after: `L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4297) · [Before (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4297)

```diff
-           uF = (sF - AF) / 2;
+           bs = (as - Ys) / 2;
```

#### 635. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4301` → after: `L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4301) · [Before (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4301)

```diff
-         cell: sF,
+         cell: as,
```

#### 636. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4303` → after: `L4303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4303) · [Before (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4303)

```diff
-         outlines: bF > 0 ? QF : [],
+         outlines: vs > 0 ? os : [],
```

#### 637. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4327` → after: `L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4327) · [Before (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4327)

```diff
-     var kF = IF(1490);
+     var ds = qs(1552);
```

#### 638. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4331` → after: `L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4331) · [Before (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4331)

```diff
-       return FF && cF ? `scale(${QF})` : "scale(1)"
+       return ss && Ms ? `scale(${os})` : "scale(1)"
```

#### 639. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4345` → after: `L4345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4345) · [Before (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4345)

```diff
-       if (FF.color !== uF.f.color && (IF.color = (0, uF.l)(FF.color)), FF.opacity !== uF.f.opacity && (IF.opacity = FF.opacity / 100), FF.outline !== uF.f.outline || FF.outlineColor !== uF.f.outlineColor) {
+       if (ss.color !== bs.e.color && (qs.color = (0, bs.l)(ss.color)), ss.opacity !== bs.e.opacity && (qs.opacity = ss.opacity / 100), ss.outline !== bs.e.outline || ss.outlineColor !== bs.e.outlineColor) {
```

#### 640. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4348` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4348) · [Before (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4348)

```diff
-         IF.textShadow = cF > 0 ? `-${cF}px 0 ${KF}, 0 ${cF}px ${KF}, ${cF}px 0 ${KF}, 0 -${cF}px ${KF}` : "none"
+         qs.textShadow = Ms > 0 ? `-${Ms}px 0 ${Ps}, 0 ${Ms}px ${Ps}, ${Ms}px 0 ${Ps}, 0 -${Ms}px ${Ps}` : "none"
```

#### 641. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4350` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4350) · [Before (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4350)

```diff
-       if (FF.size !== uF.f.size) {
+       if (ss.size !== bs.e.size) {
```

#### 642. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4352` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4352) · [Before (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4352)

```diff
-         IF.fontSize = cF ? `calc(max(1.3rem, 18px) * ${KF})` : `calc(1.3rem * ${KF})`, IF.marginTop = `-${BF}em`, IF.transformOrigin = `50% calc(50% + ${BF}em)`
+         qs.fontSize = Ms ? `calc(max(1.3rem, 18px) * ${Ps})` : `calc(1.3rem * ${Ps})`, qs.marginTop = `-${is}em`, qs.transformOrigin = `50% calc(50% + ${is}em)`
```

#### 643. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4367` → after: `L4367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4367) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4367)

```diff
-         className: sF()("Crosshair", {
+         className: as()("Crosshair", {
```

#### 644. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4402` → after: `L4402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4402) · [Before (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4402)

```diff
-         background: FF.filled ? IF : void 0
+         background: ss.filled ? qs : void 0
```

#### 645. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4413` → after: `L4413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4413) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4413)

```diff
-       const [KF, sF] = FF.arm ? pF[FF.arm] : [0, 0], AF = Math.round(cF * IF);
+       const [Ps, as] = ss.arm ? Qs[ss.arm] : [0, 0], Ys = Math.round(Ms * qs);
```

#### 646. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4416` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4416) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4416)

```diff
-         top: VF(FF.y + sF * AF, IF)
+         top: Gs(ss.y + as * Ys, qs)
```

#### 647. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4457` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4457) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4457)

```diff
-               IF((cF => cF.dpr === KF && cF.box.left === FF.left && cF.box.top === FF.top && cF.box.width === FF.width && cF.box.height === FF.height ? cF : {
+               qs((Ms => Ms.dpr === Ps && Ms.box.left === ss.left && Ms.box.top === ss.top && Ms.box.width === ss.width && Ms.box.height === ss.height ? Ms : {
```

#### 648. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4468-L4470` → after: `L4468-L4470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4468-L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4468-L4470) · [Before (L4468-L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4468-L4470)

```diff
-             const sF = new ResizeObserver(KF);
-             return sF.observe(cF), window.addEventListener("resize", KF), window.addEventListener("scroll", KF, !0), () => {
-               sF.disconnect(), window.removeEventListener("resize", KF), window.removeEventListener("scroll", KF, !0)
+             const as = new ResizeObserver(Ps);
+             return as.observe(Ms), window.addEventListener("resize", Ps), window.addEventListener("scroll", Ps, !0), () => {
+               as.disconnect(), window.removeEventListener("resize", Ps), window.removeEventListener("scroll", Ps, !0)
```

#### 649. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4476` → after: `L4476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4476) · [Before (L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4476)

```diff
-       const JF = bF(cF, zF, iF && cF.growOnClick ? QF : 1),
+       const Ds = vs(Ms, Os, gs && Ms.growOnClick ? os : 1),
```

#### 650. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4479` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4479) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4479)

```diff
-             sF = Math.round((FF.top + FF.height / 2) * IF - cF / 2);
+             as = Math.round((ss.top + ss.height / 2) * qs - Ms / 2);
```

#### 651. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4482) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4482)

```diff
-             y: sF / IF - FF.top
+             y: as / qs - ss.top
```

#### 652. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4504` → after: `L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4504) · [Before (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4504)

```diff
-       const DF = null !== oF && void 0 !== oF ? oF : eF.current;
+       const Ss = null !== Fs && void 0 !== Fs ? Fs : cs.current;
```

#### 653. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4507` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4507) · [Before (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4507)

```diff
-         className: sF()("CrosshairShapes", {
+         className: as()("CrosshairShapes", {
```

#### 654. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4528` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4528) · [Before (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4528)

```diff
-             }, `o${cF}`))), JF.ring && (0, kF.jsx)("div", {
+             }, `o${Ms}`))), Ds.ring && (0, ds.jsx)("div", {
```

#### 655. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4535` → after: `L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4535) · [Before (L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4535)

```diff
-             }, `f${cF}`)))]
+             }, `f${Ms}`)))]
```

#### 656. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4541` → after: `L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4541) · [Before (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4541)

```diff
-   36412: (FF, cF, IF) => {
+   36394: (ss, Ms, qs) => {
```

#### 657. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4544-L4545` → after: `L4544-L4545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4544-L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4544-L4545) · [Before (L4544-L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4544-L4545)

```diff
-       g: () => BF,
-       h: () => zF
+       h: () => is,
+       l: () => Os
```

#### 658. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4547-L4548` → after: `L4547-L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4547-L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4547-L4548) · [Before (L4547-L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4547-L4548)

```diff
-     var KF = IF(36388);
-     const sF = "XH1-",
+     var Ps = qs(36377);
+     const as = "XH1-",
```

#### 659. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4554` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4554) · [Before (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4554)

```diff
-       rF = sF.length + oF;
+       zs = as.length + Fs;
```

#### 660. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4566-L4567` → after: `L4566-L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4566-L4567) · [Before (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4566-L4567)

```diff
-       for (const sF of FF) {
-         const FF = kF.indexOf(sF);
+       for (const as of ss) {
+         const ss = ds.indexOf(as);
```

#### 661. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4573` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4573) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4573)

```diff
-       for (let sF = 0; sF < cF; sF++) KF.unshift(Number(0xffn & IF)), IF >>= 8n;
+       for (let as = 0; as < Ms; as++) Ps.unshift(Number(0xffn & qs)), qs >>= 8n;
```

#### 662. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4583-L4584` → after: `L4583-L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4583-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4583-L4584) · [Before (L4583-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4583-L4584)

```diff
-       for (const sF of iF) {
-         const cF = (0, KF.j)(sF, FF[sF]);
+       for (const as of gs) {
+         const Ms = (0, Ps.h)(as, ss[as]);
```

#### 663. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4587` → after: `L4587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4587) · [Before (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4587)

```diff
-       for (const sF of uF) {
+       for (const as of bs) {
```

#### 664. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4591-L4592` → after: `L4591-L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4591-L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4591-L4592) · [Before (L4591-L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4591-L4592)

```diff
-         } = KF.e[sF];
-         IF.push(Math.round(((0, KF.j)(sF, FF[sF]) - cF) / AF))
+         } = Ps.d[as];
+         qs.push(Math.round(((0, Ps.h)(as, ss[as]) - Ms) / Ys))
```

#### 665. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4594` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4594) · [Before (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4594)

```diff
-       return IF.push(GF(IF)), sF + function(FF, cF) {
+       return qs.push(Xs(qs)), as + function(ss, Ms) {
```

#### 666. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4596` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4596) · [Before (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4596)

```diff
-         for (const sF of FF) IF = IF << 8n | BigInt(sF);
+         for (const as of ss) qs = qs << 8n | BigInt(as);
```

#### 667. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4598` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4598) · [Before (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4598)

```diff
-         for (let sF = 0; sF < cF; sF++) KF = kF[Number(IF % QF)] + KF, IF /= QF;
+         for (let as = 0; as < Ms; as++) Ps = ds[Number(qs % os)] + Ps, qs /= os;
```

#### 668. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4604` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4604) · [Before (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4604)

```diff
-       for (const cF of FF.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${oF}})`, "gi"))) {
+       for (const Ms of ss.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Fs}})`, "gi"))) {
```

#### 669. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4615` → after: `L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4615) · [Before (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4615)

```diff
-           ...KF.f,
+           ...Ps.e,
```

#### 670. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4621-L4622` → after: `L4621-L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4621-L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4621-L4622) · [Before (L4621-L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4621-L4622)

```diff
-       let sF = 1;
-       for (const KF of iF) IF[KF] = FF[sF] << 16 | FF[sF + 1] << 8 | FF[sF + 2], sF += 3;
+       let as = 1;
+       for (const Ps of gs) qs[Ps] = ss[as] << 16 | ss[as + 1] << 8 | ss[as + 2], as += 3;
```

#### 671. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4627-L4628` → after: `L4627-L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4627-L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4627-L4628) · [Before (L4627-L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4627-L4628)

```diff
-         } = KF.e[AF];
-         IF[AF] = (0, KF.j)(AF, cF + FF[sF] * uF), sF++
+         } = Ps.d[Ys];
+         qs[Ys] = (0, Ps.h)(Ys, Ms + ss[as] * bs), as++
```

#### 672. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4633` → after: `L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4633) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4633)

```diff
-   36388: (FF, cF, IF) => {
+   36377: (ss, Ms, qs) => {
```

#### 673. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4635-L4637` → after: `L4635-L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4635-L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4635-L4637) · [Before (L4635-L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4635-L4637)

```diff
-       e: () => KF,
-       f: () => sF,
-       j: () => AF,
+       d: () => Ps,
+       e: () => as,
+       h: () => Ys,
```

#### 674. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4639-L4640` → after: `L4639-L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4639-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4639-L4640) · [Before (L4639-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4639-L4640)

```diff
-       m: () => bF,
-       n: () => rF,
+       o: () => vs,
+       p: () => zs,
```

#### 675. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4642` → after: `L4642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4642) · [Before (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4642)

```diff
-       s: () => uF
+       u: () => bs
```

#### 676. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4701` → after: `L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4701) · [Before (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4701)

```diff
-       sF = Object.freeze({
+       as = Object.freeze({
```

#### 677. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4729-L4730` → after: `L4729-L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4729-L4730) · [Before (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4729-L4730)

```diff
-       if (!Number.isFinite(cF)) return sF[FF];
-       const bF = (null !== (IF = String(iF).split(".")[1]) && void 0 !== IF ? IF : "").length,
+       if (!Number.isFinite(Ms)) return as[ss];
+       const vs = (null !== (qs = String(gs).split(".")[1]) && void 0 !== qs ? qs : "").length,
```

#### 678. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4745` → after: `L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4745) · [Before (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4745)

```diff
-       return Object.keys(sF).every((KF => IF.includes(KF) || FF[KF] === cF[KF]))
+       return Object.keys(as).every((Ps => qs.includes(Ps) || ss[Ps] === Ms[Ps]))
```

#### 679. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4749` → after: `L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4749) · [Before (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4749)

```diff
-       return iF(FF, sF)
+       return gs(ss, as)
```

#### 680. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4753` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4753) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4753)

```diff
-       return `#${FF.toString(16).padStart(6,"0")}`
+       return `#${ss.toString(16).padStart(6,"0")}`
```

#### 681. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4761` → after: `L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4761) · [Before (L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4761)

```diff
-   36420: (FF, cF, IF) => {
+   36396: (ss, Ms, qs) => {
```

#### 682. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4764` → after: `L4764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4764) · [Before (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4764)

```diff
-       g: () => kF
+       d: () => ds
```

#### 683. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4766-L4769` → after: `L4766-L4769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4766-L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4766-L4769) · [Before (L4766-L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4766-L4769)

```diff
-     var KF = IF(83),
-       sF = IF(49),
-       AF = IF(36412),
-       uF = IF(36388);
+     var Ps = qs(60),
+       as = qs(36),
+       Ys = qs(36394),
+       bs = qs(36377);
```

#### 684. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4777-L4778` → after: `L4777-L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4777-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4777-L4778) · [Before (L4777-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4777-L4778)

```diff
-         const cF = sF.g.getItem(iF);
-         bF = null !== (FF = "string" === typeof cF ? (0, AF.g)(cF) : null) && void 0 !== FF ? FF : uF.f
+         const Ms = as.h.getItem(gs);
+         vs = null !== (ss = "string" === typeof Ms ? (0, Ys.h)(Ms) : null) && void 0 !== ss ? ss : bs.e
```

#### 685. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4784` → after: `L4784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4784) · [Before (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4784)

```diff
-       bF = FF, (0, uF.m)(FF) ? sF.g.removeItem(iF) : sF.g.setItem(iF, (0, AF.h)(FF));
+       vs = ss, (0, bs.o)(ss) ? as.h.removeItem(gs) : as.h.setItem(gs, (0, Ys.l)(ss));
```

#### 686. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4801` → after: `L4801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4801) · [Before (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4801)

```diff
-   41029: (FF, cF, IF) => {
+   41097: (ss, Ms, qs) => {
```

#### 687. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4805` → after: `L4806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4806) · [Before (L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4805)

```diff
-       h: () => rF,
+       h: () => as,
```

#### 688. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4810-L4811` → after: `L4809-L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4809-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4809-L4811) · [Before (L4810-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4810-L4811)

```diff
-       s: () => oF,
-       v: () => AF
+       q: () => vs,
+       r: () => Fs,
+       t: () => Ys
```

#### 689. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4814` → after: `L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4814) · [Before (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4814)

```diff
-       sF = .501,
+       as = .501,
```

#### 690. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4827` → after: `L4827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4827) · [Before (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4827)

```diff
-       const FF = sF,
+       const ss = as,
```

#### 691. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4832` → after: `L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4832) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4832)

```diff
-       for (const sF of [-IF, IF])
+       for (const as of [-qs, qs])
```

#### 692. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4836` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4836) · [Before (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4836)

```diff
-             uF.push([KF, cF, cF, iF, sF, AF]), uF.push([cF, KF, cF, sF, iF, AF]), uF.push([cF, cF, KF, sF, AF, iF])
+             bs.push([Ps, Ms, Ms, gs, as, Ys]), bs.push([Ms, Ps, Ms, as, gs, Ys]), bs.push([Ms, Ms, Ps, as, Ys, gs])
```

#### 693. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4838` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4838) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4838)

```diff
-       for (const sF of [-IF, IF])
+       for (const as of [-qs, qs])
```

#### 694. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4840` → after: `L4840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4840) · [Before (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4840)

```diff
-           for (const KF of [-IF, IF]) uF.push([cF, cF, cF, sF, FF, KF]);
+           for (const Ps of [-qs, qs]) bs.push([Ms, Ms, Ms, as, ss, Ps]);
```

#### 695. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4844` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4844) · [Before (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4844)

```diff
-   40278: (FF, cF, IF) => {
+   40284: (ss, Ms, qs) => {
```

#### 696. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4851-L4852` → after: `L4851-L4852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4851-L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4851-L4852) · [Before (L4851-L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4851-L4852)

```diff
-     var KF = IF(147);
-     const sF = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2 … [truncated]
+     var Ps = qs(110);
+     const as = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0.06},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2 … [truncated]
```

#### 697. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4855` → after: `L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4855) · [Before (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4855)

```diff
-       iF = sF;
+       gs = as;
```

#### 698. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4860` → after: `L4860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4860) · [Before (L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4860)

```diff
-       return null !== (cF = (0, KF.d)(uF, FF)) && void 0 !== cF ? cF : null
+       return null !== (Ms = (0, Ps.b)(bs, ss)) && void 0 !== Ms ? Ms : null
```

#### 699. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4865` → after: `L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4865) · [Before (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4865)

```diff
-       return null !== (cF = (0, KF.d)(iF, FF)) && void 0 !== cF ? cF : null
+       return null !== (Ms = (0, Ps.b)(gs, ss)) && void 0 !== Ms ? Ms : null
```

#### 700. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4868` → after: `L4868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4868) · [Before (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4868)

```diff
-   6345: (FF, cF, IF) => {
+   6351: (ss, Ms, qs) => {
```

#### 701. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4872-L4875` → after: `L4872-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4872-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4872-L4875) · [Before (L4872-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4872-L4875)

```diff
-     var KF = IF(26),
-       sF = IF(34),
-       AF = IF(1496),
-       uF = IF(4290);
+     var Ps = qs(25),
+       as = qs(28),
+       Ys = qs(1567),
+       bs = qs(4321);
```

#### 702. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4880` → after: `L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4880) · [Before (L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4880)

```diff
-       return "visible" === document.visibilityState && "inGame" === KF.c.get("gameState") && (0, AF.v)()
+       return "visible" === document.visibilityState && "inGame" === Ps.d.get("gameState") && (0, Ys.B)()
```

#### 703. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4884` → after: `L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4884) · [Before (L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4884)

```diff
-       (0, uF.r)() || function(FF, cF, IF) {
+       (0, bs.v)() || function(ss, Ms, qs) {
```

#### 704. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4886-L4887` → after: `L4886-L4887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4886-L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4886-L4887) · [Before (L4886-L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4886-L4887)

```diff
-         const sF = setInterval((() => {
-           cF() && (KF += bF, KF >= FF && (clearInterval(sF), IF()))
+         const as = setInterval((() => {
+           Ms() && (Ps += vs, Ps >= ss && (clearInterval(as), qs()))
```

#### 705. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4891` → after: `L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4891) · [Before (L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4891)

```diff
-           FF(`saved for the player after ${iF/1e3} s of play`), (0, uF.D)(), sF.k.YG("chat", {
+           ss(`saved for the player after ${gs/1e3} s of play`), (0, bs.H)(), as.l.ez("chat", {
```

#### 706. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4903` → after: `L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4903) · [Before (L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4903)

```diff
-   36263: (FF, cF, IF) => {
+   36259: (ss, Ms, qs) => {
```

#### 707. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4908` → after: `L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4908) · [Before (L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4908)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 708. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4912-L4913` → after: `L4912-L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4912-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4912-L4913) · [Before (L4912-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4912-L4913)

```diff
-       e: () => sF,
-       i: () => KF
+       d: () => as,
+       f: () => Ps
```

#### 709. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4916` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4916) · [Before (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4916)

```diff
-   40925: (FF, cF, IF) => {
+   40986: (ss, Ms, qs) => {
```

#### 710. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4918-L4920` → after: `L4918-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4918-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4918-L4920) · [Before (L4918-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4918-L4920)

```diff
-       e: () => oF,
-       g: () => rF,
-       k: () => tF,
+       c: () => Fs,
+       f: () => zs,
+       i: () => Zs,
```

#### 711. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4922` → after: `L4922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4922) · [Before (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4922)

```diff
-       p: () => SF
+       o: () => ts
```

#### 712. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4924-L4926` → after: `L4924-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4924-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4924-L4926) · [Before (L4924-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4924-L4926)

```diff
-     var KF = IF(6345),
-       sF = IF(36263),
-       AF = IF(4290);
+     var Ps = qs(6351),
+       as = qs(36259),
+       Ys = qs(4321);
```

#### 713. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4936` → after: `L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4936) · [Before (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4936)

```diff
-       return `${FF},${cF},${IF}`
+       return `${ss},${Ms},${qs}`
```

#### 714. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4944` → after: `L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4944) · [Before (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4944)

```diff
-         const KF = null !== (IF = this.pending.get(FF)) && void 0 !== IF ? IF : [];
+         const Ps = null !== (qs = this.pending.get(ss)) && void 0 !== qs ? qs : [];
```

#### 715. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4953` → after: `L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4953) · [Before (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4953)

```diff
-       sent(FF, cF, IF, KF, sF, AF, uF) {
+       sent(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 716. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4959` → after: `L4959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4959) · [Before (L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4959)

```diff
-           capacity: sF,
+           capacity: as,
```

#### 717. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4961-L4962` → after: `L4961-L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4961-L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4961-L4962) · [Before (L4961-L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4961-L4962)

```diff
-         }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, IF), this.maxCapacity = Math.max(this.maxCapacity, sF);
-         for (const bF of null !== (iF = this.pending.get(FF)) && void 0 !== iF ? iF : []) {
+         }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, qs), this.maxCapacity = Math.max(this.maxCapacity, as);
+         for (const vs of null !== (gs = this.pending.get(ss)) && void 0 !== gs ? gs : []) {
```

#### 718. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4976` → after: `L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4976) · [Before (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4976)

```diff
-         for (const sF of null !== (KF = this.pending.get(FF)) && void 0 !== KF ? KF : []) {
+         for (const as of null !== (Ps = this.pending.get(ss)) && void 0 !== Ps ? Ps : []) {
```

#### 719. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4978` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4978) · [Before (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4978)

```diff
-           sF.meshJobId === cF && (sF.meshJobId = IF)
+           as.meshJobId === Ms && (as.meshJobId = qs)
```

#### 720. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4997-L4999` → after: `L4997-L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L4997-L4999) · [Before (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L4997-L4999)

```diff
-         const sF = this.pending.get(FF);
-         if (!sF) return;
-         const AF = sF.filter((sF => !KF(sF) || (this.record(FF, sF.editAt, cF, IF), !1)));
+         const as = this.pending.get(ss);
+         if (!as) return;
+         const Ys = as.filter((as => !Ps(as) || (this.record(ss, as.editAt, Ms, qs), !1)));
```

#### 721. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5006` → after: `L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5006) · [Before (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5006)

```diff
-         const sF = {
+         const as = {
```

#### 722. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5016` → after: `L5016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5016) · [Before (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5016)

```diff
-         if (this.edits[this.nextEdit] = sF, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(sF.totalMs), this.MG(1), sF.totalMs < 100 || ++this.outliers > 5) return;
+         if (this.edits[this.nextEdit] = as, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(as.totalMs), this.mz(1), as.totalMs < 100 || ++this.outliers > 5) return;
```

#### 723. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5018` → after: `L5018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5018) · [Before (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5018)

```diff
-         (0, AF.i)("remesh", `slow edit (${FF}) shown in ${uF(sF.totalMs)} ms: slot ${uF(sF.slotMs)}, worker ${uF(sF.workerMs)} (${sF.ahead} ahead, ${sF.inFlight}/${sF.capacity} in flight; job ${uF(sF.jobMs)}), apply ${uF(sF.applyMs)}`)
+         (0, Ys.k)("remesh", `slow edit (${ss}) shown in ${bs(as.totalMs)} ms: slot ${bs(as.slotMs)}, worker ${bs(as.workerMs)} (${as.ahead} ahead, ${as.inFlight}/${as.capacity} in flight; job ${bs(as.jobMs)}), apply ${bs(as.applyMs)}`)
```

#### 724. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5024` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5024) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5024)

```diff
-           this.gaveUp += KF.length - cF.length, this.MG(KF.length - cF.length), cF.length > 0 ? this.pending.set(IF, cF) : this.pending.delete(IF)
+           this.gaveUp += Ps.length - Ms.length, this.mz(Ps.length - Ms.length), Ms.length > 0 ? this.pending.set(qs, Ms) : this.pending.delete(qs)
```

#### 725. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5031` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5031) · [Before (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5031)

```diff
-           (0, AF.i)("remesh", `${Math.round(this.frames/cF)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,sF.i)(FF,.5))} max ${Math.round((0,sF … [truncated]
+           (0, Ys.k)("remesh", `${Math.round(this.frames/Ms)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,as.f)(ss,.5))} max ${Math.round((0,as … [truncated]
```

#### 726. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5038` → after: `L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5038) · [Before (L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5038)

```diff
-           return `${FF}: p50 ${Math.round((0,sF.i)(cF,.5))} p90 ${Math.round((0,sF.i)(cF,.9))} max ${Math.round((0,sF.i)(cF,1))}`
+           return `${ss}: p50 ${Math.round((0,as.f)(Ms,.5))} p90 ${Math.round((0,as.f)(Ms,.9))} max ${Math.round((0,as.f)(Ms,1))}`
```

#### 727. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5049` → after: `L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5049) · [Before (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5049)

```diff
-         this.log = FF, this.Nk = cF
+         this.log = ss, this.Wd = Ms
```

#### 728. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5052-L5053` → after: `L5052-L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5052-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5052-L5053) · [Before (L5052-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5052-L5053)

```diff
-         const [KF, sF, AF] = this.Nk.NG.IuF(FF, cF, IF), uF = this.Nk.NG.lz.Oz(KF, sF, AF);
-         uF && uF.Xz && this.log.edit(rF(KF, sF, AF), performance.now())
+         const [Ps, as, Ys] = this.Wd.ZX.Sbs(ss, Ms, qs), bs = this.Wd.ZX.HO.KO(Ps, as, Ys);
+         bs && bs.SO && this.log.edit(zs(Ps, as, Ys), performance.now())
```

#### 729. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5055-L5056` → after: `L5055-L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5055-L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5055-L5056) · [Before (L5055-L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5055-L5056)

```diff
-       sent(FF, cF, IF, KF, sF) {
-         this.log.sent(rF(FF.i, FF.j, FF.k), cF, IF, KF, sF, oF, performance.now())
+       sent(ss, Ms, qs, Ps, as) {
+         this.log.sent(zs(ss.i, ss.j, ss.k), Ms, qs, Ps, as, Fs, performance.now())
```

#### 730. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5081` → after: `L5081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5081) · [Before (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5081)

```diff
-       return QF = FF, (0, AF.f)("remesh", (() => FF.dump())), (0, AF.c)("remeshStats", (() => {
+       return os = ss, (0, Ys.h)("remesh", (() => ss.dump())), (0, Ys.b)("remeshStats", (() => {
```

#### 731. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5084` → after: `L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5084) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5084)

```diff
-         (0, AF.i)("remesh", FF)
+         (0, Ys.k)("remesh", ss)
```

#### 732. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5090` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5090) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5090)

```diff
-       BF = new kF(cF, FF), FF.sL.meshProbe = BF, FF.on("beforeRender", (() => {
+       is = new ds(Ms, ss), ss.uE.meshProbe = is, ss.on("beforeRender", (() => {
```

#### 733. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5100` → after: `L5100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5100) · [Before (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5100)

```diff
-   41183: (FF, cF, IF) => {
+   41244: (ss, Ms, qs) => {
```

#### 734. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5102` → after: `L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5102) · [Before (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5102)

```diff
-       b: () => rF
+       e: () => zs
```

#### 735. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5104-L5110` → after: `L5104-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5104-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5104-L5110) · [Before (L5104-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5104-L5110)

```diff
-     var KF = IF(41192),
-       sF = IF(40988),
-       AF = IF(2694),
-       uF = IF(2811),
-       iF = IF(39339),
-       bF = IF(2707),
-       oF = IF(41174);
+     var Ps = qs(41250),
+       as = qs(41039),
+       Ys = qs(2762),
+       bs = qs(2875),
+       gs = qs(39242),
+       vs = qs(2779),
+       Fs = qs(41237);
```

#### 736. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5114-L5120` → after: `L5114-L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5114-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5114-L5120) · [Before (L5114-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5114-L5120)

```diff
-       const sF = FF.swapPos(cF, IF);
-       if (sF) {
-         const FF = (0, bF.d)().client.inventoryPrediction.record(oF.b.swap(cF, IF));
-         (0, AF.sendColyMessage)(uF.bk, {
-           oG: cF,
-           rG: IF,
-           Gu: FF
+       const as = ss.swapPos(Ms, qs);
+       if (as) {
+         const ss = (0, vs.e)().client.inventoryPrediction.record(Fs.b.swap(Ms, qs));
+         (0, Ys.sendColyMessage)(bs.Mj, {
+           Az: Ms,
+           fz: qs,
+           Yb: ss
```

#### 737. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5122-L5124` → after: `L5122-L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5122-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5122-L5124) · [Before (L5122-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5122-L5124)

```diff
-         const sF = KF.e.getSlotArmourType(cF),
-           rF = KF.e.getSlotArmourType(IF);
-         (sF || rF) && iF.c.play("equip_leather1", 1).rate(.9 + .3 * Math.random())
+         const as = Ps.b.getSlotArmourType(Ms),
+           zs = Ps.b.getSlotArmourType(qs);
+         (as || zs) && gs.d.play("equip_leather1", 1).rate(.9 + .3 * Math.random())
```

#### 738. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5126` → after: `L5126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5126) · [Before (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5126)

```diff
-       return sF
+       return as
```

#### 739. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5128-L5129` → after: `L5128-L5129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5128-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5128-L5129) · [Before (L5128-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5128-L5129)

```diff
-       if (KF && !(0, bF.h)().dD.hsF(FF.Nk.lN).isAlive) return !1;
-       if (cF >= FF.playerInventory.numSlots && !FF.uc && !FF.inCreative) return !1;
+       if (Ps && !(0, vs.h)().pE.JYs(ss.Wd.iN).isAlive) return !1;
+       if (Ms >= ss.playerInventory.numSlots && !ss.BM && !ss.inCreative) return !1;
```

#### 740. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5131` → after: `L5131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5131) · [Before (L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5131)

```diff
-       if (null !== iF && void 0 !== iF && iF.amount && iF.amount <= 0) return console.error(new Error(`Found item ${iF.name} with non-positive amount ${iF.amount}`).stack), !1;
+       if (null !== gs && void 0 !== gs && gs.amount && gs.amount <= 0) return console.error(new Error(`Found item ${gs.name} with non-positive amount ${gs.amount}`).stack), !1;
```

#### 741. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5133-L5134` → after: `L5133-L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5133-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5133-L5134) · [Before (L5133-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5133-L5134)

```diff
-       if (cF < FF.playerInventory.numSlots ? rF = FF.playerInventory.removeItem(cF, IF) : FF.uc ? rF = FF.uc.removeItem(cF - FF.playerInventory.numSlots, IF) : (console.assert(FF.inCreative, "Must be in creative to get here"), rF = !0), !rF) return !1;
-       const GF = (0, bF.d)().client.inventoryPrediction.record(oF.b.remove(cF, IF, iF.name));
+       if (Ms < ss.playerInventory.numSlots ? zs = ss.playerInventory.removeItem(Ms, qs) : ss.BM ? zs = ss.BM.removeItem(Ms - ss.playerInventory.numSlots, qs) : (console.assert(ss.inCreative, "Must be in creative to get here"), zs = !0), !zs) return !1;
+       const Xs = (0, vs.e)().client.inventoryPrediction.record(Fs.b.remove(Ms, qs, gs.name));
```

#### 742. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5138-L5145` → after: `L5138-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5138-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5138-L5145) · [Before (L5138-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5138-L5145)

```diff
-           Nk: KF
-         } = FF, oF = null !== (kF = KF.UKF) && void 0 !== kF ? kF : KF.camera.ccF(), rF = [oF[0], oF[1], oF[2]];
-         (0, AF.sendColyMessage)(uF.qh, {
-           bu: cF,
-           ou: iF.typeObj.id,
-           ru: IF,
-           Gu: GF,
-           ku: rF
+           Wd: Ps
+         } = ss, Fs = null !== (ds = Ps.vas) && void 0 !== ds ? ds : Ps.camera.oMs(), zs = [Fs[0], Fs[1], Fs[2]];
+         (0, Ys.sendColyMessage)(bs.Sg, {
+           qb: Ms,
+           Pb: gs.typeObj.id,
+           ab: qs,
+           Yb: Xs,
+           bb: zs
```

#### 743. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5147-L5156` → after: `L5147-L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5147-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5147-L5156) · [Before (L5147-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5147-L5156)

```diff
-         const QF = (0, bF.d)(),
-           YF = (0, sF.k)(rF);
-         YF && QF.getClientPredictedOption(KF.lN, "predictDroppedItems") && QF.client.itemDropPrediction.predictPlayerDrop(GF, iF.typeObj.id, IF, iF.attributes, QF.getLifeformEyePos(KF.lN, !1), YF), FF.Nk.dD.tsF(FF.Nk.lN).setArmsAreSwinging();
-         const zF = (0, bF.h)().dD.nsF(FF.Nk.lN);
-         zF.hasSwingAnimation() && zF.trySwingBlock(Date.now()), (0, bF.d)().client.triggerGameCallback("onPlayerDropItem", FF.Nk.lN, iF.name, IF, cF)
-       } else(0, AF.sendColyMessage)(uF.tj, {
-         bi: cF,
-         oi: iF.typeObj.id,
-         ri: IF,
-         Gu: GF
+         const os = (0, vs.e)(),
+           Bs = (0, as.k)(zs);
+         Bs && os.getClientPredictedOption(Ps.iN, "predictDroppedItems") && os.client.itemDropPrediction.predictPlayerDrop(Xs, gs.typeObj.id, qs, gs.attributes, os.getLifeformEyePos(Ps.iN, !1), Bs), ss.Wd.pE.Vas(ss.Wd.iN).setArmsAreSwinging();
+         const Os = (0, vs.h)().pE.DYs(ss.Wd.iN);
+         Os.hasSwingAnimation() && Os.trySwingBlock(Date.now()), (0, vs.e)().client.triggerGameCallback("onPlayerDropItem", ss.Wd.iN, gs.name, qs, Ms)
+       } else(0, Ys.sendColyMessage)(bs.ij, {
+         Pg: Ms,
+         ag: gs.typeObj.id,
+         Yg: qs,
+         Yb: Xs
```

#### 744. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5161-L5168` → after: `L5161-L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5161-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5161-L5168) · [Before (L5161-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5161-L5168)

```diff
-       const sF = FF.movePosWithAmt(cF, IF, KF);
-       if (sF) {
-         const FF = (0, bF.d)().client.inventoryPrediction.record(oF.b.moveWithAmount(cF, IF, KF));
-         (0, AF.sendColyMessage)(uF.qi, {
-           Qb: cF,
-           Yb: IF,
-           zb: KF,
-           Gu: FF
+       const as = ss.movePosWithAmt(Ms, qs, Ps);
+       if (as) {
+         const ss = (0, vs.e)().client.inventoryPrediction.record(Fs.b.moveWithAmount(Ms, qs, Ps));
+         (0, Ys.sendColyMessage)(bs.ci, {
+           bv: Ms,
+           gv: qs,
+           vv: Ps,
+           Yb: ss
```

#### 745. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5171-L5173` → after: `L5171-L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5171-L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5171-L5173) · [Before (L5171-L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5171-L5173)

```diff
-       return sF
-     }, GF.moveItemIntoIdxsClient = function(FF, cF, IF, KF, sF) {
-       const iF = FF.moveItemIntoIdxs(cF, IF, KF, sF),
+       return as
+     }, Xs.moveItemIntoIdxsClient = function(ss, Ms, qs, Ps, as) {
+       const gs = ss.moveItemIntoIdxs(Ms, qs, Ps, as),
```

#### 746. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5178-L5184` → after: `L5178-L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5178-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5178-L5184) · [Before (L5178-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5178-L5184)

```diff
-         const FF = (0, bF.d)().client.inventoryPrediction.record(oF.b.moveIntoIdxs(cF, IF, KF, rF));
-         (0, AF.sendColyMessage)(uF.ri, {
-           Ei: cF,
-           gi: IF,
-           Wi: KF,
-           Fb: rF,
-           Gu: FF
+         const ss = (0, vs.e)().client.inventoryPrediction.record(Fs.b.moveIntoIdxs(Ms, qs, Ps, zs));
+         (0, Ys.sendColyMessage)(bs.gi, {
+           Rg: Ms,
+           yg: qs,
+           Cg: Ps,
+           hg: zs,
+           Yb: ss
```

#### 747. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5190` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5190) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5190)

```diff
-   40846: (FF, cF, IF) => {
+   40904: (ss, Ms, qs) => {
```

#### 748. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5200` → after: `L5200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5200) · [Before (L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5200)

```diff
-       q: () => GF
+       r: () => Xs
```

#### 749. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5202-L5203` → after: `L5202-L5203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5202-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5202-L5203) · [Before (L5202-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5202-L5203)

```diff
-     var KF = IF(741),
-       sF = IF(40175);
+     var Ps = qs(766),
+       as = qs(40192);
```

#### 750. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5214` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5214) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5214)

```diff
-       return new sF.Color3(FF / 255, cF / 255, IF / 255)
+       return new as.Color3(ss / 255, Ms / 255, qs / 255)
```

#### 751. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5218` → after: `L5218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5218) · [Before (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5218)

```diff
-       return new sF.c(FF / 255, cF / 255, IF / 255, KF)
+       return new as.c(ss / 255, Ms / 255, qs / 255, Ps)
```

#### 752. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5230` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5230) · [Before (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5230)

```diff
-       if ((0, KF.y)(cF.dA) || (FF.direction1._x = cF.dA[0], FF.direction1._y = cF.dA[1], FF.direction1._z = cF.dA[2]), (0, KF.y)(cF.XA) || (FF.direction2._x = cF.XA[0], FF.direction2._y = cF.XA[1], FF.direction2._z = cF.XA[2]), (0, KF.y)(cF.yA) || (FF.minSize = cF.yA), (0, KF.y)( … [truncated]
+       if ((0, Ps.F)(Ms.pY) || (ss.direction1._x = Ms.pY[0], ss.direction1._y = Ms.pY[1], ss.direction1._z = Ms.pY[2]), (0, Ps.F)(Ms.HY) || (ss.direction2._x = Ms.HY[0], ss.direction2._y = Ms.HY[1], ss.direction2._z = Ms.HY[2]), (0, Ps.F)(Ms.KY) || (ss.minSize = Ms.KY), (0, Ps.F)( … [truncated]
```

#### 753. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5232-L5235` → after: `L5232-L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5232-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5232-L5235) · [Before (L5232-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5232-L5235)

```diff
-         const KF = cF.OA,
-           sF = null !== (IF = FF.getColorGradients()) && void 0 !== IF ? IF : [];
-         if (sF.length === KF.length)
-           for (let FF = 0; FF < KF.length; FF++) sF[FF].gradient = KF[FF].timeFraction, sF[FF].color1 = oF(KF[FF].minColor), sF[FF].color2 = oF(KF[FF].maxColor);
+         const Ps = Ms.kY,
+           as = null !== (qs = ss.getColorGradients()) && void 0 !== qs ? qs : [];
+         if (as.length === Ps.length)
+           for (let ss = 0; ss < Ps.length; ss++) as[ss].gradient = Ps[ss].timeFraction, as[ss].color1 = Fs(Ps[ss].minColor), as[ss].color2 = Fs(Ps[ss].maxColor);
```

#### 754. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5237` → after: `L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5237) · [Before (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5237)

```diff
-           for (const cF of [...sF]) FF.removeColorGradient(cF.gradient);
+           for (const Ms of [...as]) ss.removeColorGradient(Ms.gradient);
```

#### 755. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5241` → after: `L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5241) · [Before (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5241)

```diff
-       if (!(0, KF.y)(cF.HA)) {
+       if (!(0, Ps.F)(Ms.IY)) {
```

#### 756. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5243` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5243) · [Before (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5243)

```diff
-         cF.HA && !IF ? FF.start() : !cF.HA && IF && FF.stop()
+         Ms.IY && !qs ? ss.start() : !Ms.IY && qs && ss.stop()
```

#### 757. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5248` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5248) · [Before (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5248)

```diff
-       const IF = FF.rQ;
+       const qs = ss.Cd;
```

#### 758. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5261` → after: `L5261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5261) · [Before (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5261)

```diff
-   41018: (FF, cF, IF) => {
+   41079: (ss, Ms, qs) => {
```

#### 759. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5265-L5266` → after: `L5265-L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5265-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5265-L5266) · [Before (L5265-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5265-L5266)

```diff
-     var KF = IF(40796),
-       sF = IF(741),
+     var Ps = qs(40845),
+       as = qs(766),
```

#### 760. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5269-L5272` → after: `L5269-L5272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5269-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5269-L5272) · [Before (L5269-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5269-L5272)

```diff
-       iF = IF(40360),
-       bF = IF(2694),
-       oF = IF(41020),
-       rF = IF(2707);
+       gs = qs(40364),
+       vs = qs(2762),
+       Fs = qs(41082),
+       zs = qs(2779);
```

#### 761. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5275` → after: `L5275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5275) · [Before (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5275)

```diff
-       return `${FF}|${cF}|${IF}`
+       return `${ss}|${Ms}|${qs}`
```

#### 762. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5279` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5279) · [Before (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5279)

```diff
-         this.hF = new Map
+         this.ws = new Map
```

#### 763. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5287-L5288` → after: `L5287-L5288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5287-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5287-L5288) · [Before (L5287-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5287-L5288)

```diff
-         if (0 === this.hF.size) return !1;
-         const KF = this.hF.get(GF(FF, cF, IF));
+         if (0 === this.ws.size) return !1;
+         const Ps = this.ws.get(Xs(ss, Ms, qs));
```

#### 764. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5295` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5295) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5295)

```diff
-           of this.hF.values()) FF(cF[0], cF[1], cF[2])
+           of this.ws.values()) ss(Ms[0], Ms[1], Ms[2])
```

#### 765. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5302` → after: `L5302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5302) · [Before (L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5302)

```diff
-         0 !== this.hF.size && !1 === (null === (KF = this.hF.get(GF(FF, cF, IF))) || void 0 === KF ? void 0 : KF.confirmed) && this.remove(FF, cF, IF)
+         0 !== this.ws.size && !1 === (null === (Ps = this.ws.get(Xs(ss, Ms, qs))) || void 0 === Ps ? void 0 : Ps.confirmed) && this.remove(ss, Ms, qs)
```

#### 766. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5306-L5307` → after: `L5306-L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5306-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5306-L5307) · [Before (L5306-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5306-L5307)

```diff
-           hF: cF,
-           NF: IF
+           ws: Ms,
+           PM: qs
```

#### 767. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5311-L5314` → after: `L5311-L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5311-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5311-L5314) · [Before (L5311-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5311-L5314)

```diff
-             mF: KF,
-             nF: sF,
-             ZF: AF,
-             jF: uF
+             rs: Ps,
+             sM: as,
+             MM: Ys,
+             qM: bs
```

#### 768. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5316` → after: `L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5316) · [Before (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5316)

```diff
-           of cF) this.add(KF, sF, AF, uF, !0)
+           of Ms) this.add(Ps, as, Ys, bs, !0)
```

#### 769. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5319` → after: `L5319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5319) · [Before (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5319)

```diff
-         if (0 === this.hF.size) return;
+         if (0 === this.ws.size) return;
```

#### 770. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5321-L5322` → after: `L5321-L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5321-L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5321-L5322) · [Before (L5321-L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5321-L5322)

```diff
-           sF = this.hF.get(KF);
-         sF && (this.hF.delete(KF), (0, rF.h)().dD.deleteEntity(sF.eId))
+           as = this.ws.get(Ps);
+         as && (this.ws.delete(Ps), (0, zs.h)().pE.deleteEntity(as.eId))
```

#### 771. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5325-L5326` → after: `L5325-L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5325-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5325-L5326) · [Before (L5325-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5325-L5326)

```diff
-         if (0 === this.hF.size) return;
-         const KF = this.hF.get(GF(FF, cF, IF));
+         if (0 === this.ws.size) return;
+         const Ps = this.ws.get(Xs(ss, Ms, qs));
```

#### 772. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5330-L5332` → after: `L5330-L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5330-L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5330-L5332) · [Before (L5330-L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5330-L5332)

```diff
-         if (0 !== this.hF.size)
-           for (const KF of [...this.hF.values()]) {
-             const [AF, uF, iF] = (0, sF.L)(KF.pos);
+         if (0 !== this.ws.size)
+           for (const Ps of [...this.ws.values()]) {
+             const [Ys, bs, gs] = (0, as.S)(Ps.pos);
```

#### 773. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5337-L5338` → after: `L5337-L5338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5337-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5337-L5338) · [Before (L5337-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5337-L5338)

```diff
-         if (0 !== this.hF.size)
-           for (const cF of [...this.hF.values()]) null === cF.disposeAt ? FF > cF.landsAtMs + 500 && (console.warn(`Growing block at ${cF.pos.join(",")} never finished, removing its visual`), this.remove(cF.pos[0], cF.pos[1], cF.pos[2])) : FF >= cF.disposeAt && this.remove(cF.pos … [truncated]
+         if (0 !== this.ws.size)
+           for (const Ms of [...this.ws.values()]) null === Ms.disposeAt ? ss > Ms.landsAtMs + 500 && (console.warn(`Growing block at ${Ms.pos.join(",")} never finished, removing its visual`), this.remove(Ms.pos[0], Ms.pos[1], Ms.pos[2])) : ss >= Ms.disposeAt && this.remove(Ms.pos … [truncated]
```

#### 774. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5340` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5340) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5340)

```diff
-       add(FF, cF, IF, sF, AF) {
+       add(ss, Ms, qs, as, Ys) {
```

#### 775. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5344-L5345` → after: `L5344-L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5344-L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5344-L5345) · [Before (L5344-L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5344-L5345)

```diff
-             startedAtMs: kF - (IF - sF),
-             endsAtMs: kF + sF
+             startedAtMs: ds - (qs - as),
+             endsAtMs: ds + as
```

#### 776. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5348)

```diff
-           zF = this.hF.get(YF);
+           Os = this.ws.get(Bs);
```

#### 777. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5351-L5352` → after: `L5351-L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5351-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5351-L5352) · [Before (L5351-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5351-L5352)

```diff
-           const FF = bF.dD.getState(zF.eId, "growingBlock"),
-             cF = (0, KF.C)(FF, QF, kF);
+           const ss = vs.pE.getState(Os.eId, "growingBlock"),
+             Ms = (0, Ps.t)(ss, os, ds);
```

#### 778. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5355-L5356` → after: `L5355-L5356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5355-L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5355-L5356) · [Before (L5355-L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5355-L5356)

```diff
-         if (uF().wr(bF.dD.VV(bF.lN), FF) > 64) return;
-         const BF = rF.l.itemsClient[cF].getGrowingMesh(),
+         if (bs().Qz(vs.pE.wG(vs.iN), ss) > 64) return;
+         const is = zs.k.itemsClient[Ms].getGrowingMesh(),
```

#### 779. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5360` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5360) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5360)

```diff
-             HG: BF.HG.clone()
+             oX: is.oX.clone()
```

#### 780. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5362` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5362) · [Before (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5362)

```diff
-         (0, oF.d)(JF, cF);
+         (0, Fs.e)(Ds, Ms);
```

#### 781. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5364-L5366` → after: `L5364-L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5364-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5364-L5366) · [Before (L5364-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5364-L5366)

```diff
-         BF.rotation.set(JF.rotation.x, JF.rotation.y, JF.rotation.z), (0, iF.r)(BF, 0, 0, 0);
-         const VF = bF.dD.add([FF[0], FF[1], FF[2]], 1, 1);
-         bF.dD.XE(VF, bF.dD.names.mesh, {
+         is.rotation.set(Ds.rotation.x, Ds.rotation.y, Ds.rotation.z), (0, gs.m)(is, 0, 0, 0);
+         const Gs = vs.pE.add([ss[0], ss[1], ss[2]], 1, 1);
+         vs.pE.lV(Gs, vs.pE.names.mesh, {
```

#### 782. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5370` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5370) · [Before (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5370)

```diff
-         const tF = bF.DG.M_(cF),
+         const Zs = vs.MX.R_(Ms),
```

#### 783. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5372` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5372) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5372)

```diff
-         bF.dD.XE(VF, "growingBlock", {
+         vs.pE.lV(Gs, "growingBlock", {
```

#### 784. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5376` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5376) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5376)

```diff
-         }), this.hF.set(YF, {
+         }), this.ws.set(Bs, {
```

#### 785. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5378` → after: `L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5378) · [Before (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5378)

```diff
-           Ur: cF,
+           Jz: Ms,
```

#### 786. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5386` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5386) · [Before (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5386)

```diff
-         for (const FF of [...this.hF.values()]) this.remove(FF.pos[0], FF.pos[1], FF.pos[2])
+         for (const ss of [...this.ws.values()]) this.remove(ss.pos[0], ss.pos[1], ss.pos[2])
```

#### 787. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5390` → after: `L5390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5390) · [Before (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5390)

```diff
-   41151: (FF, cF, IF) => {
+   41210: (ss, Ms, qs) => {
```

#### 788. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5392` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5392) · [Before (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5392)

```diff
-       e: () => cc
+       b: () => PM
```

#### 789. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5394-L5398` → after: `L5394-L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5394-L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5394-L5398) · [Before (L5394-L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5394-L5398)

```diff
-     var KF = IF(879),
-       sF = IF(771),
-       AF = IF(3339),
-       uF = IF(41221),
-       iF = IF(736),
+     var Ps = qs(902),
+       as = qs(789),
+       Ys = qs(3373),
+       bs = qs(41278),
+       gs = qs(763),
```

#### 790. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5400-L5407` → after: `L5400-L5407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5400-L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5400-L5407) · [Before (L5400-L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5400-L5407)

```diff
-       oF = IF(11284),
-       rF = IF(41211),
-       GF = IF(11322),
-       kF = IF(40773);
-     var QF = IF(41139),
-       YF = IF(40592),
-       zF = IF(41153),
-       BF = IF(2707),
+       Fs = qs(11282),
+       zs = qs(41267),
+       Xs = qs(11318),
+       ds = qs(40823);
+     var os = qs(41201),
+       Bs = qs(40626),
+       Os = qs(41217),
+       is = qs(2779),
```

#### 791. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5410-L5416` → after: `L5410-L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5410-L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5410-L5416) · [Before (L5410-L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5410-L5416)

```diff
-       VF = IF(2694),
-       tF = IF(2811),
-       RF = IF(39339),
-       pF = IF(39344),
-       fF = IF(34),
-       MF = IF(41224),
-       eF = IF(40013);
+       Gs = qs(2762),
+       Zs = qs(2875),
+       Us = qs(39242),
+       Qs = qs(39251),
+       Ws = qs(28),
+       Es = qs(41281),
+       cs = qs(40005);
```

#### 792. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5418-L5420` → after: `L5418-L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5418-L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5418-L5420) · [Before (L5418-L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5418-L5420)

```diff
-         let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eF.d;
-         const sF = [],
-           AF = (0, bF.Qb)(IF),
+         let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cs.e;
+         const as = [],
+           Ys = (0, vs.Wb)(qs),
```

#### 793. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5427)

```diff
-         const kF = oF.g[FF].id,
+         const ds = Fs.i[ss].id,
```

#### 794. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5437` → after: `L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5437) · [Before (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5437)

```diff
-           sF.push({
+           as.push({
```

#### 795. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5444` → after: `L5444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5444) · [Before (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5444)

```diff
-         return sF.push({
+         return as.push({
```

#### 796. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5447` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5447) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5447)

```diff
-         }), sF
+         }), as
```

#### 797. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5450-L5451` → after: `L5450-L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5450-L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5450-L5451) · [Before (L5450-L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5450-L5451)

```diff
-         const sF = [];
-         let AF = (0, bF.Qb)(IF);
+         const as = [];
+         let Ys = (0, vs.Wb)(qs);
```

#### 798. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5453) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5453)

```diff
-         const uF = (0, bF.Yb)(AF);
+         const bs = (0, vs.bc)(Ys);
```

#### 799. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5462)

```diff
-         const GF = oF.g[FF].id,
+         const Xs = Fs.i[ss].id,
```

#### 800. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5464` → after: `L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5464) · [Before (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5464)

```diff
-           QF = oF.g[`Maple Ladder${kF}`].id,
+           os = Fs.i[`Maple Ladder${ds}`].id,
```

#### 801. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5467` → after: `L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5467) · [Before (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5467)

```diff
-             rF.some((cF => SF().equals(cF, FF))) || sF.push({
+             zs.some((Ms => ts().equals(Ms, ss))) || as.push({
```

#### 802. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5482` → after: `L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5482) · [Before (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5482)

```diff
-         return sF
+         return as
```

#### 803. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5488-L5489` → after: `L5488-L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5488-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5488-L5489) · [Before (L5488-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5488-L5489)

```diff
-             const sF = [],
-               AF = oF.g[FF].id;
+             const as = [],
+               Ys = Fs.i[ss].id;
```

#### 804. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5491` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5491) · [Before (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5491)

```diff
-               for (let IF = cF[2] - 1; IF <= cF[2] + 1; IF++) sF.push({
+               for (let qs = Ms[2] - 1; qs <= Ms[2] + 1; qs++) as.push({
```

#### 805. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5495` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5495) · [Before (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5495)

```diff
-             return sF
+             return as
```

#### 806. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5510-L5511` → after: `L5510-L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5510-L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5510-L5511) · [Before (L5510-L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5510-L5511)

```diff
-         ...bF.Zc.reduce(((FF, cF) => (FF[`${cF} Popup Tower`] = {
-           block: `${cF} Wool`,
+         ...vs.ed.reduce(((ss, Ms) => (ss[`${Ms} Popup Tower`] = {
+           block: `${Ms} Wool`,
```

#### 807. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5526` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5526) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5526)

```diff
-     var qF = IF(41174);
+     var Is = qs(41237);
```

#### 808. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5529` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5529) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5529)

```diff
-         SF().copy(PF, FF.TB), PF[1] = 0, SF().set(FF.Y_, 0, 0, 0), SF().set(FF.B_, 0, 0, 0), SF().copy(FF.TB, PF)
+         ts().copy(ks, ss.WJ), ks[1] = 0, ts().set(ss.n_, 0, 0, 0), ts().set(ss.k_, 0, 0, 0), ts().copy(ss.WJ, ks)
```

#### 809. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5533` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5533) · [Before (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5533)

```diff
-         const cF = FF.dD.P_(FF.lN);
+         const Ms = ss.pE.j_(ss.iN);
```

#### 810. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5538` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5538) · [Before (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5538)

```diff
-         const IF = FF.dD.P_(FF.lN);
+         const qs = ss.pE.j_(ss.iN);
```

#### 811. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5540` → after: `L5540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5540) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5540)

```diff
-         const KF = null !== (cF = FF.UKF) && void 0 !== cF ? cF : FF.camera.ccF();
+         const Ps = null !== (Ms = ss.vas) && void 0 !== Ms ? Ms : ss.camera.oMs();
```

#### 812. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5546` → after: `L5546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5546) · [Before (L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5546)

```diff
-           getPositions: sF
+           getPositions: as
```

#### 813. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5550-L5554` → after: `L5550-L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5550-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5550-L5554) · [Before (L5550-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5550-L5554)

```diff
-             var sF;
-             const AF = (0, BF.d)(),
-               uF = KF.dD.VV(KF.lN);
-             if (!AF.posSatisfiesModifyConstraints(KF.lN, ...uF)) return !1;
-             const iF = null !== (sF = KF.UKF) && void 0 !== sF ? sF : KF.camera.ccF(),
+             var as;
+             const Ys = (0, is.e)(),
+               bs = Ps.pE.wG(Ps.iN);
+             if (!Ys.posSatisfiesModifyConstraints(Ps.iN, ...bs)) return !1;
+             const gs = null !== (as = Ps.vas) && void 0 !== as ? as : Ps.camera.oMs(),
```

#### 814. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5557` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5557) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5557)

```diff
-             const rF = AF.getItemStat(KF.lN, FF, "bridgeLength"),
+             const zs = Ys.getItemStat(Ps.iN, ss, "bridgeLength"),
```

#### 815. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5563-L5564` → after: `L5563-L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5563-L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5563-L5564) · [Before (L5563-L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5563-L5564)

```diff
-               of GF) AF.IJ(FF[0], FF[1], FF[2], oF.g[cF].id);
-             const kF = AF.psF(KF.lN).getSelectedSlotIndex(),
+               of Xs) Ys.NJ(ss[0], ss[1], ss[2], Fs.i[Ms].id);
+             const ds = Ys.jas(Ps.iN).getSelectedSlotIndex(),
```

#### 816. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5566-L5570` → after: `L5566-L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5566-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5566-L5570) · [Before (L5566-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5566-L5570)

```diff
-             return (0, VF.sendColyMessage)(tF.wh, {
-               Wr: bF,
-               vr: cF,
-               au: iF,
-               Gu: QF
+             return (0, Gs.sendColyMessage)(Zs.$g, {
+               cz: vs,
+               Sz: Ms,
+               cb: gs,
+               Yb: os
```

#### 817. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5573` → after: `L5573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5573) · [Before (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5573)

```diff
-         }(IF, KF, sF), FF
+         }(qs, Ps, as), ss
```

#### 818. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5576-L5585` → after: `L5576-L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5576-L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5576-L5585) · [Before (L5576-L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5576-L5585)

```diff
-     var XF = IF(41168),
-       yF = IF(41202),
-       lF = IF(41161),
-       HF = IF(39926),
-       OF = IF(11408),
-       UF = IF(40680),
-       hF = IF(1359),
-       mF = IF(128),
-       nF = IF(41183);
-     const ZF = atob("cG1tenN1enNybA=="),
+     var Ts = qs(41228),
+       ls = qs(41262),
+       As = qs(41220),
+       fs = qs(39914),
+       Rs = qs(11395),
+       ys = qs(40733),
+       Cs = qs(1426),
+       es = qs(103),
+       hs = qs(41244);
+     const Ns = atob("djlwMmlpNXhxbWc="),
```

#### 819. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5587-L5591` → after: `L5587-L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5587-L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5587-L5591) · [Before (L5587-L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5587-L5591)

```diff
-       NF = (0, oF.k)("Air"),
-       wF = (0, oF.k)("Fat Cactus"),
-       EF = (0, oF.k)("Fat Cactus|Growing"),
-       gF = (0, oF.k)("Dry Fat Cactus"),
-       WF = (0, oF.k)("Obsidian"),
+       Vs = (0, Fs.m)("Air"),
+       ws = (0, Fs.m)("Fat Cactus"),
+       rs = (0, Fs.m)("Fat Cactus|Growing"),
+       ms = (0, Fs.m)("Dry Fat Cactus"),
+       sM = (0, Fs.m)("Obsidian"),
```

#### 820. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5622` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5622) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5622)

```diff
-         blendMode: AF.g.OneOne
+         blendMode: Ys.c.OneOne
```

#### 821. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5625-L5628` → after: `L5625-L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5625-L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5625-L5628) · [Before (L5625-L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5625-L5628)

```diff
-       constructor(FF, cF, IF, KF, sF, AF) {
-         this.heldItemCls = FF, this.hitEId = cF, this.distanceTravelled = IF, this.Zu = KF, this.targetBlock = sF, this.pD = AF, this.Nk = void 0, this.bloxd = void 0, this.inven = void 0, this.selectedSlot = void 0, this.tryPutDownFluid = (FF, cF, IF) => {
-           if (this.bloxd.kS(...FF) === cF && this.bloxd.canUseBucketAtPos(this.Nk.lN, ...FF)) {
-             if (!oF.g[IF].HQ && !this.bloxd.playerCanChangePos(this.Nk.lN, ...FF)) return {
+       constructor(ss, Ms, qs, Ps, as, Ys) {
+         this.heldItemCls = ss, this.hitEId = Ms, this.distanceTravelled = qs, this.Rb = Ps, this.targetBlock = as, this.XE = Ys, this.Wd = void 0, this.bloxd = void 0, this.inven = void 0, this.selectedSlot = void 0, this.tryPutDownFluid = (ss, Ms, qs) => {
+           if (this.bloxd.vG(...ss) === Ms && this.bloxd.canUseBucketAtPos(this.Wd.iN, ...ss)) {
+             if (!Fs.i[qs].Eo && !this.bloxd.playerCanChangePos(this.Wd.iN, ...ss)) return {
```

#### 822. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5632-L5637` → after: `L5632-L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5632-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5632-L5637) · [Before (L5632-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5632-L5637)

```diff
-             (0, BF.d)().IJ(...FF, IF);
-             const cF = this.bloxd.client.inventoryPrediction.predict(this.Nk.mV.creative ? null : qF.b.replace(this.selectedSlot, this.pD.name, "Bucket", {}));
-             return (0, VF.sendColyMessage)(tF.Oi, {
-               hu: FF,
-               Gu: cF
-             }), RF.c.play((0, pF.h)("bucketEmpty"), 1), {
+             (0, is.e)().NJ(...ss, qs);
+             const Ms = this.bloxd.client.inventoryPrediction.predict(this.Wd.eZ.creative ? null : Is.b.replace(this.selectedSlot, this.XE.name, "Bucket", {}));
+             return (0, Gs.sendColyMessage)(Zs.Ai, {
+               lb: ss,
+               Yb: Ms
+             }), Us.d.play((0, Qs.g)("bucketEmpty"), 1), {
```

#### 823. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5646` → after: `L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5646) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5646)

```diff
-         }, this.Nk = (0, BF.h)(), this.bloxd = (0, BF.d)(), this.inven = this.Nk.dD.psF(this.Nk.lN), this.selectedSlot = this.inven.getSelectedSlotIndex()
+         }, this.Wd = (0, is.h)(), this.bloxd = (0, is.e)(), this.inven = this.Wd.pE.jas(this.Wd.iN), this.selectedSlot = this.inven.getSelectedSlotIndex()
```

#### 824. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5674` → after: `L5674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5674) · [Before (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5674)

```diff
-         return this.sendAltAction(tF.og), {
+         return this.sendAltAction(Zs.Uf), {
```

#### 825. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5681-L5683` → after: `L5681-L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5681-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5681-L5683) · [Before (L5681-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5681-L5683)

```diff
-         this.Nk.OKF && (FF = [...this.Nk.OKF], this.Nk.gFF(FF, FF));
-         const cF = (FF ? this.Nk.camera.MFF : 0) + this.bloxd.getBlockReach(this.Nk.lN);
-         return this.Nk.pickBlock(FF, this.Nk.UKF, cF, (FF => 0 !== FF))
+         this.Wd.Yas && (ss = [...this.Wd.Yas], this.Wd.FMs(ss, ss));
+         const Ms = (ss ? this.Wd.camera.kss : 0) + this.bloxd.getBlockReach(this.Wd.iN);
+         return this.Wd.pickBlock(ss, this.Wd.vas, Ms, (ss => 0 !== ss))
```

#### 826. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5686-L5687` → after: `L5686-L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5686-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5686-L5687) · [Before (L5686-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5686-L5687)

```diff
-         if (this.hitEId || !this.pD) return;
-         const FF = yF.p[this.pD.name];
+         if (this.hitEId || !this.XE) return;
+         const ss = ls.r[this.XE.name];
```

#### 827. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5690-L5694` → after: `L5690-L5694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5690-L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5690-L5694) · [Before (L5690-L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5690-L5694)

```diff
-         if (!cF || !(0, yF.n)(FF, cF.McF)) return;
-         const IF = this.bloxd.client.inventoryPrediction.predict(this.Nk.mV.creative ? null : qF.b.replace(this.selectedSlot, this.pD.name, "Air"));
-         return (0, VF.sendColyMessage)(tF.Gi, {
-           xb: cF.position,
-           Gu: IF
+         if (!Ms || !(0, ls.n)(ss, Ms.RMs)) return;
+         const qs = this.bloxd.client.inventoryPrediction.predict(this.Wd.eZ.creative ? null : Is.b.replace(this.selectedSlot, this.XE.name, "Air"));
+         return (0, Gs.sendColyMessage)(Zs.vi, {
+           Uv: Ms.position,
+           Yb: qs
```

#### 828. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5702` → after: `L5702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5702) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5702)

```diff
-         if (this.hitEId || !jF.includes(null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) return;
+         if (this.hitEId || !us.includes(null === (ss = this.XE) || void 0 === ss ? void 0 : ss.name)) return;
```

#### 829. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5706-L5709` → after: `L5706-L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5706-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5706-L5709) · [Before (L5706-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5706-L5709)

```diff
-             const cF = (0, kF.s)(FF);
-             return "source" === (null === cF || void 0 === cF ? void 0 : cF.state) ? cF.kind.family : (0, kF.v)(FF)
-           }(IF.McF),
-           sF = function(FF, cF) {
+             const Ms = (0, ds.r)(ss);
+             return "source" === (null === Ms || void 0 === Ms ? void 0 : Ms.state) ? Ms.kind.family : (0, ds.t)(ss)
+           }(qs.RMs),
+           as = function(ss, Ms) {
```

#### 830. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5712` → after: `L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5712) · [Before (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5712)

```diff
-                 return cF ? (0, kF.p)("placedWater").sourceId : oF.g.Water.id;
+                 return Ms ? (0, ds.l)("placedWater").sourceId : Fs.i.Water.id;
```

#### 831. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5714` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5714) · [Before (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5714)

```diff
-                 return cF ? (0, kF.p)("placedLava").sourceId : oF.g.Lava.id;
+                 return Ms ? (0, ds.l)("placedLava").sourceId : Fs.i.Lava.id;
```

#### 832. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5716` → after: `L5716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5716) · [Before (L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5716)

```diff
-                 return oF.g.Water.id;
+                 return Fs.i.Water.id;
```

#### 833. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5718` → after: `L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5718) · [Before (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5718)

```diff
-                 return oF.g.Lava.id;
+                 return Fs.i.Lava.id;
```

#### 834. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5722-L5726` → after: `L5722-L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5722-L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5722-L5726) · [Before (L5722-L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5722-L5726)

```diff
-           }(this.pD.name, this.bloxd.getClientPredictedOption(this.Nk.lN, "fluidFlow"));
-         if (null !== sF && null === KF && null !== (cF = oF.g[IF.McF]) && void 0 !== cF && cF.canBePlacedOver) return this.tryPutDownFluid(IF.position, IF.McF, sF);
-         if (null !== KF && null !== sF) return "lava" === KF && "water" === (0, kF.l)(sF) ? this.tryPutDownFluid(IF.position, IF.McF, WF) : this.tryPutDownFluid(IF.CB, NF, sF);
-         if (null !== KF || vF.includes(IF.McF)) {
-           if ("Bucket" !== this.pD.name && ("Empty Bottle" !== this.pD.name || "water" !== KF)) return;
+           }(this.XE.name, this.bloxd.getClientPredictedOption(this.Wd.iN, "fluidFlow"));
+         if (null !== as && null === Ps && null !== (Ms = Fs.i[qs.RMs]) && void 0 !== Ms && Ms.canBePlacedOver) return this.tryPutDownFluid(qs.position, qs.RMs, as);
+         if (null !== Ps && null !== as) return "lava" === Ps && "water" === (0, ds.j)(as) ? this.tryPutDownFluid(qs.position, qs.RMs, sM) : this.tryPutDownFluid(qs.tJ, Vs, as);
+         if (null !== Ps || MM.includes(qs.RMs)) {
+           if ("Bucket" !== this.XE.name && ("Empty Bottle" !== this.XE.name || "water" !== Ps)) return;
```

#### 835. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5728-L5730` → after: `L5728-L5730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5728-L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5728-L5730) · [Before (L5728-L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5728-L5730)

```diff
-             cF = (0, bF.Je)("Bucket" === this.pD.name, FF, this.bloxd.playerCanChangePos(this.Nk.lN, ...IF.position), this.bloxd.getClientPredictedOption(this.Nk.lN, "preserveProtectedFluidSources"));
-           if (!cF && !this.bloxd.canUseBucketAtPos(this.Nk.lN, ...IF.position)) return;
-           let sF = IF.McF,
+             Ms = (0, vs.He)("Bucket" === this.XE.name, ss, this.bloxd.playerCanChangePos(this.Wd.iN, ...qs.position), this.bloxd.getClientPredictedOption(this.Wd.iN, "preserveProtectedFluidSources"));
+           if (!Ms && !this.bloxd.canUseBucketAtPos(this.Wd.iN, ...qs.position)) return;
+           let as = qs.RMs,
```

#### 836. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5738-L5739` → after: `L5738-L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5738-L5739) · [Before (L5738-L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5738-L5739)

```diff
-           } = (0, bF.ac)(this.Nk.mV.creative, this.pD.name, iF);
-           if ("Bucket" === this.pD.name && (sF = FF ? cF ? IF.McF : NF : gF, uF = "lava" !== KF ? "Water Bucket" : "Lava Bucket"), rF) {
+           } = (0, vs.fc)(this.Wd.eZ.creative, this.XE.name, gs);
+           if ("Bucket" === this.XE.name && (as = ss ? Ms ? qs.RMs : Vs : ms, bs = "lava" !== Ps ? "Water Bucket" : "Lava Bucket"), zs) {
```

#### 837. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5746-L5753` → after: `L5746-L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5746-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5746-L5753) · [Before (L5746-L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5746-L5753)

```diff
-           sF !== IF.McF && this.bloxd.IJ(...IF.position, sF);
-           const GF = this.bloxd.client.inventoryPrediction.predict(oF ? qF.b.fillContainer(this.selectedSlot, this.pD.name, uF, AF) : null);
-           return (0, VF.sendColyMessage)(tF.cg, {
-             eb: IF.position,
-             Ou: sF,
-             Uu: AF,
-             Gu: GF
-           }), RF.c.play((0, pF.h)("bucketFill"), 1), {
+           as !== qs.RMs && this.bloxd.NJ(...qs.position, as);
+           const Xs = this.bloxd.client.inventoryPrediction.predict(Fs ? Is.b.fillContainer(this.selectedSlot, this.XE.name, bs, Ys) : null);
+           return (0, Gs.sendColyMessage)(Zs.Mf, {
+             Dv: qs.position,
+             Lb: as,
+             Tb: Ys,
+             Yb: Xs
+           }), Us.d.play((0, Qs.g)("bucketFill"), 1), {
```

#### 838. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5758` → after: `L5758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5758) · [Before (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5758)

```diff
-         if (null !== sF) {
+         if (null !== as) {
```

#### 839. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5760` → after: `L5760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5760) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5760)

```diff
-           let FF = null === (AF = this.Nk.fKF) || void 0 === AF ? void 0 : AF.CB,
+           let ss = null === (Ys = this.Wd.yPs) || void 0 === Ys ? void 0 : Ys.tJ,
```

#### 840. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5762` → after: `L5762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5762) · [Before (L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5762)

```diff
-           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (FF = this.Zu, cF = this.targetBlock), FF) return this.tryPutDownFluid(FF, cF, sF)
+           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (ss = this.Rb, Ms = this.targetBlock), ss) return this.tryPutDownFluid(ss, Ms, as)
```

#### 841. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5766-L5770` → after: `L5766-L5770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5766-L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5766-L5770) · [Before (L5766-L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5766-L5770)

```diff
-         if (!this.pD) return;
-         if ("Bowl" !== this.pD.name && (!this.pD.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.pD.name)) return;
-         if (this.targetBlock !== (0, oF.k)("Cranberries_stage2")) return;
-         if (!this.bloxd.playerCanChangePos(this.Nk.lN, ...this.Zu)) return;
-         const FF = (0, oF.k)("Cranberries_stage1");
+         if (!this.XE) return;
+         if ("Bowl" !== this.XE.name && (!this.XE.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.XE.name)) return;
+         if (this.targetBlock !== (0, Fs.m)("Cranberries_stage2")) return;
+         if (!this.bloxd.playerCanChangePos(this.Wd.iN, ...this.Rb)) return;
+         const ss = (0, Fs.m)("Cranberries_stage1");
```

#### 842. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5772-L5780` → after: `L5772-L5780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5772-L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5772-L5780) · [Before (L5772-L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5772-L5780)

```diff
-         if ("Bowl" === this.pD.name && this.pD.amount > 1 && (cF = this.inven.getFreeInventoryPosition(), null === cF)) return;
-         this.bloxd.IJ(...this.Zu, FF);
-         const IF = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.pD.name) + 1),
-           KF = this.bloxd.client.inventoryPrediction.predict(qF.b.fillContainer(this.selectedSlot, this.pD.name, IF, cF));
-         return (0, VF.sendColyMessage)(tF.Hh, {
-           Hu: this.Zu,
-           Ou: FF,
-           Uu: cF,
-           Gu: KF
+         if ("Bowl" === this.XE.name && this.XE.amount > 1 && (Ms = this.inven.getFreeInventoryPosition(), null === Ms)) return;
+         this.bloxd.NJ(...this.Rb, ss);
+         const qs = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.XE.name) + 1),
+           Ps = this.bloxd.client.inventoryPrediction.predict(Is.b.fillContainer(this.selectedSlot, this.XE.name, qs, Ms));
+         return (0, Gs.sendColyMessage)(Zs.mh, {
+           xb: this.Rb,
+           Lb: ss,
+           Tb: Ms,
+           Yb: Ps
```

#### 843. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5789-L5790` → after: `L5789-L5790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5789-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5789-L5790) · [Before (L5789-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5789-L5790)

```diff
-         const IF = null === (FF = this.Nk.dD.ysF(this.hitEId)) || void 0 === FF ? void 0 : FF.lifeformType,
-           KF = (0, zF.r)(null === (cF = this.pD) || void 0 === cF ? void 0 : cF.name, IF, this.distanceTravelled);
+         const qs = null === (ss = this.Wd.pE.XYs(this.hitEId)) || void 0 === ss ? void 0 : ss.lifeformType,
+           Ps = (0, Os.A)(null === (Ms = this.XE) || void 0 === Ms ? void 0 : Ms.name, qs, this.distanceTravelled);
```

#### 844. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5793` → after: `L5793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5793) · [Before (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5793)

```diff
-           if (this.pD.amount > 1 && (FF = this.inven.getFreeInventoryPosition(), null === FF)) return {
+           if (this.XE.amount > 1 && (ss = this.inven.getFreeInventoryPosition(), null === ss)) return {
```

#### 845. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5798-L5801` → after: `L5798-L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5798-L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5798-L5801) · [Before (L5798-L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5798-L5801)

```diff
-           return (0, VF.sendColyMessage)(tF.Fh, {
-             ju: this.hitEId,
-             Uu: FF,
-             Gu: cF
+           return (0, Gs.sendColyMessage)(Zs.jh, {
+             yb: this.hitEId,
+             Tb: ss,
+             Yb: Ms
```

#### 846. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5807-L5810` → after: `L5807-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5807-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5807-L5810) · [Before (L5807-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5807-L5810)

```diff
-         return "Shear" === KF ? ((0, VF.sendColyMessage)(tF.Fh, {
-           ju: this.hitEId,
-           Uu: null,
-           Gu: this.bloxd.client.inventoryPrediction.predict(null)
+         return "Shear" === Ps ? ((0, Gs.sendColyMessage)(Zs.jh, {
+           yb: this.hitEId,
+           Tb: null,
+           Yb: this.bloxd.client.inventoryPrediction.predict(null)
```

#### 847. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5819-L5822` → after: `L5819-L5822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5819-L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5819-L5822) · [Before (L5819-L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5819-L5822)

```diff
-         const IF = null === (FF = this.Nk.dD.ysF(this.hitEId)) || void 0 === FF ? void 0 : FF.lifeformType;
-         if (!iF.i.includes(IF)) return;
-         this.sendAltAction(tF.kg), this.sendAltAction(tF.og);
-         const KF = (0, zF.f)(IF, null === (cF = this.pD) || void 0 === cF ? void 0 : cF.name);
+         const qs = null === (ss = this.Wd.pE.XYs(this.hitEId)) || void 0 === ss ? void 0 : ss.lifeformType;
+         if (!gs.p.includes(qs)) return;
+         this.sendAltAction(Zs.Tf), this.sendAltAction(Zs.Uf);
+         const Ps = (0, Os.j)(qs, null === (Ms = this.XE) || void 0 === Ms ? void 0 : Ms.name);
```

#### 848. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5830` → after: `L5830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5830) · [Before (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5830)

```diff
-         if ("Name Tag" === (null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) {
+         if ("Name Tag" === (null === (ss = this.XE) || void 0 === ss ? void 0 : ss.name)) {
```

#### 849. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5833-L5834` → after: `L5833-L5834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5833-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5833-L5834) · [Before (L5833-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5833-L5834)

```diff
-             const FF = null === (IF = this.Nk.dD.ysF(this.hitEId)) || void 0 === IF ? void 0 : IF.lifeformType;
-             if (iF.i.includes(FF)) return
+             const ss = null === (qs = this.Wd.pE.XYs(this.hitEId)) || void 0 === qs ? void 0 : qs.lifeformType;
+             if (gs.p.includes(ss)) return
```

#### 850. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5836` → after: `L5836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5836) · [Before (L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5836)

```diff
-           return fF.k.YG("EditNameTag", null !== (cF = this.pD.attributes.customAttributes.text) && void 0 !== cF ? cF : ""), {
+           return Ws.l.ez("EditNameTag", null !== (Ms = this.XE.attributes.customAttributes.text) && void 0 !== Ms ? Ms : ""), {
```

#### 851. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5844-L5847` → after: `L5844-L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5844-L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5844-L5847) · [Before (L5844-L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5844-L5847)

```diff
-         if ("Book" === (null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) return fF.k.YG("EditBook", {
-           pages: (0, sF.P)(this.pD.attributes.customAttributes.pages),
-           title: null !== (cF = this.pD.attributes.customDisplayName) && void 0 !== cF ? cF : "Title",
-           isPublished: !!this.pD.attributes.customDescription
+         if ("Book" === (null === (ss = this.XE) || void 0 === ss ? void 0 : ss.name)) return Ws.l.ez("EditBook", {
+           pages: (0, as.P)(this.XE.attributes.customAttributes.pages),
+           title: null !== (Ms = this.XE.attributes.customDisplayName) && void 0 !== Ms ? Ms : "Title",
+           isPublished: !!this.XE.attributes.customDescription
```

#### 852. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5855` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5855) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5855)

```diff
-         const cF = (0, bF.Mb)(null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name);
+         const Ms = (0, vs.Tb)(null === (ss = this.XE) || void 0 === ss ? void 0 : ss.name);
```

#### 853. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5857-L5859` → after: `L5857-L5859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5857-L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5857-L5859) · [Before (L5857-L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5857-L5859)

```diff
-         const IF = (0, bF.Lb)(cF),
-           KF = this.Nk.dD.fsF(this.Nk.lN);
-         return nF.b.swapPosClient(KF, IF, this.selectedSlot), {
+         const qs = (0, vs.Pb)(Ms),
+           Ps = this.Wd.pE.mas(this.Wd.iN);
+         return hs.e.swapPosClient(Ps, qs, this.selectedSlot), {
```

#### 854. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5868-L5870` → after: `L5868-L5870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5868-L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5868-L5870) · [Before (L5868-L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5868-L5870)

```diff
-           KF = this.bloxd.getItemStat(this.Nk.lN, null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name, "harvests");
-         if (this.bloxd.playerCanChangePos(this.Nk.lN, ...this.Zu)) {
-           if ("wood" === KF && bF.we.includes(IF)) return this.sendAltAction(tF.hg), (0, BF.d)().IJ(...this.Zu, (0, oF.k)(`Barkless ${IF}`)), {
+           Ps = this.bloxd.getItemStat(this.Wd.iN, null === (ss = this.XE) || void 0 === ss ? void 0 : ss.name, "harvests");
+         if (this.bloxd.playerCanChangePos(this.Wd.iN, ...this.Rb)) {
+           if ("wood" === Ps && vs.qe.includes(qs)) return this.sendAltAction(Zs.Sf), (0, is.e)().NJ(...this.Rb, (0, Fs.m)(`Barkless ${qs}`)), {
```

#### 855. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5874-L5876` → after: `L5874-L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5874-L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5874-L5876) · [Before (L5874-L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5874-L5876)

```diff
-           if ("Shears" === (null === (cF = this.pD) || void 0 === cF ? void 0 : cF.name)) {
-             const FF = bF.He.get(IF);
-             if (void 0 !== FF) return this.sendAltAction(tF.hg), (0, BF.d)().IJ(...this.Zu, (0, oF.k)(FF)), {
+           if ("Shears" === (null === (Ms = this.XE) || void 0 === Ms ? void 0 : Ms.name)) {
+             const ss = vs.Fe.get(qs);
+             if (void 0 !== ss) return this.sendAltAction(Zs.Sf), (0, is.e)().NJ(...this.Rb, (0, Fs.m)(ss)), {
```

#### 856. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5881` → after: `L5881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5881) · [Before (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5881)

```diff
-           return "cuttable" === KF && bF.Jc.includes((0, oF.f)(this.targetBlock)) ? (this.sendAltAction(tF.hg), (0, BF.d)().IJ(...this.Zu, (0, oF.k)("Tilled Soil")), {
+           return "cuttable" === Ps && vs.Pc.includes((0, Fs.g)(this.targetBlock)) ? (this.sendAltAction(Zs.Sf), (0, is.e)().NJ(...this.Rb, (0, Fs.m)("Tilled Soil")), {
```

#### 857. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5889-L5890` → after: `L5889-L5890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5889-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5889-L5890) · [Before (L5889-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5889-L5890)

```diff
-         if (!aF.includes(null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) return;
-         return (null === (cF = null === (IF = dF[this.pD.name]) || void 0 === IF ? void 0 : IF.call(dF, this.Nk)) || void 0 === cF || cF) && this.sendConsumableAltAction(this.Nk.mV.creative ? null : qF.b.remove(this.selectedSlot, 1, this.pD.name)), {
+         if (!ns.includes(null === (ss = this.XE) || void 0 === ss ? void 0 : ss.name)) return;
+         return (null === (Ms = null === (qs = Ls[this.XE.name]) || void 0 === qs ? void 0 : qs.call(Ls, this.Wd)) || void 0 === Ms || Ms) && this.sendConsumableAltAction(this.Wd.eZ.creative ? null : Is.b.remove(this.selectedSlot, 1, this.XE.name)), {
```

#### 858. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5898-L5899` → after: `L5898-L5899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5898-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5898-L5899) · [Before (L5898-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5898-L5899)

```diff
-         const cF = null === (FF = this.Nk.dD.YsF(this.hitEId)) || void 0 === FF ? void 0 : FF.mesh;
-         return (void 0 !== (null === cF || void 0 === cF ? void 0 : cF.name) && yF.z.some((FF => cF.name.includes(FF))) || this.isThinVehicle(this.hitEId)) && this.distanceTravelled < 3 ? (this.sendAltAction(tF.kg), {
+         const Ms = null === (ss = this.Wd.pE.Ras(this.hitEId)) || void 0 === ss ? void 0 : ss.mesh;
+         return (void 0 !== (null === Ms || void 0 === Ms ? void 0 : Ms.name) && ls.B.some((ss => Ms.name.includes(ss))) || this.isThinVehicle(this.hitEId)) && this.distanceTravelled < 3 ? (this.sendAltAction(Zs.Tf), {
```

#### 859. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5906-L5909` → after: `L5906-L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5906-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5906-L5909) · [Before (L5906-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5906-L5909)

```diff
-         if ("number" !== typeof(null === (cF = this.Nk.dD.YsF(FF)) || void 0 === cF ? void 0 : cF.Xw)) return !1;
-         const IF = (0, BF.d)().client.getColyseusEntity(FF),
-           KF = "BloxdBlock" === (null === IF || void 0 === IF ? void 0 : IF.meshKind) ? (0, AF.i)(IF) : null;
-         return "BloxdBlock" === (null === KF || void 0 === KF ? void 0 : KF.type) && yF.z.includes(KF.opts.blockName)
+         if ("number" !== typeof(null === (Ms = this.Wd.pE.Ras(ss)) || void 0 === Ms ? void 0 : Ms.mN)) return !1;
+         const qs = (0, is.e)().client.getColyseusEntity(ss),
+           Ps = "BloxdBlock" === (null === qs || void 0 === qs ? void 0 : qs.meshKind) ? (0, Ys.e)(qs) : null;
+         return "BloxdBlock" === (null === Ps || void 0 === Ps ? void 0 : Ps.type) && ls.B.includes(Ps.opts.blockName)
```

#### 860. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5912` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5912) · [Before (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5912)

```diff
-         if ((0, YF.g)(this.hitEId)) return this.sendAltAction(tF.og), {
+         if ((0, Bs.d)(this.hitEId)) return this.sendAltAction(Zs.Uf), {
```

#### 861. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5921-L5924` → after: `L5921-L5924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5921-L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5921-L5924) · [Before (L5921-L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5921-L5924)

```diff
-         const cF = this.Nk.dD.P_(this.Nk.lN),
-           IF = this.Nk.dD.csF(this.Nk.lN);
-         if ((0, zF.d)(IF, null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name)) {
-           if ((0, zF.c)(IF) > 0) return {
+         const Ms = this.Wd.pE.j_(this.Wd.iN),
+           qs = this.Wd.pE.Zas(this.Wd.iN);
+         if ((0, Os.h)(qs, null === (ss = this.XE) || void 0 === ss ? void 0 : ss.name)) {
+           if ((0, Os.f)(qs) > 0) return {
```

#### 862. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5928` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5928) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5928)

```diff
-           const FF = (0, XF.h)(this.inven);
+           const ss = (0, Ts.i)(this.inven);
```

#### 863. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5931-L5933` → after: `L5931-L5933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5931-L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5931-L5933) · [Before (L5931-L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5931-L5933)

```diff
-             const sF = this.bloxd.client.inventoryPrediction.predict(this.bloxd.getClientPredictedOption(this.Nk.lN, "creative") ? null : qF.b.remove(FF, 1, this.inven.getItemAtIdx(FF).name)),
-               AF = null !== (KF = this.Nk.UKF) && void 0 !== KF ? KF : this.Nk.camera.ccF();
-             this.bloxd.useGliderFuel(this.Nk.lN, AF, bF.e.getFirecrackerBoostMultiplier(this.pD)), this.bloxd.startGliderFuelCooldown(this.Nk.lN, IF, bF.e.getFirecrackerCooldownMultiplier(this.pD));
+             const as = this.bloxd.client.inventoryPrediction.predict(this.bloxd.getClientPredictedOption(this.Wd.iN, "creative") ? null : Is.b.remove(ss, 1, this.inven.getItemAtIdx(ss).name)),
+               Ys = null !== (Ps = this.Wd.vas) && void 0 !== Ps ? Ps : this.Wd.camera.oMs();
+             this.bloxd.useGliderFuel(this.Wd.iN, Ys, vs.g.getFirecrackerBoostMultiplier(this.XE)), this.bloxd.startGliderFuelCooldown(this.Wd.iN, qs, vs.g.getFirecrackerCooldownMultiplier(this.XE));
```

#### 864. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5935-L5940` → after: `L5935-L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5935-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5935-L5940) · [Before (L5935-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5935-L5940)

```diff
-               iF = this.bloxd.getLifeformEyePos(this.Nk.lN, !0);
-             iF[1] += 2, SF().pk(uF, iF, AF, 6), (0, VF.sendColyMessage)(tF.rk, {
-               Qi: uF,
-               Yi: FF,
-               au: AF,
-               Gu: sF
+               gs = this.bloxd.getLifeformEyePos(this.Wd.iN, !0);
+             gs[1] += 2, ts().mo(bs, gs, Ys, 6), (0, Gs.sendColyMessage)(Zs.ck, {
+               vg: bs,
+               Fg: ss,
+               cb: Ys,
+               Yb: as
```

#### 865. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5942` → after: `L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5942) · [Before (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5942)

```diff
-             const oF = 8 * SF().len(cF.TB);
+             const Fs = 8 * ts().len(Ms.WJ);
```

#### 866. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5946` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5946) · [Before (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5946)

```diff
-             this.bloxd.client.meshCreator.newSingleBurstParticleSystem(Fc), RF.c.play((0, pF.h)("bow"), 1).rate(.6 + .2 * Math.random())
+             this.bloxd.client.meshCreator.newSingleBurstParticleSystem(qM), Us.d.play((0, Qs.g)("bow"), 1).rate(.6 + .2 * Math.random())
```

#### 867. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5958-L5961` → after: `L5958-L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5958-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5958-L5961) · [Before (L5958-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5958-L5961)

```diff
-           IF = this.bloxd.playerCanChangePos(this.Nk.lN, ...this.Zu);
-         var sF;
-         if ("Board" === cF && IF && !QF.singleLineBoardActions.has(null === (sF = this.bloxd.blockDataOwner.getBlockData(...this.Zu)) || void 0 === sF ? void 0 : sF.persisted.shared.text.split("\n")[0].toLowerCase())) return fF.k.YG("EditBoard", {
-           pos: this.Zu
+           qs = this.bloxd.playerCanChangePos(this.Wd.iN, ...this.Rb);
+         var as;
+         if ("Board" === Ms && qs && !os.singleLineBoardActions.has(null === (as = this.bloxd.blockDataOwner.getBlockData(...this.Rb)) || void 0 === as ? void 0 : as.persisted.shared.text.split("\n")[0].toLowerCase())) return Ws.l.ez("EditBoard", {
+           pos: this.Rb
```

#### 868. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5967-L5968` → after: `L5967-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5967-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5967-L5968) · [Before (L5967-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5967-L5968)

```diff
-         if ((0, rF.g)(this.targetBlock) && IF && !GF.f.includes(null === (FF = this.pD) || void 0 === FF ? void 0 : FF.name) && !this.Nk.dD.tsF(this.Nk.lN).crouching) return fF.k.YG("EditBoard", {
-           pos: this.Zu
+         if ((0, zs.g)(this.targetBlock) && qs && !Xs.j.includes(null === (ss = this.XE) || void 0 === ss ? void 0 : ss.name) && !this.Wd.pE.Vas(this.Wd.iN).crouching) return Ws.l.ez("EditBoard", {
+           pos: this.Rb
```

#### 869. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5975-L5977` → after: `L5975-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5975-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5975-L5977) · [Before (L5975-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5975-L5977)

```diff
-           const FF = this.Nk.mV.canEditCode && IF;
-           return FF || this.Nk.dD.tsF(this.Nk.lN).crouching ? (fF.k.YG("EditCodeBlock", {
-             pos: this.Zu,
+           const ss = this.Wd.eZ.canEditCode && qs;
+           return ss || this.Wd.pE.Vas(this.Wd.iN).crouching ? (Ws.l.ez("EditCodeBlock", {
+             pos: this.Rb,
```

#### 870. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5989-L5990` → after: `L5989-L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5989-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5989-L5990) · [Before (L5989-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5989-L5990)

```diff
-         if ("Custom Lobby Block" === cF && IF) return fF.k.YG("EditCustomLobbyBlock", {
-           pos: this.Zu
+         if ("Custom Lobby Block" === Ms && qs) return Ws.l.ez("EditCustomLobbyBlock", {
+           pos: this.Rb
```

#### 871. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L5996-L5997` → after: `L5996-L5997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L5996-L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L5996-L5997) · [Before (L5996-L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L5996-L5997)

```diff
-         if ((0, zF.w)(cF, IF)) return fF.k.YG("OpenIronChest", {
-           pos: this.Zu
+         if ((0, Os.G)(Ms, qs)) return Ws.l.ez("OpenIronChest", {
+           pos: this.Rb
```

#### 872. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6003-L6006` → after: `L6003-L6006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6003-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6003-L6006) · [Before (L6003-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6003-L6006)

```diff
-         const AF = (0, lF.e)(cF);
-         if (AF) return this.Nk.mV.canCraft ? (fF.k.YG("toggleMenu", `inventory|${AF.name}`), "Enchanting Table" === AF.name && fF.k.YG("enchantingTable", {
-           Ur: this.targetBlock,
-           position: this.Zu
+         const Ys = (0, As.f)(Ms);
+         if (Ys) return this.Wd.eZ.canCraft ? (Ws.l.ez("toggleMenu", `inventory|${Ys.name}`), "Enchanting Table" === Ys.name && Ws.l.ez("enchantingTable", {
+           Jz: this.targetBlock,
+           position: this.Rb
```

#### 873. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6015` → after: `L6015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6015) · [Before (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6015)

```diff
-         if ((0, zF.g)(cF)) return this.sendAltAction(tF.Xf), {
+         if ((0, Os.n)(Ms)) return this.sendAltAction(Zs.Ef), {
```

#### 874. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6020` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6020) · [Before (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6020)

```diff
-         if (HF.b.beds.includes(cF)) return this.sendAltAction(tF.og), {
+         if (fs.e.beds.includes(Ms)) return this.sendAltAction(Zs.Uf), {
```

#### 875. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6025` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6025) · [Before (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6025)

```diff
-         if (("Vending Machine" === cF || "_Vending Machine Top" === cF) && this.bloxd.getItemStat(this.Nk.lN, this.targetBlock, "altActionable")) return this.sendAltAction(tF.og), {
+         if (("Vending Machine" === Ms || "_Vending Machine Top" === Ms) && this.bloxd.getItemStat(this.Wd.iN, this.targetBlock, "altActionable")) return this.sendAltAction(Zs.Uf), {
```

#### 876. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6030` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6030) · [Before (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6030)

```diff
-         if ((0, OF.f)(cF) && this.bloxd.getItemStat(this.Nk.lN, this.targetBlock, "altActionable")) return this.sendAltAction(tF.og), {
+         if ((0, Rs.c)(Ms) && this.bloxd.getItemStat(this.Wd.iN, this.targetBlock, "altActionable")) return this.sendAltAction(Zs.Uf), {
```

#### 877. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6035` → after: `L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6035) · [Before (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6035)

```diff
-         if ((0, oF.r)((0, oF.f)(this.targetBlock))) {
+         if ((0, Fs.r)((0, Fs.g)(this.targetBlock))) {
```

#### 878. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6038-L6039` → after: `L6038-L6039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6038-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6038-L6039) · [Before (L6038-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6038-L6039)

```diff
-           } = (0, BF.d)().swapDoorTypeOpenClosed(this.Nk.lN, ...this.Zu, this.targetBlock);
-           return FF || console.error("swapDoorTypeOpenClosed did not succeed but should always succeed on client"), this.sendAltAction(tF.bg), {
+           } = (0, is.e)().swapDoorTypeOpenClosed(this.Wd.iN, ...this.Rb, this.targetBlock);
+           return ss || console.error("swapDoorTypeOpenClosed did not succeed but should always succeed on client"), this.sendAltAction(Zs.Jf), {
```

#### 879. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6048-L6049` → after: `L6048-L6049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6048-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6048-L6049) · [Before (L6048-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6048-L6049)

```diff
-           if (null !== FF && FF < KF.g.bookshelfBookCount && "Book" === (null === (uF = this.pD) || void 0 === uF ? void 0 : uF.name)) {
-             this.Nk.dD.psF(this.Nk.lN).setItemSlot(this.selectedSlot, "Air", null)
+           if (null !== ss && ss < Ps.f.bookshelfBookCount && "Book" === (null === (bs = this.XE) || void 0 === bs ? void 0 : bs.name)) {
+             this.Wd.pE.jas(this.Wd.iN).setItemSlot(this.selectedSlot, "Air", null)
```

#### 880. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6051` → after: `L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6051) · [Before (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6051)

```diff
-           return this.sendAltAction(tF.Vf), {
+           return this.sendAltAction(Zs.Cf), {
```

#### 881. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6058-L6060` → after: `L6058-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6058-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6058-L6060) · [Before (L6058-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6058-L6060)

```diff
-           const FF = null === (iF = this.bloxd.blockDataOwner.getBlockData(...this.Zu)) || void 0 === iF || null === (bF = iF.persisted) || void 0 === bF ? void 0 : bF.mail;
-           if (void 0 !== FF && FF < KF.g.mailboxBookCount && "Book" === (null === (kF = this.pD) || void 0 === kF ? void 0 : kF.name)) {
-             this.Nk.dD.psF(this.Nk.lN).setItemSlot(this.selectedSlot, "Air", null)
+           const ss = null === (gs = this.bloxd.blockDataOwner.getBlockData(...this.Rb)) || void 0 === gs || null === (vs = gs.persisted) || void 0 === vs ? void 0 : vs.mail;
+           if (void 0 !== ss && ss < Ps.f.mailboxBookCount && "Book" === (null === (ds = this.XE) || void 0 === ds ? void 0 : ds.name)) {
+             this.Wd.pE.jas(this.Wd.iN).setItemSlot(this.selectedSlot, "Air", null)
```

#### 882. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6062` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6062) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6062)

```diff
-           return this.sendAltAction(tF.Vf), {
+           return this.sendAltAction(Zs.Cf), {
```

#### 883. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6071` → after: `L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6071) · [Before (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6071)

```diff
-         return "Cranberries_stage2" === FF ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Cranberries_stage1")), this.sendAltAction(tF.dg), {
+         return "Cranberries_stage2" === ss ? (this.bloxd.NJ(...this.Rb, (0, Fs.m)("Cranberries_stage1")), this.sendAltAction(Zs.Of), {
```

#### 884. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6074` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6074) · [Before (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6074)

```diff
-         }) : "Cotton_stage3" === FF ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Cotton_stage2")), this.sendAltAction(tF.dg), {
+         }) : "Cotton_stage3" === ss ? (this.bloxd.NJ(...this.Rb, (0, Fs.m)("Cotton_stage2")), this.sendAltAction(Zs.Of), {
```

#### 885. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6077` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6077) · [Before (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6077)

```diff
-         }) : this.targetBlock === (0, oF.k)("Chili Pepper Plant|FreshlyGrown") ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Chili Pepper Plant_stage2")), this.sendAltAction(tF.dg), {
+         }) : this.targetBlock === (0, Fs.m)("Chili Pepper Plant|FreshlyGrown") ? (this.bloxd.NJ(...this.Rb, (0, Fs.m)("Chili Pepper Plant_stage2")), this.sendAltAction(Zs.Of), {
```

#### 886. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6080` → after: `L6080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6080) · [Before (L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6080)

```diff
-         }) : this.targetBlock === (0, oF.k)("Chili Pepper Plant|Lava|FreshlyGrown") ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Chili Pepper Plant_stage2|Lava")), this.sendAltAction(tF.dg), {
+         }) : this.targetBlock === (0, Fs.m)("Chili Pepper Plant|Lava|FreshlyGrown") ? (this.bloxd.NJ(...this.Rb, (0, Fs.m)("Chili Pepper Plant_stage2|Lava")), this.sendAltAction(Zs.Of), {
```

#### 887. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6083` → after: `L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6083) · [Before (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6083)

```diff
-         }) : this.targetBlock === (0, oF.k)("Corn Plant|FreshlyGrown") ? (this.bloxd.IJ(...this.Zu, (0, oF.k)("Corn Plant_stage3")), this.sendAltAction(tF.dg), {
+         }) : this.targetBlock === (0, Fs.m)("Corn Plant|FreshlyGrown") ? (this.bloxd.NJ(...this.Rb, (0, Fs.m)("Corn Plant_stage3")), this.sendAltAction(Zs.Of), {
```

#### 888. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6090` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6090) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6090)

```diff
-         if (this.pD) return uF.k.includes(this.pD.name) ? (this.sendConsumableAltAction(null), {
+         if (this.XE) return bs.i.includes(this.XE.name) ? (this.sendConsumableAltAction(null), {
```

#### 889. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6093` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6093) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6093)

```diff
-         }) : null !== (FF = this.pD) && void 0 !== FF && FF.name.includes("Crossbow Charged") ? (this.sendConsumableAltAction(qF.b.replace(this.selectedSlot, this.pD.name, this.pD.name.split(" Charged")[0])), {
+         }) : null !== (ss = this.XE) && void 0 !== ss && ss.name.includes("Crossbow Charged") ? (this.sendConsumableAltAction(Is.b.replace(this.selectedSlot, this.XE.name, this.XE.name.split(" Charged")[0])), {
```

#### 890. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6099-L6100` → after: `L6099-L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6099-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6099-L6100) · [Before (L6099-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6099-L6100)

```diff
-         if (!this.pD) return;
-         const FF = (0, yF.e)(this.pD.name);
+         if (!this.XE) return;
+         const ss = (0, ls.e)(this.XE.name);
```

#### 891. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6103` → after: `L6103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6103) · [Before (L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6103)

```diff
-           return this.Nk.dD.csF(this.Nk.lN).physicsState.type !== FF.physicsState.type && (this.bloxd.useConsumableVehicle(this.pD.name), cF = qF.b.remove(this.selectedSlot, 1, this.pD.name)), this.sendConsumableAltAction(cF), {
+           return this.Wd.pE.Zas(this.Wd.iN).physicsState.type !== ss.physicsState.type && (this.bloxd.useConsumableVehicle(this.XE.name), Ms = Is.b.remove(this.selectedSlot, 1, this.XE.name)), this.sendConsumableAltAction(Ms), {
```

#### 892. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6110)

```diff
-         if (this.targetBlock) return (0, BF.d)().getItemStat(this.Nk.lN, this.targetBlock, "altActionable") ? (this.sendAltAction(tF.og), {
+         if (this.targetBlock) return (0, is.e)().getItemStat(this.Wd.iN, this.targetBlock, "altActionable") ? (this.sendAltAction(Zs.Uf), {
```

#### 893. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6117` → after: `L6117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6117) · [Before (L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6117)

```diff
-         (0, VF.sendColyMessage)(tF.$f, {
+         (0, Gs.sendColyMessage)(Zs.Gf, {
```

#### 894. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6119` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6119) · [Before (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6119)

```diff
-           Gu: cF
+           Yb: Ms
```

#### 895. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6123` → after: `L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6123) · [Before (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6123)

```diff
-         (0, VF.sendColyMessage)(FF, this.altActionPayload()), FF === tF.og && this.triggerClientsideGameCallback()
+         (0, Gs.sendColyMessage)(ss, this.altActionPayload()), ss === Zs.Uf && this.triggerClientsideGameCallback()
```

#### 896. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6126` → after: `L6126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6126) · [Before (L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6126)

```diff
-         var FF, cF, IF, KF, sF;
+         var ss, Ms, qs, Ps, as;
```

#### 897. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6128` → after: `L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6128) · [Before (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6128)

```diff
-           uF = null !== (FF = null !== (cF = null !== (IF = null !== UF.q && void 0 !== UF.q ? UF.q : hF.b) && void 0 !== IF ? IF : AF) && void 0 !== cF ? cF : mF.currentUrl.c) && void 0 !== FF ? FF : "0";
+           bs = null !== (ss = null !== (Ms = null !== (qs = null !== ys.q && void 0 !== ys.q ? ys.q : Cs.b) && void 0 !== qs ? qs : Ys) && void 0 !== Ms ? Ms : es.currentUrl.c) && void 0 !== ss ? ss : "0";
```

#### 898. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6130-L6134` → after: `L6130-L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6130-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6130-L6134) · [Before (L6130-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6130-L6134)

```diff
-           Zu: null !== (KF = this.Zu) && void 0 !== KF ? KF : null,
-           ju: this.hitEId,
-           au: null !== (sF = this.Nk.UKF) && void 0 !== sF ? sF : this.Nk.camera.ccF(),
-           wu: Ic(this.bloxd, this.pD),
-           Eu: uF
+           Rb: null !== (Ps = this.Rb) && void 0 !== Ps ? Ps : null,
+           yb: this.hitEId,
+           cb: null !== (as = this.Wd.vas) && void 0 !== as ? as : this.Wd.camera.oMs(),
+           Cb: aM(this.bloxd, this.XE),
+           eb: bs
```

#### 899. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6139` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6139) · [Before (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6139)

```diff
-         this.bloxd.client.triggerGameCallback("onPlayerAltAction", this.Nk.lN, null === (FF = this.Zu) || void 0 === FF ? void 0 : FF[0], null === (cF = this.Zu) || void 0 === cF ? void 0 : cF[1], null === (IF = this.Zu) || void 0 === IF ? void 0 : IF[2], this.targetBlock ? (0, o … [truncated]
+         this.bloxd.client.triggerGameCallback("onPlayerAltAction", this.Wd.iN, null === (ss = this.Rb) || void 0 === ss ? void 0 : ss[0], null === (Ms = this.Rb) || void 0 === Ms ? void 0 : Ms[1], null === (qs = this.Rb) || void 0 === qs ? void 0 : qs[2], this.targetBlock ? (0, F … [truncated]
```

#### 900. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6143` → after: `L6143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6143) · [Before (L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6143)

```diff
-     const Kc = ["length", 0, "a", 3, 1, 6, 5, 2, "b", 4, null, 232, 52, 154, void 0, !1, 210, !0, 237, 64, 98, "c"];
+     const YM = ["length", 0, null, 2, 1, 240, 3, "g", 6, 111, "d", "h", 66, "a", 8, 16, 87, "c", "ICvpXB", 512, "012345", 4, 59, 15, "f", "b", 5, 1023, 63, 128, 12, 184, 255, 100, 235, 32, 134, 24, 7, 18, 10, 19, 64, 162, 55, 65535, 112, 157, !1];
```

#### 901. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6149-L6162` → after: `L6149-L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6149-L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6149-L6156) · [Before (L6149-L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6149-L6162)

```diff
-     }((...FF) => {
-       FF[Kc[0]] = Kc[1], "CDhn8rT" in sc && function(...FF) {
-         Ac(FF[Kc[0]] = Kc[1], FF[Kc[2]] = function(...cF) {
-           return Ac(cF[Kc[0]] = Kc[7], cF[Kc[2]] = [], cF[Kc[3]] = cF[Kc[1]].length, cF[Kc[1]].sort(((FF, cF) => FF - cF)), FF[Kc[4]](cF[Kc[2]], [], Kc[1], cF[Kc[3]], cF[Kc[1]], cF[Kc[4]])), cF[Kc[2]]
-         }, FF[Kc[4]] = function(...cF) {
-           if (Ac(cF[Kc[0]] = Kc[5], cF[Kc[5]] = Kc[10]), !(cF[Kc[6]] < Kc[1])) {
-             if (cF[Kc[6]] === Kc[1]) return cF[Kc[1]].push(cF[Kc[4]]);
-             for (cF[Kc[8]] = cF[Kc[7]]; cF[Kc[8]] < cF[Kc[3]] && !(cF[Kc[9]][cF[Kc[8]]] > cF[Kc[6]]); cF[Kc[8]]++) cF[Kc[8]] > cF[Kc[7]] && cF[Kc[9]][cF[Kc[8]]] === cF[Kc[9]][cF[Kc[8]] - Kc[4]] || Ac(cF[Kc[5]] = Array.from(cF[Kc[4]]), cF[Kc[5]].push(cF[Kc[9]][cF[Kc[8]]]), FF[Kc[4 … [truncated]
-           }
-         }, console.log(FF[Kc[2]]))
-       }(), Ac(FF[Kc[2]] = Kc[1], Ic = (...cF) => {
-         if (Ac(cF[Kc[0]] = Kc[7], cF[Kc[7]] = cF[Kc[1]].getItemId(cF[Kc[4]] === Kc[10] || cF[Kc[4]] === void Kc[1] ? void Kc[1] : cF[Kc[4]].name), cF[Kc[7]] = cF[Kc[7]] << Kc[3]), (Kc[1], VF.isInitSendColyMessage)(VF.sendColyMessage))
-           if (MF.d) cF[Kc[7]] = cF[Kc[7]] | Kc[9];
-           else {
+     }(() => {
+       "sUccKN" in bM && function(...ss) {
+         ss[YM[0]] = YM[1]
+       }();
+       let ss = YM[1];
+       aM = (...Ms) => {
+         if (gM(Ms[YM[0]] = YM[3], Ms[-YM[5]] = Ms[YM[1]].getItemId(Ms[YM[4]] === YM[2] || void 0 === Ms[YM[4]] ? void 0 : Ms[YM[4]].name), Ms[-YM[5]] = Ms[-YM[5]] << YM[6]), (0, Gs.isInitSendColyMessage)(Gs.sendColyMessage))
+           if (Es[YM[7]]) {
```

#### 902. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6164-L6262` → after: `L6158-L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6158-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6158-L6389) · [Before (L6164-L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6164-L6262)

```diff
-               Ac(FF[Kc[0]] = Kc[1], FF[Kc[8]] = function(...cF) {
-                 return cF[Kc[0]] = Kc[7], FF[-Kc[11]]({}, cF[Kc[1]], cF[Kc[4]])
-               }, FF[-Kc[11]] = function(...cF) {
-                 if (Ac(cF[Kc[0]] = Kc[3], cF[-Kc[13]] = {}), cF[Kc[1]][cF[Kc[4]] + cF[Kc[7]]] !== Kc[14]) return cF[Kc[1]][cF[Kc[4]] + cF[Kc[7]]];
-                 if (cF[Kc[4]] === cF[Kc[7]]) return Kc[17];
-                 for (cF[Kc[12]] = Kc[1]; cF[Kc[12]] < cF[Kc[4]].length; cF[Kc[12]]++) cF[-Kc[13]][cF[Kc[4]][cF[Kc[12]]]] === Kc[14] && (cF[-Kc[13]][cF[Kc[4]][cF[Kc[12]]]] = Kc[1]), cF[-Kc[13]][cF[Kc[7]][cF[Kc[12]]]] === Kc[14] && (cF[-Kc[13]][cF[Kc[7]][cF[Kc[12]]]] = Kc[1]), Ac(c … [truncated]
-                 for (cF[Kc[6]] in cF[-Kc[13]])
-                   if (cF[-Kc[13]][cF[Kc[6]]] !== Kc[1]) return cF[Kc[1]][cF[Kc[4]] + cF[Kc[7]]] = Kc[15], Kc[15];
-                 for (cF[Kc[16]] = Kc[4]; cF[Kc[16]] < cF[Kc[4]].length; cF[Kc[16]]++)
-                   if (FF[-Kc[11]](cF[Kc[1]], cF[Kc[4]].substr(Kc[1], cF[Kc[16]]), cF[Kc[7]].substr(Kc[1], cF[Kc[16]])) && FF[-Kc[11]](cF[Kc[1]], cF[Kc[4]].substr(cF[Kc[16]]), cF[Kc[7]].substr(cF[Kc[16]])) || FF[-Kc[11]](cF[Kc[1]], cF[Kc[4]].substr(Kc[1], cF[Kc[16]]), cF[Kc[7]].su … [truncated]
-                 return cF[Kc[1]][cF[Kc[4]] + cF[Kc[7]]] = Kc[15], Kc[15]
-               }, console.log(FF[Kc[8]]))
-             }
-             if ("bD7atm" in sc && IF(), VF.butto) cF[Kc[7]] = cF[Kc[7]] | Kc[6];
-             else if (FF[Kc[2]]++ === Kc[9]) {
-               function KF(...FF) {
- ... (83 more removed lines; see GitHub link above)
+               gM(ss[YM[0]] = YM[1], ss[YM[13]] = function(...ss) {
+                 function Ms(...ss) {
+                   return ss[YM[0]] = YM[3], bs(as(gs(ss[YM[1]]), gs(ss[YM[4]])))
+                 }
+ 
+                 function Ps(ss, Ms, qs) {
+                   return function(ss, Ms) {
+                     var qs, Ps, as, Ys, bs, gs, vs, Fs, zs = Ms.length;
+                     for (qs = Array(), Ps = Array(Math.ceil(ss.length / YM[3])), bs = YM[1]; bs < Ps.length; bs++) Ps[bs] = ss.charCodeAt(bs * YM[3]) << YM[14] | ss.charCodeAt(bs * YM[3] + YM[4]);
+                     for (; Ps.length > YM[1];) {
+                       for (gM(Fs = Array(), vs = YM[1]), bs = YM[1]; bs < Ps.length; bs++) gM(vs = (vs << YM[15]) + Ps[bs], gs = Math.floor(vs / zs), vs -= gs * zs), (Fs.length > YM[1] || gs > YM[1]) && (Fs[Fs.length] = gs);
+                       gM(qs[qs.length] = vs, Ps = Fs)
+                     }
+                     for (as = "", bs = qs.length - YM[4]; bs >= YM[1]; bs--) as += Ms.charAt(qs[bs]);
+                     for (Ys = Math.ceil(ss.length * YM[14] / (Math.log(Ms.length) / Math.log(YM[3]))), bs = as.length; bs < Ys; bs++) as = Ms[YM[1]] + as;
+                     return as
+ ... (216 more added lines; see GitHub link above)
```

#### 903. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6264` → after: `L6391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6391) · [Before (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6264)

```diff
-         const rF = sF().wr(oF.localHitPosition, KF);
+         const zs = as().Qz(Fs.localHitPosition, Ps);
```

#### 904. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6272-L6274` → after: `L6399-L6401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6399-L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6399-L6401) · [Before (L6272-L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6272-L6274)

```diff
-         if (this._playerEId !== this.Nk.lN || 0 === this.Nk.camera.eFF) return null;
-         const IF = null !== (FF = null === (cF = this.Nk.UG.lAF()) || void 0 === cF ? void 0 : cF.eye) && void 0 !== FF ? FF : this.Nk.UG.camera.globalPosition.fuF();
-         return sF().fi(IF[0], IF[1], IF[2])
+         if (this._playerEId !== this.Wd.iN || 0 === this.Wd.camera.xss) return null;
+         const qs = null !== (ss = null === (Ms = this.Wd.OX.Fbs()) || void 0 === Ms ? void 0 : Ms.eye) && void 0 !== ss ? ss : this.Wd.OX.camera.globalPosition.mbs();
+         return as().gd(qs[0], qs[1], qs[2])
```

#### 905. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6285` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6412) · [Before (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6285)

```diff
-               ...this._tryDoPick(FF.localOrigin, cF, IF, !0 === KF.visualiseRaycasts ? JF : null), localRayOrigin: FF.localOrigin, globalRayOrigin: FF.globalOrigin
+               ...this._tryDoPick(ss.localOrigin, Ms, qs, !0 === Ps.visualiseRaycasts ? Ds : null), localRayOrigin: ss.localOrigin, globalRayOrigin: ss.globalOrigin
```

#### 906. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6290-L6293` → after: `L6417-L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6417-L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6417-L6420) · [Before (L6290-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6290-L6293)

```diff
-         if (this._playerEId === this.Nk.lN && this.Nk.camera.MFF < .01) return this.getDefaultWeaponRay();
-         if (!this.Nk.dD.ArF(this._playerEId)) return null;
-         const FF = this.Nk.dD.YsF(this._playerEId),
-           cF = null === FF || void 0 === FF ? void 0 : FF.Xw;
+         if (this._playerEId === this.Wd.iN && this.Wd.camera.kss < .01) return this.getDefaultWeaponRay();
+         if (!this.Wd.pE.Rzs(this._playerEId)) return null;
+         const ss = this.Wd.pE.Ras(this._playerEId),
+           Ms = null === ss || void 0 === ss ? void 0 : ss.mN;
```

#### 907. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6295` → after: `L6422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L6422) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L6295)

```diff
-         const IF = this.Nk.UG.Jw;
+         const qs = this.Wd.OX.hN;
```
