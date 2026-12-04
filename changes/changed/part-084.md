# Changed — Bundle Modifications Report (Part 084 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `84 / 144` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 083](part-083.md) · [Part 085 →](part-085.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (4986 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 1236. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10379-L10380` → after: `L10458-L10459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10458-L10459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10458-L10459) · [Before (L10379-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10379-L10380)

```diff
-                 xs = null !== (Bs = Ys.overlayColourOverride) && void 0 !== Bs ? Bs : Ns;
-               Ys._hurtOverlaySet !== ss ? (Ks.updateMeshOverlayColour(ds, ss ? qs : xs), Ys._hurtOverlaySet = ss, Ys._defaultOverlayColour = xs) : xs !== Ys._defaultOverlayColour && (Ys._defaultOverlayColour = xs, ss || Ks.updateMeshOverlayColour(ds, xs))
+                 IF = null !== (sF = uF.overlayColourOverride) && void 0 !== sF ? sF : GF;
+               uF._hurtOverlaySet !== FF ? (kF.updateMeshOverlayColour(cF, FF ? rF : IF), uF._hurtOverlaySet = FF, uF._defaultOverlayColour = IF) : IF !== uF._defaultOverlayColour && (uF._defaultOverlayColour = IF, FF || kF.updateMeshOverlayColour(cF, IF))
```

#### 1237. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10382` → after: `L10461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10461) · [Before (L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10382)

```diff
-             if (ss.CE.Pw) {
+             if (FF.UG.IB) {
```

#### 1238. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10384-L10386` → after: `L10463-L10465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10463-L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10463-L10465) · [Before (L10384-L10386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10384-L10386)

```diff
-                 fs = (0, rs.k)(ss, Ys.e_),
-                 Bs = Vs(ss, Ys.e_, fs, Fs);
-               (0, Es.Z)(xs[0], xs[1], xs[2], xs[3], Bs) && (xs.set(Bs), Ks.updateMeshLightLevels(ds, xs))
+                 KF = (0, bF.m)(FF, uF.TE),
+                 sF = zF(FF, uF.TE, KF, BF);
+               (0, oF.ab)(IF[0], IF[1], IF[2], IF[3], sF) && (IF.set(sF), kF.updateMeshLightLevels(cF, IF))
```

#### 1239. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10393` → after: `L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10472) · [Before (L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10393)

```diff
-   41401: (ss, ds, xs) => {
+   41139: (FF, cF, IF) => {
```

#### 1240. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10400` → after: `L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10479) · [Before (L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10400)

```diff
-     var fs = xs(467),
+     var KF = IF(462),
```

#### 1241. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10402-L10404` → after: `L10481-L10483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10481-L10483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10481-L10483) · [Before (L10402-L10404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10402-L10404)

```diff
-       Gs = xs(41027),
-       Ys = xs(5881),
-       Xs = xs(2793);
+       AF = IF(40780),
+       uF = IF(5801),
+       iF = IF(2694);
```

#### 1242. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10407` → after: `L10486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10486) · [Before (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10407)

```diff
-         this.zoomXYOffsetLerpFactor = .2, this.lq = void 0, this.lq = ss
+         this.zoomXYOffsetLerpFactor = .2, this.Nk = void 0, this.Nk = FF
```

#### 1243. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10413` → after: `L10492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10492) · [Before (L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10413)

```diff
-         const ss = this.lq.CE.Lds().Vds;
+         const FF = this.Nk.UG.rcF().GcF;
```

#### 1244. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10417` → after: `L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10496) · [Before (L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10417)

```diff
-         const ss = this.lq.CE.Lds().Vds;
+         const FF = this.Nk.UG.rcF().GcF;
```

#### 1245. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10454` → after: `L10533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10533) · [Before (L10454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10454)

```diff
-           if (ss.zoom >= this.lq.camera.ejs) return void this._adjustTowardsZoomLevel(ss)
+           if (FF.zoom >= this.Nk.camera.MFF) return void this._adjustTowardsZoomLevel(FF)
```

#### 1246. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10461` → after: `L10540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10540) · [Before (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10461)

```diff
-         const fs = this.lq.bloxd.hjs(this.lq.I5),
+         const KF = this.Nk.bloxd.NFF(this.Nk.lN),
```

#### 1247. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10468-L10481` → after: `L10547-L10560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10547-L10560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10547-L10560) · [Before (L10468-L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10468-L10481)

```diff
-           Xs = this.lq.CE.Lds().Vds;
-         Math.abs(Xs[0] - Bs) < 1e-4 ? Ys.x = Bs : Ys.x = Xs[0] + (Bs - Xs[0]) * this.zoomXYOffsetLerpFactor, Math.abs(Xs[1] - Gs) < 1e-4 ? Ys.y = Gs : Ys.y = Xs[1] + (Gs - Xs[1]) * this.zoomXYOffsetLerpFactor, Xs[0] = Ys.x, Xs[1] = Ys.y, this.lq.camera.targetX = Ys.x, this.lq.cam … [truncated]
-       }
-     }
-     var qs = xs(41260),
-       Ns = xs(456),
-       Ks = xs(19),
-       ws = xs(2807),
-       Ls = xs(41407),
-       Vs = xs(41634),
-       Fs = xs(40271),
-       is = xs(40546),
-       Os = xs(41631),
-       ps = xs(40323);
+           iF = this.Nk.UG.rcF().GcF;
+         Math.abs(iF[0] - sF) < 1e-4 ? uF.x = sF : uF.x = iF[0] + (sF - iF[0]) * this.zoomXYOffsetLerpFactor, Math.abs(iF[1] - AF) < 1e-4 ? uF.y = AF : uF.y = iF[1] + (AF - iF[1]) * this.zoomXYOffsetLerpFactor, iF[0] = uF.x, iF[1] = uF.y, this.Nk.camera.targetX = uF.x, this.Nk.cam … [truncated]
+       }
+     }
+     var rF = IF(40993),
+       GF = IF(450),
+       kF = IF(34),
+       QF = IF(2707),
+       YF = IF(41143),
+       zF = IF(41370),
+       BF = IF(40068),
+       JF = IF(40360),
+       SF = IF(41367),
+       VF = IF(40116);
```

#### 1248. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10488-L10489` → after: `L10567-L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10567-L10568) · [Before (L10488-L10489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10488-L10489)

```diff
-     var Ws = xs(41315);
-     const cs = new Fs.kK(1, 0, 0),
+     var DF = IF(41042);
+     const LF = new BF.vY(1, 0, 0),
```

#### 1249. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10493` → after: `L10572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10572) · [Before (L10493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10493)

```diff
-     class Ts extends Ls.d {
+     class qF extends YF.b {
```

#### 1250. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10495` → after: `L10574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10574) · [Before (L10495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10495)

```diff
-         super(ss, ds, xs, Bs), this.breakingItem = void 0, this.firstPersonMesh = null, this.firstPersonPosOffset = new Fs.kK(0, 0, 0), this.firstPersonRotation = new Fs.kK(0, 0, 0), this.drivingShare = 0, this.breakingItem = fs, this.heldItemState = ds
+         super(FF, cF, IF, sF), this.breakingItem = void 0, this.firstPersonMesh = null, this.firstPersonPosOffset = new BF.vY(0, 0, 0), this.firstPersonRotation = new BF.vY(0, 0, 0), this.drivingShare = 0, this.breakingItem = KF, this.heldItemState = cF
```

#### 1251. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10501` → after: `L10580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10580) · [Before (L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10501)

```diff
-         super.selected(ss, ds), this.breakingItem.selected(ss), this.typeObj = ss, this.disposeOfMeshes(), this.firstPersonMesh = this.typeObj.getHeldMesh(ds), this.firstPersonMesh.dW(!1), this.hNs()
+         super.selected(FF, cF), this.breakingItem.selected(FF), this.typeObj = FF, this.disposeOfMeshes(), this.firstPersonMesh = this.typeObj.getHeldMesh(cF), this.firstPersonMesh.pR(!1), this.MkF()
```

#### 1252. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10503-L10504` → after: `L10582-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10582-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10582-L10583) · [Before (L10503-L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10503-L10504)

```diff
-       tBs() {
-         return super.tBs(), this.trySwingBlock(Date.now()), this.breakingItem.tBs()
+       nAF() {
+         return super.nAF(), this.trySwingBlock(Date.now()), this.breakingItem.nAF()
```

#### 1253. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10509-L10510` → after: `L10588-L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10588-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10588-L10589) · [Before (L10509-L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10509-L10510)

```diff
-       hBs() {
-         return this.trySwingBlock(Date.now()), this.breakingItem.hBs()
+       ZAF() {
+         return this.trySwingBlock(Date.now()), this.breakingItem.ZAF()
```

#### 1254. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10512-L10513` → after: `L10591-L10592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10591-L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10591-L10592) · [Before (L10512-L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10512-L10513)

```diff
-       nBs() {
-         return this.breakingItem.nBs()
+       hAF() {
+         return this.breakingItem.hAF()
```

#### 1255. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10515-L10516` → after: `L10594-L10595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10594-L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10594-L10595) · [Before (L10515-L10516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10515-L10516)

```diff
-       kBs() {
-         return super.kBs(), this.breakingItem.kBs()
+       UAF() {
+         return super.UAF(), this.breakingItem.UAF()
```

#### 1256. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10519` → after: `L10598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10598) · [Before (L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10519)

```diff
-         this.breakingItem.zE(ss, ds) && this.trySwingBlock(ds)
+         this.breakingItem.mG(FF, cF) && this.trySwingBlock(cF)
```

#### 1257. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10524` → after: `L10603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10603) · [Before (L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10524)

```diff
-             const ss = this.lq.uH.vJs(this.heldItemState.e_);
+             const FF = this.Nk.dD.tsF(this.heldItemState.TE);
```

#### 1258. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10532-L10534` → after: `L10611-L10613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10611-L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10611-L10613) · [Before (L10532-L10534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10532-L10534)

```diff
-         const ds = new Fs.kK(.2 + this.firstPersonPosOffset.x, -.15 + this.firstPersonPosOffset.y, .17 + this.firstPersonPosOffset.z),
-           xs = new Fs.kK(0, -3 * Math.PI / 7, -Math.PI / 6).add(this.firstPersonRotation);
-         (0, Ys.b)(this.typeObj.type) && (xs.z = 0, xs.y -= Math.PI / 2);
+         const cF = new BF.vY(.2 + this.firstPersonPosOffset.x, -.15 + this.firstPersonPosOffset.y, .17 + this.firstPersonPosOffset.z),
+           IF = new BF.vY(0, -3 * Math.PI / 7, -Math.PI / 6).add(this.firstPersonRotation);
+         (0, uF.c)(this.typeObj.type) && (IF.z = 0, IF.y -= Math.PI / 2);
```

#### 1259. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10537` → after: `L10616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10616) · [Before (L10537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10537)

```diff
-         if (Bs && (fs = (0, Os.i)(xs, Bs, Hs), xs.vxs(0)), ss - this.heldItemState._lastSwingStart < this.heldItemState.swingDuration) {
+         if (sF && (KF = (0, SF.j)(IF, sF, CF), IF.RIF(0)), FF - this.heldItemState._lastSwingStart < this.heldItemState.swingDuration) {
```

#### 1260. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10548` → after: `L10627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10627) · [Before (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10548)

```diff
-         fs ? (0, is.w)(this.firstPersonMesh, fs.x, fs.y, fs.z, fs.w) : (this.firstPersonMesh.rotationQuaternion = null, this.firstPersonMesh.rotation.set(xs.x, xs.y, xs.z)), (0, is.s)(this.firstPersonMesh, ds.x, ds.y, ds.z)
+         KF ? (0, JF.t)(this.firstPersonMesh, KF.x, KF.y, KF.z, KF.w) : (this.firstPersonMesh.rotationQuaternion = null, this.firstPersonMesh.rotation.set(IF.x, IF.y, IF.z)), (0, JF.r)(this.firstPersonMesh, cF.x, cF.y, cF.z)
```

#### 1261. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10551` → after: `L10630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10630) · [Before (L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10551)

```diff
-         if (this.reposeIfDrivingChanged(), !this.lq.CE.Pw) return;
+         if (this.reposeIfDrivingChanged(), !this.Nk.UG.IB) return;
```

#### 1262. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10553` → after: `L10632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10632) · [Before (L10553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10553)

```diff
-         null !== ds && this.lq.CE.B_.getActuallyVisible(ds) && this._updateHeldMeshLighting()
+         null !== cF && this.Nk.UG.Jw.getActuallyVisible(cF) && this._updateHeldMeshLighting()
```

#### 1263. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10557` → after: `L10636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10636) · [Before (L10557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10557)

```diff
-         return null !== (ss = null === (ds = (0, Ws.getRigController)(this.lq, this.heldItemState.e_)) || void 0 === ds ? void 0 : ds.stateWeight("arms", "driving")) && void 0 !== ss ? ss : 0
+         return null !== (FF = null === (cF = (0, DF.getRigController)(this.Nk, this.heldItemState.TE)) || void 0 === cF ? void 0 : cF.stateWeight("arms", "driving")) && void 0 !== FF ? FF : 0
```

#### 1264. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10562` → after: `L10641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10641) · [Before (L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10562)

```diff
-         ss !== this.drivingShare && (Math.abs(ss - this.drivingShare) > .01 || 0 === ss || 1 === ss) && (this.drivingShare = ss, this.hNs())
+         FF !== this.drivingShare && (Math.abs(FF - this.drivingShare) > .01 || 0 === FF || 1 === FF) && (this.drivingShare = FF, this.MkF())
```

#### 1265. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10567-L10568` → after: `L10646-L10647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10646-L10647) · [Before (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10567-L10568)

```diff
-       DNs() {
-         if (this.isFirstPersonLocalPlayer()) return this.firstPersonMesh.dW(!0), this.releaseThirdPersonThinObject(), this.firstPersonMesh.parent = this.lq.CE.camera, this.firstPersonMesh.yE.set(.1, .1, .1), void this.setFirstPersonMeshPosition(Date.now());
+       ekF() {
+         if (this.isFirstPersonLocalPlayer()) return this.firstPersonMesh.pR(!0), this.releaseThirdPersonThinObject(), this.firstPersonMesh.parent = this.Nk.UG.camera, this.firstPersonMesh.HG.set(.1, .1, .1), void this.setFirstPersonMeshPosition(Date.now());
```

#### 1266. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10571` → after: `L10650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10650) · [Before (L10571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10571)

```diff
-         this.firstPersonMesh.dW(!1);
+         this.firstPersonMesh.pR(!1);
```

#### 1267. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10577` → after: `L10656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10656) · [Before (L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10577)

```diff
-           if ((0, Os.h)(this.typeObj, ds.itemOffset, this.thirdPersonPose), this.drivingShare = this.holderDrivingShare(), this.drivingShare > 0) {
+           if ((0, SF.f)(this.typeObj, cF.itemOffset, this.thirdPersonPose), this.drivingShare = this.holderDrivingShare(), this.drivingShare > 0) {
```

#### 1268. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10579` → after: `L10658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10658) · [Before (L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10579)

```diff
-             Gs = ss.rotation, Ys = ss.quaternion, Xs = ss.usesQuaternion, rs = this.drivingShare, Es = ss.quaternion, (0, ps.q)(gs[0] * rs, gs[1] * rs, gs[2] * rs, es), Fs.Matrix.FromQuaternionToRef(Fs.Quaternion.FromArrayToRef(es, 0, Rs), Ss), Ss.transposeToRef(Ss), Xs ? Fs.Matr … [truncated]
+             AF = FF.rotation, uF = FF.quaternion, iF = FF.usesQuaternion, bF = this.drivingShare, oF = FF.quaternion, (0, VF.n)(RF[0] * bF, RF[1] * bF, RF[2] * bF, pF), BF.Matrix.FromQuaternionToRef(BF.Quaternion.FromArrayToRef(pF, 0, fF), MF), MF.transposeToRef(MF), iF ? BF.Matr … [truncated]
```

#### 1269. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10583` → after: `L10662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10662) · [Before (L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10583)

```diff
-           const [ss, xs, Gs] = null !== (fs = ds.itemOffset) && void 0 !== fs ? fs : [0, 0, 0], [Ys, Xs, rs] = null !== (Bs = ds.rotation) && void 0 !== Bs ? Bs : [0, 0, 0];
+           const [FF, IF, AF] = null !== (KF = cF.itemOffset) && void 0 !== KF ? KF : [0, 0, 0], [uF, iF, bF] = null !== (sF = cF.rotation) && void 0 !== sF ? sF : [0, 0, 0];
```

#### 1270. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10593` → after: `L10672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10672) · [Before (L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10593)

```diff
-           yE: Es
+           HG: oF
```

#### 1271. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10596` → after: `L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10675) · [Before (L10596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10596)

```diff
-         const qs = (0, Ys.b)(this.typeObj.type),
+         const rF = (0, uF.c)(this.typeObj.type),
```

#### 1272. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10603-L10605` → after: `L10682-L10684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10682-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10682-L10684) · [Before (L10603-L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10603-L10605)

```diff
-           Fs.kK.TransformCoordinatesFromFloatsToRef(Ks, ws, Ls, ss, Xs)
-         } else Xs.Bfs(Ks, ws, Ls);
-         qs ? (Es.Bfs(Ns, Ns, Ns), rs.Bfs(fs, Math.PI / 2 + Bs, -Math.PI / 2 + Gs)) : "TwoDTool" === this.typeObj.type || this.typeObj.holdAsAiming ? (Es.Bfs(Ns, -Ns, Ns), rs.Bfs(Math.PI + fs, Math.PI / 2 + Bs, .35 * Math.PI + Gs)) : (Es.Bfs(Ns, -Ns, Ns), rs.Bfs(Math.PI + fs, Math … [truncated]
+           BF.vY.TransformCoordinatesFromFloatsToRef(kF, QF, YF, FF, iF)
+         } else iF.gIF(kF, QF, YF);
+         rF ? (oF.gIF(GF, GF, GF), bF.gIF(KF, Math.PI / 2 + sF, -Math.PI / 2 + AF)) : "TwoDTool" === this.typeObj.type || this.typeObj.holdAsAiming ? (oF.gIF(GF, -GF, GF), bF.gIF(Math.PI + KF, Math.PI / 2 + sF, .35 * Math.PI + AF)) : (oF.gIF(GF, -GF, GF), bF.gIF(Math.PI + KF, Math … [truncated]
```

#### 1273. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10618-L10623` → after: `L10697-L10702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10697-L10702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10697-L10702) · [Before (L10618-L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10618-L10623)

```diff
-     var ys = xs(41639),
-       Zs = xs(41338),
-       Cs = xs(41045),
-       As = xs(11351),
-       zs = xs(11392);
-     const as = {
+     var PF = IF(41375),
+       TF = IF(41082),
+       dF = IF(40796),
+       XF = IF(11284),
+       yF = IF(11338);
+     const lF = {
```

#### 1274. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10633` → after: `L10712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10712) · [Before (L10633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10633)

```diff
-       if ((null === (fs = As.f[ss]) || void 0 === fs ? void 0 : fs.meta.rootId) !== ds) return !1;
+       if ((null === (KF = XF.g[FF]) || void 0 === KF ? void 0 : KF.meta.rootId) !== cF) return !1;
```

#### 1275. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10638-L10639` → after: `L10717-L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10717-L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10717-L10718) · [Before (L10638-L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10638-L10639)

```diff
-         } = As.f[ss].meta;
-         return ds === zs.d.bot ? [0, 1, 0] : ds === zs.d.top ? [0, -1, 0] : as[xs]
+         } = XF.g[FF].meta;
+         return cF === yF.c.bot ? [0, 1, 0] : cF === yF.c.top ? [0, -1, 0] : lF[IF]
```

#### 1276. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10646-L10647` → after: `L10725-L10726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10725-L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10725-L10726) · [Before (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10646-L10647)

```diff
-       const xs = null === (ds = As.f[ss]) || void 0 === ds ? void 0 : ds.slabFullBlock;
-       return void 0 === xs ? null : As.f[xs].id
+       const IF = null === (cF = XF.g[FF]) || void 0 === cF ? void 0 : cF.slabFullBlock;
+       return void 0 === IF ? null : XF.g[IF].id
```

#### 1277. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10662-L10671` → after: `L10741-L10750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10741-L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10741-L10750) · [Before (L10662-L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10662-L10671)

```diff
-     var Is = xs(41667),
-       Qs = xs(11401),
-       ks = xs(41465),
-       Ps = xs(40821),
-       ns = xs(2912),
-       Ms = xs(40699),
-       ts = xs(16),
-       hs = xs(1704),
-       Ds = xs(41282),
-       sj = xs(41285);
+     var hF = IF(41407),
+       mF = IF(11350),
+       nF = IF(41211),
+       ZF = IF(40602),
+       jF = IF(2811),
+       NF = IF(40489),
+       wF = IF(26),
+       EF = IF(1649),
+       gF = IF(41018),
+       WF = IF(41020);
```

#### 1278. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10678-L10679` → after: `L10757-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10757-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10757-L10758) · [Before (L10678-L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10678-L10679)

```diff
-             const fs = (0, ws.e)();
-             return fs.pE.Bjs(fs.mE.Jjs(ss, ds, xs))
+             const KF = (0, QF.h)();
+             return KF.DG.uFF(KF.NG.AFF(FF, cF, IF))
```

#### 1279. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10684` → after: `L10763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10763) · [Before (L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10684)

```diff
-           return !(null === (ss = (0, ws.e)().oR) || void 0 === ss || !ss.ezBridging) && ts.c.get("clientEscMenuOptions").ezBridging
+           return !(null === (FF = (0, QF.h)().mV) || void 0 === FF || !FF.ezBridging) && wF.c.get("clientEscMenuOptions").ezBridging
```

#### 1280. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10689-L10692` → after: `L10768-L10771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10768-L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10768-L10771) · [Before (L10689-L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10689-L10692)

```diff
-           const fs = (0, ws.e)();
-           if (fs.Zfs) return null;
-           if (fs.Cfs) return null;
-           const Bs = fs.uH.JR(fs.I5),
+           const KF = (0, QF.h)();
+           if (KF.fKF) return null;
+           if (KF.MKF) return null;
+           const sF = KF.dD.VV(KF.lN),
```

#### 1281. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10694` → after: `L10773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10773) · [Before (L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10694)

```diff
-             Ys = ts.c.get("isTouchScreen") || (0, hs.j)() ? void 0 : Bs,
+             uF = wF.c.get("isTouchScreen") || (0, EF.h)() ? void 0 : sF,
```

#### 1282. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10696-L10701` → after: `L10775-L10780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10775-L10780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10775-L10780) · [Before (L10696-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10696-L10701)

```diff
-           fs.xds(null !== (ds = fs.Dfs) && void 0 !== ds ? ds : fs.camera.kjs(), Xs);
-           const rs = null !== (xs = fs.sJs) && void 0 !== xs ? xs : fs.camera.Gds(),
-             Es = (fs.Dfs ? fs.camera.ejs : 0) + (0, ws.d)().getBlockReach(fs.I5),
-             qs = fs.pickBlock(Xs, rs, Es, ((ds, xs, Bs, Xs) => !!fs.yfs(ds) || !(Bs > Gs || fs.uH.uJs(xs, Bs, Xs, fs.pE.bss(ss))) && (!!Ds.c.has(xs, Bs, Xs) || (0, Cs.r)(this.isSolidAt, xs, Bs, Xs, Ys))));
-           if (!qs || fs.yfs(qs.vds)) return null;
-           if (Ds.c.has(qs.position[0], qs.position[1], qs.position[2])) return null;
+           KF.gFF(null !== (cF = KF.OKF) && void 0 !== cF ? cF : KF.camera.nFF(), iF);
+           const bF = null !== (IF = KF.UKF) && void 0 !== IF ? IF : KF.camera.ccF(),
+             oF = (KF.OKF ? KF.camera.MFF : 0) + (0, QF.d)().getBlockReach(KF.lN),
+             rF = KF.pickBlock(iF, bF, oF, ((cF, IF, sF, iF) => !!KF.pKF(cF) || !(sF > AF || KF.dD.GsF(IF, sF, iF, KF.DG.M_(FF))) && (!!gF.b.has(IF, sF, iF) || (0, dF.s)(this.isSolidAt, IF, sF, iF, uF))));
+           if (!rF || KF.pKF(rF.McF)) return null;
+           if (gF.b.has(rF.position[0], rF.position[1], rF.position[2])) return null;
```

#### 1283. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10703-L10704` → after: `L10782-L10783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10782-L10783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10782-L10783) · [Before (L10703-L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10703-L10704)

```diff
-           const Ns = (0, Cs.v)(Xs, rs, qs.position);
-           return Ns > Es ? null : this.canPlaceAt(qs.position, qs.vds, ss) ? fs.RN(Xs, rs, Ns + Cs.d, fs.yfs) ? null : {
+           const GF = (0, dF.A)(iF, bF, rF.position);
+           return GF > oF ? null : this.canPlaceAt(rF.position, rF.McF, FF) ? KF.qQ(iF, bF, GF + dF.c, KF.pKF) ? null : {
```

#### 1284. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10711-L10713` → after: `L10790-L10792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10790-L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10790-L10792) · [Before (L10711-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10711-L10713)

```diff
-           const ds = (0, ws.e)();
-           if (!ss || ds.kfs) return void this.hide();
-           this.hadTargetLastFrame = !0, null !== ss.tower || ds.Ifs || ds.CE.nfs(!1, null, null);
+           const cF = (0, QF.h)();
+           if (!FF || cF.PKF) return void this.hide();
+           this.hadTargetLastFrame = !0, null !== FF.tower || cF.aKF || cF.UG.XKF(!1, null, null);
```

#### 1285. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10715-L10716` → after: `L10794-L10795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10794-L10795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10794-L10795) · [Before (L10715-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10715-L10716)

```diff
-             fs = ds.gJs(ss.cell, null, jj);
-           (0, is.s)(xs, fs[0] + .5, fs[1] + .5, fs[2] + .5), (0, Ms.g)(ds, xs, ss.cell[0], ss.cell[1], ss.cell[2]), xs.dW(!0)
+             KF = cF.ksF(FF.cell, null, vF);
+           (0, JF.r)(IF, KF[0] + .5, KF[1] + .5, KF[2] + .5), (0, NF.e)(cF, IF, FF.cell[0], FF.cell[1], FF.cell[2]), IF.pR(!0)
```

#### 1286. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10719` → after: `L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10798) · [Before (L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10719)

```diff
-           return ds !== xs && (0, ws.d)().playerCanPlaceItem((0, ws.e)().I5, ss[0], ss[1], ss[2], xs)
+           return cF !== IF && (0, QF.d)().playerCanPlaceItem((0, QF.h)().lN, FF[0], FF[1], FF[2], IF)
```

#### 1287. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10723` → after: `L10802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10802) · [Before (L10723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10723)

```diff
-           null === (ss = this.ghostMesh) || void 0 === ss || ss.dW(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, ws.e)().zfs(!0))
+           null === (FF = this.ghostMesh) || void 0 === FF || FF.pR(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, QF.h)().DKF(!0))
```

#### 1288. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10726` → after: `L10805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10805) · [Before (L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10726)

```diff
-           return this.ghostMesh || (this.ghostMesh = (0, sj.f)((0, ws.e)())), this.ghostMesh
+           return this.ghostMesh || (this.ghostMesh = (0, WF.f)((0, QF.h)())), this.ghostMesh
```

#### 1289. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10729-L10732` → after: `L10808-L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10808-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10808-L10811) · [Before (L10729-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10729-L10732)

```diff
-     var Jj = xs(41641),
-       Bj = xs(41649),
-       Gj = xs(8207),
-       Yj = xs(910);
+     var Kc = IF(41384),
+       sc = IF(41391),
+       Ac = IF(8270),
+       uc = IF(934);
```

#### 1290. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10736-L10737` → after: `L10815-L10816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10815-L10816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10815-L10816) · [Before (L10736-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10736-L10737)

```diff
-         const ds = (0, Yj.f)();
-         return null !== ds && null !== (ss = (0, ws.e)().oR) && void 0 !== ss && ss.ezTowering && ts.c.get("clientEscMenuOptions").ezTowering ? ds : null
+         const cF = (0, uc.c)();
+         return null !== cF && null !== (FF = (0, QF.h)().mV) && void 0 !== FF && FF.ezTowering && wF.c.get("clientEscMenuOptions").ezTowering ? cF : null
```

#### 1291. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10740-L10741` → after: `L10819-L10820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10819-L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10819-L10820) · [Before (L10740-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10740-L10741)

```diff
-         const xs = (0, ws.e)(),
-           fs = xs.Zfs;
+         const IF = (0, QF.h)(),
+           KF = IF.fKF;
```

#### 1292. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10743-L10747` → after: `L10822-L10826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10822-L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10822-L10826) · [Before (L10743-L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10743-L10747)

```diff
-         if (!xs.pE.Bjs(fs.vds) || As.f[fs.vds].canBePlacedOver) return null;
-         const Bs = xs.I5,
-           [Gs, Ys, Xs] = fs.OL;
-         if (Ys !== Math.floor(xs.uH.JR(Bs)[1])) return null;
-         const rs = xs.uH.vJs(Bs);
+         if (!IF.DG.uFF(KF.McF) || XF.g[KF.McF].canBePlacedOver) return null;
+         const sF = IF.lN,
+           [AF, uF, iF] = KF.CB;
+         if (uF !== Math.floor(IF.dD.VV(sF)[1])) return null;
+         const bF = IF.dD.tsF(sF);
```

#### 1293. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10751-L10753` → after: `L10830-L10832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10830-L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10830-L10832) · [Before (L10751-L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10751-L10753)

```diff
-         if (xs.uH.Uss(Bs).resting[1] >= 0 && !0 !== xs.pE.CN(fs.vds)) return null;
-         if (Ds.c.has(Gs, Ys, Xs)) return null;
-         const qs = (ss, ds, fs) => xs.kF([ss, ds, fs]),
+         if (IF.dD.P_(sF).resting[1] >= 0 && !0 !== IF.DG.mQ(KF.McF)) return null;
+         if (gF.b.has(AF, uF, iF)) return null;
+         const rF = (FF, cF, KF) => IF.kS([FF, cF, KF]),
```

#### 1294. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10755-L10757` → after: `L10834-L10836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10834-L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10834-L10836) · [Before (L10755-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10755-L10757)

```diff
-         if (0 !== Ns && !As.f[Ns].UN && !As.f[Ns].canBePlacedOver || ms(qs, fs.position, fs.normal, ss)) return null;
-         const Ks = xs.pE.bss(ss);
-         return xs.uH.uJs(Gs, Ys, Xs, Ks) && (0, ws.d)().playerCanPlaceItem(Bs, Gs, Ys, Xs, ss, !0) && this.liftsOnto(Gs, Ys, Xs, ss) ? {
+         if (0 !== GF && !XF.g[GF].HQ && !XF.g[GF].canBePlacedOver || UF(rF, KF.position, KF.normal, FF)) return null;
+         const kF = IF.DG.M_(FF);
+         return IF.dD.GsF(AF, uF, iF, kF) && (0, QF.d)().playerCanPlaceItem(sF, AF, uF, iF, FF, !0) && this.liftsOnto(AF, uF, iF, FF) ? {
```

#### 1295. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10764-L10766` → after: `L10843-L10845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10843-L10845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10843-L10845) · [Before (L10764-L10766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10764-L10766)

```diff
-         const ss = (0, ws.e)(),
-           ds = ss.I5,
-           xs = ss.uH.qJs(ds),
+         const FF = (0, QF.h)(),
+           cF = FF.lN,
+           IF = FF.dD.csF(cF),
```

#### 1296. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10768` → after: `L10847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10847) · [Before (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10768)

```diff
-         return !xs._flying && !(0, Gj.g)(!0 === fs.getClientPredictedOption(ds, "creative"), xs.physicsState.type) && fs.getClientPredictedOption(ds, "jumpAmount") > 0
+         return !IF._flying && !(0, Ac.d)(!0 === KF.getClientPredictedOption(cF, "creative"), IF.physicsState.type) && KF.getClientPredictedOption(cF, "jumpAmount") > 0
```

#### 1297. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10771` → after: `L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10850) · [Before (L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10771)

```diff
-         const Bs = (0, ws.e)(),
+         const sF = (0, QF.h)(),
```

#### 1298. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10774-L10775` → after: `L10853-L10854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10853-L10854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10853-L10854) · [Before (L10774-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10774-L10775)

```diff
-             mE: Ys,
-             fN: Xs
+             NG: uF,
+             rQ: iF
```

#### 1299. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10777-L10779` → after: `L10856-L10858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10856-L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10856-L10858) · [Before (L10777-L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10777-L10779)

```diff
-           rs = Bs.uH.Uss(Bs.I5);
-         if (!(0, Jj.b)(rs)) return !1;
-         return (0, Jj.e)(((Gs, rs, Es) => {
+           bF = sF.dD.P_(sF.lN);
+         if (!(0, Kc.c)(bF)) return !1;
+         return (0, Kc.d)(((AF, bF, oF) => {
```

#### 1300. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10783-L10786` → after: `L10862-L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10862-L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10862-L10865) · [Before (L10783-L10786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10783-L10786)

```diff
-           if (qs !== ss || Ns !== ds || Ks !== xs) return Ys.BN(qs, Ns, Ks);
-           const ws = Bs.pE.CN(fs);
-           return (0, Bj.c)(ss, ds, xs, fs, ws, Ys.Wss, Ys.sB, Ys.Hss)
-         }), Gs.Vss, rs.Uq) > 0
+           if (rF !== FF || GF !== cF || kF !== IF) return uF.kQ(rF, GF, kF);
+           const QF = sF.DG.mQ(KF);
+           return (0, sc.g)(FF, cF, IF, KF, QF, uF.L_, uF.Qc, uF.x_)
+         }), AF.Q_, bF.Hk) > 0
```

#### 1301. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10805-L10806` → after: `L10884-L10885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10884-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10884-L10885) · [Before (L10805-L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10805-L10806)

```diff
-         const Bs = (0, ws.e)(),
-           Gs = Bs.I5,
+         const sF = (0, QF.h)(),
+           AF = sF.lN,
```

#### 1302. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10810` → after: `L10889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10889) · [Before (L10810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10810)

```diff
-           } = Bs.uH.gjs(Gs);
+           } = sF.dD.fFF(AF);
```

#### 1303. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10815` → after: `L10894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10894) · [Before (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10815)

```diff
-         }(Ys, Xs, fs.cell) || 0 !== Bs.uH.vJs(Gs).speed || null !== (0, ws.d)().getRiddenVehicleEId(Gs) || !xs() ? (this.pending = null, null) : Ys[1] >= fs.cell[1] + 1 ? (this.pending = null, fs.cell) : (Ej(), null)
+         }(uF, iF, KF.cell) || 0 !== sF.dD.tsF(AF).speed || null !== (0, QF.d)().getRiddenVehicleEId(AF) || !IF() ? (this.pending = null, null) : uF[1] >= KF.cell[1] + 1 ? (this.pending = null, KF.cell) : (oc(), null)
```

#### 1304. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10820-L10821` → after: `L10899-L10900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10899-L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10899-L10900) · [Before (L10820-L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10820-L10821)

```diff
-       const ss = (0, ws.e)();
-       ss.uH.Uss(ss.I5).resting[1] < 0 && (ss.uH.GBs().towerJump = !0)
+       const FF = (0, QF.h)();
+       FF.dD.P_(FF.lN).resting[1] < 0 && (FF.dD.EsF().towerJump = !0)
```

#### 1305. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10823-L10824` → after: `L10902-L10903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10902-L10903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10902-L10903) · [Before (L10823-L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10823-L10824)

```diff
-     var qj = xs(41440),
-       Nj = xs(41192);
+     var rc = IF(41174),
+       Gc = IF(40925);
```

#### 1306. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10827` → after: `L10906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10906) · [Before (L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10827)

```diff
-         super(...arguments), this.assistTarget = null, this.towerJump = new rj, this.holdsBlock = () => null !== this.getBlockIdToPlace(), this.blockAt = (ss, ds, xs) => this.lq.kF([ss, ds, xs])
+         super(...arguments), this.assistTarget = null, this.towerJump = new bc, this.holdsBlock = () => null !== this.getBlockIdToPlace(), this.blockAt = (FF, cF, IF) => this.Nk.kS([FF, cF, IF])
```

#### 1307. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10829-L10831` → after: `L10908-L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10908-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10908-L10910) · [Before (L10829-L10831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10829-L10831)

```diff
-       sKs() {
-         const ss = super.sKs();
-         return ss.tookAction || ss.preventPlacement ? ss : (this.place(), {
+       DkF() {
+         const FF = super.DkF();
+         return FF.tookAction || FF.preventPlacement ? FF : (this.place(), {
```

#### 1308. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10836-L10838` → after: `L10915-L10917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10915-L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10915-L10917) · [Before (L10836-L10838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10836-L10838)

```diff
-       hBs() {
-         const ss = super.hBs();
-         return ss.tookAction || ss.preventPlacement ? ss : (this.place(), {
+       ZAF() {
+         const FF = super.ZAF();
+         return FF.tookAction || FF.preventPlacement ? FF : (this.place(), {
```

#### 1309. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10844` → after: `L10923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10923) · [Before (L10844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10844)

```diff
-         if (super.zE(ss, ds), this.heldItemState.e_ === this.lq.I5) {
+         if (super.mG(FF, cF), this.heldItemState.TE === this.Nk.lN) {
```

#### 1310. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10849` → after: `L10928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10928) · [Before (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10849)

```diff
-           null !== fs && (0, Cs.u)(fs) ? this.lq.Zfs ? this.assistTarget = null !== xs ? Xj.computeTarget(fs, xs) : null : this.assistTarget = ss ? fj.computeTarget(fs) : null : this.assistTarget = null
+           null !== KF && (0, dF.w)(KF) ? this.Nk.fKF ? this.assistTarget = null !== IF ? ic.computeTarget(KF, IF) : null : this.assistTarget = FF ? Ic.computeTarget(KF) : null : this.assistTarget = null
```

#### 1311. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10856` → after: `L10935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10935) · [Before (L10856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10856)

```diff
-         super.reset(), this.heldItemState.e_ === this.lq.I5 && (this.assistTarget = null, this.towerJump.reset(), fj.hide())
+         super.reset(), this.heldItemState.TE === this.Nk.lN && (this.assistTarget = null, this.towerJump.reset(), Ic.hide())
```

#### 1312. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10861` → after: `L10940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10940) · [Before (L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10861)

```diff
-           kX: ds.cell,
+           tb: cF.cell,
```

#### 1313. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10863` → after: `L10942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10942) · [Before (L10863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10863)

```diff
-           Xss: null,
+           A_: null,
```

#### 1314. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10869` → after: `L10948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10948) · [Before (L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10869)

```diff
-         const xs = this.lq.Zfs;
+         const IF = this.Nk.fKF;
```

#### 1315. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10873-L10874` → after: `L10952-L10953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10952-L10953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10952-L10953) · [Before (L10873-L10874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10873-L10874)

```diff
-           Xss: xs.Xss,
-           targetId: xs.vds,
+           A_: IF.A_,
+           targetId: IF.McF,
```

#### 1316. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10880` → after: `L10959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10959) · [Before (L10880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10880)

```diff
-           kX: xs.position,
+           tb: IF.position,
```

#### 1317. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10884` → after: `L10963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10963) · [Before (L10884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10884)

```diff
-         return Bs && (0, ws.d)().posSatisfiesModifyConstraints(this.lq.I5, Bs.pos[0], Bs.pos[1], Bs.pos[2]) ? {
+         return sF && (0, QF.d)().posSatisfiesModifyConstraints(this.Nk.lN, sF.pos[0], sF.pos[1], sF.pos[2]) ? {
```

#### 1318. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10886` → after: `L10965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10965) · [Before (L10886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10886)

```diff
-           kX: Bs.pos,
+           tb: sF.pos,
```

#### 1319. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10890` → after: `L10969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10969) · [Before (L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10890)

```diff
-           kX: xs.OL,
+           tb: IF.CB,
```

#### 1320. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10895-L10897` → after: `L10974-L10976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10974-L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10974-L10976) · [Before (L10895-L10897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10895-L10897)

```diff
-         if (!this.lq.uH.tfs(this.lq.I5, this.lq.uH.names.inventory)) return this.lq.oR ? Gs.w[this.lq.oR.defaultBlock].id : null;
-         const ss = this.lq.uH.UJs(this.lq.I5).selectedItem;
-         return ss && (0, Ys.c)(ss.typeObj.type) ? ss.typeObj.id : null
+         if (!this.Nk.dD.lKF(this.Nk.lN, this.Nk.dD.names.inventory)) return this.Nk.mV ? AF.s[this.Nk.mV.defaultBlock].id : null;
+         const FF = this.Nk.dD.RsF(this.Nk.lN).selectedItem;
+         return FF && (0, uF.d)(FF.typeObj.type) ? FF.typeObj.id : null
```

#### 1321. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10900` → after: `L10979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10979) · [Before (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10900)

```diff
-         const xs = this.towerJump.zE(ss, ds, this.holdsBlock);
+         const IF = this.towerJump.mG(FF, cF, this.holdsBlock);
```

#### 1322. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10902` → after: `L10981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10981) · [Before (L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10902)

```diff
-           const ss = this.lq.kF([xs[0], xs[1] - 1, xs[2]]);
+           const FF = this.Nk.kS([IF[0], IF[1] - 1, IF[2]]);
```

#### 1323. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10904` → after: `L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10983) · [Before (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10904)

```diff
-             kX: xs,
+             tb: IF,
```

#### 1324. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10906` → after: `L10985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10985) · [Before (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10906)

```diff
-             Xss: null,
+             A_: null,
```

#### 1325. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10916` → after: `L10995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10995) · [Before (L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10916)

```diff
-         ss && ("jump" !== ss.tower ? this.placeBlock(ss) : this.towerJump.press(ss.kX, Date.now()))
+         FF && ("jump" !== FF.tower ? this.placeBlock(FF) : this.towerJump.press(FF.tb, Date.now()))
```

#### 1326. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10920` → after: `L10999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R10999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L10999) · [Before (L10920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10920)

```diff
-         const xs = this.lq.uH.tfs(this.lq.I5, this.lq.uH.names.inventory),
+         const IF = this.Nk.dD.lKF(this.Nk.lN, this.Nk.dD.names.inventory),
```

#### 1327. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10922` → after: `L11001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11001) · [Before (L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10922)

```diff
-             kX: fs,
+             tb: KF,
```

#### 1328. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10928-L10930` → after: `L11007-L11009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11007-L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11007-L11009) · [Before (L10928-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10928-L10930)

```diff
-             oR: qs
-           } = this.lq,
-           Ns = (0, Cs.f)(qs.creative, Es ? qs.ezToweringGrowMs : qs.ezBridgingGrowMs),
+             mV: rF
+           } = this.Nk,
+           GF = (0, dF.g)(rF.creative, oF ? rF.ezToweringGrowMs : rF.ezBridgingGrowMs),
```

#### 1329. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10932-L10933` → after: `L11011-L11012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11011-L11012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11011-L11012) · [Before (L10932-L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10932-L10933)

```diff
-         if (Ls && Ds.c.has(fs[0], fs[1], fs[2])) return;
-         const Vs = (0, ws.d)().posSatisfiesModifyConstraints(this.lq.I5, fs[0], fs[1], fs[2]);
+         if (YF && gF.b.has(KF[0], KF[1], KF[2])) return;
+         const zF = (0, QF.d)().posSatisfiesModifyConstraints(this.Nk.lN, KF[0], KF[1], KF[2]);
```

#### 1330. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10936-L10938` → after: `L11015-L11017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11015-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11015-L11017) · [Before (L10936-L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10936-L10938)

```diff
-           null !== rs ? ds = rs : null === Gs.w[ds].meta.rot && null === Gs.w[ds].meta.halfblockPlacement || (ds = this.getPlaceBlockRotatedId(ds, ss));
-           const Os = this.lq.uH.vJs(this.lq.I5).crouching;
-           if (ds = (0, Is.e)(this.blockAt, qs, Vs, is, ds, !1, Os), (0, ws.d)().playerCanPlaceItem(this.lq.I5, qs, Vs, is, ds, Es)) {
+           null !== bF ? cF = bF : null === AF.s[cF].meta.rot && null === AF.s[cF].meta.halfblockPlacement || (cF = this.getPlaceBlockRotatedId(cF, FF));
+           const SF = this.Nk.dD.tsF(this.Nk.lN).crouching;
+           if (cF = (0, hF.e)(this.blockAt, rF, zF, JF, cF, !1, SF), (0, QF.d)().playerCanPlaceItem(this.Nk.lN, rF, zF, JF, cF, oF)) {
```

#### 1331. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10940-L10942` → after: `L11019-L11021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11019-L11021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11019-L11021) · [Before (L10940-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10940-L10942)

```diff
-             const ss = this.lq.kF([qs, Vs, is]);
-             if ((null !== rs || 0 === ss || As.f[ss].UN || null !== (Fs = As.f[ss]) && void 0 !== Fs && Fs.canBePlacedOver) && ds !== ss) {
-               this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging();
+             const FF = this.Nk.kS([rF, zF, JF]);
+             if ((null !== bF || 0 === FF || XF.g[FF].HQ || null !== (BF = XF.g[FF]) && void 0 !== BF && BF.canBePlacedOver) && cF !== FF) {
+               this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging();
```

#### 1332. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10946-L10952` → after: `L11025-L11031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11025-L11031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11025-L11031) · [Before (L10946-L10952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10946-L10952)

```diff
-                   (0, Xs.sendColyMessage)(ns.zg, {
-                     kX: ss,
-                     QY: ds,
-                     PX: (0, Gs.p)(),
-                     nX: xs,
-                     MX: fs,
-                     uB: Bs
+                   (0, iF.sendColyMessage)(jF.yg, {
+                     tb: FF,
+                     Ou: cF,
+                     Rb: (0, AF.m)(),
+                     pb: IF,
+                     fb: KF,
+                     Gu: sF
```

#### 1333. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10954-L10955` → after: `L11033-L11034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11033-L11034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11033-L11034) · [Before (L10954-L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10954-L10955)

```diff
-                 }(rs, ds, Ys, Es, (0, ws.d)().client.inventoryPrediction.record(qj.b.place((() => Fs)))), Ls ? Ds.c.addUnconfirmed(rs, ds, Ns) : ((0, ws.d)().jV(rs[0], rs[1], rs[2], ds, void 0, this.lq.I5), (0, Nj.h)(rs[0], rs[1], rs[2]), (0, Gs.y)(ds, !1)), (0, ws.d)().client.tr … [truncated]
-                 const ss = this.lq.uH.UJs(this.lq.I5);
+                 }(bF, cF, uF, oF, (0, QF.d)().client.inventoryPrediction.record(rc.b.place((() => BF)))), YF ? gF.b.addUnconfirmed(bF, cF, GF) : ((0, QF.d)().IJ(bF[0], bF[1], bF[2], cF, void 0, this.Nk.lN), (0, Gc.k)(bF[0], bF[1], bF[2]), (0, AF.w)(cF, !1)), (0, QF.d)().client.tr … [truncated]
+                 const FF = this.Nk.dD.RsF(this.Nk.lN);
```

#### 1334. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10958` → after: `L11037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11037) · [Before (L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10958)

```diff
-               Ys || ("Board" === this.bloxd.getMetaInfo(ds).rootName && Ks.k.EE("EditBoard", {
+               uF || ("Board" === this.bloxd.getMetaInfo(cF).rootName && kF.k.YG("EditBoard", {
```

#### 1335. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10960` → after: `L11039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11039) · [Before (L10960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10960)

```diff
-               }), "Custom Lobby Block" === this.bloxd.getMetaInfo(ds).rootName && Ks.k.EE("EditCustomLobbyBlock", {
+               }), "Custom Lobby Block" === this.bloxd.getMetaInfo(cF).rootName && kF.k.YG("EditCustomLobbyBlock", {
```

#### 1336. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10965-L10966` → after: `L11044-L11045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11044-L11045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11044-L11045) · [Before (L10965-L10966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10965-L10966)

```diff
-         } else Vs || !this.lq.oR.canChange && !this.lq.oR.cantChangeError && "You cannot modify this block" === this.lq.oR.cantChangeError || Ks.k.EE("showBottomMessage", {
-           message: this.lq.oR.cantBuildError || this.lq.oR.cantChangeError,
+         } else zF || !this.Nk.mV.canChange && !this.Nk.mV.cantChangeError && "You cannot modify this block" === this.Nk.mV.cantChangeError || kF.k.YG("showBottomMessage", {
+           message: this.Nk.mV.cantBuildError || this.Nk.mV.cantChangeError,
```

#### 1337. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10972` → after: `L11051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11051) · [Before (L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10972)

```diff
-           kX: xs,
+           tb: IF,
```

#### 1338. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10974` → after: `L11053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11053) · [Before (L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10974)

```diff
-           Xss: Bs,
+           A_: sF,
```

#### 1339. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10977-L10979` → after: `L11056-L11058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11056-L11058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11056-L11058) · [Before (L10977-L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10977-L10979)

```diff
-         const Ys = As.f[ss].meta.rootName,
-           Xs = As.f[Ys].id;
-         if ("Stairs" === As.f[Xs].model) {
+         const uF = XF.g[FF].meta.rootName,
+           iF = XF.g[uF].id;
+         if ("Stairs" === XF.g[iF].model) {
```

#### 1340. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10982` → after: `L11061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11061) · [Before (L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10982)

```diff
-           return As.f[this.getVariantName(Ys, this.getFacingRot(), ds)].id
+           return XF.g[this.getVariantName(uF, this.getFacingRot(), cF)].id
```

#### 1341. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10984-L10985` → after: `L11063-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11063-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11063-L11064) · [Before (L10984-L10985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10984-L10985)

```diff
-         if ((0, Qs.K)(As.f[Xs])) return As.f[this.getVariantName(Ys, this.getFacingRot(), null)].id;
-         const rs = null !== As.f[Xs].meta.halfblockPlacement;
+         if ((0, mF.D)(XF.g[iF])) return XF.g[this.getVariantName(uF, this.getFacingRot(), null)].id;
+         const bF = null !== XF.g[iF].meta.halfblockPlacement;
```

#### 1342. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10987-L10989` → after: `L11066-L11068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11066-L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11066-L11068) · [Before (L10987-L10989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10987-L10989)

```diff
-         if (rs && (qs = 1 === fs[1] ? "bot" : -1 === fs[1] ? "top" : "side"), 0 === fs[1] ? 1 === fs[0] ? Es = 2 : 1 === fs[2] ? Es = 1 : -1 === fs[0] ? Es = 4 : (-1 === fs[2] || console.error("invalid normal", fs), Es = 3) : Es = rs && "rotatable" !== As.f[Xs].model ? 1 : this.g … [truncated]
-           const ss = (0, ks.m)(this.blockAt, xs, Gs, fs, Es);
-           return As.f[this.getVariantName(ss.root, ss.rot, null)].id
+         if (bF && (rF = 1 === KF[1] ? "bot" : -1 === KF[1] ? "top" : "side"), 0 === KF[1] ? 1 === KF[0] ? oF = 2 : 1 === KF[2] ? oF = 1 : -1 === KF[0] ? oF = 4 : (-1 === KF[2] || console.error("invalid normal", KF), oF = 3) : oF = bF && "rotatable" !== XF.g[iF].model ? 1 : this.g … [truncated]
+           const FF = (0, nF.l)(this.blockAt, IF, AF, KF, oF);
+           return XF.g[this.getVariantName(FF.root, FF.rot, null)].id
```

#### 1343. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10992` → after: `L11071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11071) · [Before (L10992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10992)

```diff
-         return "top" !== qs || As.f[Ns] || (Ns = this.getVariantName(Ys, Es, "bot")), As.f[Ns].id
+         return "top" !== rF || XF.g[GF] || (GF = this.getVariantName(uF, oF, "bot")), XF.g[GF].id
```

#### 1344. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10995-L10996` → after: `L11074-L11075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11074-L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11074-L11075) · [Before (L10995-L10996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10995-L10996)

```diff
-         const fs = As.f[ss].meta.metaStr.split("|");
-         return fs[1] = `rot${ds}`, null !== xs && (fs[2] = xs), fs.join("|") === As.f[ss].meta.metaStr ? ss : [ss, ...fs].join("|")
+         const KF = XF.g[FF].meta.metaStr.split("|");
+         return KF[1] = `rot${cF}`, null !== IF && (KF[2] = IF), KF.join("|") === XF.g[FF].meta.metaStr ? FF : [FF, ...KF].join("|")
```

#### 1345. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L10999` → after: `L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11078) · [Before (L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L10999)

```diff
-         const ss = Ns.e.mod(Ps.b.getAimHeading(this.lq) + Math.PI, 2 * Math.PI);
+         const FF = GF.d.mod(ZF.e.getAimHeading(this.Nk) + Math.PI, 2 * Math.PI);
```

#### 1346. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11003-L11007` → after: `L11082-L11086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11082-L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11082-L11086) · [Before (L11003-L11007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11003-L11007)

```diff
-     var wj = xs(39486),
-       Lj = xs(40190);
-     const Vj = (0, Lj.m)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"),
-       Fj = [Lj.n["Timed Spike Bomb"].id],
-       ij = (0, Lj.m)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
+     var Qc = IF(39339),
+       Yc = IF(40013);
+     const zc = (0, Yc.i)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"),
+       Bc = [Yc.m["Timed Spike Bomb"].id],
+       Jc = (0, Yc.i)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
```

#### 1347. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11013` → after: `L11092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11092) · [Before (L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11013)

```diff
-         super.selected(ss, ds), this.heldItemState.e_ === this.lq.I5 && (this.inInvenIdx = this.bloxd.TJs(this.lq.I5).getSelectedSlotIndex())
+         super.selected(FF, cF), this.heldItemState.TE === this.Nk.lN && (this.inInvenIdx = this.bloxd.psF(this.Nk.lN).getSelectedSlotIndex())
```

#### 1348. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11015` → after: `L11094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11094) · [Before (L11015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11015)

```diff
-       jKs() {
+       LkF() {
```

#### 1349. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11018-L11019` → after: `L11097-L11098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11097-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11097-L11098) · [Before (L11018-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11018-L11019)

```diff
-       QBs() {
-         return super.QBs(), this.upFire()
+       OAF() {
+         return super.OAF(), this.upFire()
```

#### 1350. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11028` → after: `L11107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11107) · [Before (L11028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11028)

```diff
-         return super.jKs().tookAction || this.startCharging(Date.now()), {
+         return super.LkF().tookAction || this.startCharging(Date.now()), {
```

#### 1351. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11040-L11041` → after: `L11119-L11120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11119-L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11119-L11120) · [Before (L11040-L11041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11040-L11041)

```diff
-         if (super.zE(ss, ds), this.heldItemState.e_ !== this.lq.I5) return;
-         const xs = this.bloxd.TJs(this.lq.I5);
+         if (super.mG(FF, cF), this.heldItemState.TE !== this.Nk.lN) return;
+         const IF = this.bloxd.psF(this.Nk.lN);
```

#### 1352. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11044-L11045` → after: `L11123-L11124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11123-L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11123-L11124) · [Before (L11044-L11045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11044-L11045)

```diff
-             Bs = this.bloxd.getItemStat(this.lq.I5, this.getHeldName(), "chargeStages");
-           if (this.typeObj.requiresArrow && null === this.bloxd.getNearestArrowInInven(this.lq.I5, this.inInvenIdx)) this.finishCharging(!1, ds), this.sendFinishCharging(!1, 0, null);
+             sF = this.bloxd.getItemStat(this.Nk.lN, this.getHeldName(), "chargeStages");
+           if (this.typeObj.requiresArrow && null === this.bloxd.getNearestArrowInInven(this.Nk.lN, this.inInvenIdx)) this.finishCharging(!1, cF), this.sendFinishCharging(!1, 0, null);
```

#### 1353. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11047` → after: `L11126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11126) · [Before (L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11047)

```diff
-             const Gs = this.typeObj.chargeTime * Ns.f.getQuickChargeMultiplier(xs.getItemAtIdx(this.inInvenIdx)) / Bs * ss;
+             const AF = this.typeObj.chargeTime * GF.e.getQuickChargeMultiplier(IF.getItemAtIdx(this.inInvenIdx)) / sF * FF;
```

#### 1354. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11056` → after: `L11135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11135) · [Before (L11056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11056)

```diff
-                 const ds = Vj.includes(this.typeObj.meta.rootId) ? qj.b.replace(this.inInvenIdx, ss, `${(0,Lj.i)(this.typeObj.meta.rootName)} Crossbow Charged`) : null;
+                 const cF = zc.includes(this.typeObj.meta.rootId) ? rc.b.replace(this.inInvenIdx, FF, `${(0,Yc.e)(this.typeObj.meta.rootName)} Crossbow Charged`) : null;
```

#### 1355. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11063` → after: `L11142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11142) · [Before (L11063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11063)

```diff
-           this.typeObj.chargeSound && ds - this.lastChargeSoundTime > 200 && (wj.b.play(this.typeObj.chargeSound, .55 + .1 * Math.random()).rate(.9 + .2 * Math.random()), this.lastChargeSoundTime = ds)
+           this.typeObj.chargeSound && cF - this.lastChargeSoundTime > 200 && (Qc.c.play(this.typeObj.chargeSound, .55 + .1 * Math.random()).rate(.9 + .2 * Math.random()), this.lastChargeSoundTime = cF)
```

#### 1356. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11068` → after: `L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11147) · [Before (L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11068)

```diff
-           const ss = this.heldItemState.e_ === this.lq.I5 ? this.typeObj.chargeTime * Ns.f.getQuickChargeMultiplier(this.bloxd.TJs(this.lq.I5).getItemAtIdx(this.inInvenIdx)) : this.typeObj.chargeTime,
+           const FF = this.heldItemState.TE === this.Nk.lN ? this.typeObj.chargeTime * GF.e.getQuickChargeMultiplier(this.bloxd.psF(this.Nk.lN).getItemAtIdx(this.inInvenIdx)) : this.typeObj.chargeTime,
```

#### 1357. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11071` → after: `L11150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11150) · [Before (L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11071)

```diff
-           this.firstPersonPosOffset.x = -.05 * fs, this.firstPersonPosOffset.y = .13 * fs, this.firstPersonPosOffset.z = -.05 * fs, xs > .25 && (this.firstPersonPosOffset.y += .0012 * Math.sin(22 * (xs - .25) * Math.min(xs, .8)) * Math.min(xs, .8)), ij.includes(this.typeObj.meta. … [truncated]
+           this.firstPersonPosOffset.x = -.05 * KF, this.firstPersonPosOffset.y = .13 * KF, this.firstPersonPosOffset.z = -.05 * KF, IF > .25 && (this.firstPersonPosOffset.y += .0012 * Math.sin(22 * (IF - .25) * Math.min(IF, .8)) * Math.min(IF, .8)), Jc.includes(this.typeObj.meta. … [truncated]
```

#### 1358. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11083` → after: `L11162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11162) · [Before (L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11083)

```diff
-         this.isCharging = !1, this.chargingStart = 0, this.firstPersonPosOffset.x = 0, this.firstPersonPosOffset.y = 0, this.firstPersonPosOffset.z = 0, null === (ss = this.lq.uH.getState(this.lq.I5, "playerCameraAdjustment")) || void 0 === ss || ss.fovMultiplier.removeMultiplier … [truncated]
+         this.isCharging = !1, this.chargingStart = 0, this.firstPersonPosOffset.x = 0, this.firstPersonPosOffset.y = 0, this.firstPersonPosOffset.z = 0, null === (FF = this.Nk.dD.getState(this.Nk.lN, "playerCameraAdjustment")) || void 0 === FF || FF.fovMultiplier.removeMultiplier … [truncated]
```

#### 1359. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11086` → after: `L11165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11165) · [Before (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11086)

```diff
-         super.reset(), this.heldItemState.e_ === this.lq.I5 ? (this.isCharging && this.sendFinishCharging(!1, 0, null), this.finishCharging(!1, Date.now())) : this.clearChargingPose()
+         super.reset(), this.heldItemState.TE === this.Nk.lN ? (this.isCharging && this.sendFinishCharging(!1, 0, null), this.finishCharging(!1, Date.now())) : this.clearChargingPose()
```

#### 1360. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11089-L11092` → after: `L11168-L11171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11168-L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11168-L11171) · [Before (L11089-L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11089-L11092)

```diff
-         if (this.typeObj.requiresArrow && null === this.bloxd.getNearestArrowInInven(this.lq.I5, this.inInvenIdx)) return;
-         this.isCharging = !0, this.chargingStart = ss, this.lq.uH.GBs().canRunCombinator.setBooleanType("charging", !1);
-         const ds = this.bloxd.TJs(this.lq.I5),
-           xs = this.typeObj.chargeTime * Ns.f.getQuickChargeMultiplier(ds.getItemAtIdx(this.inInvenIdx)),
+         if (this.typeObj.requiresArrow && null === this.bloxd.getNearestArrowInInven(this.Nk.lN, this.inInvenIdx)) return;
+         this.isCharging = !0, this.chargingStart = FF, this.Nk.dD.EsF().canRunCombinator.setBooleanType("charging", !1);
+         const cF = this.bloxd.psF(this.Nk.lN),
+           IF = this.typeObj.chargeTime * GF.e.getQuickChargeMultiplier(cF.getItemAtIdx(this.inInvenIdx)),
```

#### 1361. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11094` → after: `L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11173) · [Before (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11094)

```diff
-         Ks.k.EE("middleScreenBarInitiate", {
+         kF.k.YG("middleScreenBarInitiate", {
```

#### 1362. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11096` → after: `L11175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11175) · [Before (L11096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11096)

```diff
-           hd: !1,
+           bA: !1,
```

#### 1363. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11098` → after: `L11177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11177) · [Before (L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11098)

```diff
-         }), (0, Xs.sendColyMessage)(ns._j)
+         }), (0, iF.sendColyMessage)(jF.Uj)
```

#### 1364. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11101` → after: `L11180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11180) · [Before (L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11101)

```diff
-         if (this.firstPersonPosOffset.x = 0, this.firstPersonPosOffset.y = 0, this.firstPersonPosOffset.z = 0, this.lq.uH.getState(this.lq.I5, "playerCameraAdjustment").fovMultiplier.removeMultiplier("chargeableZoom"), this.updateItemToStage(1), this.lq.uH.GBs().canRunCombinator. … [truncated]
+         if (this.firstPersonPosOffset.x = 0, this.firstPersonPosOffset.y = 0, this.firstPersonPosOffset.z = 0, this.Nk.dD.getState(this.Nk.lN, "playerCameraAdjustment").fovMultiplier.removeMultiplier("chargeableZoom"), this.updateItemToStage(1), this.Nk.dD.EsF().canRunCombinator. … [truncated]
```

#### 1365. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11105-L11108` → after: `L11184-L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11184-L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11184-L11187) · [Before (L11105-L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11105-L11108)

```diff
-               fs = this.bloxd.getItemStat(this.lq.I5, this.getHeldName(), "chargeStages"),
-               Bs = null !== (xs = this.bloxd.getItemStat(this.lq.I5, this.getHeldName(), "minChargeStateToUse")) && void 0 !== xs ? xs : 1,
-               Gs = this.bloxd.TJs(this.lq.I5),
-               Ys = this.typeObj.chargeTime * Ns.f.getQuickChargeMultiplier(Gs.getItemAtIdx(this.inInvenIdx)),
+               KF = this.bloxd.getItemStat(this.Nk.lN, this.getHeldName(), "chargeStages"),
+               sF = null !== (IF = this.bloxd.getItemStat(this.Nk.lN, this.getHeldName(), "minChargeStateToUse")) && void 0 !== IF ? IF : 1,
+               AF = this.bloxd.psF(this.Nk.lN),
+               uF = this.typeObj.chargeTime * GF.e.getQuickChargeMultiplier(AF.getItemAtIdx(this.inInvenIdx)),
```

#### 1366. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11117-L11120` → after: `L11196-L11199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11196-L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11196-L11199) · [Before (L11117-L11120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11117-L11120)

```diff
-         (0, Xs.sendColyMessage)(ns.Ch, {
-           GE: ss,
-           YE: ds,
-           uB: fs
+         (0, iF.sendColyMessage)(jF.uh, {
+           ob: FF,
+           rb: cF,
+           Gu: KF
```

#### 1367. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11124` → after: `L11203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11203) · [Before (L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11124)

```diff
-         this.sendFinishCharging(!0, ss, qj.b.eat(this.lq.I5, this.inInvenIdx, this.typeObj.name)), wj.b.play("burp", 1).rate(.9 + .2 * Math.random())
+         this.sendFinishCharging(!0, FF, rc.b.eat(this.Nk.lN, this.inInvenIdx, this.typeObj.name)), Qc.c.play("burp", 1).rate(.9 + .2 * Math.random())
```

#### 1368. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11128` → after: `L11207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11207) · [Before (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11128)

```diff
-         const ds = this.bloxd.TJs(this.lq.I5);
+         const cF = this.bloxd.psF(this.Nk.lN);
```

#### 1369. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11134` → after: `L11213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11213) · [Before (L11134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11134)

```diff
-         const ds = this.bloxd.TJs(this.lq.I5);
+         const cF = this.bloxd.psF(this.Nk.lN);
```

#### 1370. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11137` → after: `L11216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11216) · [Before (L11137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11137)

```diff
-           const fs = 1 === ss ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|charging${ss}`,
+           const KF = 1 === FF ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|charging${FF}`,
```

#### 1371. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11145` → after: `L11224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11224) · [Before (L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11145)

```diff
-         super(ss, ds, xs, fs, Bs), this.inInvenIdx = void 0, this.inUse = void 0, this.dir = void 0, this.gB = void 0, this.firstPersonPosOffset = new Fs.kK(.1, 0, .15), this.firstPersonRotation = new Fs.kK(0, -Math.PI / 2, Math.PI / 7)
+         super(FF, cF, IF, KF, sF), this.inInvenIdx = void 0, this.inUse = void 0, this.dir = void 0, this.Zu = void 0, this.firstPersonPosOffset = new BF.vY(.1, 0, .15), this.firstPersonRotation = new BF.vY(0, -Math.PI / 2, Math.PI / 7)
```

#### 1372. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11148` → after: `L11227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11227) · [Before (L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11148)

```diff
-         super.selected(ss), this.heldItemState.e_ === this.lq.I5 && (this.inInvenIdx = this.bloxd.TJs(this.lq.I5).getSelectedSlotIndex(), this.inUse = !0)
+         super.selected(FF), this.heldItemState.TE === this.Nk.lN && (this.inInvenIdx = this.bloxd.psF(this.Nk.lN).getSelectedSlotIndex(), this.inUse = !0)
```

#### 1373. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11151` → after: `L11230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11230) · [Before (L11151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11151)

```diff
-         if (super.zE(ss, ds), this.heldItemState.e_ === this.lq.I5 && (this.inInvenIdx = this.bloxd.TJs(this.lq.I5).getSelectedSlotIndex(), this.inUse)) {
+         if (super.mG(FF, cF), this.heldItemState.TE === this.Nk.lN && (this.inInvenIdx = this.bloxd.psF(this.Nk.lN).getSelectedSlotIndex(), this.inUse)) {
```

#### 1374. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11153` → after: `L11232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11232) · [Before (L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11153)

```diff
-           let ss = null !== (xs = this.lq.uH.TJs(this.lq.I5).getItemAtSelectedSlot().attributes.customAttributes.target) && void 0 !== xs ? xs : this.lq.oR.compassTarget;
+           let FF = null !== (IF = this.Nk.dD.psF(this.Nk.lN).getItemAtSelectedSlot().attributes.customAttributes.target) && void 0 !== IF ? IF : this.Nk.mV.compassTarget;
```

#### 1375. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11155-L11156` → after: `L11234-L11235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11234-L11235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11234-L11235) · [Before (L11155-L11156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11155-L11156)

```diff
-             if (!this.lq.uH.sBs(ss)) return;
-             ss = this.lq.uH.JR(ss)
+             if (!this.Nk.dD.hsF(FF)) return;
+             FF = this.Nk.dD.VV(FF)
```

#### 1376. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11158` → after: `L11237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11237) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11158)

```diff
-           const ds = this.lq.uH.njs(this.heldItemState.e_),
+           const cF = this.Nk.dD.jFF(this.heldItemState.TE),
```

#### 1377. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11160-L11161` → after: `L11239-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11239-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11239-L11240) · [Before (L11160-L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11160-L11161)

```diff
-             Ys = null !== (fs = this.lq.sJs) && void 0 !== fs ? fs : this.lq.camera.Gds();
-           this.lq.xds(ds, Gs);
+             uF = null !== (KF = this.Nk.UKF) && void 0 !== KF ? KF : this.Nk.camera.ccF();
+           this.Nk.gFF(cF, AF);
```

#### 1378. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11164-L11165` → after: `L11243-L11244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11243-L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11243-L11244) · [Before (L11164-L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11164-L11165)

```diff
-           let rs = ((0, Ns.Yb)(Xs) - (0, Ns.Yb)(Ys)) * (180 / Math.PI) - 15;
-           rs = rs < 0 ? 360 + rs : rs, this.dir = Math.abs(Math.round(rs / 30) + 6) % 12 + 1, this.updateItemToStage(this.dir)
+           let bF = ((0, GF.Qb)(iF) - (0, GF.Qb)(uF)) * (180 / Math.PI) - 15;
+           bF = bF < 0 ? 360 + bF : bF, this.dir = Math.abs(Math.round(bF / 30) + 6) % 12 + 1, this.updateItemToStage(this.dir)
```

#### 1379. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11169` → after: `L11248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11248) · [Before (L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11169)

```diff
-         const ds = this.bloxd.TJs(this.lq.I5);
+         const cF = this.bloxd.psF(this.Nk.lN);
```

#### 1380. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11172` → after: `L11251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11251) · [Before (L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11172)

```diff
-           const fs = 1 === ss ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|dir${ss}`,
+           const KF = 1 === FF ? this.typeObj.meta.rootName : `${this.typeObj.meta.rootName}|meta|dir${FF}`,
```

#### 1381. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11178-L11179` → after: `L11257-L11258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11257-L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11257-L11258) · [Before (L11178-L11179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11178-L11179)

```diff
-     var uj = xs(40422),
-       gj = xs(856);
+     var tc = IF(40225),
+       Rc = IF(879);
```

#### 1382. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11182` → after: `L11261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11261) · [Before (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11182)

```diff
-       return void 0 !== ss && null !== ss && ss > 0 ? ss : void 0
+       return void 0 !== FF && null !== FF && FF > 0 ? FF : void 0
```

#### 1383. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11188` → after: `L11267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11267) · [Before (L11188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11188)

```diff
-     const Sj = 1e3 / gj.e.clientTicksPerSecond / 2,
+     const Mc = 1e3 / Rc.g.clientTicksPerSecond / 2,
```

#### 1384. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11206` → after: `L11285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11285) · [Before (L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11206)

```diff
-         const fs = this.restart ? ss : function(ss, ds, xs, fs, Bs) {
+         const KF = this.restart ? FF : function(FF, cF, IF, KF, sF) {
```

#### 1385. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11215-L11221` → after: `L11294-L11300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11294-L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11294-L11300) · [Before (L11215-L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11215-L11221)

```diff
-     var cj = xs(3409),
-       Hj = xs(41235),
-       vj = xs(41268),
-       Uj = xs(39488),
-       Tj = xs(788),
-       yj = xs(41679),
-       Zj = xs(744);
+     var Lc = IF(3339),
+       Cc = IF(40970),
+       xc = IF(41001),
+       ac = IF(39344),
+       qc = IF(785),
+       Pc = IF(41432),
+       Tc = IF(741);
```

#### 1386. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11224` → after: `L11303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11303) · [Before (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11224)

```diff
-         this.lq = void 0, this.gunTypeObj = void 0, this.wJ = void 0, this.lq = ss, this.gunTypeObj = ds, this.wJ = xs
+         this.Nk = void 0, this.gunTypeObj = void 0, this.FF = void 0, this.Nk = FF, this.gunTypeObj = cF, this.FF = IF
```

#### 1387. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11228-L11229` → after: `L11307-L11308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11307-L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11307-L11308) · [Before (L11228-L11229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11228-L11229)

```diff
-         if (this.wJ !== this.lq.I5) return;
-         const xs = null === (ds = (0, ws.e)().uH.TJs(this.wJ)) || void 0 === ds ? void 0 : ds.getItemAtSelectedSlot();
+         if (this.FF !== this.Nk.lN) return;
+         const IF = null === (cF = (0, QF.h)().dD.psF(this.FF)) || void 0 === cF ? void 0 : cF.getItemAtSelectedSlot();
```

#### 1388. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11233` → after: `L11312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11312) · [Before (L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11233)

```diff
-           if (!(0, Zj.P)(null === ds || void 0 === ds ? void 0 : ds[ss])) return ds[ss]
+           if (!(0, Tc.y)(null === cF || void 0 === cF ? void 0 : cF[FF])) return cF[FF]
```

#### 1389. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11237` → after: `L11316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11316) · [Before (L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11237)

```diff
-         } = (0, ws.d)().getMetaInfo(this.gunTypeObj.name), Gs = (0, ws.d)().getItemStat(this.wJ, Bs, "gunStats");
+         } = (0, QF.d)().getMetaInfo(this.gunTypeObj.name), AF = (0, QF.d)().getItemStat(this.FF, sF, "gunStats");
```

#### 1390. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11241` → after: `L11320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11320) · [Before (L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11241)

```diff
-         if (this.wJ === this.lq.I5) {
+         if (this.FF === this.Nk.lN) {
```

#### 1391. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11243` → after: `L11322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11322) · [Before (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11243)

```diff
-           return null !== ds && void 0 !== ds ? ds : (0, ws.d)().getItemStat(this.wJ, this.gunTypeObj.name, ss)
+           return null !== cF && void 0 !== cF ? cF : (0, QF.d)().getItemStat(this.FF, this.gunTypeObj.name, FF)
```

#### 1392. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11253` → after: `L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11332) · [Before (L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11253)

```diff
-             Xs = null !== Ys && void 0 !== Ys ? Ys : Bs,
+             iF = null !== uF && void 0 !== uF ? uF : sF,
```

#### 1393. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11255` → after: `L11334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11334) · [Before (L11255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11255)

```diff
-             Es = void 0 === rs ? Xs : 60 / rs * 1e3,
+             oF = void 0 === bF ? iF : 60 / bF * 1e3,
```

#### 1394. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11257-L11258` → after: `L11336-L11337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11336-L11337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11336-L11337) · [Before (L11257-L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11257-L11258)

```diff
-             Ns = null !== (xs = null !== (fs = null !== qs && void 0 !== qs ? qs : Ys) && void 0 !== fs ? fs : ss.cadenceMs) && void 0 !== xs ? xs : Bs,
-             Ks = void 0 !== (ws = ds.equipDelay) && null !== ws && ws >= 0 ? ws : void 0;
+             GF = null !== (IF = null !== (KF = null !== rF && void 0 !== rF ? rF : uF) && void 0 !== KF ? KF : FF.cadenceMs) && void 0 !== IF ? IF : sF,
+             kF = void 0 !== (QF = cF.equipDelay) && null !== QF && QF >= 0 ? QF : void 0;
```

#### 1395. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11260` → after: `L11339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11339) · [Before (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11260)

```diff
-           const Ls = ds => null !== Ks && void 0 !== Ks ? Ks : ds || void 0 !== qs ? void 0 : ss.equipDelay;
+           const YF = cF => null !== kF && void 0 !== kF ? kF : cF || void 0 !== rF ? void 0 : FF.equipDelay;
```

#### 1396. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11286` → after: `L11365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11365) · [Before (L11286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11286)

```diff
-             firstShotDue: void 0 === Bs ? fs + Rj(ss, ds) + Sj : xs + Math.max(Bs, Sj),
+             firstShotDue: void 0 === sF ? KF + fc(FF, cF) + Mc : IF + Math.max(sF, Mc),
```

#### 1397. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11293` → after: `L11372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11372) · [Before (L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11293)

```diff
-         return (0, Zj.P)(ss) ? this.gunTypeObj.burstCount : ss
+         return (0, Tc.y)(FF) ? this.gunTypeObj.burstCount : FF
```

#### 1398. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11298` → after: `L11377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11377) · [Before (L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11298)

```diff
-         return (0, Zj.P)(ds) ? null !== (ss = this.gunTypeObj.burstDelay) && void 0 !== ss ? ss : 0 : ds
+         return (0, Tc.y)(cF) ? null !== (FF = this.gunTypeObj.burstDelay) && void 0 !== FF ? FF : 0 : cF
```

#### 1399. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11302` → after: `L11381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11381) · [Before (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11302)

```diff
-         return (0, Zj.P)(ss) ? this.gunTypeObj.keepScopeOnShot : ss
+         return (0, Tc.y)(FF) ? this.gunTypeObj.keepScopeOnShot : FF
```

#### 1400. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11331-L11332` → after: `L11410-L11411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11410-L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11410-L11411) · [Before (L11331-L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11331-L11332)

```diff
-     var zj = xs(39843),
-       aj = xs(40828);
+     var yc = IF(39690),
+       lc = IF(40609);
```

#### 1401. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11336` → after: `L11415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11415) · [Before (L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11336)

```diff
-         this.lq = void 0, this.gunStats = void 0, this.hasVerticalInaccuracy = void 0, this.currInacc = void 0, this.nonMoveInacc = void 0, this.currMoveInacc = void 0, this.prevBroadcastedInacc = void 0, this.ticksSinceBroadcast = void 0, this.lastTick = void 0, this.isAiming =  … [truncated]
+         this.Nk = void 0, this.gunStats = void 0, this.hasVerticalInaccuracy = void 0, this.currInacc = void 0, this.nonMoveInacc = void 0, this.currMoveInacc = void 0, this.prevBroadcastedInacc = void 0, this.ticksSinceBroadcast = void 0, this.lastTick = void 0, this.isAiming =  … [truncated]
```

#### 1402. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11361-L11365` → after: `L11440-L11444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11440-L11444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11440-L11444) · [Before (L11361-L11365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11361-L11365)

```diff
-         const Bs = this.lq.uH.Uss(this.lq.I5),
-           Gs = (Bs.RL[0] ** 2 + Bs.RL[2] ** 2) ** .5,
-           Ys = Math.max(this.lq.oR.runningSpeed, this.lq.oR.walkingSpeed) * this.lq.uH.vJs(this.lq.I5).speedMultiplier.getTotalMultipliedVal(),
-           Xs = fs.inaccuracyStanding + Gs / Ys * fs.inaccuracyMovement + fs.yVelocityInaccuracy * Math.abs(Bs.RL[1]);
-         0 === Ys || (Xs >= this.currMoveInacc ? this.currMoveInacc = Xs : this.currMoveInacc = this.decreaseInacc(this.currMoveInacc, Xs, xs)), 0 !== this.nonMoveInacc && (this.nonMoveInacc = this.decreaseInacc(this.nonMoveInacc, 0, xs));
+         const sF = this.Nk.dD.P_(this.Nk.lN),
+           AF = (sF.TB[0] ** 2 + sF.TB[2] ** 2) ** .5,
+           uF = Math.max(this.Nk.mV.runningSpeed, this.Nk.mV.walkingSpeed) * this.Nk.dD.tsF(this.Nk.lN).speedMultiplier.getTotalMultipliedVal(),
+           iF = KF.inaccuracyStanding + AF / uF * KF.inaccuracyMovement + KF.yVelocityInaccuracy * Math.abs(sF.TB[1]);
+         0 === uF || (iF >= this.currMoveInacc ? this.currMoveInacc = iF : this.currMoveInacc = this.decreaseInacc(this.currMoveInacc, iF, IF)), 0 !== this.nonMoveInacc && (this.nonMoveInacc = this.decreaseInacc(this.nonMoveInacc, 0, IF));
```

#### 1403. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11372` → after: `L11451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11451) · [Before (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11372)

```diff
-         return fs < .05 ? ds : Math.max(ss - xs * this.gunStats.getStat("recoveryRate") * fs, ds)
+         return KF < .05 ? cF : Math.max(FF - IF * this.gunStats.getStat("recoveryRate") * KF, cF)
```

#### 1404. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11375` → after: `L11454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11454) · [Before (L11375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11375)

```diff
-         const ds = this.currInacc * Lj.l,
+         const cF = this.currInacc * Yc.g,
```

#### 1405. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11377-L11379` → after: `L11456-L11458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11456-L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11456-L11458) · [Before (L11377-L11379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11377-L11379)

```diff
-             LE: xs,
-             EBs: fs
-           } = (0, aj.e)(ss),
+             tG: IF,
+             FAF: KF
+           } = (0, lc.h)(FF),
```

#### 1406. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11382` → after: `L11461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11461) · [Before (L11382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11382)

```diff
-         return (0, aj.d)(xs + Bs, fs + Gs)
+         return (0, lc.e)(IF + sF, KF + AF)
```

#### 1407. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11385-L11388` → after: `L11464-L11467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11464-L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11464-L11467) · [Before (L11385-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11385-L11388)

```diff
-     var oj = xs(40833),
-       mj = xs(41142),
-       Ij = xs(40737),
-       Qj = xs(40542);
+     var Oc = IF(40611),
+       Uc = IF(40889),
+       hc = IF(40522),
+       mc = IF(40358);
```

#### 1408. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11391-L11393` → after: `L11470-L11472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11470-L11472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11470-L11472) · [Before (L11391-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11391-L11393)

```diff
-       nj = new Fs.kK(0, .6, .5),
-       Mj = new Fs.kK(0, .5 * -Math.PI, Math.PI),
-       tj = new Fs.kK(.12, .12, .12),
+       jc = new BF.vY(0, .6, .5),
+       Nc = new BF.vY(0, .5 * -Math.PI, Math.PI),
+       wc = new BF.vY(.12, .12, .12),
```

#### 1409. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11396` → after: `L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11475) · [Before (L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11396)

```diff
-     class sd extends Ls.d {
+     class Wc extends YF.b {
```

#### 1410. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11398-L11400` → after: `L11477-L11479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11477-L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11477-L11479) · [Before (L11398-L11400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11398-L11400)

```diff
-         super(ss, ds, xs, Bs), this.breakingItem = void 0, this.firing = void 0, this.burstRemaining = void 0, this.burstSchedule = void 0, this.wasFiringLastTick = void 0, this.didShootLastTick = void 0, this.attemptAiming = void 0, this.aiming = void 0, this.fireSchedule = void … [truncated]
-         const Gs = this.lq.CE.x_();
-         if (this.heldItemState.e_ === this.lq.I5) {
+         super(FF, cF, IF, sF), this.breakingItem = void 0, this.firing = void 0, this.burstRemaining = void 0, this.burstSchedule = void 0, this.wasFiringLastTick = void 0, this.didShootLastTick = void 0, this.attemptAiming = void 0, this.aiming = void 0, this.fireSchedule = void … [truncated]
+         const AF = this.Nk.UG.vN();
+         if (this.heldItemState.TE === this.Nk.lN) {
```

#### 1411. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11404` → after: `L11483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11483) · [Before (L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11404)

```diff
-             Dw: Gs,
+             bB: AF,
```

#### 1412. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11412` → after: `L11491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11491) · [Before (L11412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11412)

```diff
-           }).mirror, this.bulletBlockedBillboardPlane = (0, mj.q)(ss.CE, "bulletBlockedBillboardPlane", (0, Ij.f)({
+           }).mirror, this.bulletBlockedBillboardPlane = (0, Uc.r)(FF.UG, "bulletBlockedBillboardPlane", (0, hc.h)({
```

#### 1413. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11415` → after: `L11494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11494) · [Before (L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11415)

```diff
-           })), this.bulletBlockedBillboardPlane.material = this.bulletBlockedBillboardMat, this.bulletBlockedBillboardPlane.dW(!1), ss.CE.xL(this.bulletBlockedBillboardPlane, !1), this.ticksSinceAttackBlockedBillboardUpdate = 0
+           })), this.bulletBlockedBillboardPlane.material = this.bulletBlockedBillboardMat, this.bulletBlockedBillboardPlane.pR(!1), FF.UG.kB(this.bulletBlockedBillboardPlane, !1), this.ticksSinceAttackBlockedBillboardUpdate = 0
```

#### 1414. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11421` → after: `L11500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11500) · [Before (L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11421)

```diff
-         super.selected(ss), this.breakingItem.reset(), this.breakingItem.selected(ss), this.gunTypeObj = ss, this.gunStats = new Cj(this.lq, ss, this.heldItemState.e_), this.heldItemState.e_ === this.lq.I5 && this.preloadSounds(), this.firing = !1, this.burstRemaining = 0, this.b … [truncated]
+         super.selected(FF), this.breakingItem.reset(), this.breakingItem.selected(FF), this.gunTypeObj = FF, this.gunStats = new dc(this.Nk, FF, this.heldItemState.TE), this.heldItemState.TE === this.Nk.lN && this.preloadSounds(), this.firing = !1, this.burstRemaining = 0, this.b … [truncated]
```

#### 1415. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11424` → after: `L11503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11503) · [Before (L11424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11424)

```diff
-           Bs = (null !== (ds = this.lastShots.get(this.gunTypeObj.name)) && void 0 !== ds ? ds : -1 / 0) + this.gunStats.getIntervalMs(xs) / 1.2 + Sj,
+           sF = (null !== (cF = this.lastShots.get(this.gunTypeObj.name)) && void 0 !== cF ? cF : -1 / 0) + this.gunStats.getIntervalMs(IF) / 1.2 + Mc,
```

#### 1416. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11426` → after: `L11505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11505) · [Before (L11426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11426)

```diff
-         this.fireSchedule = new Wj(bj), this.pressedAt = 0, this.wasDueLastTick = !1, this.fireSchedule.arm(Gs), this.soundLastRoundFired = fs.soundLastRoundFired, this.aimChangeTime = 0, this.reloadStartTime = 0, this.firstPersonGunMeshScaling = .055, this.smallMuzzleFlashScale  … [truncated]
+         this.fireSchedule = new Dc(ec), this.pressedAt = 0, this.wasDueLastTick = !1, this.fireSchedule.arm(AF), this.soundLastRoundFired = KF.soundLastRoundFired, this.aimChangeTime = 0, this.reloadStartTime = 0, this.firstPersonGunMeshScaling = .055, this.smallMuzzleFlashScale  … [truncated]
```

#### 1417. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11431` → after: `L11510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11510) · [Before (L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11431)

```diff
-         })), this.cachedZoomLevel = this.lq.camera.ejs, this.inaccuracyCalculator = null, this.heldItemState.e_ === this.lq.I5 && (this.inaccuracyCalculator = new lj(this.lq, ss, this.gunStats), this.lq.camera.bjs.bds(this.gunStats.getStat("kickbackDecreaseRate"))), this.lastGunS … [truncated]
+         })), this.cachedZoomLevel = this.Nk.camera.MFF, this.inaccuracyCalculator = null, this.heldItemState.TE === this.Nk.lN && (this.inaccuracyCalculator = new Hc(this.Nk, FF, this.gunStats), this.Nk.camera.CFF.tcF(this.gunStats.getStat("kickbackDecreaseRate"))), this.lastGunS … [truncated]
```

#### 1418. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11435` → after: `L11514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11514) · [Before (L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11435)

```diff
-         this.muzzleParticleEmitter && !this.muzzleParticleEmitter.vy() || (null === (ss = this.muzzleParticleSystem) || void 0 === ss || ss.dispose(), this.createMuzzleEmitter())
+         this.muzzleParticleEmitter && !this.muzzleParticleEmitter.Ix() || (null === (FF = this.muzzleParticleSystem) || void 0 === FF || FF.dispose(), this.createMuzzleEmitter())
```

#### 1419. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11475` → after: `L11554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11554) · [Before (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11475)

```diff
-           blendMode: cj.f.Standard
+           blendMode: Lc.g.Standard
```

#### 1420. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11481-L11482` → after: `L11560-L11561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11560-L11561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11560-L11561) · [Before (L11481-L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11481-L11482)

```diff
-         (super.reset(), this.aiming && this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel), this.firing = !1, this.burstRemaining = 0, this.burstSchedule = new Wj(bj), this.aiming = !1, this.attemptAiming = !1, this.fireSchedule = new Wj(bj), this.p … [truncated]
-         Ks.k.unsubscribe(this.networkedPlayerShotSub), null === (ss = this.bulletBlockedBillboardPlane) || void 0 === ss || ss.dW(!1);
+         (super.reset(), this.aiming && this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel), this.firing = !1, this.burstRemaining = 0, this.burstSchedule = new Dc(ec), this.aiming = !1, this.attemptAiming = !1, this.fireSchedule = new Dc(ec), this.p … [truncated]
+         kF.k.unsubscribe(this.networkedPlayerShotSub), null === (FF = this.bulletBlockedBillboardPlane) || void 0 === FF || FF.pR(!1);
```

#### 1421. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11491` → after: `L11570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11570) · [Before (L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11491)

```diff
-         null !== ss && this.muzzleParticleEmitter && this.lq.CE.B_.detachTransformNodeIfFound(this.muzzleParticleEmitter, ss, 0), super.releaseThirdPersonThinObject()
+         null !== FF && this.muzzleParticleEmitter && this.Nk.UG.Jw.detachTransformNodeIfFound(this.muzzleParticleEmitter, FF, 0), super.releaseThirdPersonThinObject()
```

#### 1422. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11497` → after: `L11576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11576) · [Before (L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11497)

```diff
-       tBs() {
+       nAF() {
```

#### 1423. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11503-L11504` → after: `L11582-L11583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11582-L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11582-L11583) · [Before (L11503-L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11503-L11504)

```diff
-       kBs() {
-         return this.breakingItem.kBs(), this.firing = !1, {
+       UAF() {
+         return this.breakingItem.UAF(), this.firing = !1, {
```

#### 1424. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11509` → after: `L11588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11588) · [Before (L11509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11509)

```diff
-       jKs() {
+       LkF() {
```

#### 1425. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11511` → after: `L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11590) · [Before (L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11511)

```diff
-         return ss.tookAction ? ss : (this.secondaryHeld = !0, this.updateAttemptAiming(), {
+         return FF.tookAction ? FF : (this.secondaryHeld = !0, this.updateAttemptAiming(), {
```

#### 1426. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11516` → after: `L11595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11595) · [Before (L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11516)

```diff
-       QBs() {
+       OAF() {
```

#### 1427. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11537-L11538` → after: `L11616-L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11616-L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11616-L11617) · [Before (L11537-L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11537-L11538)

```diff
-       nBs() {
-         return this.breakingItem.nBs(), !0
+       hAF() {
+         return this.breakingItem.hAF(), !0
```

#### 1428. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11563` → after: `L11642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11642) · [Before (L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11563)

```diff
-         fs && this.lastShots.set(this.gunTypeObj.name, ds), !this.firing || this.gunStats.getStat("autoFireWithMouse") || xs || (this.firing = !1), this.heldItemState.e_ === this.lq.I5 && (0 !== this.lq.camera.Rjs ? this.updateAttackBlockedBillboard() : this.bulletBlockedBillboar … [truncated]
+         KF && this.lastShots.set(this.gunTypeObj.name, cF), !this.firing || this.gunStats.getStat("autoFireWithMouse") || IF || (this.firing = !1), this.heldItemState.TE === this.Nk.lN && (0 !== this.Nk.camera.eFF ? this.updateAttackBlockedBillboard() : this.bulletBlockedBillboar … [truncated]
```

#### 1429. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11571` → after: `L11650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11650) · [Before (L11571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11571)

```diff
-         fs > 0 ? "sniper" === Bs && yj.g.setMultiplierType("sniperScope", 1 / (1 + 5 * fs)) : "sniper" === Bs && yj.g.removeMultiplier("sniperScope");
+         KF > 0 ? "sniper" === sF && Pc.i.setMultiplierType("sniperScope", 1 / (1 + 5 * KF)) : "sniper" === sF && Pc.i.removeMultiplier("sniperScope");
```

#### 1430. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11575` → after: `L11654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11654) · [Before (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11575)

```diff
-           this.lq.CE.Cqs(this.mesh, !ss && this.heldItemState._visible)
+           this.Nk.UG.GGF(this.mesh, !FF && this.heldItemState._visible)
```

#### 1431. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11580` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11659) · [Before (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11580)

```diff
-         this.aimChangeTime = performance.now(), Ks.k.EE("aimingOverlay", this.gunStats.getStat("scopeType")), this.lq.uH.GBs().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !1), this.cachedZoomLevel = this.bloxd.client.cameraController.getZoomDistance(), this.bloxd.cl … [truncated]
+         this.aimChangeTime = performance.now(), kF.k.YG("aimingOverlay", this.gunStats.getStat("scopeType")), this.Nk.dD.EsF().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !1), this.cachedZoomLevel = this.bloxd.client.cameraController.getZoomDistance(), this.bloxd.cl … [truncated]
```

#### 1432. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11583` → after: `L11662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11662) · [Before (L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11583)

```diff
-         this.aimChangeTime = performance.now(), Ks.k.EE("aimingOverlay", "none"), this.lq.uH.GBs().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !0), this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel)
+         this.aimChangeTime = performance.now(), kF.k.YG("aimingOverlay", "none"), this.Nk.dD.EsF().canRunCombinator.setBooleanType("canRunBecauseNotAiming", !0), this.bloxd.client.cameraController.setCameraZoomNoValidation(this.cachedZoomLevel)
```

#### 1433. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11592` → after: `L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11671) · [Before (L11592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11592)

```diff
-         if (this.updateMuzzleFlashFromRenderTick(), !this.lq.CE.Pw) return;
+         if (this.updateMuzzleFlashFromRenderTick(), !this.Nk.UG.IB) return;
```

#### 1434. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11594` → after: `L11673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11673) · [Before (L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11594)

```diff
-         null !== ds && this.lq.CE.B_.getActuallyVisible(ds) && this._updateHeldMeshLighting()
+         null !== cF && this.Nk.UG.Jw.getActuallyVisible(cF) && this._updateHeldMeshLighting()
```

#### 1435. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11600` → after: `L11679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11679) · [Before (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11600)

```diff
-         this.muzzleParticleEmitter && !(0, Qj.h)(this.muzzleParticleEmitter) && null !== this.liveThirdPersonThinObjectId() && (this.muzzleParticleEmitter.position._isDirty = !0)
+         this.muzzleParticleEmitter && !(0, mc.d)(this.muzzleParticleEmitter) && null !== this.liveThirdPersonThinObjectId() && (this.muzzleParticleEmitter.position._isDirty = !0)
```

#### 1436. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11605` → after: `L11684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11684) · [Before (L11605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11605)

```diff
-       DNs() {
+       ekF() {
```

#### 1437. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11609` → after: `L11688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11688) · [Before (L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11609)

```diff
-           return this.mesh.yE.set(ss, ss, ss), this.mesh.rotation.set(0, .5 * Math.PI, 0), this.mesh.parent = this.lq.CE.camera, (0, is.s)(this.mesh, 0, 0, 0), this.ensureMuzzleEmitter(), this.muzzleParticleEmitter.parent = this.mesh, this.placeMuzzleEmitter(ss, ss, ss), void thi … [truncated]
+           return this.mesh.HG.set(FF, FF, FF), this.mesh.rotation.set(0, .5 * Math.PI, 0), this.mesh.parent = this.Nk.UG.camera, (0, JF.r)(this.mesh, 0, 0, 0), this.ensureMuzzleEmitter(), this.muzzleParticleEmitter.parent = this.mesh, this.placeMuzzleEmitter(FF, FF, FF), void thi … [truncated]
```

#### 1438. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11611` → after: `L11690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11690) · [Before (L11611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11611)

```diff
-         this.lq.CE.Cqs(this.mesh, !1);
+         this.Nk.UG.GGF(this.mesh, !1);
```

#### 1439. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11615` → after: `L11694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11694) · [Before (L11615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11615)

```diff
-           return void(null !== ss && this.lq.CE.B_.setVisibility(ss, !1))
+           return void(null !== FF && this.Nk.UG.Jw.setVisibility(FF, !1))
```

#### 1440. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11625` → after: `L11704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11704) · [Before (L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11625)

```diff
-         if ("arm" === ss) return void(0, Os.h)(this.typeObj, ds.itemOffset, this.thirdPersonPose);
+         if ("arm" === FF) return void(0, SF.f)(this.typeObj, cF.itemOffset, this.thirdPersonPose);
```

#### 1441. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11629` → after: `L11708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11708) · [Before (L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11629)

```diff
-           yE: Xs
+           HG: iF
```

#### 1442. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11631` → after: `L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11710) · [Before (L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11631)

```diff
-         this.thirdPersonPose.usesQuaternion = !1, Xs.Xk(tj);
+         this.thirdPersonPose.usesQuaternion = !1, iF.vy(wc);
```

#### 1443. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11633-L11635` → after: `L11712-L11714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11712-L11714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11712-L11714) · [Before (L11633-L11635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11633-L11635)

```diff
-           Es = nj.x + (null !== (xs = null === rs || void 0 === rs ? void 0 : rs[0]) && void 0 !== xs ? xs : 0),
-           qs = nj.y + (null !== (fs = null === rs || void 0 === rs ? void 0 : rs[1]) && void 0 !== fs ? fs : 0),
-           Ns = nj.z + (null !== (Bs = null === rs || void 0 === rs ? void 0 : rs[2]) && void 0 !== Bs ? Bs : 0),
+           oF = jc.x + (null !== (IF = null === bF || void 0 === bF ? void 0 : bF[0]) && void 0 !== IF ? IF : 0),
+           rF = jc.y + (null !== (KF = null === bF || void 0 === bF ? void 0 : bF[1]) && void 0 !== KF ? KF : 0),
+           GF = jc.z + (null !== (sF = null === bF || void 0 === bF ? void 0 : bF[2]) && void 0 !== sF ? sF : 0),
```

#### 1444. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11639-L11640` → after: `L11718-L11719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11718-L11719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11718-L11719) · [Before (L11639-L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11639-L11640)

```diff
-           Fs.kK.TransformCoordinatesFromFloatsToRef(Es, qs, Ns, ss, Gs), Ys.Bfs(Mj.x + Ks[0], Mj.y + Ks[1], Mj.z + Ks[2])
-         } else Gs.Bfs(Es, qs, Ns), Ys.Bfs(Mj.x, Mj.y, Mj.z)
+           BF.vY.TransformCoordinatesFromFloatsToRef(oF, rF, GF, FF, AF), uF.gIF(Nc.x + kF[0], Nc.y + kF[1], Nc.z + kF[2])
+         } else AF.gIF(oF, rF, GF), uF.gIF(Nc.x, Nc.y, Nc.z)
```

#### 1445. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11646` → after: `L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11725) · [Before (L11646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11646)

```diff
-         const ds = this.lq.CE.B_;
+         const cF = this.Nk.UG.Jw;
```

#### 1446. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11649` → after: `L11728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11728) · [Before (L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11649)

```diff
-           yE: xs
+           HG: IF
```

#### 1447. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11660` → after: `L11739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11739) · [Before (L11660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11660)

```diff
-         Bs.yE.set(Ys / Math.abs(ss), Ys / Math.abs(ds), Ys / Math.abs(xs))
+         sF.HG.set(uF / Math.abs(FF), uF / Math.abs(cF), uF / Math.abs(IF))
```

#### 1448. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11667` → after: `L11746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11746) · [Before (L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11667)

```diff
-         if (console.assert(this.heldItemState.e_ === this.lq.I5, "fireBulletLocal should only be called for local player."), this.reloading) return !1;
+         if (console.assert(this.heldItemState.TE === this.Nk.lN, "fireBulletLocal should only be called for local player."), this.reloading) return !1;
```

#### 1449. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11669` → after: `L11748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11748) · [Before (L11669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11669)

```diff
-         const xs = this.lq.uH.TJs(this.lq.I5),
+         const IF = this.Nk.dD.psF(this.Nk.lN),
```

#### 1450. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11672` → after: `L11751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11751) · [Before (L11672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11672)

```diff
-           Gs = null !== (ds = this.gunStats.getStat("shotPelletCount")) && void 0 !== ds ? ds : 1;
+           AF = null !== (cF = this.gunStats.getStat("shotPelletCount")) && void 0 !== cF ? cF : 1;
```

#### 1451. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11688` → after: `L11767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11767) · [Before (L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11688)

```diff
-               VX: Ns,
+               Nr: GF,
```

#### 1452. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11693` → after: `L11772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11772) · [Before (L11693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11693)

```diff
-             us = null !== (Os = gj.e.lifeformMeshToBodyPart[ws]) && void 0 !== Os ? Os : Ks;
+             tF = null !== (SF = Rc.g.lifeformMeshToBodyPart[QF]) && void 0 !== SF ? SF : kF;
```

#### 1453. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11695` → after: `L11774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11774) · [Before (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11695)

```diff
-           const gs = fs === vj.c.HIT_ENTITY && (null === (ps = this.lq.sV[this.lq.I5][Bs]) || void 0 === ps ? void 0 : ps.canAttack) && !this.lq.sV[this.lq.I5][Bs]._invincible;
+           const RF = KF === xc.c.HIT_ENTITY && (null === (VF = this.Nk.cJ[this.Nk.lN][sF]) || void 0 === VF ? void 0 : VF.canAttack) && !this.Nk.cJ[this.Nk.lN][sF]._invincible;
```

#### 1454. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11697-L11698` → after: `L11776-L11777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11776-L11777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11776-L11777) · [Before (L11697-L11698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11697-L11698)

```diff
-             VX: Ns,
-             FX: Xs,
+             Nr: GF,
+             wr: iF,
```

#### 1455. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11700-L11701` → after: `L11779-L11780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11779-L11780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11779-L11780) · [Before (L11700-L11701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11700-L11701)

```diff
-               wJ: Bs,
-               iX: us
+               FF: sF,
+               Er: tF
```

#### 1456. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11703-L11704` → after: `L11782-L11783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11782-L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11782-L11783) · [Before (L11703-L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11703-L11704)

```diff
-               wJ: null,
-               iX: null
+               FF: null,
+               Er: null
```

#### 1457. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11707` → after: `L11786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11786) · [Before (L11707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11707)

```diff
-         }(0, ws.d)().client.gameRecorder.recordBulletShot(this.heldItemState.e_, rs);
+         }(0, QF.d)().client.gameRecorder.recordBulletShot(this.heldItemState.TE, bF);
```

#### 1458. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11709-L11713` → after: `L11788-L11792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11788-L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11788-L11792) · [Before (L11709-L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11709-L11713)

```diff
-           qX: fs.name,
-           NX: (0, ws.d)().client.getMsgHandler().TBs.state.tickCounter,
-           KX: qs,
-           wX: Ys,
-           uB: Bs
+           hr: KF.name,
+           mr: (0, QF.d)().client.getMsgHandler().eAF.state.tickCounter,
+           nr: rF,
+           Zr: uF,
+           Gu: sF
```

#### 1459. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11715` → after: `L11794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11794) · [Before (L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11715)

```diff
-         if ((0, Xs.sendColyMessage)(ns.Sj, us), Ls) {
+         if ((0, iF.sendColyMessage)(jF.Oj, tF), YF) {
```

#### 1460. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11717` → after: `L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11796) · [Before (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11717)

```diff
-           const ss = this.lq.oR,
+           const FF = this.Nk.mV,
```

#### 1461. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11719-L11723` → after: `L11798-L11802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11798-L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11798-L11802) · [Before (L11719-L11723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11719-L11723)

```diff
-             xs = null !== (gs = null === (es = fs.attributes.customAttributes) || void 0 === es ? void 0 : es.enchantments) && void 0 !== gs ? gs : {},
-             Bs = ds.getEffectLevel(this.lq.I5, "Damage"),
-             Gs = ds.getEffectLevel(this.lq.I5, "Rested Damage"),
-             Xs = null !== (Rs = xs.Damage) && void 0 !== Rs ? Rs : 0,
-             rs = null !== (Ss = xs["Critical Damage"]) && void 0 !== Ss ? Ss : 0;
+             IF = null !== (RF = null === (pF = KF.attributes.customAttributes) || void 0 === pF ? void 0 : pF.enchantments) && void 0 !== RF ? RF : {},
+             sF = cF.getEffectLevel(this.Nk.lN, "Damage"),
+             AF = cF.getEffectLevel(this.Nk.lN, "Rested Damage"),
+             iF = null !== (fF = IF.Damage) && void 0 !== fF ? fF : 0,
+             bF = null !== (MF = IF["Critical Damage"]) && void 0 !== MF ? MF : 0;
```

#### 1462. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11725-L11726` → after: `L11804-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11804-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11804-L11805) · [Before (L11725-L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11725-L11726)

```diff
-               wJ: fs,
-               iX: qs
+               FF: KF,
+               Er: rF
```

#### 1463. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11730` → after: `L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11809) · [Before (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11730)

```diff
-             const xs = this.lq.sV[this.lq.I5][fs];
+             const IF = this.Nk.cJ[this.Nk.lN][KF];
```

#### 1464. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11735` → after: `L11814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11814) · [Before (L11735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11735)

```diff
-             ws = (0, Ns.q)(ws, Bs, Gs, Xs), "Head" === qs && rs > 0 && (ws *= 1 + .08 * rs);
+             QF = (0, GF.p)(QF, sF, AF, iF), "Head" === rF && bF > 0 && (QF *= 1 + .08 * bF);
```

#### 1465. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11737` → after: `L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11816) · [Before (L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11737)

```diff
-               Vs = (0, Ns.T)(xs._armourReductionSum, xs._protectionEnchantSum, ds.getEffectLevel(fs, "Damage Reduction"), ds.getEffectLevel(fs, "Weakness"), xs._receivingDamageMultiplier),
+               zF = (0, GF.O)(IF._armourReductionSum, IF._protectionEnchantSum, cF.getEffectLevel(KF, "Damage Reduction"), cF.getEffectLevel(KF, "Weakness"), IF._receivingDamageMultiplier),
```

#### 1466. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11739` → after: `L11818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11818) · [Before (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11739)

```diff
-             Ks.k.EE("shotPlayer", {
+             kF.k.YG("shotPlayer", {
```

#### 1467. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11746-L11747` → after: `L11825-L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11825-L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11825-L11826) · [Before (L11746-L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11746-L11747)

```diff
-           Ks.k.EE("localGunHitmarker", {
-             ss: Vs
+           kF.k.YG("localGunHitmarker", {
+             Ss: zF
```

#### 1468. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11750` → after: `L11829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11829) · [Before (L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11750)

```diff
-         Ks.k.EE("localPlayerNewShotsLeft", fs.attributes.customAttributes.shotsLeft);
+         kF.k.YG("localPlayerNewShotsLeft", KF.attributes.customAttributes.shotsLeft);
```

#### 1469. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11756` → after: `L11835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11835) · [Before (L11756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11756)

```diff
-         return this.inaccuracyCalculator.shot(ss), this.lq.camera.bjs.add(vs), 0 === this.getShotsLeftCount() && this.reload(ss), !0
+         return this.inaccuracyCalculator.shot(FF), this.Nk.camera.CFF.add(xF), 0 === this.getShotsLeftCount() && this.reload(FF), !0
```

#### 1470. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11768-L11769` → after: `L11847-L11848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11847-L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11847-L11848) · [Before (L11768-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11768-L11769)

```diff
-           uH: Xs
-         } = this.lq, rs = this.bloxd.hjs(this.heldItemState.e_), Es = this.pickActionHelper.pickWeaponRaycast(ss, ds, this.bulletReachDistance, {
+           dD: iF
+         } = this.Nk, bF = this.bloxd.NFF(this.heldItemState.TE), oF = this.pickActionHelper.pickWeaponRaycast(FF, cF, this.bulletReachDistance, {
```

#### 1471. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11775` → after: `L11854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11854) · [Before (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11775)

```diff
-           Ess: ws,
+           i_: QF,
```

#### 1472. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11777-L11778` → after: `L11856-L11857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11856-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11856-L11857) · [Before (L11777-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11777-L11778)

```diff
-         } = Es, Vs = null !== (Gs = Es.globalRayOrigin) && void 0 !== Gs ? Gs : Bs().copy(kj, this.bloxd.getLifeformEyePos(this.heldItemState.e_, !1)), Fs = null !== (Ys = Es.distanceTravelled) && void 0 !== Ys ? Ys : this.bulletReachDistance, is = Bs().gq(Pj, Vs, ds, 2.5 * rs),  … [truncated]
-         Xs.R_(Os, "hidingMeshManager", {
+         } = oF, zF = null !== (AF = oF.globalRayOrigin) && void 0 !== AF ? AF : sF().copy(nc, this.bloxd.getLifeformEyePos(this.heldItemState.TE, !1)), BF = null !== (uF = oF.distanceTravelled) && void 0 !== uF ? uF : this.bulletReachDistance, JF = sF().pk(Zc, zF, cF, 2.5 * bF),  … [truncated]
+         iF.XE(SF, "hidingMeshManager", {
```

#### 1473. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11781` → after: `L11860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11860) · [Before (L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11781)

```diff
-             Xs.R_(Os, Xs.names.mesh, {
+             iF.XE(SF, iF.names.mesh, {
```

#### 1474. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11783` → after: `L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11862) · [Before (L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11783)

```diff
-               AEs: !0
+               krF: !0
```

#### 1475. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11787` → after: `L11866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11866) · [Before (L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11787)

```diff
-             Xs.S_(Os, Xs.names.mesh)
+             iF.yE(SF, iF.names.mesh)
```

#### 1476. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11792-L11793` → after: `L11871-L11872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11871-L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11871-L11872) · [Before (L11792-L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11792-L11793)

```diff
-           Rr: "bullet"
-         }), Xs.R_(Os, "bullet", {
+           Bb: "bullet"
+         }), iF.XE(SF, "bullet", {
```

#### 1477. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11808` → after: `L11887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11887) · [Before (L11808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11808)

```diff
-           VX: us,
+           Nr: tF,
```

#### 1478. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11813` → after: `L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11892) · [Before (L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11813)

```diff
-         return "head" === this.lq.oR.gunshotOrigin ? "head" : "default"
+         return "head" === this.Nk.mV.gunshotOrigin ? "head" : "default"
```

#### 1479. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11816` → after: `L11895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11895) · [Before (L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11816)

```diff
-         return this.heldItemState.e_ === this.lq.I5 && !0 === ts.c.get("clientEscMenuOptions").showWeaponRaycasts
+         return this.heldItemState.TE === this.Nk.lN && !0 === wF.c.get("clientEscMenuOptions").showWeaponRaycasts
```

#### 1480. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11820` → after: `L11899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11899) · [Before (L11820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11820)

```diff
-         const xs = this.heldItemState.e_ === this.lq.I5,
+         const IF = this.heldItemState.TE === this.Nk.lN,
```

#### 1481. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11824` → after: `L11903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11903) · [Before (L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11824)

```diff
-           if (fs && null === this.lq.uH.TJs(this.lq.I5).findItem("Ammo")) return
+           if (KF && null === this.Nk.dD.psF(this.Nk.lN).findItem("Ammo")) return
```

#### 1482. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11829-L11830` → after: `L11908-L11909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11908-L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11908-L11909) · [Before (L11829-L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11829-L11830)

```diff
-           (0, Xs.sendColyMessage)(ns.Aj, {
-             uB: ss
+           (0, iF.sendColyMessage)(jF.rj, {
+             Gu: FF
```

#### 1483. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11834` → after: `L11913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11913) · [Before (L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11834)

```diff
-         this.heldItemState.e_ === this.lq.I5 && Ks.k.EE("middleScreenBarInitiate", {
+         this.heldItemState.TE === this.Nk.lN && kF.k.YG("middleScreenBarInitiate", {
```

#### 1484. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11836` → after: `L11915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11915) · [Before (L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11836)

```diff
-           hd: !0,
+           bA: !0,
```

#### 1485. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11839` → after: `L11918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11918) · [Before (L11839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11839)

```diff
-           this.reloading = !1, this.numBulletsReloading = 0, this.reloadTimeouts = [], this.heldItemState.e_ === this.lq.I5 && (this.setShotsLeft(this.gunStats.getStat("clipSize")), Ks.k.EE("localPlayerNewShotsLeft", this.getShotsLeftCount()))
+           this.reloading = !1, this.numBulletsReloading = 0, this.reloadTimeouts = [], this.heldItemState.TE === this.Nk.lN && (this.setShotsLeft(this.gunStats.getStat("clipSize")), kF.k.YG("localPlayerNewShotsLeft", this.getShotsLeftCount()))
```

#### 1486. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11841` → after: `L11920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11920) · [Before (L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11841)

```diff
-         const Gs = this.heldItemState.e_ === this.lq.I5 ? Hj.f.firstPersonReload : Hj.f.thirdPersonReload,
+         const AF = this.heldItemState.TE === this.Nk.lN ? Cc.h.firstPersonReload : Cc.h.thirdPersonReload,
```

#### 1487. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11843-L11844` → after: `L11922-L11923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11922-L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11922-L11923) · [Before (L11843-L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11843-L11844)

```diff
-             const ds = (0, Uj.e)(ss);
-             void 0 !== ds && wj.b.play(ds, Gs, this.heldItemState.e_, void 0, void 0)
+             const cF = (0, ac.h)(FF);
+             void 0 !== cF && Qc.c.play(cF, AF, this.heldItemState.TE, void 0, void 0)
```

#### 1488. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11851` → after: `L11930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11930) · [Before (L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11851)

```diff
-           Ys(`${rs}_load_bullet_`);
+           uF(`${bF}_load_bullet_`);
```

#### 1489. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11853` → after: `L11932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11932) · [Before (L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11853)

```diff
-             Ys(`${rs}_load_bullet_`)
+             uF(`${bF}_load_bullet_`)
```

#### 1490. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11856` → after: `L11935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11935) · [Before (L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11856)

```diff
-             Ys(`${rs}_cock_`)
+             uF(`${bF}_cock_`)
```

#### 1491. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11860-L11861` → after: `L11939-L11940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11939-L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11939-L11940) · [Before (L11860-L11861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11860-L11861)

```diff
-           Ys(`${rs}_magazine_unload_`), this.reloadTimeouts.push(setTimeout((() => {
-             Ys(`${rs}_magazine_load_`)
+           uF(`${bF}_magazine_unload_`), this.reloadTimeouts.push(setTimeout((() => {
+             uF(`${bF}_magazine_load_`)
```

#### 1492. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11863` → after: `L11942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11942) · [Before (L11863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11863)

```diff
-             Ys(`${rs}_cock_`)
+             uF(`${bF}_cock_`)
```

#### 1493. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11881` → after: `L11960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11960) · [Before (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11881)

```diff
-           return ds < xs ? ds / xs : ds > ss - xs ? 1 - (ds - (ss - xs)) / xs : 1
+           return cF < IF ? cF / IF : cF > FF - IF ? 1 - (cF - (FF - IF)) / IF : 1
```

#### 1494. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11889-L11890` → after: `L11968-L11969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11968-L11969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11968-L11969) · [Before (L11889-L11890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11889-L11890)

```diff
-         const ds = this.lq.uH.TJs(this.heldItemState.e_).getItemAtSelectedSlot().attributes.customAttributes;
-         ds.shotsLeft = ss, this.lq.uH.TJs(this.heldItemState.e_).getItemAtSelectedSlot().attributes.customAttributes = ds
+         const cF = this.Nk.dD.psF(this.heldItemState.TE).getItemAtSelectedSlot().attributes.customAttributes;
+         cF.shotsLeft = FF, this.Nk.dD.psF(this.heldItemState.TE).getItemAtSelectedSlot().attributes.customAttributes = cF
```

#### 1495. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11894` → after: `L11973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11973) · [Before (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11894)

```diff
-         return null === (ss = this.lq.uH.TJs(this.heldItemState.e_).getItemAtSelectedSlot().attributes.customAttributes) || void 0 === ss ? void 0 : ss.shotsLeft
+         return null === (FF = this.Nk.dD.psF(this.heldItemState.TE).getItemAtSelectedSlot().attributes.customAttributes) || void 0 === FF ? void 0 : FF.shotsLeft
```

#### 1496. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11905-L11906` → after: `L11984-L11985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11984-L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11984-L11985) · [Before (L11905-L11906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11905-L11906)

```diff
-         this.lq.xds([ss, ds, xs], fs);
-         const Bs = this.lq.uH.add(fs, .1, .1, this.gunTypeObj.getBulletCasingMesh(), null, !0),
+         this.Nk.gFF([FF, cF, IF], KF);
+         const sF = this.Nk.dD.add(KF, .1, .1, this.gunTypeObj.getBulletCasingMesh(), null, !0),
```

#### 1497. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11910-L11911` → after: `L11989-L11990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11989-L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11989-L11990) · [Before (L11910-L11911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11910-L11911)

```diff
-         Xs = this.aimsAsLocalPlayer() ? Ps.b.getAimHeading(this.lq) : this.lq.uH.vJs(this.heldItemState.e_).heading, this.lq.uH.Uss(Bs).applyImpulse([Math.cos(Xs) * Ys, Gs, -Math.sin(Xs) * Ys]), setTimeout((() => {
-           this.lq.uH.deleteEntity(Bs)
+         iF = this.aimsAsLocalPlayer() ? ZF.e.getAimHeading(this.Nk) : this.Nk.dD.tsF(this.heldItemState.TE).heading, this.Nk.dD.P_(sF).applyImpulse([Math.cos(iF) * uF, AF, -Math.sin(iF) * uF]), setTimeout((() => {
+           this.Nk.dD.deleteEntity(sF)
```

#### 1498. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11917-L11922` → after: `L11996-L12001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11996-L12001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L11996-L12001) · [Before (L11917-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11917-L11922)

```diff
-           Ys = this.lq.gJs(ss, null, kj),
-           Xs = new Fs.kK(Ys[0] + ds[0] * Gs, Ys[1] + ds[1] * Gs, Ys[2] + ds[2] * Gs),
-           rs = new Fs.kK(Ys[0] - ds[0], Ys[1] - ds[1], Ys[2] - ds[2]);
-         fs.position = Xs, (0, is.p)(fs, rs.x - Xs.x, rs.y - Xs.y, rs.z - Xs.z), fs.jL = !1;
-         const Es = Bs().gq(Pj, ss, ds, Gs);
-         this.lq.CE.xL(fs, !1, Es), setTimeout((() => {
+           uF = this.Nk.ksF(FF, null, nc),
+           iF = new BF.vY(uF[0] + cF[0] * AF, uF[1] + cF[1] * AF, uF[2] + cF[2] * AF),
+           bF = new BF.vY(uF[0] - cF[0], uF[1] - cF[1], uF[2] - cF[2]);
+         KF.position = iF, (0, JF.q)(KF, bF.x - iF.x, bF.y - iF.y, bF.z - iF.z), KF.rB = !1;
+         const oF = sF().pk(Zc, FF, cF, AF);
+         this.Nk.UG.kB(KF, !1, oF), setTimeout((() => {
```

#### 1499. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11931` → after: `L12010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12010) · [Before (L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11931)

```diff
-           (0, is.s)(this.mesh, fs, Bs + Gs, .4)
+           (0, JF.r)(this.mesh, KF, sF + AF, .4)
```

#### 1500. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11936-L11937` → after: `L12015-L12016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12015-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12015-L12016) · [Before (L11936-L11937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11936-L11937)

```diff
-         const xs = 1 - .25 * ss * (null !== (ds = this.gunStats.getStat("aimZoomFactor")) && void 0 !== ds ? ds : 1);
-         this.lq.uH.getState(this.lq.I5, "playerCameraAdjustment").fovMultiplier.setMultiplierType("aimingGunZoom", xs)
+         const IF = 1 - .25 * FF * (null !== (cF = this.gunStats.getStat("aimZoomFactor")) && void 0 !== cF ? cF : 1);
+         this.Nk.dD.getState(this.Nk.lN, "playerCameraAdjustment").fovMultiplier.setMultiplierType("aimingGunZoom", IF)
```

#### 1501. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11948` → after: `L12027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12027) · [Before (L11948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11948)

```diff
-           Bs().gq(ds, ds, xs, .001);
+           sF().pk(cF, cF, IF, .001);
```

#### 1502. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11950` → after: `L12029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12029) · [Before (L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11950)

```diff
-           (0, is.s)(this.bulletBlockedBillboardPlane, fs, Gs, Ys), Bs().gq(ds, ds, xs, -1), (0, is.p)(this.bulletBlockedBillboardPlane, ds[0] - fs, ds[1] - Gs, ds[2] - Ys)
+           (0, JF.r)(this.bulletBlockedBillboardPlane, KF, AF, uF), sF().pk(cF, cF, IF, -1), (0, JF.q)(this.bulletBlockedBillboardPlane, cF[0] - KF, cF[1] - AF, cF[2] - uF)
```

#### 1503. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11952` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12031) · [Before (L11952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11952)

```diff
-         this.lq.CE.Cqs(this.bulletBlockedBillboardPlane, null !== ss)
+         this.Nk.UG.GGF(this.bulletBlockedBillboardPlane, null !== FF)
```

#### 1504. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11958` → after: `L12037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12037) · [Before (L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11958)

```diff
-         wj.b.preloadAtIdle([...(0, Uj.o)(ss), hj, Dj])
+         Qc.c.preloadAtIdle([...(0, ac.n)(FF), Ec, gc])
```

#### 1505. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11970` → after: `L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12049) · [Before (L11970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11970)

```diff
-         if (ss - this.soundLastRoundFired > 3 * ds && (0, Uj.i)(xs, `${fs}_first_shot_01`)) this.lastGunShotTail = wj.b.play(`${fs}_first_shot_01`, Hj.f.gunShot, this.heldItemState.e_, 75, 10);
+         if (FF - this.soundLastRoundFired > 3 * cF && (0, ac.k)(IF, `${KF}_first_shot_01`)) this.lastGunShotTail = Qc.c.play(`${KF}_first_shot_01`, Cc.h.gunShot, this.heldItemState.TE, 75, 10);
```

#### 1506. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11972-L11974` → after: `L12051-L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12051-L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12051-L12053) · [Before (L11972-L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11972-L11974)

```diff
-           const ss = (0, Uj.e)(`${fs}_shot_`);
-           this.lastGunShotTail = wj.b.play(ss, Hj.f.gunShot, this.heldItemState.e_, 75, 10)
-         }(0, Uj.i)(xs, `${fs}_tail_only_shot_01`) && (this.lastGunShotTail = wj.b.play(`${fs}_tail_only_shot_01`, Hj.f.gunShot, this.heldItemState.e_, 75, 10))
+           const FF = (0, ac.h)(`${KF}_shot_`);
+           this.lastGunShotTail = Qc.c.play(FF, Cc.h.gunShot, this.heldItemState.TE, 75, 10)
+         }(0, ac.k)(IF, `${KF}_tail_only_shot_01`) && (this.lastGunShotTail = Qc.c.play(`${KF}_tail_only_shot_01`, Cc.h.gunShot, this.heldItemState.TE, 75, 10))
```

#### 1507. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11977` → after: `L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12056) · [Before (L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11977)

```diff
-         wj.b.play((0, Uj.e)(hj), Hj.f.gunHeadshot)
+         Qc.c.play((0, ac.h)(Ec), Cc.h.gunHeadshot)
```

#### 1508. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11982` → after: `L12061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12061) · [Before (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11982)

```diff
-           wj.b.play((0, Uj.e)(Dj), Hj.f.bulletShellBounce)
+           Qc.c.play((0, ac.h)(gc), Cc.h.bulletShellBounce)
```

#### 1509. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11986-L11988` → after: `L12065-L12067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12065-L12067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12065-L12067) · [Before (L11986-L11988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11986-L11988)

```diff
-     var jd = xs(41472),
-       dd = xs(41683),
-       xd = xs(40812);
+     var vc = IF(41221),
+       FI = IF(41438),
+       cI = IF(40592);
```

#### 1510. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L11991` → after: `L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12070) · [Before (L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L11991)

```diff
-         super(ss, ds, xs, fs, Bs), this.inputs = void 0, this.schedule = void 0, this.readyOffset = void 0, this.firingOffset = void 0, this.fireInterval = void 0, this.inputs = 0, this.schedule = new Wj(50), this.readyOffset = this.firstPersonPosOffset, this.firingOffset = new F … [truncated]
+         super(FF, cF, IF, KF, sF), this.inputs = void 0, this.schedule = void 0, this.readyOffset = void 0, this.firingOffset = void 0, this.fireInterval = void 0, this.inputs = 0, this.schedule = new Dc(50), this.readyOffset = this.firstPersonPosOffset, this.firingOffset = new B … [truncated]
```

#### 1511. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12000` → after: `L12079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12079) · [Before (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12000)

```diff
-         ds ? this.schedule.fired(ss, fs, !0) : this.schedule.arm(ss + fs), Ks.k.EE("middleScreenBarInitiate", {
+         cF ? this.schedule.fired(FF, KF, !0) : this.schedule.arm(FF + KF), kF.k.YG("middleScreenBarInitiate", {
```

#### 1512. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12002` → after: `L12081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12081) · [Before (L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12002)

```diff
-           hd: !0,
+           bA: !0,
```

#### 1513. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12008` → after: `L12087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12087) · [Before (L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12008)

```diff
-         if (!jd.e.includes(Bs)) return this._performAltAction();
+         if (!vc.c.includes(sF)) return this._performAltAction();
```

#### 1514. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12010-L12012` → after: `L12089-L12091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12089-L12091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12089-L12091) · [Before (L12010-L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12010-L12012)

```diff
-           lq: Gs
-         } = this, Ys = null === (xs = Gs.uH.UJs(Gs.I5)) || void 0 === xs ? void 0 : xs.inventory, Xs = null === Ys || void 0 === Ys ? void 0 : Ys.getSelectedSlotIndex();
-         return (0, Zj.P)(Xs) ? (console.error("Failed to get selected slot"), {
+           Nk: AF
+         } = this, uF = null === (IF = AF.dD.RsF(AF.lN)) || void 0 === IF ? void 0 : IF.inventory, iF = null === uF || void 0 === uF ? void 0 : uF.getSelectedSlotIndex();
+         return (0, Tc.y)(iF) ? (console.error("Failed to get selected slot"), {
```

#### 1515. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12015` → after: `L12094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12094) · [Before (L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12015)

```diff
-         }) : (new dd.e(this.bloxd, "", Bs).initClientPredicted(Xs), {
+         }) : (new FI.b(this.bloxd, "", sF).initClientPredicted(iF), {
```

#### 1516. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12029` → after: `L12108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12108) · [Before (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12029)

```diff
-         null === this.fireInterval && (this.fireInterval = null !== (ss = this.bloxd.getItemStat(this.lq.I5, this.typeObj.name, "fireInterval")) && void 0 !== ss ? ss : 0);
+         null === this.fireInterval && (this.fireInterval = null !== (FF = this.bloxd.getItemStat(this.Nk.lN, this.typeObj.name, "fireInterval")) && void 0 !== FF ? FF : 0);
```

#### 1517. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12038` → after: `L12117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12117) · [Before (L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12038)

```diff
-       tBs() {
+       nAF() {
```

#### 1518. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12041` → after: `L12120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12120) · [Before (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12041)

```diff
-       kBs() {
+       UAF() {
```

#### 1519. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12047` → after: `L12126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12126) · [Before (L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12047)

```diff
-       jKs() {
+       LkF() {
```

#### 1520. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12050` → after: `L12129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12129) · [Before (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12050)

```diff
-       QBs() {
+       OAF() {
```

#### 1521. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12053` → after: `L12132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12132) · [Before (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12053)

```diff
-       sKs() {
+       DkF() {
```

#### 1522. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12071-L12072` → after: `L12150-L12151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12150-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12150-L12151) · [Before (L12071-L12072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12071-L12072)

```diff
-       hBs() {
-         return null !== (0, xd.l)(this.pickActionHelper) ? this._performAltAction() : this.fire(Date.now(), !1)
+       ZAF() {
+         return null !== (0, cI.o)(this.pickActionHelper) ? this._performAltAction() : this.fire(Date.now(), !1)
```

#### 1523. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12075` → after: `L12154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12154) · [Before (L12075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12075)

```diff
-         super.zE(ss, ds), this.inputs > 0 && this.getFireInterval() && this.fire(ds, !0)
+         super.mG(FF, cF), this.inputs > 0 && this.getFireInterval() && this.fire(cF, !0)
```

#### 1524. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12079` → after: `L12158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12158) · [Before (L12079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12079)

```diff
-         this.firstPersonPosOffset = Fs.kK.Lerp(this.firingOffset, this.readyOffset, xs), super.renderTickLocalPlayer(ss, ds)
+         this.firstPersonPosOffset = BF.vY.Lerp(this.firingOffset, this.readyOffset, IF), super.renderTickLocalPlayer(FF, cF)
```

#### 1525. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12085` → after: `L12164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12164) · [Before (L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12085)

```diff
-     var Jd = xs(41704);
+     var KI = IF(41455);
```

#### 1526. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12088-L12089` → after: `L12167-L12168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12167-L12168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12167-L12168) · [Before (L12088-L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12088-L12089)

```diff
-       const ss = (0, ws.e)(),
-         ds = ss.uH.jBs(ss.I5);
+       const FF = (0, QF.h)(),
+         cF = FF.dD.msF(FF.lN);
```

#### 1527. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12104` → after: `L12183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12183) · [Before (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12104)

```diff
-         name: "YH",
+         name: "pD",
```

#### 1528. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12107` → after: `L12186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12186) · [Before (L12107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12107)

```diff
-           YH: null,
+           pD: null,
```

#### 1529. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12129` → after: `L12208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12208) · [Before (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12129)

```diff
-         pH: function(ds, xs) {
+         PD: function(cF, IF) {
```

#### 1530. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12132-L12134` → after: `L12211-L12213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12211-L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12211-L12213) · [Before (L12132-L12134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12132-L12134)

```diff
-             Gs = new qs.e(ss, ds);
-           xs.fistItem = new Vs.b(ss, xs, fs, Gs), xs.YH = xs.fistItem, xs.heldType = "Fist", xs._standardItem = new Ts(ss, xs, fs, xs.fistItem, Gs), xs._blockItem = new Kj(ss, xs, fs, xs.fistItem, Gs), xs._chargeableItem = new Oj(ss, xs, fs, xs.fistItem, Gs), xs._gunItem = new sd … [truncated]
-             xs.YH.hNs()
+             AF = new rF.d(FF, cF);
+           IF.fistItem = new zF.c(FF, IF, KF, AF), IF.pD = IF.fistItem, IF.heldType = "Fist", IF._standardItem = new qF(FF, IF, KF, IF.fistItem, AF), IF._blockItem = new kc(FF, IF, KF, IF.fistItem, AF), IF._chargeableItem = new Sc(FF, IF, KF, IF.fistItem, AF), IF._gunItem = new Wc … [truncated]
+             IF.pD.MkF()
```

#### 1531. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12136-L12138` → after: `L12215-L12217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12215-L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12215-L12217) · [Before (L12136-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12136-L12138)

```diff
-             xs.YH !== xs.fistItem && (xs.YH.reset(), xs.YH = xs.fistItem, xs.heldType = "Fist", xs.heldItemName = null, xs._heldLightTintFloor = null, xs.fistItem.selected(), Ks.k.EE("newLocalPlayerHeldItem", xs.YH)), xs._gunItem.forgetLastShots()
-           }))), xs._playerInvisSub = Ks.k.subscribe(`otherEntitySettingsClientifiedEId|${xs.e_}|_invisibleEffect`, (ds => {
-             xs.e_ !== ss.I5 && (xs._visible = !ds, xs.YH && xs.YH.hNs())
+             IF.pD !== IF.fistItem && (IF.pD.reset(), IF.pD = IF.fistItem, IF.heldType = "Fist", IF.heldItemName = null, IF._heldLightTintFloor = null, IF.fistItem.selected(), kF.k.YG("newLocalPlayerHeldItem", IF.pD)), IF._gunItem.forgetLastShots()
+           }))), IF._playerInvisSub = kF.k.subscribe(`otherEntitySettingsClientifiedEId|${IF.TE}|_invisibleEffect`, (cF => {
+             IF.TE !== FF.lN && (IF._visible = !cF, IF.pD && IF.pD.MkF())
```

#### 1532. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12141-L12143` → after: `L12220-L12222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12220-L12222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12220-L12222) · [Before (L12141-L12143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12141-L12143)

```diff
-         rD: function(ss, ds) {
-           for (const xs in ds) ds[xs] instanceof Ls.d && ds[xs].reset();
-           for (const xs in ds) ds[xs] instanceof Ls.d && ds[xs].destroy();
+         jU: function(FF, cF) {
+           for (const IF in cF) cF[IF] instanceof YF.b && cF[IF].reset();
+           for (const IF in cF) cF[IF] instanceof YF.b && cF[IF].destroy();
```

#### 1533. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12148` → after: `L12227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12227) · [Before (L12148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12148)

```diff
-           for (const Bs of xs) qd(ss, Bs), Bs.YH ? Bs.YH.zE(ds, fs) : console.error(new Error(`state.helditem for player ${Bs.e_} is falsy - ${Bs.YH}`))
+           for (const sF of IF) rI(FF, sF), sF.pD ? sF.pD.mG(cF, KF) : console.error(new Error(`state.helditem for player ${sF.TE} is falsy - ${sF.pD}`))
```

#### 1534. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12150` → after: `L12229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12229) · [Before (L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12150)

```diff
-         UH: function(ds, xs) {
+         lD: function(cF, IF) {
```

#### 1535. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12152-L12153` → after: `L12231-L12232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12231-L12232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12231-L12232) · [Before (L12152-L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12152-L12153)

```diff
-             Bs = (0, Jd.h)();
-           for (const Gs of xs) Gs.YH ? Gs.e_ === ss.I5 || (0, Jd.j)(Gs.e_, Bs) ? Gs.YH.renderTickLocalPlayer(ds, fs) : Gs.YH.renderTickNetworkedPlayer(ds, fs) : console.error(new Error(`state.helditem for player ${Gs.e_} is falsy - ${Gs.YH}`))
+             sF = (0, KI.e)();
+           for (const AF of IF) AF.pD ? AF.TE === FF.lN || (0, KI.h)(AF.TE, sF) ? AF.pD.renderTickLocalPlayer(cF, KF) : AF.pD.renderTickNetworkedPlayer(cF, KF) : console.error(new Error(`state.helditem for player ${AF.TE} is falsy - ${AF.pD}`))
```

#### 1536. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12161-L12162` → after: `L12240-L12241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12240-L12241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12240-L12241) · [Before (L12161-L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12161-L12162)

```diff
-       const is = ss.uH.sBs(ds.e_),
-         Os = ss.uH.ZJs(ds.e_),
+       const JF = FF.dD.hsF(cF.TE),
+         SF = FF.dD.MsF(cF.TE),
```

#### 1537. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12167-L12169` → after: `L12246-L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12246-L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12246-L12248) · [Before (L12167-L12169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12167-L12169)

```diff
-           const xs = ss.uH.UJs(ds.e_).selectedItem;
-           Vs = null === xs || void 0 === xs ? void 0 : xs.typeObj, Fs = null !== (us = null === xs || void 0 === xs || null === (gs = xs.attributes) || void 0 === gs || null === (es = gs.customAttributes) || void 0 === es ? void 0 : es.enchantmentTier) && void 0 !== us ? us : nul … [truncated]
-         } else ds.networkedHeldItemName && (Vs = Gs.w[ds.networkedHeldItemName], Fs = ds.networkedHeldItemEnchantmentTier);
+           const IF = FF.dD.RsF(cF.TE).selectedItem;
+           zF = null === IF || void 0 === IF ? void 0 : IF.typeObj, BF = null !== (tF = null === IF || void 0 === IF || null === (RF = IF.attributes) || void 0 === RF || null === (pF = RF.customAttributes) || void 0 === pF ? void 0 : pF.enchantmentTier) && void 0 !== tF ? tF : nul … [truncated]
+         } else cF.networkedHeldItemName && (zF = AF.s[cF.networkedHeldItemName], BF = cF.networkedHeldItemEnchantmentTier);
```

#### 1538. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12171` → after: `L12250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12250) · [Before (L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12171)

```diff
-       const Rs = Os && ss.uH.TJs(ds.e_).getSelectedSlotIndex() !== ds._lastInvenIdx,
+       const fF = SF && FF.dD.psF(cF.TE).getSelectedSlotIndex() !== cF._lastInvenIdx,
```

#### 1539. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12174-L12182` → after: `L12253-L12261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12253-L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12253-L12261) · [Before (L12174-L12182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12174-L12182)

```diff
-       (((null === (xs = Vs) || void 0 === xs ? void 0 : xs.name) || null) !== ds.heldItemName || Rs || Ss) && (ds.YH !== ds.fistItem && ((null === (bs = Vs) || void 0 === bs ? void 0 : bs.meta.rootId) !== ss.bloxd.getMetaInfo(ds.heldItemName).rootId || Rs || Ss) && ds.YH.reset(), … [truncated]
-       Os && (ds._lastInvenIdx = ss.uH.TJs(ds.e_).getSelectedSlotIndex()), ds.heldItemName = null !== (fs = null === (Xs = Vs) || void 0 === Xs ? void 0 : Xs.name) && void 0 !== fs ? fs : null, ds.heldItemEnchantmentTier = Fs;
-       const Cs = Vs && !(0, Gs.u)(Vs.type) ? Vs.AK : void 0,
-         As = ps ? (0, Zs.j)(ds.e_) : null,
-         zs = As ? Gs.w[As].AK : void 0,
-         as = ps && null !== (rs = null === (Es = ss.sV[ss.I5]) || void 0 === Es || null === (qs = Es[ds.e_]) || void 0 === qs ? void 0 : qs._glowingEffect) && void 0 !== rs && rs ? ys.GLOWING_EFFECT_EMISSION : void 0;
-       ds._heldLightTintFloor = (0, ys.computeHeldLightTintFloor)(ds._heldLightTintFloor, Cs, zs, as);
-       const ls = null !== (ws = null === (Ls = ss.uH.nJs(ds.e_)) || void 0 === Ls ? void 0 : Ls.isReplayLocalPlayer) && void 0 !== ws && ws;
-       if (ds.e_ === ss.I5 || ls) {
+       (((null === (IF = zF) || void 0 === IF ? void 0 : IF.name) || null) !== cF.heldItemName || fF || MF) && (cF.pD !== cF.fistItem && ((null === (eF = zF) || void 0 === eF ? void 0 : eF.meta.rootId) !== FF.bloxd.getMetaInfo(cF.heldItemName).rootId || fF || MF) && cF.pD.reset(), … [truncated]
+       SF && (cF._lastInvenIdx = FF.dD.psF(cF.TE).getSelectedSlotIndex()), cF.heldItemName = null !== (KF = null === (iF = zF) || void 0 === iF ? void 0 : iF.name) && void 0 !== KF ? KF : null, cF.heldItemEnchantmentTier = BF;
+       const dF = zF && !(0, AF.r)(zF.type) ? zF.mY : void 0,
+         XF = VF ? (0, TF.n)(cF.TE) : null,
+         yF = XF ? AF.s[XF].mY : void 0,
+         lF = VF && null !== (bF = null === (oF = FF.cJ[FF.lN]) || void 0 === oF || null === (rF = oF[cF.TE]) || void 0 === rF ? void 0 : rF._glowingEffect) && void 0 !== bF && bF ? PF.GLOWING_EFFECT_EMISSION : void 0;
+       cF._heldLightTintFloor = (0, PF.computeHeldLightTintFloor)(cF._heldLightTintFloor, dF, yF, lF);
+       const HF = null !== (QF = null === (YF = FF.dD.ysF(cF.TE)) || void 0 === YF ? void 0 : YF.isReplayLocalPlayer) && void 0 !== QF && QF;
+       if (cF.TE === FF.lN || HF) {
```

#### 1540. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12184-L12185` → after: `L12263-L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12263-L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12263-L12264) · [Before (L12184-L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12184-L12185)

```diff
-           KEs: xs
-         } = ss.CE, {
+           hoF: IF
+         } = FF.UG, {
```

#### 1541. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12189-L12193` → after: `L12268-L12272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12268-L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12268-L12272) · [Before (L12189-L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12189-L12193)

```diff
-         } = ss.oR;
-         Bs().copy(ss.CE.uqs, null !== as && void 0 !== as ? as : Bs().ZERO);
-         const rs = ps ? fs : null,
-           Es = ps && "number" === typeof Ys ? Ys : null,
-           qs = ps && "number" === typeof Xs ? Xs : null,
+         } = FF.mV;
+         sF().copy(FF.UG.grF, null !== lF && void 0 !== lF ? lF : sF().ZERO);
+         const bF = VF ? KF : null,
+           oF = VF && "number" === typeof uF ? uF : null,
+           rF = VF && "number" === typeof iF ? iF : null,
```

#### 1542. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12195-L12197` → after: `L12274-L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12274-L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12274-L12276) · [Before (L12195-L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12195-L12197)

```diff
-             const xs = ds && !(0, Gs.u)(ds.type) ? Kd(ds) : null,
-               fs = (0, Zs.j)(ss),
-               Ys = fs ? Kd(Gs.w[fs]) : null;
+             const IF = cF && !(0, AF.r)(cF.type) ? kI(cF) : null,
+               KF = (0, TF.n)(FF),
+               uF = KF ? kI(AF.s[KF]) : null;
```

#### 1543. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12205-L12206` → after: `L12284-L12285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12284-L12285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12284-L12285) · [Before (L12205-L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12205-L12206)

```diff
-           }(ds.e_, Vs) : null;
-         if (Ks ? (ss.CE.gqs = null !== Es && void 0 !== Es ? Es : Ks.range, ss.CE.pqs = null !== qs ? rd(qs) : Ks.coneCos) : (ss.CE.gqs = null !== Es && void 0 !== Es ? Es : 0, ss.CE.pqs = 0), rs) Bs().scale(xs, (0, Ns._)(rs), 15);
+           }(cF.TE, zF) : null;
+         if (kF ? (FF.UG.WrF = null !== oF && void 0 !== oF ? oF : kF.range, FF.UG.ErF = null !== rF ? bI(rF) : kF.coneCos) : (FF.UG.WrF = null !== oF && void 0 !== oF ? oF : 0, FF.UG.ErF = 0), bF) sF().scale(IF, (0, GF.T)(bF), 15);
```

#### 1544. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12210-L12211` → after: `L12289-L12290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12289-L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12289-L12290) · [Before (L12210-L12211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12210-L12211)

```diff
-             uqs: ds
-           } = ss.CE;
+             grF: cF
+           } = FF.UG;
```

#### 1545. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12219` → after: `L12298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12298) · [Before (L12219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12219)

```diff
-       if (!ss || void 0 === ss.spotlightRange || !ss.AK) return null;
+       if (!FF || void 0 === FF.spotlightRange || !FF.mY) return null;
```

#### 1546. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12222` → after: `L12301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12301) · [Before (L12222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12222)

```diff
-         colour: ss.AK,
+         colour: FF.mY,
```

#### 1547. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12228` → after: `L12307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12307) · [Before (L12228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12228)

```diff
-   41634: (ss, ds, xs) => {
+   41370: (FF, cF, IF) => {
```

#### 1548. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12230-L12231` → after: `L12309-L12310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12309-L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12309-L12310) · [Before (L12230-L12231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12230-L12231)

```diff
-       b: () => vs,
-       c: () => Us
+       c: () => CF,
+       g: () => xF
```

#### 1549. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12233-L12238` → after: `L12312-L12317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12312-L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12312-L12317) · [Before (L12233-L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12233-L12238)

```diff
-     var fs = xs(41300),
-       Bs = xs(41027),
-       Gs = xs(41112),
-       Ys = xs(2793),
-       Xs = xs(856),
-       rs = xs(467),
+     var KF = IF(41031),
+       sF = IF(40780),
+       AF = IF(40860),
+       uF = IF(2694),
+       iF = IF(879),
+       bF = IF(462),
```

#### 1550. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12240-L12249` → after: `L12319-L12328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12319-L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12319-L12328) · [Before (L12240-L12249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12240-L12249)

```diff
-       qs = xs(41268),
-       Ns = xs(39488),
-       Ks = xs(39486),
-       ws = xs(41164),
-       Ls = xs(456),
-       Vs = xs(19),
-       Fs = xs(2807),
-       is = xs(41235),
-       Os = xs(41410),
-       ps = xs(41407);
+       rF = IF(41001),
+       GF = IF(39344),
+       kF = IF(39339),
+       QF = IF(40907),
+       YF = IF(450),
+       zF = IF(34),
+       BF = IF(2707),
+       JF = IF(40970),
+       SF = IF(41151),
+       VF = IF(41143);
```

#### 1551. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12255` → after: `L12334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12334) · [Before (L12255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12255)

```diff
-         return null === this.estimatedEndTime ? 0 : Math.min(1, Math.max(0, ss - this.startTime) / Ls.f.timeTillMaxMomentum)
+         return null === this.estimatedEndTime ? 0 : Math.min(1, Math.max(0, FF - this.startTime) / YF.e.timeTillMaxMomentum)
```

#### 1552. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12261` → after: `L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12340) · [Before (L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12261)

```diff
-         this.keptAt(ss) || (this.startTime = ss), this.estimatedEndTime = Ls.f.momentumBreakEstimatedEnd(ss, ds, this.estimatedEndTime)
+         this.keptAt(FF) || (this.startTime = FF), this.estimatedEndTime = YF.e.momentumBreakEstimatedEnd(FF, cF, this.estimatedEndTime)
```

#### 1553. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12267-L12270` → after: `L12346-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12346-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12346-L12349) · [Before (L12267-L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12267-L12270)

```diff
-     var gs = xs(41637),
-       es = xs(2868),
-       Rs = xs(2912),
-       Ss = xs(439);
+     var RF = IF(41372),
+       pF = IF(2777),
+       fF = IF(2811),
+       MF = IF(432);
```

#### 1554. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12272-L12274` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12351) · [Before (L12272-L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12272-L12274)

```diff
-     const Ws = ["length", 2, 0, "a", 1, 3, 8, 16, 4, "cjcl7Z", "I", 512, "012345", "b", 208, 246, 151, 15, 6, 1023, 63, 128, 12, 217, 255, 32, 5, 24, 7, 18, 10, 19, 31, 64, 20, 65535, 131, 26, 60, "/", void 0, "e", null];
- 
-     function cs() {}
+     const DF = ["length", 0, 145, 1, 2, 4, 60, void 0, "c", !1, 166, !0, "a", 176, 5, null, 48, 241, 3, "e"];
```

#### 1555. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12279-L12291` → after: `L12356-L12379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12356-L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12356-L12379) · [Before (L12279-L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12279-L12291)

```diff
-     bs = (...ss) => {
-       ss[Ws[0]] = Ws[8], "w_GIlY" + Ws[41] in cs && function(...ss) {
-         ss[Ws[0]] = Ws[2]
-       }(), Hs(ss[Ws[8]] = Ws[40], ss[Ws[26]] = Ws[40], ss[Ws[18]] = Ws[40], ss[Ws[41]] = Ws[40], ss[Ws[6]] = Ws[40]);
-       const ds = (0, Fs.d)().client.getMsgHandler().TBs.state.tickCounter;
-       (0, Ys.sendColyMessage)(Rs.Qh, {
-         Vr: ss[Ws[2]],
-         Fr: (ss[Ws[8]] = Xs[Ws[41]].lifeformMeshToBodyPart[ss[Ws[4]] === Ws[42] || void 0 === ss[Ws[4]] || (ss[Ws[26]] = ss[Ws[4]].split("|")) === Ws[42] || void 0 === ss[Ws[26]] ? void 0 : ss[Ws[26]][Ws[2]]]) !== Ws[42] && void 0 !== ss[Ws[8]] ? ss[Ws[8]] : Ws[42],
-         pB: ss[Ws[1]],
-         Kr: (ss[Ws[18]] = (ss[Ws[41]] = ss[Ws[5]].uH.UJs(ss[Ws[5]].I5)) === Ws[42] || void 0 === ss[Ws[41]] || (ss[Ws[6]] = ss[Ws[41]].inventory.getItemAtSelectedSlot()) === Ws[42] || void 0 === ss[Ws[6]] ? void 0 : ss[Ws[6]].name) !== Ws[42] && void 0 !== ss[Ws[18]] ? ss[Ws[18]] … [truncated]
-         ir: Ss.v,
-         pr: ds,
-         ur: Ts
+     "FV_vl7" in function() {} && function(...FF) {
+       LF(FF[DF[0]] = DF[1], FF[DF[12]] = function(...cF) {
+         return cF[DF[0]] = DF[4], FF[-DF[2]]({}, cF[DF[1]], cF[DF[3]])
+       }, FF[-DF[2]] = function(...cF) {
+         if (LF(cF[DF[0]] = DF[18], cF[-DF[6]] = {}), cF[DF[1]][cF[DF[3]] + cF[DF[4]]] !== DF[7]) return cF[DF[1]][cF[DF[3]] + cF[DF[4]]];
+         if (cF[DF[3]] === cF[DF[4]]) return DF[11];
+         for (cF[DF[5]] = DF[1]; cF[DF[5]] < cF[DF[3]].length; cF[DF[5]]++) cF[-DF[6]][cF[DF[3]][cF[DF[5]]]] === DF[7] && (cF[-DF[6]][cF[DF[3]][cF[DF[5]]]] = DF[1]), cF[-DF[6]][cF[DF[4]][cF[DF[5]]]] === DF[7] && (cF[-DF[6]][cF[DF[4]][cF[DF[5]]]] = DF[1]), LF(cF[-DF[6]][cF[DF[3]][c … [truncated]
+         for (cF[DF[8]] in cF[-DF[6]])
+           if (cF[-DF[6]][cF[DF[8]]] !== DF[1]) return cF[DF[1]][cF[DF[3]] + cF[DF[4]]] = DF[9], DF[9];
+         for (cF[DF[10]] = DF[3]; cF[DF[10]] < cF[DF[3]].length; cF[DF[10]]++)
+           if (FF[-DF[2]](cF[DF[1]], cF[DF[3]].substr(DF[1], cF[DF[10]]), cF[DF[4]].substr(DF[1], cF[DF[10]])) && FF[-DF[2]](cF[DF[1]], cF[DF[3]].substr(cF[DF[10]]), cF[DF[4]].substr(cF[DF[10]])) || FF[-DF[2]](cF[DF[1]], cF[DF[3]].substr(DF[1], cF[DF[10]]), cF[DF[4]].substr(cF[DF[ … [truncated]
+         return cF[DF[1]][cF[DF[3]] + cF[DF[4]]] = DF[9], DF[9]
+       }, console.log(FF[DF[12]]))
+     }(), eF = (...FF) => {
+       LF(FF[DF[0]] = DF[5], FF[DF[13]] = DF[7], FF[DF[14]] = DF[7], FF[-DF[16]] = DF[7], FF[-DF[17]] = DF[7], FF[DF[19]] = DF[7]);
+       const cF = (DF[1], BF.d)().client.getMsgHandler().eAF.state.tickCounter;
+ ... (8 more added lines; see GitHub link above)
```

#### 1556. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12294` → after: `L12382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12382) · [Before (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12294)

```diff
-     class vs extends ps.d {
+     class CF extends VF.b {
```

#### 1557. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12296` → after: `L12384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12384) · [Before (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12296)

```diff
-         super(ss, ds, xs, fs), this.toolType = null, this.toolHarvestLevel = null, this.toolMultiplier = 1, this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, this.anyBreakingStartTim … [truncated]
+         super(FF, cF, IF, KF), this.toolType = null, this.toolHarvestLevel = null, this.toolMultiplier = 1, this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, this.anyBreakingStartTim … [truncated]
```

#### 1558. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12308` → after: `L12396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12396) · [Before (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12308)

```diff
-         super.reset(), this.heldItemState.e_ === this.lq.I5 && this.breakingParticles.zE(!1), this.resetTargetedBlock(Date.now()), this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, t … [truncated]
+         super.reset(), this.heldItemState.TE === this.Nk.lN && this.breakingParticles.mG(!1), this.resetTargetedBlock(Date.now()), this.attemptingToBreak = !1, this.targetedPosition = null, this.currBreakingMesh = null, this.currBreakingStage = null, this.targetedStartTime = 0, t … [truncated]
```

#### 1559. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12310` → after: `L12398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12398) · [Before (L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12310)

```diff
-       tBs() {
+       nAF() {
```

#### 1560. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12312` → after: `L12400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12400) · [Before (L12312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12312)

```diff
-         const Bs = super.tBs(),
+         const sF = super.nAF(),
```

#### 1561. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12317-L12319` → after: `L12405-L12407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12405-L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12405-L12407) · [Before (L12317-L12319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12317-L12319)

```diff
-             Xss: rs
-           } = this.dKs();
-         if (Ys && !Bs.preventAttack) return this.AXs(Gs, Ys, Xs, rs), this.xKs(Gs, Ys), {
+             A_: bF
+           } = this.CkF();
+         if (uF && !sF.preventAttack) return this.abF(AF, uF, iF, bF), this.xkF(AF, uF), {
```

#### 1562. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12323-L12326` → after: `L12411-L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12411-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12411-L12414) · [Before (L12323-L12326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12323-L12326)

```diff
-         const Es = null !== (ss = null === (ds = this.lq.Zfs) || void 0 === ds ? void 0 : ds.position) && void 0 !== ss ? ss : null,
-           qs = null !== (xs = null === (fs = this.lq.Zfs) || void 0 === fs ? void 0 : fs.vds) && void 0 !== xs ? xs : null,
-           Ns = this.lq.uH.UJs(this.lq.I5);
-         if (!Ns || !this.lq.oR.canAltAction) return {
+         const oF = null !== (FF = null === (cF = this.Nk.fKF) || void 0 === cF ? void 0 : cF.position) && void 0 !== FF ? FF : null,
+           rF = null !== (IF = null === (KF = this.Nk.fKF) || void 0 === KF ? void 0 : KF.McF) && void 0 !== IF ? IF : null,
+           GF = this.Nk.dD.RsF(this.Nk.lN);
+         if (!GF || !this.Nk.mV.canAltAction) return {
```

#### 1563. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12331` → after: `L12419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12419) · [Before (L12331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12331)

```diff
-           ws = new Os.d(this, null, null, Es, qs, Ks).performPrimaryFire();
+           QF = new SF.e(this, null, null, oF, rF, kF).performPrimaryFire();
```

#### 1564. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12334` → after: `L12422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12422) · [Before (L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12334)

```diff
-       hBs() {
+       ZAF() {
```

#### 1565. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12339-L12341` → after: `L12427-L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12427-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12427-L12429) · [Before (L12339-L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12339-L12341)

```diff
-           Xss: fs
-         } = this.dKs(), Bs = super.hBs();
-         return ds && !Bs.preventAttack && (this.AXs(ss, ds, xs, fs), this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging()), Bs
+           A_: KF
+         } = this.CkF(), sF = super.ZAF();
+         return cF && !sF.preventAttack && (this.abF(FF, cF, IF, KF), this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging()), sF
```

#### 1566. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12343` → after: `L12431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12431) · [Before (L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12343)

```diff
-       nBs() {
+       hAF() {
```

#### 1567. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12347-L12348` → after: `L12435-L12436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12435-L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12435-L12436) · [Before (L12347-L12348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12347-L12348)

```diff
-         } = this.dKs();
-         return ds ? this.xKs(ss, ds) : this.breakingStart(), !0
+         } = this.CkF();
+         return cF ? this.xkF(FF, cF) : this.breakingStart(), !0
```

#### 1568. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12355-L12357` → after: `L12443-L12445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12443-L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12443-L12445) · [Before (L12355-L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12355-L12357)

```diff
-           Xss: fs
-         } = this.dKs();
-         return !(!ds || !this.canAttack(ds)) && (this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), this.AXs(ss, ds, xs, fs), !0)
+           A_: KF
+         } = this.CkF();
+         return !(!cF || !this.canAttack(cF)) && (this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), this.abF(FF, cF, IF, KF), !0)
```

#### 1569. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12362` → after: `L12450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12450) · [Before (L12362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12362)

```diff
-           lq: fs
+           Nk: KF
```

#### 1570. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12364` → after: `L12452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12452) · [Before (L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12364)

```diff
-         return null !== (ds = null === (xs = fs.sV[fs.I5][ss]) || void 0 === xs ? void 0 : xs.canAttack) && void 0 !== ds && ds
+         return null !== (cF = null === (IF = KF.cJ[KF.lN][FF]) || void 0 === IF ? void 0 : IF.canAttack) && void 0 !== cF && cF
```

#### 1571. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12366` → after: `L12454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12454) · [Before (L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12366)

```diff
-       AXs(ss, ds, xs, fs) {
+       abF(FF, cF, IF, KF) {
```

#### 1572. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12368` → after: `L12456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12456) · [Before (L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12368)

```diff
-           lq: Bs
+           Nk: sF
```

#### 1573. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12370` → after: `L12458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12458) · [Before (L12370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12370)

```diff
-         this.canAttack(ds) && (bs(ds, xs, ss, Bs), this.bloxd.client.triggerGameCallback("onPlayerAttackEntity", Bs.I5, ds, [fs[0], fs[1], fs[2]]))
+         this.canAttack(cF) && (eF(cF, IF, FF, sF), this.bloxd.client.triggerGameCallback("onPlayerAttackEntity", sF.lN, cF, [KF[0], KF[1], KF[2]]))
```

#### 1574. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12372` → after: `L12460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12460) · [Before (L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12372)

```diff
-       dKs() {
+       CkF() {
```

#### 1575. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12374-L12376` → after: `L12462-L12464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12462-L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12462-L12464) · [Before (L12374-L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12374-L12376)

```diff
-         const fs = null !== (ss = this.lq.sJs) && void 0 !== ss ? ss : this.lq.camera.Gds(),
-           Bs = null !== (ds = null === (xs = this.lq.uH.UJs(this.lq.I5)) || void 0 === xs ? void 0 : xs.inventory.getItemAtSelectedSlot()) && void 0 !== ds ? ds : null,
-           Gs = this.bloxd.getAttackRangeFromHeldItem(this.lq.I5, Bs),
+         const KF = null !== (FF = this.Nk.UKF) && void 0 !== FF ? FF : this.Nk.camera.ccF(),
+           sF = null !== (cF = null === (IF = this.Nk.dD.RsF(this.Nk.lN)) || void 0 === IF ? void 0 : IF.inventory.getItemAtSelectedSlot()) && void 0 !== cF ? cF : null,
+           AF = this.bloxd.getAttackRangeFromHeldItem(this.Nk.lN, sF),
```

#### 1576. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12387` → after: `L12475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12475) · [Before (L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12387)

```diff
-           Xss: rs
+           A_: bF
```

#### 1577. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12392` → after: `L12480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12480) · [Before (L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12392)

```diff
-           Xss: null
+           A_: null
```

#### 1578. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12395` → after: `L12483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12483) · [Before (L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12395)

```diff
-       xKs(ss, ds) {
+       xkF(FF, cF) {
```

#### 1579. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12398` → after: `L12486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12486) · [Before (L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12398)

```diff
-           lq: Gs
+           Nk: AF
```

#### 1580. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12400-L12403` → after: `L12488-L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12488-L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12488-L12491) · [Before (L12400-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12400-L12403)

```diff
-         (0, Ys.sendColyMessage)(Rs.vg, {
-           Nr: ds,
-           pB: ss,
-           Kr: null !== (xs = null === (fs = Gs.uH.UJs(Gs.I5)) || void 0 === fs || null === (Bs = fs.inventory.getItemAtSelectedSlot()) || void 0 === Bs ? void 0 : Bs.name) && void 0 !== xs ? xs : null
+         (0, uF.sendColyMessage)(fF.ug, {
+           xu: cF,
+           au: FF,
+           qu: null !== (IF = null === (KF = AF.dD.RsF(AF.lN)) || void 0 === KF || null === (sF = KF.inventory.getItemAtSelectedSlot()) || void 0 === sF ? void 0 : sF.name) && void 0 !== IF ? IF : null
```

#### 1581. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12407-L12409` → after: `L12495-L12497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12495-L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12495-L12497) · [Before (L12407-L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12407-L12409)

```diff
-         const ss = this.lq.lfs;
-         ss && !(0, Fs.d)().posSatisfiesModifyConstraints(this.lq.I5, ss.position[0], ss.position[1], ss.position[2]) && (this.lq.oR.canChange || this.lq.oR.cantBreakError || "You cannot modify this block" !== this.lq.oR.cantChangeError) && Vs.k.EE("showBottomMessage", {
-           message: this.lq.oR.cantBreakError || this.lq.oR.cantChangeError,
+         const FF = this.Nk.LKF;
+         FF && !(0, BF.d)().posSatisfiesModifyConstraints(this.Nk.lN, FF.position[0], FF.position[1], FF.position[2]) && (this.Nk.mV.canChange || this.Nk.mV.cantBreakError || "You cannot modify this block" !== this.Nk.mV.cantChangeError) && zF.k.YG("showBottomMessage", {
+           message: this.Nk.mV.cantBreakError || this.Nk.mV.cantChangeError,
```

#### 1582. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12414` → after: `L12502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12502) · [Before (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12414)

```diff
-         if (this.heldItemState.e_ !== this.lq.I5) return !1;
+         if (this.heldItemState.TE !== this.Nk.lN) return !1;
```

#### 1583. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12416` → after: `L12504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12504) · [Before (L12416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12416)

```diff
-         return this.attemptingToBreak && (xs = this.breakBlock(ds)), this.breakingParticles.zE(xs), this.successfullyBreakingBlockLastTick = xs, xs
+         return this.attemptingToBreak && (IF = this.breakBlock(cF)), this.breakingParticles.mG(IF), this.successfullyBreakingBlockLastTick = IF, IF
```

#### 1584. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12423-L12425` → after: `L12511-L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12511-L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12511-L12513) · [Before (L12423-L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12423-L12425)

```diff
-         let fs = Bs.w[ss].ttb;
-         const Gs = (0, Fs.d)().getBlockTypeIsHarvestable(this.lq.I5, ss);
-         return Gs || (fs *= 2.5), this.toolType === this.bloxd.getItemStat(this.lq.I5, ss, "harvestType") && Gs && (fs *= 1 / this.toolMultiplier), fs *= Ls.f.getBreakSpeedMultiplier(ds), null !== xs && (fs *= Ls.f.getMomentumMultiplier(ds, xs)), fs
+         let KF = sF.s[FF].ttb;
+         const AF = (0, BF.d)().getBlockTypeIsHarvestable(this.Nk.lN, FF);
+         return AF || (KF *= 2.5), this.toolType === this.bloxd.getItemStat(this.Nk.lN, FF, "harvestType") && AF && (KF *= 1 / this.toolMultiplier), KF *= YF.e.getBreakSpeedMultiplier(cF), null !== IF && (KF *= YF.e.getMomentumMultiplier(cF, IF)), KF
```

#### 1585. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12427-L12428` → after: `L12515-L12516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12515-L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12515-L12516) · [Before (L12427-L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12427-L12428)

```diff
-       kBs() {
-         super.kBs();
+       UAF() {
+         super.UAF();
```

#### 1586. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12436` → after: `L12524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12524) · [Before (L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12436)

```diff
-         this.targetedPosition = null, this.targetedStartTime = ss, this.lastBreakingSoundTime = Math.min(ss - 150, this.lastBreakingSoundTime), this.currBreakingStage = -1, this.currBreakingMesh && (this.currBreakingMesh.dW(!1), this.currBreakingMesh = null)
+         this.targetedPosition = null, this.targetedStartTime = FF, this.lastBreakingSoundTime = Math.min(FF - 150, this.lastBreakingSoundTime), this.currBreakingStage = -1, this.currBreakingMesh && (this.currBreakingMesh.pR(!1), this.currBreakingMesh = null)
```

#### 1587. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12440` → after: `L12528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12528) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12440)

```diff
-         const xs = (0, Fs.d)().getInvenHeldItem(this.lq.I5);
+         const IF = (0, BF.d)().getInvenHeldItem(this.Nk.lN);
```

#### 1588. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12442-L12446` → after: `L12530-L12534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12530-L12534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12530-L12534) · [Before (L12442-L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12442-L12446)

```diff
-         const Xs = null === (ds = this.lq.lfs) || void 0 === ds ? void 0 : ds.position;
-         if (!Xs || !(0, Fs.d)().posSatisfiesModifyConstraints(this.lq.I5, Xs[0], Xs[1], Xs[2])) return this.resetTargetedBlock(ss), !1;
-         this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging();
-         const rs = (0, Fs.d)().getMetaInfo(this.lq.kF(Xs)).rootId;
-         if (!this.targetedPosition !== !Xs || !Es().exactEquals(this.targetedPosition, Xs)) return this.resetTargetedBlock(ss), this.targetedPosition = Es().copy(this._targetedPosition, Xs), this.momentum.startBreak(ss, this.survivalTimeToBreak(rs, xs, null)), (0, Ys.sendColyMess … [truncated]
+         const iF = null === (cF = this.Nk.LKF) || void 0 === cF ? void 0 : cF.position;
+         if (!iF || !(0, BF.d)().posSatisfiesModifyConstraints(this.Nk.lN, iF[0], iF[1], iF[2])) return this.resetTargetedBlock(FF), !1;
+         this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging();
+         const bF = (0, BF.d)().getMetaInfo(this.Nk.kS(iF)).rootId;
+         if (!this.targetedPosition !== !iF || !oF().exactEquals(this.targetedPosition, iF)) return this.resetTargetedBlock(FF), this.targetedPosition = oF().copy(this._targetedPosition, iF), this.momentum.startBreak(FF, this.survivalTimeToBreak(bF, IF, null)), (0, uF.sendColyMess … [truncated]
```

#### 1589. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12448-L12449` → after: `L12536-L12537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12536-L12537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12536-L12537) · [Before (L12448-L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12448-L12449)

```diff
-         if (this.lq.oR.creative) {
-           qs = Bs.w[rs].ttb;
+         if (this.Nk.mV.creative) {
+           rF = sF.s[bF].ttb;
```

#### 1590. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12451` → after: `L12539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12539) · [Before (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12451)

```diff
-           ds > 20 * Gs.h ? qs *= 1 / 6 : ds > 6 * Gs.h ? qs *= 1 / 3 : ds > 4 * Gs.h ? qs *= .5 : ds > 2 * Gs.h && (qs *= 2 / 3)
+           cF > 20 * AF.g ? rF *= 1 / 6 : cF > 6 * AF.g ? rF *= 1 / 3 : cF > 4 * AF.g ? rF *= .5 : cF > 2 * AF.g && (rF *= 2 / 3)
```

#### 1591. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12457-L12458` → after: `L12545-L12546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12545-L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12545-L12546) · [Before (L12457-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12457-L12458)

```diff
-           const ds = (0, Ns.e)(`step_${(0,is.c)(rs,!1)}`);
-           void 0 !== ds && Ks.b.play(ds, .3).rate(.5)
+           const cF = (0, GF.h)(`step_${(0,JF.d)(bF,!1)}`);
+           void 0 !== cF && kF.c.play(cF, .3).rate(.5)
```

#### 1592. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12460` → after: `L12548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12548) · [Before (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12460)

```diff
-         return this.currBreakingMesh && Ls === this.currBreakingStage || (this.currBreakingMesh && this.currBreakingMesh.dW(!1), Ls < 10 ? (this.currBreakingMesh = (0, fs.g)(this.lq, this.targetedPosition, Ls), this.currBreakingStage = Ls) : ((0, Bs.j)(Xs), this.resetTargetedBloc … [truncated]
+         return this.currBreakingMesh && YF === this.currBreakingStage || (this.currBreakingMesh && this.currBreakingMesh.pR(!1), YF < 10 ? (this.currBreakingMesh = (0, KF.f)(this.Nk, this.targetedPosition, YF), this.currBreakingStage = YF) : ((0, sF.f)(iF), this.resetTargetedBloc … [truncated]
```

#### 1593. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12472` → after: `L12560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12560) · [Before (L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12472)

```diff
-   41407: (ss, ds, xs) => {
+   41143: (FF, cF, IF) => {
```

#### 1594. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12474` → after: `L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12562) · [Before (L12474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12474)

```diff
-       d: () => es
+       b: () => pF
```

#### 1595. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12476-L12493` → after: `L12564-L12581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12564-L12581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12564-L12581) · [Before (L12476-L12493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12476-L12493)

```diff
-     var fs = xs(41453),
-       Bs = xs(439),
-       Gs = xs(41465),
-       Ys = xs(11383),
-       Xs = xs(11351),
-       rs = xs(856),
-       Es = xs(40699),
-       qs = xs(41410),
-       Ns = xs(40821),
-       Ks = xs(19),
-       ws = xs(2807),
-       Ls = xs(1621),
-       Vs = xs(41445),
-       Fs = xs(40833),
-       is = xs(40814),
-       Os = xs(41626),
- ... (2 more removed lines; see GitHub link above)
+     var KF = IF(41195),
+       sF = IF(432),
+       AF = IF(41211),
+       uF = IF(11322),
+       iF = IF(11284),
+       bF = IF(879),
+       oF = IF(40489),
+       rF = IF(41151),
+       GF = IF(40602),
+       kF = IF(34),
+       QF = IF(2707),
+       YF = IF(1582),
+       zF = IF(41183),
+       BF = IF(40611),
+       JF = IF(40600),
+       SF = IF(41358),
+ ... (2 more added lines; see GitHub link above)
```

#### 1596. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12497` → after: `L12585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12585) · [Before (L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12497)

```diff
-         this.lq = void 0, this.heldItemState = void 0, this.itemZoomer = void 0, this.bloxd = (0, ws.d)(), this.pickActionHelper = void 0, this.typeObj = null, this.hfs = !0, this._doneFirstMeshSetup = !1, this._modelLoadedSub = null, this._newBloxdSub = null, this.thirdPersonThi … [truncated]
+         this.Nk = void 0, this.heldItemState = void 0, this.itemZoomer = void 0, this.bloxd = (0, QF.d)(), this.pickActionHelper = void 0, this.typeObj = null, this.HKF = !0, this._doneFirstMeshSetup = !1, this._modelLoadedSub = null, this._newBloxdSub = null, this.thirdPersonThi … [truncated]
```

#### 1597. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12502` → after: `L12590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12590) · [Before (L12502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12502)

```diff
-         this.lq.zfs(!0), this.typeObj = ss, this.enchantmentTier = ds
+         this.Nk.DKF(!0), this.typeObj = FF, this.enchantmentTier = cF
```

#### 1598. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12504` → after: `L12592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12592) · [Before (L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12504)

```diff
-       hNs() {
+       MkF() {
```

#### 1599. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12507` → after: `L12595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12595) · [Before (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12507)

```diff
-       DNs() {}
+       ekF() {}
```

#### 1600. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12515` → after: `L12603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12603) · [Before (L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12515)

```diff
-         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.e_ === this.lq.I5 && this.lq.camera.ejs <= 1 && !Ns.b.isCameraDetachedFromPlayer(this.lq)
+         return void 0 !== this.heldItemState.replayUseFirstPersonMesh ? this.heldItemState.replayUseFirstPersonMesh : this.heldItemState.TE === this.Nk.lN && this.Nk.camera.MFF <= 1 && !GF.e.isCameraDetachedFromPlayer(this.Nk)
```

#### 1601. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12518` → after: `L12606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12606) · [Before (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12518)

```diff
-         return this.isFirstPersonLocalPlayer() || this.heldItemState.e_ === this.lq.I5 && Ns.b.isCameraDetachedFromPlayer(this.lq)
+         return this.isFirstPersonLocalPlayer() || this.heldItemState.TE === this.Nk.lN && GF.e.isCameraDetachedFromPlayer(this.Nk)
```

#### 1602. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12520-L12521` → after: `L12608-L12609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12608-L12609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12608-L12609) · [Before (L12520-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12520-L12521)

```diff
-       tBs() {
-         return es.clearSecondaryDownFireTimeout(), this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), {
+       nAF() {
+         return pF.clearSecondaryDownFireTimeout(), this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), {
```

#### 1603. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12529` → after: `L12617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12617) · [Before (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12529)

```diff
-       kBs() {
+       UAF() {
```

#### 1604. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12535` → after: `L12623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12623) · [Before (L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12535)

```diff
-       jKs() {
+       LkF() {
```

#### 1605. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12541` → after: `L12629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12629) · [Before (L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12541)

```diff
-               this.sKs().once || ds()
+               this.DkF().once || cF()
```

#### 1606. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12545` → after: `L12633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12633) · [Before (L12545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12545)

```diff
-         const xs = this.sKs();
+         const IF = this.DkF();
```

#### 1607. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12548` → after: `L12636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12636) · [Before (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12548)

```diff
-       sKs() {
+       DkF() {
```

#### 1608. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12551` → after: `L12639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12639) · [Before (L12551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12551)

```diff
-       QBs() {
+       OAF() {
```

#### 1609. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12560-L12562` → after: `L12648-L12650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12648-L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12648-L12650) · [Before (L12560-L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12560-L12562)

```diff
-           lq: xs
-         } = this, Gs = xs.oR.canUseDevCreativeItems, Ys = null === (ds = this.bloxd.getItemStat(xs.I5, ss, "showInCreativeInven")) || void 0 === ds || ds;
-         return !(0, fs.e)(ss, (0, Bs.G)((0, Ls.d)().lobbyName), Ys, Gs)
+           Nk: IF
+         } = this, AF = IF.mV.canUseDevCreativeItems, uF = null === (cF = this.bloxd.getItemStat(IF.lN, FF, "showInCreativeInven")) || void 0 === cF || cF;
+         return !(0, KF.d)(FF, (0, sF.J)((0, YF.e)().lobbyName), uF, AF)
```

#### 1610. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12564` → after: `L12652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12652) · [Before (L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12564)

```diff
-       fKs() {
+       akF() {
```

#### 1611. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12567` → after: `L12655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12655) · [Before (L12567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12567)

```diff
-           lq: ss
+           Nk: FF
```

#### 1612. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12569-L12572` → after: `L12657-L12660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12657-L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12657-L12660) · [Before (L12569-L12572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12569-L12572)

```diff
-         if (ss.oR.creative && ss.oR.canPickBlocks && ss.uH.tfs(ss.I5, "inventory") && null !== ss.Zfs) {
-           const xs = ss.Zfs.vds,
-             Bs = (0, Gs.i)(xs) ? Ys.q : this.bloxd.getMetaInfo(xs).rootName,
-             Xs = fs.d.indexOf(Bs);
+         if (FF.mV.creative && FF.mV.canPickBlocks && FF.dD.lKF(FF.lN, "inventory") && null !== FF.fKF) {
+           const IF = FF.fKF.McF,
+             sF = (0, AF.g)(IF) ? uF.n : this.bloxd.getMetaInfo(IF).rootName,
+             iF = KF.c.indexOf(sF);
```

#### 1613. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12574` → after: `L12662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12662) · [Before (L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12574)

```diff
-             const xs = ss.uH.yJs(ss.I5),
+             const IF = FF.dD.fsF(FF.lN),
```

#### 1614. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12576` → after: `L12664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12664) · [Before (L12576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12576)

```diff
-               Gs = this.lq.uH.UJs(this.lq.I5);
+               AF = this.Nk.dD.RsF(this.Nk.lN);
```

#### 1615. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12581` → after: `L12669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12669) · [Before (L12581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12581)

```diff
-               if ((null === (ds = Ys[ss]) || void 0 === ds ? void 0 : ds.name) === Bs) return Ks.k.EE("setSelectedInventorySlotI", ss, !0), !0
+               if ((null === (cF = uF[FF]) || void 0 === cF ? void 0 : cF.name) === sF) return kF.k.YG("setSelectedInventorySlotI", FF, !0), !0
```

#### 1616. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12583` → after: `L12671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12671) · [Before (L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12583)

```diff
-             return Vs.c.swapPosClient(xs, xs.playerInventory.getSelectedSlotIndex(), fs), !0
+             return zF.b.swapPosClient(IF, IF.playerInventory.getSelectedSlotIndex(), KF), !0
```

#### 1617. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12592` → after: `L12680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12680) · [Before (L12592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12592)

```diff
-       hBs() {
+       ZAF() {
```

#### 1618. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12594` → after: `L12682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12682) · [Before (L12594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12594)

```diff
-         return this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), ss
+         return this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), FF
```

#### 1619. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12597-L12598` → after: `L12685-L12686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12685-L12686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12685-L12686) · [Before (L12597-L12598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12597-L12598)

```diff
-         const ss = this.oBs();
-         return ss.tookAction && this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), ss
+         const FF = this.yAF();
+         return FF.tookAction && this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), FF
```

#### 1620. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12601-L12602` → after: `L12689-L12690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12689-L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12689-L12690) · [Before (L12601-L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12601-L12602)

```diff
-         const ss = this.lq.uH.UJs(this.lq.I5);
-         if (!ss || !this.lq.oR.canAltAction) return {
+         const FF = this.Nk.dD.RsF(this.Nk.lN);
+         if (!FF || !this.Nk.mV.canAltAction) return {
```

#### 1621. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12606-L12607` → after: `L12694-L12695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12694-L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12694-L12695) · [Before (L12606-L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12606-L12607)

```diff
-         const ds = this.lq.Zfs;
-         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.lq.I5, null === ds || void 0 === ds ? void 0 : ds.position[0], null === ds || void 0 === ds ? void 0 : ds.position[1], null === ds || void 0 === ds ? void 0 : ds.position[2], ds … [truncated]
+         const cF = this.Nk.fKF;
+         if ("preventAction" === this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Nk.lN, null === cF || void 0 === cF ? void 0 : cF.position[0], null === cF || void 0 === cF ? void 0 : cF.position[1], null === cF || void 0 === cF ? void 0 : cF.position[2], cF … [truncated]
```

#### 1622. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12611-L12612` → after: `L12699-L12700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12699-L12700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12699-L12700) · [Before (L12611-L12612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12611-L12612)

```diff
-         const xs = new qs.d(this, null, null, null, null, ss.selectedItem).performGliderBoost();
-         return xs.tookAction && this.lq.uH.vJs(this.heldItemState.e_).setArmsAreSwinging(), xs
+         const IF = new rF.e(this, null, null, null, null, FF.selectedItem).performGliderBoost();
+         return IF.tookAction && this.Nk.dD.tsF(this.heldItemState.TE).setArmsAreSwinging(), IF
```

#### 1623. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12616-L12618` → after: `L12704-L12706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12704-L12706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12704-L12706) · [Before (L12616-L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12616-L12618)

```diff
-         if (!this.lq.Zfs) return !1;
-         const ds = this.lq.Zfs.vds;
-         return null !== (ss = Xs.f[ds].canBePlacedOver) && void 0 !== ss && ss
+         if (!this.Nk.fKF) return !1;
+         const cF = this.Nk.fKF.McF;
+         return null !== (FF = iF.g[cF].canBePlacedOver) && void 0 !== FF && FF
```

#### 1624. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12620` → after: `L12708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12708) · [Before (L12620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12620)

```diff
-       oBs() {
+       yAF() {
```

#### 1625. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12622-L12623` → after: `L12710-L12711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12710-L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12710-L12711) · [Before (L12622-L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12622-L12623)

```diff
-         const fs = this.lq.uH.UJs(this.lq.I5);
-         if (!fs || !this.lq.oR.canAltAction) return {
+         const KF = this.Nk.dD.RsF(this.Nk.lN);
+         if (!KF || !this.Nk.mV.canAltAction) return {
```

#### 1626. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12627` → after: `L12715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12715) · [Before (L12627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12627)

```diff
-         if (fs.opWrapper.pd) return Ks.k.EE("toggleMenu", "inventory"), {
+         if (KF.opWrapper.uc) return kF.k.YG("toggleMenu", "inventory"), {
```

#### 1627. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12633` → after: `L12721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12721) · [Before (L12633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12633)

```diff
-         if ((0, us.c)(null === Bs || void 0 === Bs ? void 0 : Bs.typeObj.type) && this.lq.uH.vJs(this.heldItemState.e_).crouching) return {
+         if ((0, tF.d)(null === sF || void 0 === sF ? void 0 : sF.typeObj.type) && this.Nk.dD.tsF(this.heldItemState.TE).crouching) return {
```

#### 1628. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12637` → after: `L12725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12725) · [Before (L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12637)

```diff
-         const Gs = null !== (ss = this.lq.sJs) && void 0 !== ss ? ss : this.lq.camera.Gds(),
+         const AF = null !== (FF = this.Nk.UKF) && void 0 !== FF ? FF : this.Nk.camera.ccF(),
```

#### 1629. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12642` → after: `L12730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12730) · [Before (L12642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12642)

```diff
-             Ess: ws,
+             i_: QF,
```

#### 1630. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12644-L12648` → after: `L12732-L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12732-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12732-L12736) · [Before (L12644-L12648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12644-L12648)

```diff
-           } = this.pickActionHelper.doPickAction(Gs, rs.e.entityInteractReach),
-           Vs = null === (ds = this.lq.Zfs) || void 0 === ds ? void 0 : ds.vds,
-           Fs = null === (xs = this.lq.Zfs) || void 0 === xs ? void 0 : xs.position,
-           is = null !== Ys && void 0 !== Ys ? Ys : null,
-           Os = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.lq.I5, null === Fs || void 0 === Fs ? void 0 : Fs[0], null === Fs || void 0 === Fs ? void 0 : Fs[1], null === Fs || void 0 === Fs ? void 0 : Fs[2], Vs ? (0, Xs.d)(Vs) : "Air", is);
+           } = this.pickActionHelper.doPickAction(AF, bF.g.entityInteractReach),
+           zF = null === (cF = this.Nk.fKF) || void 0 === cF ? void 0 : cF.McF,
+           BF = null === (IF = this.Nk.fKF) || void 0 === IF ? void 0 : IF.position,
+           JF = null !== uF && void 0 !== uF ? uF : null,
+           SF = this.bloxd.client.triggerGameCallback("onPlayerAttemptAltAction", this.Nk.lN, null === BF || void 0 === BF ? void 0 : BF[0], null === BF || void 0 === BF ? void 0 : BF[1], null === BF || void 0 === BF ? void 0 : BF[2], zF ? (0, iF.f)(zF) : "Air", JF);
```

#### 1631. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12654` → after: `L12742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12742) · [Before (L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12654)

```diff
-           gs = new qs.d(this, is, Es, Fs, Vs, Bs).performAltAction(!ps);
+           RF = new rF.e(this, JF, oF, BF, zF, sF).performAltAction(!VF);
```

#### 1632. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12660` → after: `L12748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12748) · [Before (L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12660)

```diff
-       nBs() {
+       hAF() {
```

#### 1633. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12669` → after: `L12757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12757) · [Before (L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12669)

```diff
-         ds <= 1.2 && ss > 1.2 ? (this.lq.camera.Rjs = 0, this.lq.camera.ejs = 0, this.itemZoomer.forceXyOffsetToZero(), this.hNs()) : 0 === ds && (this.itemZoomer.forceXyOffsetToZero(), this.hNs()), ds > .001 && ss < .001 && (this.lq.camera.Rjs = 1.2, this.hNs())
+         cF <= 1.2 && FF > 1.2 ? (this.Nk.camera.eFF = 0, this.Nk.camera.MFF = 0, this.itemZoomer.forceXyOffsetToZero(), this.MkF()) : 0 === cF && (this.itemZoomer.forceXyOffsetToZero(), this.MkF()), cF > .001 && FF < .001 && (this.Nk.camera.eFF = 1.2, this.MkF())
```

#### 1634. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L12685` → after: `L12773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R12773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/98.js#L12773) · [Before (L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/98.js#L12685)

```diff
-         Ks.k.unsubscribe(this._modelLoadedSub), this.heldItemState.e_ === this.lq.I5 && es.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.lq.uH.RJs(this.heldItemState.e_)
+         kF.k.unsubscribe(this._modelLoadedSub), this.heldItemState.TE === this.Nk.lN && pF.clearSecondaryDownFireTimeout(), this._doneFirstMeshSetup = void 0 !== this.Nk.dD.YsF(this.heldItemState.TE)
```
