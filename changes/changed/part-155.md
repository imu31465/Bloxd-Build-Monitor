# Changed — Bundle Modifications Report (Part 155 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `155 / 167` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 154](part-154.md) · [Part 156 →](part-156.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1041 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3301` → after: `L3314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3314) · [Before (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3301)

```diff
-           HF(UU, this.half) && (0, xU.Ef)(FU, 0, this.key, xU.Kd.HasBox, RF, fF, BF)
+           Dd(ss, this.half) && (0, Ls.mf)(xs, 0, this.key, Ls.yd.HasBox, Pd, nd, Id)
```

#### 334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3307` → after: `L3320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3320) · [Before (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3307)

```diff
-         uU && FU !== this.rate && (0, xU.Ef)(uU, 0, this.key, 0, kF, kF, OF(FU)) && (this.rate = FU, this.emitted ||= FU > 0)
+         ds && xs !== this.rate && (0, Ls.mf)(ds, 0, this.key, 0, md, md, td(xs)) && (this.rate = xs, this.emitted ||= xs > 0)
```

#### 335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3311-L3312` → after: `L3324-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3324-L3325) · [Before (L3311-L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3311-L3312)

```diff
-           FU = Math.min(Math.floor(UU), xU.Kd.MaxBurst);
-         uU && FU > 0 && (0, xU.rf)(uU, 0, this.key, xU.Kd.PresetNone, 0, FU, kF, kF, BF) && (this.emitted = !0)
+           xs = Math.min(Math.floor(ss), Ls.yd.MaxBurst);
+         ds && xs > 0 && (0, Ls.af)(ds, 0, this.key, Ls.yd.PresetNone, 0, xs, md, md, Id) && (this.emitted = !0)
```

#### 336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3316` → after: `L3329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3329) · [Before (L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3316)

```diff
-           aU = Math.min(Math.floor(FU), xU.Kd.MaxPoints, Math.floor(uU.length / 4));
+           Bs = Math.min(Math.floor(xs), Ls.yd.MaxPoints, Math.floor(ds.length / 4));
```

#### 337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3318-L3319` → after: `L3331-L3332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3331-L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3331-L3332) · [Before (L3318-L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3318-L3319)

```diff
-         const gU = new Uint8Array(uU.buffer, uU.byteOffset, aU * xU.Kd.PointBytes);
-         (0, xU.tf)(tU, 0, this.key, aU, UU, gU) && (this.emitted = !0)
+         const Gs = new Uint8Array(ds.buffer, ds.byteOffset, Bs * Ls.yd.PointBytes);
+         (0, Ls.cf)(fs, 0, this.key, Bs, ss, Gs) && (this.emitted = !0)
```

#### 338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3328` → after: `L3341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3341) · [Before (L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3328)

```diff
-         (0, xU.Ef)(FU, 0, this.key, 0, kF, kF, tU)
+         (0, Ls.mf)(xs, 0, this.key, 0, md, md, fs)
```

#### 339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3332` → after: `L3345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3345) · [Before (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3332)

```diff
-         this.stopped = !0, UU && (this.emitted ? (this.rate > 0 && (0, xU.Ef)(UU, 0, this.key, 0, kF, kF, OF(0)), setTimeout((() => {
+         this.stopped = !0, ss && (this.emitted ? (this.rate > 0 && (0, Ls.mf)(ss, 0, this.key, 0, md, md, td(0)), setTimeout((() => {
```

#### 340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3343` → after: `L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3356) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3343)

```diff
-     const Ut = uF.r,
+     const Jx = fd.o,
```

#### 341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3354` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3367) · [Before (L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3354)

```diff
-         if (UU !== xU.bd && !iU(tU[gU])) {
+         if (ss !== Ls.Wc && !gs(fs[Gs])) {
```

#### 342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3369` → after: `L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3382) · [Before (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3369)

```diff
-       return UU.length >= uU ? UU : new Int32Array(Math.max(uU, 2 * UU.length))
+       return ss.length >= ds ? ss : new Int32Array(Math.max(ds, 2 * ss.length))
```

#### 343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3381-L3383` → after: `L3394-L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3394-L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3394-L3396) · [Before (L3381-L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3381-L3383)

```diff
-         for (let UU = 0; UU + xU._b.BYTES <= nU;) {
-           const uU = xU._b.len(NU, UU);
-           tU(xU._b.serverId(NU, UU), pt(NU, UU, uU)), UU += xU._b.BYTES + (0, WU.we)(uU)
+         for (let ss = 0; ss + Ls.Pb.BYTES <= Xs;) {
+           const ds = Ls.Pb.len(rs, ss);
+           fs(Ls.Pb.serverId(rs, ss), rx(rs, ss, ds)), ss += Ls.Pb.BYTES + (0, Ks.Fe)(ds)
```

#### 344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3391` → after: `L3404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3404) · [Before (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3391)

```diff
-       const pU = xU._b.kind(UU, uU),
+       const Ys = Ls.Pb.kind(ss, ds),
```

#### 345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3394-L3398` → after: `L3407-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3407-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3407-L3411) · [Before (L3394-L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3394-L3398)

```diff
-       const NU = xU._b.variation(UU, uU),
-         dU = xU._b.pose(UU, uU),
-         AU = xU._b.meta(UU, uU),
-         oU = xU._b.mesh(UU, uU),
-         WU = 0 !== (xU._b.flags(UU, uU) & xU.Yb.HasOpts),
+       const rs = Ls.Pb.variation(ss, ds),
+         Es = Ls.Pb.pose(ss, ds),
+         qs = Ls.Pb.meta(ss, ds),
+         Ns = Ls.Pb.mesh(ss, ds),
+         Ks = 0 !== (Ls.Pb.flags(ss, ds) & Ls.Lb.HasOpts),
```

#### 346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3402-L3406` → after: `L3415-L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3415-L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3415-L3419) · [Before (L3402-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3402-L3406)

```diff
-         variation: NU === xU.gd ? void 0 : null !== (tU = null !== (aU = null === KU || void 0 === KU ? void 0 : KU[NU]) && void 0 !== aU ? aU : null === KU || void 0 === KU ? void 0 : KU[0]) && void 0 !== tU ? tU : "default",
-         pose: dU === xU.oc ? void 0 : null !== (gU = xU.Mb[dU]) && void 0 !== gU ? gU : xU.Mb[0],
-         metaInfo: AU === xU.oc ? void 0 : xU.Tc[AU],
-         meshKind: oU === xU.oc ? void 0 : xU.Qc[oU],
-         meshOpts: WU ? ut.decode(new Uint8Array(UU.buffer, UU.byteOffset + uU + xU._b.BYTES, FU)) : void 0
+         variation: rs === Ls.$c ? void 0 : null !== (fs = null !== (Bs = null === ws || void 0 === ws ? void 0 : ws[rs]) && void 0 !== Bs ? Bs : null === ws || void 0 === ws ? void 0 : ws[0]) && void 0 !== fs ? fs : "default",
+         pose: Es === Ls.ec ? void 0 : null !== (Gs = Ls.Cb[Es]) && void 0 !== Gs ? Gs : Ls.Cb[0],
+         metaInfo: qs === Ls.ec ? void 0 : Ls.Mc[qs],
+         meshKind: Ns === Ls.ec ? void 0 : Ls.Kc[Ns],
+         meshOpts: Ks ? Bx.decode(new Uint8Array(ss.buffer, ss.byteOffset + ds + Ls.Pb.BYTES, xs)) : void 0
```

#### 347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3413` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3426) · [Before (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3413)

```diff
-         this.deps = UU, this.wanted = 0, this.ld = !1, this.refused = !1
+         this.deps = ss, this.wanted = 0, this.er = !1, this.refused = !1
```

#### 348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3416` → after: `L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3429) · [Before (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3416)

```diff
-         return this.ld
+         return this.er
```

#### 349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3419` → after: `L3432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3432) · [Before (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3419)

```diff
-         this.wanted = uU ? this.wanted | UU : this.wanted & ~UU;
+         this.wanted = ds ? this.wanted | ss : this.wanted & ~ss;
```

#### 350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3421` → after: `L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3434) · [Before (L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3421)

```diff
-         if (FU === this.ld) return;
+         if (xs === this.er) return;
```

#### 351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3423` → after: `L3436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3436) · [Before (L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3423)

```diff
-         null !== tU ? (0, xU.Hg)(tU, 0, FU ? 1 : 0) ? (this.ld = FU, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.ld = !1
+         null !== fs ? (0, Ls.fg)(fs, 0, xs ? 1 : 0) ? (this.er = xs, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.er = !1
```

#### 352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3432` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3445) · [Before (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3432)

```diff
-         return this.complete || this.fill(), null !== (uU = this.entries.get("string" === typeof UU ? UU : String(UU))) && void 0 !== uU ? uU : null
+         return this.complete || this.fill(), null !== (ds = this.entries.get("string" === typeof ss ? ss : String(ss))) && void 0 !== ds ? ds : null
```

#### 353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3491` → after: `L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3504) · [Before (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3491)

```diff
-     var ot = FU(6434);
+     var wx = xs(6612);
```

#### 354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3494-L3495` → after: `L3507-L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3507-L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3507-L3508) · [Before (L3494-L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3494-L3495)

```diff
-       if ("message" !== UU.type || UU.QN !== ot.nc.NewClientOptions || UU.payloadKind !== WU.mc.Msgpack) return null;
-       const uU = (0, BU.d)(UU.payload);
+       if ("message" !== ss.type || ss.XX !== wx.dc.NewClientOptions || ss.payloadKind !== Ks.pc.Msgpack) return null;
+       const ds = (0, ls.c)(ss.payload);
```

#### 355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3499-L3500` → after: `L3512-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3512-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3512-L3513) · [Before (L3499-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3499-L3500)

```diff
-     var Kt = FU(1487),
-       xt = FU(40004);
+     var Vx = xs(776),
+       Fx = xs(39857);
```

#### 356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3505-L3507` → after: `L3518-L3520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3518-L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3518-L3520) · [Before (L3505-L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3505-L3507)

```diff
-         case xU.le.ToggleMenu: {
-           const UU = xU.I[uU];
-           pU.h.ao("toggleMenu", void 0 === UU ? "inventory" : `inventory|${UU}`);
+         case Ls.Yd.ToggleMenu: {
+           const ss = Ls.K[ds];
+           Ys.k.EE("toggleMenu", void 0 === ss ? "inventory" : `inventory|${ss}`);
```

#### 357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3510-L3511` → after: `L3523-L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3523-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3523-L3524) · [Before (L3510-L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3510-L3511)

```diff
-         case xU.le.EditBoard:
-           pU.h.ao("EditBoard", {
+         case Ls.Yd.EditBoard:
+           Ys.k.EE("EditBoard", {
```

#### 358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3515-L3517` → after: `L3528-L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3528-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3528-L3530) · [Before (L3515-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3515-L3517)

```diff
-         case xU.le.EditCodeBlock:
-         case xU.le.ViewCodeBlock:
-           pU.h.ao("EditCodeBlock", {
+         case Ls.Yd.EditCodeBlock:
+         case Ls.Yd.ViewCodeBlock:
+           Ys.k.EE("EditCodeBlock", {
```

#### 359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3519` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3532) · [Before (L3519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3519)

```diff
-             canChangePos: UU === xU.le.EditCodeBlock,
+             canChangePos: ss === Ls.Yd.EditCodeBlock,
```

#### 360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3523-L3524` → after: `L3536-L3537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3536-L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3536-L3537) · [Before (L3523-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3523-L3524)

```diff
-         case xU.le.EditCustomLobbyBlock:
-           pU.h.ao("EditCustomLobbyBlock", {
+         case Ls.Yd.EditCustomLobbyBlock:
+           Ys.k.EE("EditCustomLobbyBlock", {
```

#### 361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3528-L3529` → after: `L3541-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3541-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3541-L3542) · [Before (L3528-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3528-L3529)

```diff
-         case xU.le.OpenIronChest:
-           pU.h.ao("OpenIronChest", {
+         case Ls.Yd.OpenIronChest:
+           Ys.k.EE("OpenIronChest", {
```

#### 362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3533-L3534` → after: `L3546-L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3546-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3546-L3547) · [Before (L3533-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3533-L3534)

```diff
-         case xU.le.EditNameTag:
-           pU.h.ao("EditNameTag", null !== (NU = null === (dU = aU.ld()) || void 0 === dU || null === (AU = dU.attributes.customAttributes) || void 0 === AU ? void 0 : AU.text) && void 0 !== NU ? NU : "");
+         case Ls.Yd.EditNameTag:
+           Ys.k.EE("EditNameTag", null !== (rs = null === (Es = Bs.er()) || void 0 === Es || null === (qs = Es.attributes.customAttributes) || void 0 === qs ? void 0 : qs.text) && void 0 !== rs ? rs : "");
```

#### 363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3536-L3541` → after: `L3549-L3554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3549-L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3549-L3554) · [Before (L3536-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3536-L3541)

```diff
-         case xU.le.EditBook: {
-           var oU, WU, LU;
-           const UU = null === (oU = aU.ld()) || void 0 === oU ? void 0 : oU.attributes;
-           pU.h.ao("EditBook", {
-             pages: (0, Kt.K)(null === UU || void 0 === UU || null === (WU = UU.customAttributes) || void 0 === WU ? void 0 : WU.pages),
-             title: null !== (LU = null === UU || void 0 === UU ? void 0 : UU.customDisplayName) && void 0 !== LU ? LU : "Title",
+         case Ls.Yd.EditBook: {
+           var Ns, Ks, Vs;
+           const ss = null === (Ns = Bs.er()) || void 0 === Ns ? void 0 : Ns.attributes;
+           Ys.k.EE("EditBook", {
+             pages: (0, Vx.Q)(null === ss || void 0 === ss || null === (Ks = ss.customAttributes) || void 0 === Ks ? void 0 : Ks.pages),
+             title: null !== (Vs = null === ss || void 0 === ss ? void 0 : ss.customDisplayName) && void 0 !== Vs ? Vs : "Title",
```

#### 364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3546` → after: `L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3559) · [Before (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3546)

```diff
-         case xU.le.CantChangeBlock:
+         case Ls.Yd.CantChangeBlock:
```

#### 365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3550-L3551` → after: `L3563-L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3563-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3563-L3564) · [Before (L3550-L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3550-L3551)

```diff
-               aU = UU ? FU : tU;
-             (uU.getClientOption("canChange") || aU || "You cannot modify this block" !== FU) && pU.h.ao("showBottomMessage", {
+               Bs = ss ? xs : fs;
+             (ds.getClientOption("canChange") || Bs || "You cannot modify this block" !== xs) && Ys.k.EE("showBottomMessage", {
```

#### 366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3557-L3558` → after: `L3570-L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3570-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3570-L3571) · [Before (L3557-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3557-L3558)

```diff
-         case xU.le.MiddleBarStart:
-           pU.h.ao("middleScreenBarInitiate", {
+         case Ls.Yd.MiddleBarStart:
+           Ys.k.EE("middleScreenBarInitiate", {
```

#### 367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3560` → after: `L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3573) · [Before (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3560)

```diff
-             yt: 1 === FU[0],
+             hd: 1 === xs[0],
```

#### 368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3564-L3565` → after: `L3577-L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3577-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3577-L3578) · [Before (L3564-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3564-L3565)

```diff
-         case xU.le.MiddleBarStop:
-           pU.h.ao("middleScreenBarRemove");
+         case Ls.Yd.MiddleBarStop:
+           Ys.k.EE("middleScreenBarRemove");
```

#### 369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3567-L3569` → after: `L3580-L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3580-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3580-L3582) · [Before (L3567-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3567-L3569)

```diff
-         case xU.le.Hitmarker:
-           pU.h.ao("localGunHitmarker", {
-             Hu: 1 === uU
+         case Ls.Yd.Hitmarker:
+           Ys.k.EE("localGunHitmarker", {
+             ss: 1 === ds
```

#### 370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3572-L3573` → after: `L3585-L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3585-L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3585-L3586) · [Before (L3572-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3572-L3573)

```diff
-         case xU.le.ShotsLeft:
-           pU.h.ao("localPlayerNewShotsLeft", tU);
+         case Ls.Yd.ShotsLeft:
+           Ys.k.EE("localPlayerNewShotsLeft", fs);
```

#### 371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3575-L3576` → after: `L3588-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3588-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3588-L3589) · [Before (L3575-L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3575-L3576)

```diff
-         case xU.le.AimingOverlay:
-           pU.h.ao("aimingOverlay", 3 === (3 & uU) ? "sniper" : "none");
+         case Ls.Yd.AimingOverlay:
+           Ys.k.EE("aimingOverlay", 3 === (3 & ds) ? "sniper" : "none");
```

#### 372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3578-L3579` → after: `L3591-L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3591-L3592) · [Before (L3578-L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3578-L3579)

```diff
-         case xU.le.BottomMessage:
-           pU.h.ao("showBottomMessage", JSON.parse(nU()));
+         case Ls.Yd.BottomMessage:
+           Ys.k.EE("showBottomMessage", JSON.parse(Xs()));
```

#### 373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3581-L3582` → after: `L3594-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3594-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3594-L3595) · [Before (L3581-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3581-L3582)

```diff
-         case xU.le.Crosshair:
-           aU.inaccuracy = (0, MU.f)(tU), (0, xt.c)().crosshairAccuracy(aU.inaccuracy);
+         case Ls.Yd.Crosshair:
+           Bs.inaccuracy = (0, os.c)(fs), (0, Fx.c)().crosshairAccuracy(Bs.inaccuracy);
```

#### 374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3584` → after: `L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3597) · [Before (L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3584)

```diff
-         case xU.le.ChargeStage:
+         case Ls.Yd.ChargeStage:
```

#### 375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3586-L3587` → after: `L3599-L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3599-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3599-L3600) · [Before (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3586-L3587)

```diff
-         case xU.le.EmoteWheelClose:
-           pU.h.ao("requestEmoteWheelClose");
+         case Ls.Yd.EmoteWheelClose:
+           Ys.k.EE("requestEmoteWheelClose");
```

#### 376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3589-L3590` → after: `L3602-L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3602-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3602-L3603) · [Before (L3589-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3589-L3590)

```diff
-         case xU.le.BlockMined:
-           pU.h.ao("localBlockMined");
+         case Ls.Yd.BlockMined:
+           Ys.k.EE("localBlockMined");
```

#### 377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3593` → after: `L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3606) · [Before (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3593)

```diff
-           throw new KU.b(`UiEvent of no kind: what ${UU}`)
+           throw new ws.c(`UiEvent of no kind: what ${ss}`)
```

#### 378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3596-L3601` → after: `L3609-L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3609-L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3609-L3614) · [Before (L3596-L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3596-L3601)

```diff
-     var et = FU(41342),
-       bt = FU(36743),
-       qt = FU(2441),
-       Ct = FU(40105),
-       vt = FU(36762),
-       it = FU(6420);
+     var Ox = xs(41246),
+       px = xs(36673),
+       ux = xs(2407),
+       gx = xs(39952),
+       ex = xs(36692),
+       Rx = xs(6592);
```

#### 379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3625` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3638) · [Before (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3625)

```diff
-       const gU = () => (FU = (0, qt.o)(FU, uU()), FU);
+       const Gs = () => (xs = (0, ux.v)(xs, ds()), xs);
```

#### 380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3633` → after: `L3646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3646) · [Before (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3633)

```diff
-           return null !== tU && pU.push((0, qt.q)((UU => {
+           return null !== fs && Ys.push((0, ux.x)((ss => {
```

#### 381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3656` → after: `L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3669) · [Before (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3656)

```diff
-         attributes: (0, et.e)("Gun" === (0, vt.itemTypeOf)(uU) ? {
+         attributes: (0, Ox.d)("Gun" === (0, ex.itemTypeOf)(ds) ? {
```

#### 382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3678` → after: `L3691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3691) · [Before (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3678)

```diff
-             displayName: null !== (tU = AU.attributes.customDisplayName) && void 0 !== tU ? tU : uU.getDisplayName(oU),
+             displayName: null !== (fs = qs.attributes.customDisplayName) && void 0 !== fs ? fs : ds.getDisplayName(Ns),
```

#### 383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3680` → after: `L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3693) · [Before (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3680)

```diff
-             clipSize: null !== (aU = null !== (gU = null === (pU = AU.attributes.customAttributes) || void 0 === pU || null === (nU = pU.gunStats) || void 0 === nU ? void 0 : nU.clipSize) && void 0 !== gU ? gU : null === (NU = uU.getGunStats(oU)) || void 0 === NU ? void 0 : NU.cl … [truncated]
+             clipSize: null !== (Bs = null !== (Gs = null === (Ys = qs.attributes.customAttributes) || void 0 === Ys || null === (Xs = Ys.gunStats) || void 0 === Xs ? void 0 : Xs.clipSize) && void 0 !== Gs ? Gs : null === (rs = ds.getGunStats(Ns)) || void 0 === rs ? void 0 : rs.cl … [truncated]
```

#### 384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3709` → after: `L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3722) · [Before (L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3709)

```diff
-               const NU = UU.craftingView(FU.station, nU, null !== (gU = null === (pU = FU.recipe) || void 0 === pU ? void 0 : pU.nd) && void 0 !== gU ? gU : 0);
+               const rs = ss.craftingView(xs.station, Xs, null !== (Gs = null === (Ys = xs.recipe) || void 0 === Ys ? void 0 : Ys.Wr) && void 0 !== Gs ? Gs : 0);
```

#### 385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3715` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3728) · [Before (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3715)

```diff
-                 let tU = xU.ob.BYTES;
+                 let fs = Ls.kb.BYTES;
```

#### 386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3717-L3718` → after: `L3730-L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3730-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3730-L3731) · [Before (L3717-L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3717-L3718)

```diff
-                 for (let AU = xU.ob.recipes(UU, 0); AU > 0; AU--) {
-                   const FU = xU.gb.flags(UU, tU),
+                 for (let qs = Ls.kb.recipes(ss, 0); qs > 0; qs--) {
+                   const xs = Ls.db.flags(ss, fs),
```

#### 387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3720-L3721` → after: `L3733-L3734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3733-L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3733-L3734) · [Before (L3720-L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3720-L3721)

```diff
-                       name: uU.nameOfId(xU.gb.item(UU, tU)),
-                       nd: xU.gb.recipe(UU, tU),
+                       name: ds.nameOfId(Ls.db.item(ss, fs)),
+                       Wr: Ls.db.recipe(ss, fs),
```

#### 388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3723-L3725` → after: `L3736-L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3736-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3736-L3738) · [Before (L3723-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3723-L3725)

```diff
-                       produces: xU.gb.produces(UU, tU),
-                       haveIngredients: 0 !== (FU & xU.fb.HaveIngredients),
-                       listed: 0 !== (FU & xU.fb.Listed)
+                       produces: Ls.db.produces(ss, fs),
+                       haveIngredients: 0 !== (xs & Ls.ab.HaveIngredients),
+                       listed: 0 !== (xs & Ls.ab.Listed)
```

#### 389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3727-L3729` → after: `L3740-L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3740-L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3740-L3742) · [Before (L3727-L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3727-L3729)

```diff
-                   let pU = xU.gb.requires(UU, tU);
-                   for (tU += xU.gb.BYTES; pU > 0; pU--) {
-                     const FU = xU.ib.items(UU, tU);
+                   let Ys = Ls.db.requires(ss, fs);
+                   for (fs += Ls.db.BYTES; Ys > 0; Ys--) {
+                     const xs = Ls.hb.items(ss, fs);
```

#### 390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3731-L3733` → after: `L3744-L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3744-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3744-L3746) · [Before (L3731-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3731-L3733)

```diff
-                       items: jt(UU, tU + xU.ib.BYTES, FU, uU),
-                       amt: xU.ib.amount(UU, tU)
-                     }), tU += xU.ib.BYTES + 2 * FU
+                       items: Ax(ss, fs + Ls.hb.BYTES, xs, ds),
+                       amt: Ls.hb.amount(ss, fs)
+                     }), fs += Ls.hb.BYTES + 2 * xs
```

#### 391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3737-L3738` → after: `L3750-L3751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3750-L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3750-L3751) · [Before (L3737-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3737-L3738)

```diff
-                 const gU = xU.ob.flags(UU, 0);
-                 if (null === FU.recipe || 0 === (gU & xU.lb.Detail)) return {
+                 const Gs = Ls.kb.flags(ss, 0);
+                 if (null === xs.recipe || 0 === (Gs & Ls.jb.Detail)) return {
```

#### 392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3745-L3750` → after: `L3758-L3763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3758-L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3758-L3763) · [Before (L3745-L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3745-L3750)

```diff
-                 for (let AU = xU.ob.ingredients(UU, 0); AU > 0; AU--) {
-                   const FU = xU.eb.item(UU, tU),
-                     aU = xU.eb.from(UU, tU),
-                     gU = xU.eb.amount(UU, tU);
-                   tU += xU.eb.BYTES;
-                   const NU = aU === xU.G ? null : jt(UU, tU, aU, uU);
+                 for (let qs = Ls.kb.ingredients(ss, 0); qs > 0; qs--) {
+                   const xs = Ls.$.item(ss, fs),
+                     Bs = Ls.$.from(ss, fs),
+                     Gs = Ls.$.amount(ss, fs);
+                   fs += Ls.$.BYTES;
+                   const rs = Bs === Ls.I ? null : Ax(ss, fs, Bs, ds);
```

#### 393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3757` → after: `L3770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3770) · [Before (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3757)

```diff
-                   nd: dU
+                   Wr: Es
```

#### 394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3764-L3766` → after: `L3777-L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3777-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3777-L3779) · [Before (L3764-L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3764-L3766)

```diff
-                     nd: dU,
-                     craftAllTimes: xU.ob.craftAllTimes(UU, 0),
-                     roomForOne: 0 !== (gU & xU.lb.RoomForOne),
+                     Wr: Es,
+                     craftAllTimes: Ls.kb.craftAllTimes(ss, 0),
+                     roomForOne: 0 !== (Gs & Ls.jb.RoomForOne),
```

#### 395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3789` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3802) · [Before (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3789)

```diff
-             for (let uU = 0; uU < xU.ud; uU++) tU.push(yt(UU.slot(uU)));
+             for (let ds = 0; ds < Ls.od; ds++) fs.push(vx(ss.slot(ds)));
```

#### 396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3799-L3800` → after: `L3812-L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3812-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3812-L3813) · [Before (L3799-L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3799-L3800)

```diff
-             if (FU > xU.ud) {
-               for (let uU = xU.ud; uU < FU; uU++) nU.push(yt(UU.slot(uU)));
+             if (xs > Ls.od) {
+               for (let ds = Ls.od; ds < xs; ds++) Xs.push(vx(ss.slot(ds)));
```

#### 397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3803-L3804` → after: `L3816-L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3816-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3816-L3817) · [Before (L3803-L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3803-L3804)

```diff
-                 pos: [...UU.vg],
-                 numSlots: FU - xU.ud,
+                 pos: [...ss.gf],
+                 numSlots: xs - Ls.od,
```

#### 398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3816` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3829) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3816)

```diff
-           }), (0, qt.g)("creative")),
+           }), (0, ux.n)("creative")),
```

#### 399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3826` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3839) · [Before (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3826)

```diff
-           }), (0, qt.f)("DisplayName", "GunStats")),
+           }), (0, ux.j)("DisplayName", "GunStats")),
```

#### 400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3831` → after: `L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3844) · [Before (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3831)

```diff
-             const tU = null === (uU = UU.ld()) || void 0 === uU ? void 0 : uU.typeObj,
+             const fs = null === (ds = ss.er()) || void 0 === ds ? void 0 : ds.typeObj,
```

#### 401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3840` → after: `L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3853) · [Before (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3840)

```diff
-             return (0, it.x)((() => {
+             return (0, Rx.u)((() => {
```

#### 402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3857` → after: `L3870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3870) · [Before (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3857)

```diff
-               iA: tU
+               Yr: fs
```

#### 403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3902` → after: `L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3915) · [Before (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3902)

```diff
-             UU.closeChest(), UU.flush(tU), pU.h.ao("chestClosedByPlayer")
+             ss.closeChest(), ss.flush(fs), Ys.k.EE("chestClosedByPlayer")
```

#### 404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3910` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3923) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3910)

```diff
-               nd: tU,
+               Wr: fs,
```

#### 405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3940` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3953) · [Before (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3940)

```diff
-               if (!aU || !uU.getClientOption("canCraft") || !(0, bt.o)(tU) || (0, bt.n)(aU.attributes)) return St;
+               if (!Bs || !ds.getClientOption("canCraft") || !(0, px.r)(fs) || (0, px.n)(Bs.attributes)) return Zx;
```

#### 406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3944` → after: `L3957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3957) · [Before (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3944)

```diff
-               for (let nU = 0; nU < Ct.i; nU++) {
+               for (let Xs = 0; Xs < gx.g; Xs++) {
```

#### 407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3987` → after: `L4000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4000) · [Before (L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3987)

```diff
-           vuU: 0,
+           vds: 0,
```

#### 408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3990` → after: `L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4003) · [Before (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3990)

```diff
-           Qe: [0, 0, 0]
+           OL: [0, 0, 0]
```

#### 409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3997` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4010) · [Before (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3997)

```diff
-       qtU() {
+       Zfs() {
```

#### 410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4006-L4007` → after: `L4019-L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4019-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4019-L4020) · [Before (L4006-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4006-L4007)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (xU.x.playerFlags(UU, 0) & xU.Md.Breaking) && xU.x.breakingProgress(UU, 0) >= 0, this.isBreaking)
-           for (let uU = 0; uU < 3; uU++) this.breaking[uU] = xU.x.breakingPos(UU, 0, uU)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (Ls.s.playerFlags(ss, 0) & Ls.Cd.Breaking) && Ls.s.breakingProgress(ss, 0) >= 0, this.isBreaking)
+           for (let ds = 0; ds < 3; ds++) this.breaking[ds] = Ls.s.breakingPos(ss, 0, ds)
```

#### 411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4011-L4012` → after: `L4024-L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4024-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4024-L4025) · [Before (L4011-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4011-L4012)

```diff
-           uU = xU.x.targetBlockId(UU, 0);
-         if (this.hasTarget = uU !== xU.cd, this.hasTarget) {
+           ds = Ls.s.targetBlockId(ss, 0);
+         if (this.hasTarget = ds !== Ls._c, this.hasTarget) {
```

#### 412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4014-L4015` → after: `L4027-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4027-L4028) · [Before (L4014-L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4014-L4015)

```diff
-           FU.vuU = uU;
-           for (let uU = 0; uU < 3; uU++) FU.position[uU] = xU.x.targetBlock(UU, 0, uU), FU.normal[uU] = xU.x.targetNormal(UU, 0, uU), FU.Qe[uU] = xU.x.targetAdjacent(UU, 0, uU)
+           xs.vds = ds;
+           for (let ds = 0; ds < 3; ds++) xs.position[ds] = Ls.s.targetBlock(ss, 0, ds), xs.normal[ds] = Ls.s.targetNormal(ss, 0, ds), xs.OL[ds] = Ls.s.targetAdjacent(ss, 0, ds)
```

#### 413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4023-L4026` → after: `L4036-L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4036-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4036-L4039) · [Before (L4023-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4023-L4026)

```diff
-     var rt = FU(44429),
-       It = FU(44406),
-       kt = FU(39620),
-       Bt = FU(39721);
+     var ax = xs(44386),
+       lx = xs(44367),
+       ox = xs(39452),
+       mx = xs(39551);
```

#### 414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4031` → after: `L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4044) · [Before (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4031)

```diff
-         this.game = new Bt.f, this.client = new Bt.f, this.ld = 0, this.movesFly = null
+         this.game = new mx.i, this.client = new mx.i, this.er = 0, this.movesFly = null
```

#### 415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4045` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4058) · [Before (L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4045)

```diff
-         this.game = new Bt.f, this.movesFly = null
+         this.game = new mx.i, this.movesFly = null
```

#### 416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4051` → after: `L4064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4064) · [Before (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4051)

```diff
-         return (this.game._getTotalBooleanVal() ? Mt : 0) | (this.client._getTotalBooleanVal() ? Xt : 0)
+         return (this.game._getTotalBooleanVal() ? Ix : 0) | (this.client._getTotalBooleanVal() ? Qx : 0)
```

#### 417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4058-L4060` → after: `L4071-L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4071-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4071-L4073) · [Before (L4058-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4058-L4060)

```diff
-         if (uU === this.ld && null === FU) return !0;
-         let tU = xU.$b.Keep;
-         return null !== FU && (tU = FU ? xU.$b.On : xU.$b.Off), !(!UU || !(0, xU.Je)(UU, 0, tU, uU, FU ? 1 : 0)) && (this.ld = uU, this.movesFly = null, !0)
+         if (ds === this.er && null === xs) return !0;
+         let fs = Ls.Qb.Keep;
+         return null !== xs && (fs = xs ? Ls.Qb.On : Ls.Qb.Off), !(!ss || !(0, Ls.ue)(ss, 0, fs, ds, xs ? 1 : 0)) && (this.er = ds, this.movesFly = null, !0)
```

#### 418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4063` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4076) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4063)

```diff
-     var ft = FU(44580);
+     var Px = xs(44535);
```

#### 419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4068` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4081) · [Before (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4068)

```diff
-           x: nU.c,
+           x: Xs.d,
```

#### 420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4076` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4089) · [Before (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4076)

```diff
-           uU = xU.x.viewProj;
+           ds = Ls.s.viewProj;
```

#### 421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4084` → after: `L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4097) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4084)

```diff
-         for (let FU = 0; FU < 3; FU++) uU[FU] = xU.x.eye(UU, 0, FU);
+         for (let xs = 0; xs < 3; xs++) ds[xs] = Ls.s.eye(ss, 0, xs);
```

#### 422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4089` → after: `L4102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4102) · [Before (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4089)

```diff
-           uU = xU.x.viewProj,
+           ds = Ls.s.viewProj,
```

#### 423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4100` → after: `L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4113) · [Before (L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4100)

```diff
-         return xU.x.heading(this.api.apiView, 0)
+         return Ls.s.heading(this.api.apiView, 0)
```

#### 424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4103` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4116) · [Before (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4103)

```diff
-         return xU.x.pitch(this.api.apiView, 0)
+         return Ls.s.pitch(this.api.apiView, 0)
```

#### 425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4106` → after: `L4119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4119) · [Before (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4106)

```diff
-         return xU.x.tanHalfFovX(this.api.apiView, 0)
+         return Ls.s.tanHalfFovX(this.api.apiView, 0)
```

#### 426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4109` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4122) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4109)

```diff
-         return xU.x.tanHalfFovY(this.api.apiView, 0)
+         return Ls.s.tanHalfFovY(this.api.apiView, 0)
```

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4132-L4134` → after: `L4145-L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4145-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4145-L4147) · [Before (L4132-L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4132-L4134)

```diff
-           NU = xU.x.viewProj,
-           dU = pU > 0 ? FU / pU : 0,
-           AU = pU > 0 ? -tU / pU : 0,
+           rs = Ls.s.viewProj,
+           Es = Ys > 0 ? xs / Ys : 0,
+           qs = Ys > 0 ? -fs / Ys : 0,
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4161` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4174) · [Before (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4161)

```diff
-         uU && (0, ft.c)();
+         ds && (0, Px.e)();
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4163-L4166` → after: `L4176-L4179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4176-L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4176-L4179) · [Before (L4163-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4163-L4166)

```diff
-           tU = UU[0] - xU.x.origin(FU, 0, 0),
-           aU = UU[1] - xU.x.origin(FU, 0, 1),
-           gU = UU[2] - xU.x.origin(FU, 0, 2),
-           pU = xU.x.viewProj;
+           fs = ss[0] - Ls.s.origin(xs, 0, 0),
+           Bs = ss[1] - Ls.s.origin(xs, 0, 1),
+           Gs = ss[2] - Ls.s.origin(xs, 0, 2),
+           Ys = Ls.s.viewProj;
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4170` → after: `L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4183) · [Before (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4170)

```diff
-         return (0, nU.g)(UU, uU, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, Xs.h)(ss, ds, this.screenBandPct.x, this.screenBandPct.y)
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4173` → after: `L4186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4186) · [Before (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4173)

```diff
-     var Ot = FU(6448);
+     var Mx = xs(6624);
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4178` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4191) · [Before (L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4178)

```diff
-         this.buttons = [], this.ld = !0
+         this.buttons = [], this.er = !0
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4181` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4194) · [Before (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4181)

```diff
-         this.buttons = UU, this.ld = !1
+         this.buttons = ss, this.er = !1
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4184` → after: `L4197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4197) · [Before (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4184)

```diff
-         this.ld = 0 === this.buttons.length
+         this.er = 0 === this.buttons.length
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4187` → after: `L4200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4200) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4187)

```diff
-         if (this.ld) return;
+         if (this.er) return;
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4203-L4204` → after: `L4216-L4217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4216-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4216-L4217) · [Before (L4203-L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4203-L4204)

```diff
-           const NU = Ot.h[pU];
-           uU[tU] = "number" === typeof NU ? NU : 0, FU[tU] = nU, tU++, aU += nU
+           const rs = Mx.i[Ys];
+           ds[fs] = "number" === typeof rs ? rs : 0, xs[fs] = Xs, fs++, Bs += Xs
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4206` → after: `L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4219) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4206)

```diff
-         this.ld = (0, xU.ve)(UU, 0, tU, uU, FU, Ht.subarray(0, aU))
+         this.er = (0, Ls.ie)(ss, 0, fs, ds, xs, hx.subarray(0, Bs))
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4213` → after: `L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4226) · [Before (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4213)

```diff
-         return (0, NF.e)(), (0, xU.Ff)(UU, uU, FU, tU)
+         return (0, Ed.d)(), (0, Ls.qf)(ss, ds, xs, fs)
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4216` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4229) · [Before (L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4216)

```diff
-     var Yt = FU(42604);
+     var jf = xs(42557);
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4222-L4224` → after: `L4235-L4237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4235-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4235-L4237) · [Before (L4222-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4222-L4224)

```diff
-         off: xU.Nd.Off,
-         key: xU.Nd.Key,
-         touch: xU.Nd.Touch
+         off: Ls.Dd.Off,
+         key: Ls.Dd.Key,
+         touch: Ls.Dd.Touch
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4229` → after: `L4242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4242) · [Before (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4229)

```diff
-         this.options = UU, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+         this.options = ss, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4232` → after: `L4245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4245) · [Before (L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4232)

```diff
-         }, this.api = UU.api, this.tables = UU.tables, this.onError = null !== (uU = UU.onError) && void 0 !== uU ? uU : UU => {
+         }, this.api = ss.api, this.tables = ss.tables, this.onError = null !== (ds = ss.onError) && void 0 !== ds ? ds : ss => {
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4285` → after: `L4298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4298) · [Before (L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4285)

```diff
-             this.bo(uU), null === (FU = UU.reportCameraFault) || void 0 === FU || FU.call(UU, uU)
+             this.iE(ds), null === (xs = ss.reportCameraFault) || void 0 === xs || xs.call(ss, ds)
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4293` → after: `L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4306) · [Before (L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4293)

```diff
-         return this.itemSources ??= Jt(this.items, this.tables, (() => this.localPlayerAlive()), this.bo), this.itemSources
+         return this.itemSources ??= yx(this.items, this.tables, (() => this.localPlayerAlive()), this.iE), this.itemSources
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4309` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4322) · [Before (L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4309)

```diff
-         return null !== uU && (FU = uU, tU = 0, aU = UU[0], gU = UU[1], pU = UU[2], (0, NF.e)(), (0, xU.Be)(FU, tU, aU, gU, pU));
+         return null !== ds && (xs = ds, fs = 0, Bs = ss[0], Gs = ss[1], Ys = ss[2], (0, Ed.d)(), (0, Ls.me)(xs, fs, Bs, Gs, Ys));
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4317` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4330) · [Before (L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4317)

```diff
-         return null === uU ? (this.pendingZoom = UU, !1) : (this.pendingZoom = null, (0, xU.Bg)(uU, 0, UU, 1))
+         return null === ds ? (this.pendingZoom = ss, !1) : (this.pendingZoom = null, (0, Ls.bg)(ds, 0, ss, 1))
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4321` → after: `L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4334) · [Before (L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4321)

```diff
-         return null !== uU && (0, xU.wg)(uU, 0, UU ? 1 : 0)
+         return null !== ds && (0, Ls.Zf)(ds, 0, ss ? 1 : 0)
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4325` → after: `L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4338) · [Before (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4325)

```diff
-         return null !== UU && (uU = UU, FU = 0, (0, NF.e)(), (0, xU.Uf)(uU, FU));
+         return null !== ss && (ds = ss, xs = 0, (0, Ed.d)(), (0, Ls.Df)(ds, xs));
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4337` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4350) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4337)

```diff
-         return null !== pU && (0, xU.nf)(pU, 0, UU, uU, FU, tU, aU, gU)
+         return null !== Ys && (0, Ls.Ye)(Ys, 0, ss, ds, xs, fs, Bs, Gs)
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4341` → after: `L4354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4354) · [Before (L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4341)

```diff
-         return null !== uU && (0, xU.Eg)(uU, 0, null !== UU && void 0 !== UU ? UU : 1 / 0)
+         return null !== ds && (0, Ls.eg)(ds, 0, null !== ss && void 0 !== ss ? ss : 1 / 0)
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4346` → after: `L4359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4359) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4346)

```diff
-         return null !== tU && dF(tU, FU ? WU.rd : 0, UU, (0, BU.g)(uU))
+         return null !== fs && qd(fs, xs ? Ks.Cd : 0, ss, (0, ls.g)(ds))
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4367` → after: `L4380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4380) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4367)

```diff
-         this.overflowGen = xU.x.eventOverflowGen(FU, 0), this.resyncOwed = 0 !== xU.x.eventOverflowMask(FU, 0), UU.setGameHost(this), UU.setEventWalker((UU => {
+         this.overflowGen = Ls.s.eventOverflowGen(xs, 0), this.resyncOwed = 0 !== Ls.s.eventOverflowMask(xs, 0), ss.setGameHost(this), ss.setEventWalker((ss => {
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4375` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4388) · [Before (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4375)

```diff
-         return "off" === this.promptWatch || this.stopped() ? null : aa(xU.x.promptEntity(this.api.apiView, 0))
+         return "off" === this.promptWatch || this.stopped() ? null : Yf(Ls.s.promptEntity(this.api.apiView, 0))
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4378` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4391) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4378)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? xU.xc.None : xU.x.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? Ls.mc.None : Ls.s.interactLabel(this.api.apiView, 0)
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4381` → after: `L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4394) · [Before (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4381)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? 0 : xU.x.interactIcon(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? 0 : Ls.s.interactIcon(this.api.apiView, 0)
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4391` → after: `L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4404) · [Before (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4391)

```diff
-         "connection" === UU.type ? UU.phase === WU.F.Activated && UU.conn !== this.activeConn && UU.conn > this.closedThrough ? (this.endSession(), this.activeConn = UU.conn, this.endGameGrants(), this.dropGameCamera()) : UU.phase !== WU.F.Left && UU.phase !== WU.F.Closed || UU.c … [truncated]
+         "connection" === ss.type ? ss.phase === Ks.I.Activated && ss.conn !== this.activeConn && ss.conn > this.closedThrough ? (this.endSession(), this.activeConn = ss.conn, this.endGameGrants(), this.dropGameCamera()) : ss.phase !== Ks.I.Left && ss.phase !== Ks.I.Closed || ss.c … [truncated]
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4412-L4413` → after: `L4425-L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4425-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4425-L4426) · [Before (L4412-L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4412-L4413)

```diff
-             if ("message" !== UU.type || UU.QN !== ot.nc.GameCodeMessage || UU.payloadKind !== WU.mc.Msgpack) return null;
-             const uU = (0, BU.d)(UU.payload);
+             if ("message" !== ss.type || ss.XX !== wx.dc.GameCodeMessage || ss.payloadKind !== Ks.pc.Msgpack) return null;
+             const ds = (0, ls.c)(ss.payload);
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4425-L4426` → after: `L4438-L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4438-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4438-L4439) · [Before (L4425-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4425-L4426)

```diff
-           if ((0, JU.d)(UU)) return void this.guard((() => {
-             (0, JU.b)(UU, FU)
+           if ((0, Us.g)(ss)) return void this.guard((() => {
+             (0, Us.d)(ss, xs)
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4460` → after: `L4473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4473) · [Before (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4460)

```diff
-         this.highlightOwed = null === uU ? !(0, xU.Ye)(UU, 0, ua, ua, 0) : !(0, xU.Ye)(UU, 0, uU.pos, uU.normal, 1)
+         this.highlightOwed = null === ds ? !(0, Ls.He)(ss, 0, Jf, Jf, 0) : !(0, Ls.He)(ss, 0, ds.pos, ds.normal, 1)
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4473` → after: `L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4486) · [Before (L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4473)

```diff
-           aU = UU.gameNameWithVariation, gU = null !== (NU = (0, yU.Ub)(aU)) && void 0 !== NU ? NU : void 0, pU = (0, cU.r)(UU.lobbyName), nU = (0, cU.I)(UU.lobbyName)
+           Bs = ss.gameNameWithVariation, Gs = null !== (rs = (0, cs.mc)(Bs)) && void 0 !== rs ? rs : void 0, Ys = (0, Hs.q)(ss.lobbyName), Xs = (0, Hs.G)(ss.lobbyName)
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4484` → after: `L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4497) · [Before (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4484)

```diff
-           AU = null !== (WU = null === (KU = this.options.gameFactory((0, yU.Yb)(aU))) || void 0 === KU ? void 0 : KU(nU, pU, gU, dU)) && void 0 !== WU ? WU : {}
+           qs = null !== (Ks = null === (ws = this.options.gameFactory((0, cs.rc)(Bs))) || void 0 === ws ? void 0 : ws(Xs, Ys, Gs, Es)) && void 0 !== Ks ? Ks : {}
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4486` → after: `L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4499) · [Before (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4486)

```diff
-           this.bo(qU)
+           this.iE(Os)
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4490` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4503) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4490)

```diff
-           oU = (0, zU.d)(null === (xU = (LU = this.options).defaultPlugins) || void 0 === xU ? void 0 : xU.call(LU, nU, pU, gU, dU), AU.plugins)
+           Ns = (0, vs.c)(null === (Ls = (Vs = this.options).defaultPlugins) || void 0 === Ls ? void 0 : Ls.call(Vs, Xs, Ys, Gs, Es), qs.plugins)
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4492` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4505) · [Before (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4492)

```diff
-           this.bo(qU)
+           this.iE(Os)
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4495` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4508) · [Before (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4495)

```diff
-         this.owners = eU, this.tickers = eU.filter((UU => void 0 !== UU.Bo)), this.renderers = eU.filter((UU => void 0 !== UU.onAfterRender)), this.receivers = eU.filter((UU => void 0 !== UU.onReceivedMessageFromServer)), this.writeAltVeto(eU), this.writeHooks(eU), this.writePubl … [truncated]
+         this.owners = Fs, this.tickers = Fs.filter((ss => void 0 !== ss.zE)), this.renderers = Fs.filter((ss => void 0 !== ss.onAfterRender)), this.receivers = Fs.filter((ss => void 0 !== ss.onReceivedMessageFromServer)), this.writeAltVeto(Fs), this.writeHooks(Fs), this.writePubl … [truncated]
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4521` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4534) · [Before (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4521)

```diff
-           this.round(this.tickers, ga), (0, it.c)(performance.now() - UU)
+           this.round(this.tickers, Xf), (0, Rx.d)(performance.now() - ss)
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4531-L4533` → after: `L4544-L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4544-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4544-L4546) · [Before (L4531-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4531-L4533)

```diff
-           tU = xU.x.frameMs(FU, 0);
-         kt.k.frame(tU, xU.x.heading(FU, 0), xU.x.pitch(FU, 0), kt.e[UU]);
-         const aU = (0, it.i)(UU, tU);
+           fs = Ls.s.frameMs(xs, 0);
+         ox.o.frame(fs, Ls.s.heading(xs, 0), Ls.s.pitch(xs, 0), ox.i[ss]);
+         const Bs = (0, Rx.j)(ss, fs);
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4548` → after: `L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4561) · [Before (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4548)

```diff
-           this.bo(pU)
+           this.iE(Ys)
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4550` → after: `L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4563) · [Before (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4550)

```diff
-         this.showZoom(), this.items.flush(this.bo), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.iE), this.writePromptWatch(), this.writeCustomButtons();
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4552` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4565) · [Before (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4552)

```diff
-         this.ticks = 0, (0, it.f)(gU, UU, aU, this.bo)
+         this.ticks = 0, (0, Rx.i)(Gs, ss, Bs, this.iE)
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4559` → after: `L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4572) · [Before (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4559)

```diff
-           uU = xU.x.eventOverflowGen(UU, 0),
+           ds = Ls.s.eventOverflowGen(ss, 0),
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4563` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4576) · [Before (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4563)

```diff
-         const tU = xU.x.eventOverflowMask(UU, 0),
+         const fs = Ls.s.eventOverflowMask(ss, 0),
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4565` → after: `L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4578) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4565)

```diff
-         0 === tU || null === aU || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, xU.Ie)(aU, 0, tU);
+         0 === fs || null === Bs || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Ls.re)(Bs, 0, fs);
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4572` → after: `L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4585) · [Before (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4572)

```diff
-         if (UU === xU.kc.Director) try {
+         if (ss === Ls.cc.Director) try {
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4575` → after: `L4588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4588) · [Before (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4575)

```diff
-           return this.bo(dU), xU.qb.None
+           return this.iE(Es), Ls.ob.None
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4577` → after: `L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4590) · [Before (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4577)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return UU === xU.kc.AltVeto ? xU.n.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return ss === Ls.cc.AltVeto ? Ls.j.Allow : 0;
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4594-L4595` → after: `L4607-L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4607-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4607-L4608) · [Before (L4594-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4594-L4595)

```diff
-           case xU.kc.AltVeto:
-           case xU.kc.AltAction: {
+           case Ls.cc.AltVeto:
+           case Ls.cc.AltAction: {
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4600` → after: `L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4613) · [Before (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4600)

```diff
-             if (UU === xU.kc.AltAction) return this.first((UU => {
+             if (ss === Ls.cc.AltAction) return this.first((ss => {
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4608` → after: `L4621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4621) · [Before (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4608)

```diff
-             return "preventAction" === eU ? xU.n.Prevent : "preventPlacement" === eU ? xU.n.PreventPlacement : xU.n.Allow
+             return "preventAction" === Fs ? Ls.j.Prevent : "preventPlacement" === Fs ? Ls.j.PreventPlacement : Ls.j.Allow
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4610` → after: `L4623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4623) · [Before (L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4610)

```diff
-           case xU.kc.Click: {
+           case Ls.cc.Click: {
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4612-L4613` → after: `L4625-L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4625-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4625-L4626) · [Before (L4612-L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4612-L4613)

```diff
-               AU = 0 !== (UU & xU._.Alt),
-               oU = 0 !== (UU & xU._.HasPos),
+               qs = 0 !== (ss & Ls.V.Alt),
+               Ns = 0 !== (ss & Ls.V.HasPos),
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4617` → after: `L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4630) · [Before (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4617)

```diff
-               qU = 0 !== (UU & xU._.Up),
+               Os = 0 !== (ss & Ls.V.Up),
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4619` → after: `L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4632) · [Before (L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4619)

```diff
-             if (0 === (UU & xU._.AttackOnly) && this.first((UU => {
+             if (0 === (ss & Ls.V.AttackOnly) && this.first((ss => {
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4632` → after: `L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4645) · [Before (L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4632)

```diff
-           case xU.kc.ChangeBlock: {
+           case Ls.cc.ChangeBlock: {
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4640` → after: `L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4653) · [Before (L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4640)

```diff
-           case xU.kc.DropItem: {
+           case Ls.cc.DropItem: {
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4648` → after: `L4661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4661) · [Before (L4648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4648)

```diff
-             return this.onError(new Error(`Unknown game call kind ${UU}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${ss}`)), 0
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4652` → after: `L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4665) · [Before (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4652)

```diff
-         const nU = aU === xU.Yc ? null : Vt.decode(this.api.eventBytes(gU, Math.min(aU, pU)));
+         const Xs = Bs === Ls.Sc ? null : df.decode(this.api.eventBytes(Gs, Math.min(Bs, Ys)));
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4654-L4656` → after: `L4667-L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4667-L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4667-L4669) · [Before (L4654-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4654-L4656)

```diff
-           nt: [UU, uU, FU],
-           Nt: tU,
-           dt: nU
+           nJ: [ss, ds, xs],
+           MJ: fs,
+           tJ: Xs
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4664` → after: `L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4677) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4664)

```diff
-         })), this.ao("blockChangeRefused", null), this.ao("EditBoard", {
+         })), this.EE("blockChangeRefused", null), this.EE("EditBoard", {
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4666` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4679) · [Before (L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4666)

```diff
-         }), this.ao("EditCodeBlock", {
+         }), this.EE("EditCodeBlock", {
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4672` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4685) · [Before (L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4672)

```diff
-         UU === xU.Bc.ChestOpened ? this.items.chestOpened(FU, tU, aU) : UU !== xU.Bc.Synced && UU !== xU.Bc.ChestClosed && UU !== xU.Bc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         ss === Ls.rc.ChestOpened ? this.items.chestOpened(xs, fs, Bs) : ss !== Ls.rc.Synced && ss !== Ls.rc.ChestClosed && ss !== Ls.rc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4675-L4676` → after: `L4688-L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4688-L4689) · [Before (L4675-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4675-L4676)

```diff
-               case xU.Bc.Synced:
-                 pU.h.ao("syncedInvenFromServer");
+               case Ls.rc.Synced:
+                 Ys.k.EE("syncedInvenFromServer");
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4678-L4680` → after: `L4691-L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4691-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4691-L4693) · [Before (L4678-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4678-L4680)

```diff
-               case xU.Bc.ChestOpened:
-               case xU.Bc.ChestClosed:
-                 pU.h.ao("chestToggleFromServer", UU === xU.Bc.ChestOpened, !0);
+               case Ls.rc.ChestOpened:
+               case Ls.rc.ChestClosed:
+                 Ys.k.EE("chestToggleFromServer", ss === Ls.rc.ChestOpened, !0);
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4682-L4683` → after: `L4695-L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4695-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4695-L4696) · [Before (L4682-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4682-L4683)

```diff
-               case xU.Bc.ChestRefreshed:
-                 pU.h.ao("chestRefreshedFromServer");
+               case Ls.rc.ChestRefreshed:
+                 Ys.k.EE("chestRefreshedFromServer");
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4685-L4687` → after: `L4698-L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4698-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4698-L4700) · [Before (L4685-L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4685-L4687)

```diff
-               case xU.Bc.EnchantingTable:
-                 pU.h.ao("enchantingTable", {
-                   iA: tU,
+               case Ls.rc.EnchantingTable:
+                 Ys.k.EE("enchantingTable", {
+                   Yr: fs,
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4691-L4692` → after: `L4704-L4705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4704-L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4704-L4705) · [Before (L4691-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4691-L4692)

```diff
-               case xU.Bc.HotbarRequest:
-                 pU.h.ao("setSelectedInventorySlotI", uU, !0);
+               case Ls.rc.HotbarRequest:
+                 Ys.k.EE("setSelectedInventorySlotI", ds, !0);
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4694-L4695` → after: `L4707-L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4707-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4707-L4708) · [Before (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4694-L4695)

```diff
-               case xU.Bc.Scrolled:
-                 pU.h.ao("ScrollInventorySlot", uU);
+               case Ls.rc.Scrolled:
+                 Ys.k.EE("ScrollInventorySlot", ds);
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4697-L4698` → after: `L4710-L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4710-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4710-L4711) · [Before (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4697-L4698)

```diff
-               case xU.Bc.NumberKey:
-                 pU.h.ao("numkeyPressed", uU + 1);
+               case Ls.rc.NumberKey:
+                 Ys.k.EE("numkeyPressed", ds + 1);
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4700-L4701` → after: `L4713-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4713-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4713-L4714) · [Before (L4700-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4700-L4701)

```diff
-               case xU.Bc.DropRequested:
-                 pU.h.ao("DropInvenItem", 0 !== uU);
+               case Ls.rc.DropRequested:
+                 Ys.k.EE("DropInvenItem", 0 !== ds);
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4704` → after: `L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4717) · [Before (L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4704)

```diff
-                 throw new KU.b(`InventoryEvent of no kind: what ${UU}`)
+                 throw new ws.c(`InventoryEvent of no kind: what ${ss}`)
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4713` → after: `L4726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4726) · [Before (L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4713)

```diff
-         this.ao("shotPlayer", {
+         this.EE("shotPlayer", {
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4721-L4723` → after: `L4734-L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4734-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4734-L4736) · [Before (L4721-L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4721-L4723)

```diff
-         this.ao("closeShopOnDamaged", null), this.guard((() => {
-           pU.h.ao("damagedByOtherPlayer", {
-             wu: null,
+         this.EE("closeShopOnDamaged", null), this.guard((() => {
+           Ys.k.EE("damagedByOtherPlayer", {
+             Vf: null,
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4725` → after: `L4738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4738) · [Before (L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4725)

```diff
-             au: UU
+             zJ: ss
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4731-L4732` → after: `L4744-L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4744-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4744-L4745) · [Before (L4731-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4731-L4732)

```diff
-           pU.h.ao("yourAttackHit", {
-             Hu: tU,
+           Ys.k.EE("yourAttackHit", {
+             ss: fs,
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4739` → after: `L4752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4752) · [Before (L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4739)

```diff
-         this.localPhysicsType = UU, this.ao("PlayerPhysicsTypeUpdate", UU)
+         this.localPhysicsType = ss, this.EE("PlayerPhysicsTypeUpdate", ss)
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4743` → after: `L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4756) · [Before (L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4743)

```diff
-           UU === WU.Fd.UPDATE ? (0, ZU.j)(uU, {
+           ss === Ks.Pd.UPDATE ? (0, ys.g)(ds, {
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4755` → after: `L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4768) · [Before (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4755)

```diff
-         this.ao("showBottomMessage", {
+         this.EE("showBottomMessage", {
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4762` → after: `L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4775) · [Before (L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4762)

```diff
-         this.ao("showBottomMessage", Yt.c)
+         this.EE("showBottomMessage", jf.c)
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4766` → after: `L4779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4779) · [Before (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4766)

```diff
-         !this.zoomUnshown || UU && this.zoomHeld || (this.zoomUnshown = !1, this.ao("cameraZoomSet", this.zoom)), this.zoomHeld = UU
+         !this.zoomUnshown || ss && this.zoomHeld || (this.zoomUnshown = !1, this.EE("cameraZoomSet", this.zoom)), this.zoomHeld = ss
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4771-L4775` → after: `L4784-L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4784-L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4784-L4788) · [Before (L4771-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4771-L4775)

```diff
-             wu: uU,
-             Yu: FU
-           } = (0, rt.e)(It.s, UU);
-           pU.h.ao("damagedByOtherPlayer", {
-             wu: uU,
+             Vf: ds,
+             Ff: xs
+           } = (0, ax.b)(lx.q, ss);
+           Ys.k.EE("damagedByOtherPlayer", {
+             Vf: ds,
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4796` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4809) · [Before (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4796)

```diff
-                   mode: xU.ne.All,
+                   mode: Ls.ae.All,
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4800-L4801` → after: `L4813-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4813-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4813-L4814) · [Before (L4800-L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4800-L4801)

```diff
-               } return tU ? FU.size > xU.Mc ? {
-               mode: xU.ne.All,
+               } return fs ? xs.size > Ls.Gc ? {
+               mode: Ls.ae.All,
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4804` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4817) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4804)

```diff
-               mode: xU.ne.Filter,
+               mode: Ls.ae.Filter,
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4807` → after: `L4820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4820) · [Before (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4807)

```diff
-               mode: xU.ne.Off,
+               mode: Ls.ae.Off,
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4813` → after: `L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4826) · [Before (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4813)

```diff
-             mode: xU.ne.All,
+             mode: Ls.ae.All,
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4817` → after: `L4830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4830) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4817)

```diff
-         if (FU.mode === xU.ne.Off && !this.vetoSet) return;
+         if (xs.mode === Ls.ae.Off && !this.vetoSet) return;
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4819` → after: `L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4832) · [Before (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4819)

```diff
-         (0, xU.bg)(uU, 0, FU.mode, FU.roots.length, tU) ? this.vetoSet = FU.mode !== xU.ne.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, Ls.Lf)(ds, 0, xs.mode, xs.roots.length, fs) ? this.vetoSet = xs.mode !== Ls.ae.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4832` → after: `L4845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4845) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4832)

```diff
-           for (const FU of UU) FU.onPlayerAltAction && (uU |= 1 << xU.kc.AltAction), (FU.onPlayerClick || FU.onPlayerClickUp || FU.onPlayerAttackEntity) && (uU |= 1 << xU.kc.Click), FU.onPlayerChangeBlock && (uU |= 1 << xU.kc.ChangeBlock), FU.onPlayerDropItem && (uU |= 1 << xU.kc … [truncated]
+           for (const xs of ss) xs.onPlayerAltAction && (ds |= 1 << Ls.cc.AltAction), (xs.onPlayerClick || xs.onPlayerClickUp || xs.onPlayerAttackEntity) && (ds |= 1 << Ls.cc.Click), xs.onPlayerChangeBlock && (ds |= 1 << Ls.cc.ChangeBlock), xs.onPlayerDropItem && (ds |= 1 << Ls.cc … [truncated]
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4835` → after: `L4848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4848) · [Before (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4835)

```diff
-         (0 !== FU || this.hooksSet) && ((0, xU.lg)(uU, 0, FU) ? this.hooksSet = 0 !== FU : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== xs || this.hooksSet) && ((0, Ls.Sf)(ds, 0, xs) ? this.hooksSet = 0 !== xs : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4844` → after: `L4857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4857) · [Before (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4844)

```diff
-         uU !== this.promptWatchSent && UU && !this.stopped() && (0, xU.Jg)(UU, 0, Fa[uU]) && (this.promptWatchSent = uU)
+         ds !== this.promptWatchSent && ss && !this.stopped() && (0, Ls.hg)(ss, 0, Bf[ds]) && (this.promptWatchSent = ds)
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4848` → after: `L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4861) · [Before (L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4848)

```diff
-         uU && UU !== this.writtenPublicLobby && ((0, xU.xg)(uU, 0, UU ? 1 : 0) ? this.writtenPublicLobby = UU : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         ds && ss !== this.writtenPublicLobby && ((0, Ls.ag)(ds, 0, ss ? 1 : 0) ? this.writtenPublicLobby = ss : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4852` → after: `L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4865) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4852)

```diff
-         uU && ((0, xU.pg)(uU, 0, null === UU ? 0 : 1, null === UU ? Ua : Dt.encode(UU)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         ds && ((0, Ls.Tf)(ds, 0, null === ss ? 0 : 1, null === ss ? ff : xf.encode(ss)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4862` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4875) · [Before (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4862)

```diff
-             this.bo(FU)
+             this.iE(xs)
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4868` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4881) · [Before (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4868)

```diff
-           pU.h.ao(UU, uU)
+           Ys.k.EE(ss, ds)
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4875` → after: `L4888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4888) · [Before (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4875)

```diff
-           this.bo(UU)
+           this.iE(ss)
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4882` → after: `L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4895) · [Before (L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4882)

```diff
-           this.bo(UU)
+           this.iE(ss)
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4887` → after: `L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4900) · [Before (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4887)

```diff
-         this.sessionLive = !1, this.localPhysicsType = EU.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = Ws.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4917` → after: `L4930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4930) · [Before (L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4917)

```diff
-         void 0 !== uU && this.bo(uU)
+         void 0 !== ds && this.iE(ds)
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4927` → after: `L4940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4940) · [Before (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4927)

```diff
-             FU ? this.onError(aU) : this.bo(aU)
+             xs ? this.onError(Bs) : this.iE(Bs)
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4935` → after: `L4948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4948) · [Before (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4935)

```diff
-           this.bo(uU)
+           this.iE(ds)
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4941` → after: `L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4954) · [Before (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4941)

```diff
-       return UU === xU.$c ? null : String(UU)
+       return ss === Ls.Vc ? null : String(ss)
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4945` → after: `L4958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4958) · [Before (L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4945)

```diff
-       UU.Bo(WU.xd)
+       ss.zE(Ks.Kd)
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4969-L4973` → after: `L4982-L4986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4982-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4982-L4986) · [Before (L4969-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4969-L4973)

```diff
-     var Na = FU(39659),
-       da = FU(6491),
-       Aa = FU(39698),
-       oa = FU(39651),
-       Wa = FU(39687);
+     var qf = xs(39499),
+       Nf = xs(6668),
+       Kf = xs(39531),
+       wf = xs(39488),
+       Lf = xs(39523);
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4977` → after: `L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4990) · [Before (L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4977)

```diff
-           src: [...(0, oa.t)(UU).src],
+           src: [...(0, wf.w)(ss).src],
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5010` → after: `L5023-L5026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5023-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5023-L5026) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5010)

```diff
-         (0, Aa.d)(UU)
+         (0, Kf.e)(ss)
+       }
+       muffleSound(ss, ds, xs) {
+         (0, pj.b)(ss, ds, xs)
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5013-L5014` → after: `L5029-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5029-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5029-L5030) · [Before (L5013-L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5013-L5014)

```diff
-     var ba = FU(39912),
-       qa = FU(42584);
+     var uf = xs(39763),
+       gf = xs(42542);
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5023` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5039) · [Before (L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5023)

```diff
-       return va ??= new qa.d(new ba.h(ia)), va
+       return Rf ??= new gf.e(new uf.g(Sf)), Rf
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5032` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5048) · [Before (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5032)

```diff
-       tU.d.get("scriptedCameraFacing") !== UU && tU.d.set({
+       fs.c.get("scriptedCameraFacing") !== ss && fs.c.set({
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5036-L5041` → after: `L5052-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5052-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5052-L5057) · [Before (L5036-L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5036-L5041)

```diff
-     var ha = FU(11425),
-       Ea = FU(11361),
-       ya = FU(42625),
-       ca = FU(44679),
-       za = FU(5294);
-     const Ja = Object.entries(xU.gc).reduce(((UU, uU) => {
+     var vf = xs(11457),
+       Uf = xs(11392),
+       Tf = xs(42579),
+       yf = xs(44633),
+       Zf = xs(5161);
+     const Cf = Object.entries(Ls.ac).reduce(((ss, ds) => {
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5048` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5064) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5048)

```diff
-       return 0 !== ((null !== (FU = UU.itemFlags[uU]) && void 0 !== FU ? FU : 0) & xU.Dc.Stackable)
+       return 0 !== ((null !== (xs = ss.itemFlags[ds]) && void 0 !== xs ? xs : 0) & Ls.vc.Stackable)
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5062` → after: `L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5078) · [Before (L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5062)

```diff
-           return FU === xU.Jc ? void 0 : FU
+           return xs === Ls.Ac ? void 0 : xs
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5066` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5082) · [Before (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5066)

```diff
-           const tU = null !== (FU = UU.itemHarvests[uU]) && void 0 !== FU ? FU : 0;
+           const fs = null !== (xs = ss.itemHarvests[ds]) && void 0 !== xs ? xs : 0;
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5071-L5072` → after: `L5087-L5088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5087-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5087-L5088) · [Before (L5071-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5071-L5072)

```diff
-           const aU = null !== (FU = UU.itemLevels[uU]) && void 0 !== FU ? FU : xU.Jc;
-           return aU !== xU.Jc ? aU : null !== (tU = (0, vt.harvestsNullLevelOf)(uU)) && void 0 !== tU ? tU : void 0
+           const Bs = null !== (xs = ss.itemLevels[ds]) && void 0 !== xs ? xs : Ls.Ac;
+           return Bs !== Ls.Ac ? Bs : null !== (fs = (0, ex.harvestsNullLevelOf)(ds)) && void 0 !== fs ? fs : void 0
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5080` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5096) · [Before (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5080)

```diff
-     function ra(UU, uU, FU) {
+     function of(ss, ds, xs) {
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5093` → after: `L5109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5109) · [Before (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5093)

```diff
-           if (void 0 === uU) throw new Error(`No item is named ${UU}, an item's root`);
+           if (void 0 === ds) throw new Error(`No item is named ${ss}, an item's root`);
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5104-L5111` → after: `L5120-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5120-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5120-L5127) · [Before (L5104-L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5104-L5111)

```diff
-           blockFlags: Qa(aU, xU.E.BYTES, xU.E.flags),
-           blockHarvestTypes: Qa(aU, xU.E.BYTES, xU.E.harvestType),
-           blockHarvestLevels: Qa(aU, xU.E.BYTES, xU.E.harvestLevel),
-           blockAttachedTops: ra(aU, xU.E.BYTES, xU.E.attachedTop),
-           itemFlags: Qa(gU, xU.Fc.BYTES, xU.Fc.flags),
-           itemHarvests: Qa(gU, xU.Fc.BYTES, xU.Fc.harvests),
-           itemLevels: Qa(gU, xU.Fc.BYTES, xU.Fc.level)
-         }, (0, za.k)(Object.freeze(tU)), (0, ca.h)()
+           blockFlags: lf(Bs, Ls.C.BYTES, Ls.C.flags),
+           blockHarvestTypes: lf(Bs, Ls.C.BYTES, Ls.C.harvestType),
+           blockHarvestLevels: lf(Bs, Ls.C.BYTES, Ls.C.harvestLevel),
+           blockAttachedTops: of(Bs, Ls.C.BYTES, Ls.C.attachedTop),
+           itemFlags: lf(Gs, Ls.zc.BYTES, Ls.zc.flags),
+           itemHarvests: lf(Gs, Ls.zc.BYTES, Ls.zc.harvests),
+           itemLevels: lf(Gs, Ls.zc.BYTES, Ls.zc.level)
+         }, (0, Zf.j)(Object.freeze(fs)), (0, yf.h)()
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5114-L5116` → after: `L5130-L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5130-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5130-L5132) · [Before (L5114-L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5114-L5116)

```diff
-         if ("number" === typeof UU) return void 0 === (0, za.f)(UU) ? void 0 : UU;
-         const uU = (0, za.c)(UU);
-         return void 0 === uU && Za.test(UU) ? void 0 === (0, za.f)(+UU) ? void 0 : +UU : uU
+         if ("number" === typeof ss) return void 0 === (0, Zf.e)(ss) ? void 0 : ss;
+         const ds = (0, Zf.b)(ss);
+         return void 0 === ds && zf.test(ss) ? void 0 === (0, Zf.e)(+ss) ? void 0 : +ss : ds
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5119` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5135) · [Before (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5119)

```diff
-         if (!UU || UU === ha.c) return ha.g;
+         if (!ss || ss === vf.d) return vf.e;
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5121` → after: `L5137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5137) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5121)

```diff
-         if (void 0 === uU) throw new Error(`Item ${UU} not found in registry`);
+         if (void 0 === ds) throw new Error(`Item ${ss} not found in registry`);
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5125` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5141) · [Before (L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5125)

```diff
-         return 0 !== UU && void 0 !== (0, za.f)(UU) ? this.metaOf(UU).rootId : UU
+         return 0 !== ss && void 0 !== (0, Zf.e)(ss) ? this.metaOf(ss).rootId : ss
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5128` → after: `L5144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5144) · [Before (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5128)

```diff
-         return this.metas[UU] ??= (0, Ea.m)((0, za.f)(UU), UU, this.rootIdOf, (0, vt.rootMetaDescOf)(UU))
+         return this.metas[ss] ??= (0, Uf.j)((0, Zf.e)(ss), ss, this.rootIdOf, (0, ex.rootMetaDescOf)(ss))
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5131` → after: `L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5147) · [Before (L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5131)

```diff
-         if (!UU || UU === ha.c) return 0;
+         if (!ss || ss === vf.d) return 0;
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5133` → after: `L5149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5149) · [Before (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5133)

```diff
-         if (void 0 === uU) throw new Error(`Invalid block name. You sent ${UU}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === ds) throw new Error(`Invalid block name. You sent ${ss}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5137` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5153) · [Before (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5137)

```diff
-         if (!UU || UU === ha.c) return ha.c;
+         if (!ss || ss === vf.d) return vf.d;
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5139-L5140` → after: `L5155-L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5155-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5155-L5156) · [Before (L5139-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5139-L5140)

```diff
-         if (void 0 === uU) throw new Error(`Item ${UU} not found in registry`);
-         return (0, za.f)(uU)
+         if (void 0 === ds) throw new Error(`Item ${ss} not found in registry`);
+         return (0, Zf.e)(ds)
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5144` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5160) · [Before (L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5144)

```diff
-         if (UU === ha.c) return 0;
+         if (ss === vf.d) return 0;
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5148-L5149` → after: `L5164-L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5164-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5164-L5165) · [Before (L5148-L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5148-L5149)

```diff
-             tU = uU > 0 ? (0, za.c)(UU.slice(0, uU)) : void 0;
-           FU = void 0 !== tU && this.isBlockId(tU) && (0, vt.rootMetaDescOf)(tU) === UU ? tU : void 0
+             fs = ds > 0 ? (0, Zf.b)(ss.slice(0, ds)) : void 0;
+           xs = void 0 !== fs && this.isBlockId(fs) && (0, ex.rootMetaDescOf)(fs) === ss ? fs : void 0
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5152` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5168) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5152)

```diff
-         if (!uU) throw new Error(`Invalid block name. You sent ${UU}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!ds) throw new Error(`Invalid block name. You sent ${ss}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5159` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5175) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5159)

```diff
-         return 0 !== UU && (0, za.f)(UU) || ha.c
+         return 0 !== ss && (0, Zf.e)(ss) || vf.d
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5167` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5183) · [Before (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5167)

```diff
-           name: (0, za.f)(uU),
+           name: (0, Zf.e)(ds),
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5177` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5193) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5177)

```diff
-         if (ya.b.has(uU)) {
+         if (Tf.e.has(ds)) {
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5179` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5195) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5179)

```diff
-             tU = this.options.get((0, ya.d)(FU, uU));
+             fs = this.options.get((0, Tf.g)(xs, ds));
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5193-L5194` → after: `L5209-L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5209-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5209-L5210) · [Before (L5193-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5193-L5194)

```diff
-           throw new Error(`ClientApi.${UU} is not available yet in the wasm client (${uU})`)
-         }(`getItemStat("${UU}")`, `a table of the stat: the wasm client answers ${Object.keys(ja).join(", ")}`), uU
+           throw new Error(`ClientApi.${ss} is not available yet in the wasm client (${ds})`)
+         }(`getItemStat("${ss}")`, `a table of the stat: the wasm client answers ${Object.keys(af).join(", ")}`), ds
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5199` → after: `L5215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5215) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5199)

```diff
-         return null !== aU && void 0 !== aU || "displayName" !== uU ? aU : this.getItemName(UU)
+         return null !== Bs && void 0 !== Bs || "displayName" !== ds ? Bs : this.getItemName(ss)
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5205` → after: `L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5221) · [Before (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5205)

```diff
-         return this.getClientOption(`${UU}GunStats`)
+         return this.getClientOption(`${ss}GunStats`)
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5212` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5228) · [Before (L5212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5212)

```diff
-         return 0 !== ((null !== (uU = this.props.blockFlags[UU]) && void 0 !== uU ? uU : 0) & xU.A.Solid)
+         return 0 !== ((null !== (ds = this.props.blockFlags[ss]) && void 0 !== ds ? ds : 0) & Ls.y.Solid)
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5219` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5235) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5219)

```diff
-         return 0 !== ((null !== (uU = this.props.blockFlags[UU]) && void 0 !== uU ? uU : 0) & xU.A.Fluid)
+         return 0 !== ((null !== (ds = this.props.blockFlags[ss]) && void 0 !== ds ? ds : 0) & Ls.y.Fluid)
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5223` → after: `L5239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5239) · [Before (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5223)

```diff
-         return 0 !== ((null !== (uU = this.props.blockFlags[UU]) && void 0 !== uU ? uU : 0) & xU.A.PlaceOver)
+         return 0 !== ((null !== (ds = this.props.blockFlags[ss]) && void 0 !== ds ? ds : 0) & Ls.y.PlaceOver)
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5227` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5243) · [Before (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5227)

```diff
-         return null !== (uU = this.props.blockAttachedTops[UU]) && void 0 !== uU ? uU : 0
+         return null !== (ds = this.props.blockAttachedTops[ss]) && void 0 !== ds ? ds : 0
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5244-L5246` → after: `L5260-L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5260-L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5260-L5262) · [Before (L5244-L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5244-L5246)

```diff
-               for (let UU = 0; UU + xU.$d.BYTES <= gU; UU += xU.$d.BYTES) nU.push(Object.freeze({
-                 item: uU.nameOfId(xU.$d.item(pU, UU)),
-                 amt: xU.$d.amount(pU, UU)
+               for (let ss = 0; ss + Ls.Pd.BYTES <= Gs; ss += Ls.Pd.BYTES) Xs.push(Object.freeze({
+                 item: ds.nameOfId(Ls.Pd.item(Ys, ss)),
+                 amt: Ls.Pd.amount(Ys, ss)
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5266-L5272` → after: `L5282-L5288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5282-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5282-L5288) · [Before (L5266-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5266-L5272)

```diff
-     var Ma = FU(39340),
-       Xa = FU(36719),
-       Ra = FU(36903),
-       fa = FU(10960),
-       la = FU(39814),
-       Oa = FU(44517),
-       Ta = FU(54256);
+     var kf = xs(39193),
+       Pf = xs(36638),
+       nf = xs(36843),
+       Mf = xs(10999),
+       tf = xs(39662),
+       hf = xs(44477),
+       Df = xs(53946);
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5280` → after: `L5296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5296) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5280)

```diff
-       return uU.byteLength < WU.Fc ? uU : uU.subarray(0, WU.Fc - 1)
+       return ds.byteLength < Ks.Rc ? ds : ds.subarray(0, Ks.Rc - 1)
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5288` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5304) · [Before (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5288)

```diff
-         this.keyframesVersion = Ha, this.reloadFrom = null !== (UU = null === (uU = this.view()) || void 0 === uU ? void 0 : uU.version) && void 0 !== UU ? UU : Ha
+         this.keyframesVersion = sJ, this.reloadFrom = null !== (ss = null === (ds = this.view()) || void 0 === ds ? void 0 : ds.version) && void 0 !== ss ? ss : sJ
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5291` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5307) · [Before (L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5291)

```diff
-         const uU = 1 === this.deps.core.rnU(UU);
+         const ds = 1 === this.deps.core.dXs(ss);
```

#### 575. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5316` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5332) · [Before (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5316)

```diff
-         const uU = xU.x.replayViewPtr(this.deps.apiView(), 0);
+         const ds = Ls.s.replayViewPtr(this.deps.apiView(), 0);
```

#### 576. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5318-L5319` → after: `L5334-L5335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5334-L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5334-L5335) · [Before (L5318-L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5318-L5319)

```diff
-         const FU = new DataView(this.deps.buffer(), uU, xU.Sd.BYTES),
-           tU = xU.Sd.version(FU, 0),
+         const xs = new DataView(this.deps.buffer(), ds, Ls.Kd.BYTES),
+           fs = Ls.Kd.version(xs, 0),
```

#### 577. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5322` → after: `L5338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5338) · [Before (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5322)

```diff
-         const gU = xU.Sd.markIn(FU, 0),
+         const Gs = Ls.Kd.markIn(xs, 0),
```

#### 578. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5325-L5330` → after: `L5341-L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5341-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5341-L5346) · [Before (L5325-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5325-L5330)

```diff
-             state: xU.Sd.state(FU, 0),
-             cameraMode: null !== (UU = Ta.c[xU.Sd.cameraMode(FU, 0)]) && void 0 !== UU ? UU : "recording",
-             Bo: xU.Sd.Bo(FU, 0),
-             totalTicks: xU.Sd.totalTicks(FU, 0),
-             speed: xU.Sd.speed(FU, 0),
-             mark: gU === xU.Pd ? null : {
+             state: Ls.Kd.state(xs, 0),
+             cameraMode: null !== (ss = Df.c[Ls.Kd.cameraMode(xs, 0)]) && void 0 !== ss ? ss : "recording",
+             zE: Ls.Kd.zE(xs, 0),
+             totalTicks: Ls.Kd.totalTicks(xs, 0),
+             speed: Ls.Kd.speed(xs, 0),
+             mark: Gs === Ls.Hd ? null : {
```

#### 579. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5332` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5348) · [Before (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5332)

```diff
-               outTick: xU.Sd.markOut(FU, 0)
+               outTick: Ls.Kd.markOut(xs, 0)
```

#### 580. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5334` → after: `L5350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5350) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5334)

```diff
-             editVersion: xU.Sd.editVersion(FU, 0)
+             editVersion: Ls.Kd.editVersion(xs, 0)
```

#### 581. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5342` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5358) · [Before (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5342)

```diff
-         const uU = this.reloadFrom === Ha && UU.state !== WU.md.Cropping && UU.state !== WU.md.None,
+         const ds = this.reloadFrom === sJ && ss.state !== Ks.xd.Cropping && ss.state !== Ks.xd.None,
```

#### 582. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5347` → after: `L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5363) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5347)

```diff
-         } = this.deps, aU = tU.qnU(), gU = tU.qb(), pU = [];
+         } = this.deps, Bs = fs.zYs(), Gs = fs.wV(), Ys = [];
```

#### 583. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5349` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5365) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5349)

```diff
-           const UU = new DataView(this.deps.buffer(), gU, aU * WU.tc);
+           const ss = new DataView(this.deps.buffer(), Gs, Bs * Ks.zc);
```

#### 584. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5351` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5367) · [Before (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5351)

```diff
-             const FU = uU * WU.tc,
+             const xs = ds * Ks.zc,
```

#### 585. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5354-L5357` → after: `L5370-L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5370-L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5370-L5373) · [Before (L5354-L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5354-L5357)

```diff
-               Bo: UU.getUint32(FU + WU.Dc, !0),
-               position: [tU(WU.Ac), tU(WU.Ac + 8), tU(WU.Ac + 16)],
-               direction: [tU(WU.vc), tU(WU.vc + 8), tU(WU.vc + 16)],
-               easing: [tU(WU.wc), tU(WU.wc + 8), tU(WU.wc + 16), tU(WU.wc + 24)]
+               zE: ss.getUint32(xs + Ks.Nc, !0),
+               position: [fs(Ks.Kc), fs(Ks.Kc + 8), fs(Ks.Kc + 16)],
+               direction: [fs(Ks.Dc), fs(Ks.Dc + 8), fs(Ks.Dc + 16)],
+               easing: [fs(Ks.Gc), fs(Ks.Gc + 8), fs(Ks.Gc + 16), fs(Ks.Gc + 24)]
```

#### 586. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5365` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5381) · [Before (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5365)

```diff
-           uU = [xU.x.eye(UU, 0, 0), xU.x.eye(UU, 0, 1), xU.x.eye(UU, 0, 2)];
+           ds = [Ls.s.eye(ss, 0, 0), Ls.s.eye(ss, 0, 1), Ls.s.eye(ss, 0, 2)];
```

#### 587. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5369` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5385) · [Before (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5369)

```diff
-         }(xU.x.heading(UU, 0), xU.x.pitch(UU, 0)))
+         }(Ls.s.heading(ss, 0), Ls.s.pitch(ss, 0)))
```

#### 588. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5372` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5388) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5372)

```diff
-         return this.deps.replay.setKeyframe(UU.Bo, Float64Array.from([...UU.position, ...UU.direction, ...UU.easing]))
+         return this.deps.replay.setKeyframe(ss.zE, Float64Array.from([...ss.position, ...ss.direction, ...ss.easing]))
```

#### 589. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5382` → after: `L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5398) · [Before (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5382)

```diff
-         return this.deps.replay.setMark(null !== (uU = null === UU || void 0 === UU ? void 0 : UU.inTick) && void 0 !== uU ? uU : -1, null !== (FU = null === UU || void 0 === UU ? void 0 : UU.outTick) && void 0 !== FU ? FU : -1)
+         return this.deps.replay.setMark(null !== (ds = null === ss || void 0 === ss ? void 0 : ss.inTick) && void 0 !== ds ? ds : -1, null !== (xs = null === ss || void 0 === ss ? void 0 : ss.outTick) && void 0 !== xs ? xs : -1)
```

#### 590. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5399` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5415) · [Before (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5399)

```diff
-         return null !== FU && (0, xU.Mf)(FU, 0, UU, null === uU ? ma : wa.encode(uU))
+         return null !== xs && (0, Ls.zf)(xs, 0, ss, null === ds ? jJ : dJ.encode(ds))
```

#### 591. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5404` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5420) · [Before (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5404)

```diff
-         return null !== aU && (0, xU.Gf)(aU, 0, uU, FU, gU, wa.encode(UU))
+         return null !== Bs && (0, Ls.uf)(Bs, 0, ds, xs, Gs, dJ.encode(ss))
```

#### 592. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5408` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5424) · [Before (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5408)

```diff
-         return null !== aU && (0, xU.Qf)(aU, 0, UU, uU, Math.max(0, FU), wa.encode(tU))
+         return null !== Bs && (0, Ls.Af)(Bs, 0, ss, ds, Math.max(0, xs), dJ.encode(fs))
```

#### 593. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5416` → after: `L5432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5432) · [Before (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5416)

```diff
-                 return UU + ot.Cb + (null !== (FU = null === uU || void 0 === uU ? void 0 : uU.byteLength) && void 0 !== FU ? FU : 0)
+                 return ss + wx.Bb + (null !== (xs = null === ds || void 0 === ds ? void 0 : ds.byteLength) && void 0 !== xs ? xs : 0)
```

#### 594. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5423` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5439) · [Before (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5423)

```diff
-               tU.setUint16(aU, null !== (gU = null === pU || void 0 === pU ? void 0 : pU.byteLength) && void 0 !== gU ? gU : WU.Fc, !0), aU += ot.Cb, null !== pU && (FU.set(pU, aU), aU += pU.byteLength)
+               fs.setUint16(Bs, null !== (Gs = null === Ys || void 0 === Ys ? void 0 : Ys.byteLength) && void 0 !== Gs ? Gs : Ks.Rc, !0), Bs += wx.Bb, null !== Ys && (xs.set(Ys, Bs), Bs += Ys.byteLength)
```

#### 595. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5427` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5443) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5427)

```diff
-         return null !== gU && (0, xU.Jf)(gU, 0, null !== (tU = UU.id) && void 0 !== tU ? tU : xU.bd, null !== (aU = uU.id) && void 0 !== aU ? aU : xU.bd, pU)
+         return null !== Gs && (0, Ls.yf)(Gs, 0, null !== (fs = ss.id) && void 0 !== fs ? fs : Ls.Wc, null !== (Bs = ds.id) && void 0 !== Bs ? Bs : Ls.Wc, Ys)
```

#### 596. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5438` → after: `L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5454) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5438)

```diff
-         this.deps.core.KnU()
+         this.deps.core.TYs()
```

#### 597. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5451` → after: `L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5467) · [Before (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5451)

```diff
-         this.deps = UU, this.state = Ct.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (uU = UU.now) && void 0 !== uU ? uU : () => performance.now()
+         this.deps = ss, this.state = gx.d, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (ds = ss.now) && void 0 !== ds ? ds : () => performance.now()
```

#### 598. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5462` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5478) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5462)

```diff
-         this.live && (this.viewerShown(!0 === (null === (uU = (FU = this.deps).viewerOpen) || void 0 === uU ? void 0 : uU.call(FU))), this.deps.client.recorderSession(UU, (0, Ta.d)()))
+         this.live && (this.viewerShown(!0 === (null === (ds = (xs = this.deps).viewerOpen) || void 0 === ds ? void 0 : ds.call(xs))), this.deps.client.recorderSession(ss, (0, Df.g)()))
```

#### 599. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5469` → after: `L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5485) · [Before (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5469)

```diff
-         this.live && (this.state.recording || !0 !== (null === (UU = (uU = this.deps).viewerOpen) || void 0 === UU ? void 0 : UU.call(uU))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(WU.Xc.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (ss = (ds = this.deps).viewerOpen) || void 0 === ss ? void 0 : ss.call(ds))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Ks.ed.ToggleRecording)) : this. … [truncated]
```

#### 600. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5472` → after: `L5488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5488) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5472)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(WU.Xc.SaveClip) : this.deps.notify(fa.b.appCantSave) : this.deps.notify(fa.b.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Ks.ed.SaveClip) : this.deps.notify(Mf.c.appCantSave) : this.deps.notify(Mf.c.clippingNotOn)
```

#### 601. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5475` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5491) · [Before (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5475)

```diff
-         this.live && this.deps.client.recorderControl(UU ? WU.Xc.ViewerOpened : WU.Xc.ViewerClosed)
+         this.live && this.deps.client.recorderControl(ss ? Ks.ed.ViewerOpened : Ks.ed.ViewerClosed)
```

#### 602. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5501` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5517) · [Before (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5501)

```diff
-         this.deps.client.recorderOption(UU, void 0 === uU || null === uU ? null : null !== (FU = JSON.stringify(uU)) && void 0 !== FU ? FU : null)
+         this.deps.client.recorderOption(ss, void 0 === ds || null === ds ? null : null !== (xs = JSON.stringify(ds)) && void 0 !== xs ? xs : null)
```

#### 603. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5530` → after: `L5546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5546) · [Before (L5530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5530)

```diff
-         } = this.deps, aU = fa.b;
+         } = this.deps, Bs = Mf.c;
```

#### 604. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5532` → after: `L5548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5548) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5532)

```diff
-           case WU.Tc.RecordingStarted:
+           case Ks.ad.RecordingStarted:
```

#### 605. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5539-L5540` → after: `L5555-L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5555-L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5555-L5556) · [Before (L5539-L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5539-L5540)

```diff
-           case WU.Tc.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && tU(aU.recordingStopped), this.saveState(WU.ed.Recording, "saving");
+           case Ks.ad.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && fs(Bs.recordingStopped), this.saveState(Ks.pd.Recording, "saving");
```

#### 606. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5542` → after: `L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5558) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5542)

```diff
-           case WU.Tc.RecordingDiscarded:
+           case Ks.ad.RecordingDiscarded:
```

#### 607. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5545` → after: `L5561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5561) · [Before (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5545)

```diff
-           case WU.Tc.RecordingTurnedOff:
+           case Ks.ad.RecordingTurnedOff:
```

#### 608. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5548` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5564) · [Before (L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5548)

```diff
-           case WU.Tc.LimitReached:
+           case Ks.ad.LimitReached:
```

#### 609. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5551-L5552` → after: `L5567-L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5567-L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5567-L5568) · [Before (L5551-L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5551-L5552)

```diff
-           case WU.Tc.ClipSaved:
-             this.saveState(WU.ed.Clip, "saving");
+           case Ks.ad.ClipSaved:
+             this.saveState(Ks.pd.Clip, "saving");
```

#### 610. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5554` → after: `L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5570) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5554)

```diff
-           case WU.Tc.ClipEmpty:
+           case Ks.ad.ClipEmpty:
```

#### 611. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5557` → after: `L5573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5573) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5557)

```diff
-           case WU.Tc.ClippingNotOn:
+           case Ks.ad.ClippingNotOn:
```

#### 612. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5560` → after: `L5576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5576) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5560)

```diff
-           case WU.Tc.Disallowed:
+           case Ks.ad.Disallowed:
```

#### 613. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5563` → after: `L5579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5579) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5563)

```diff
-           case WU.Tc.ClippingOn:
+           case Ks.ad.ClippingOn:
```

#### 614. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5570` → after: `L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5586) · [Before (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5570)

```diff
-           case WU.Tc.ClippingOff:
+           case Ks.ad.ClippingOff:
```

#### 615. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5577` → after: `L5593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5593) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5577)

```diff
-           case WU.Tc.ClipSettingsChanged:
+           case Ks.ad.ClipSettingsChanged:
```

#### 616. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5583` → after: `L5599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5599) · [Before (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5583)

```diff
-           case WU.Tc.SaveBusy:
+           case Ks.ad.SaveBusy:
```

#### 617. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5586` → after: `L5602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5602) · [Before (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5586)

```diff
-           case WU.Tc.CloseViewerFirst:
+           case Ks.ad.CloseViewerFirst:
```

#### 618. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5591-L5592` → after: `L5607-L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5607-L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5607-L5608) · [Before (L5591-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5591-L5592)

```diff
-         if (!this.deps.canDownload()) return this.saveState(UU, "failed"), void this.deps.notify(fa.b.appCantSave);
-         this.deps.download(uU), this.saveState(UU, "done"), this.deps.notify(UU === WU.ed.Clip ? fa.b.clipSaved : fa.b.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(ss, "failed"), void this.deps.notify(Mf.c.appCantSave);
+         this.deps.download(ds), this.saveState(ss, "done"), this.deps.notify(ss === Ks.pd.Clip ? Mf.c.clipSaved : Mf.c.recordingSaved)
```

#### 619. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5595` → after: `L5611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5611) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5595)

```diff
-         this.saveState(UU, "failed"), this.deps.notify(UU === WU.ed.Clip ? fa.b.clipFailed : fa.b.recordingFailed)
+         this.saveState(ss, "failed"), this.deps.notify(ss === Ks.pd.Clip ? Mf.c.clipFailed : Mf.c.recordingFailed)
```

#### 620. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5598` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5614) · [Before (L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5598)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(Ct.e)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(gx.d)
```

#### 621. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5620` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5636) · [Before (L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5620)

```diff
-         if (uU + ot.Cb > FU) return null;
+         if (ds + wx.Bb > xs) return null;
```

#### 622. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5622` → after: `L5638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5638) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5622)

```diff
-         if (uU += ot.Cb, tU !== WU.Fc) {
+         if (ds += wx.Bb, fs !== Ks.Rc) {
```

#### 623. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5627` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5643) · [Before (L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5627)

```diff
-       return uU === FU ? aU : null
+       return ds === xs ? Bs : null
```

#### 624. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5644` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5660) · [Before (L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5644)

```diff
-               case WU.hd.Cleared:
+               case Ks.sd.Cleared:
```

#### 625. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5646` → after: `L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5662) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5646)

```diff
-               case WU.hd.Text:
+               case Ks.sd.Text:
```

#### 626. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5648` → after: `L5664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5664) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5648)

```diff
-               case WU.hd.Int:
+               case Ks.sd.Int:
```

#### 627. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5650` → after: `L5666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5666) · [Before (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5650)

```diff
-               case WU.hd.Double:
+               case Ks.sd.Double:
```

#### 628. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5665` → after: `L5681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5681) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5665)

```diff
-               case WU.ld.FlyingText: {
+               case Ks.td.FlyingText: {
```

#### 629. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5669-L5670` → after: `L5685-L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5685-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5685-L5686) · [Before (L5669-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5669-L5670)

```diff
-                   ra: FU,
-                   Qa: tU,
+                   fB: xs,
+                   xB: fs,
```

#### 630. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5675` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5691) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5675)

```diff
-               case WU.ld.PlayerKilled: {
+               case Ks.td.PlayerKilled: {
```

#### 631. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5685` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5701) · [Before (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5685)

```diff
-               case WU.ld.Killfeed: {
+               case Ks.td.Killfeed: {
```

#### 632. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5727` → after: `L5743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5743) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5727)

```diff
-       return (UU, uU, gU, pU) => !(UU < WU.X.ReplayFailed || UU > WU.X.RecorderEvent) && (FU = uU, tU = !0, (0, xU.re)(UU, uU, gU, pU, aU) && tU)
+       return (ss, ds, Gs, Ys) => !(ss < Ks.W.ReplayFailed || ss > Ks.W.RecorderEvent) && (xs = ds, fs = !0, (0, Ls.ee)(ss, ds, Gs, Ys, Bs) && fs)
```

#### 633. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5743` → after: `L5759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5759) · [Before (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5743)

```diff
-               if (aU + WU.W > FU.byteLength) throw new Error(`the recorder module's events end mid-head at ${aU}`);
+               if (Bs + Ks.V > xs.byteLength) throw new Error(`the recorder module's events end mid-head at ${Bs}`);
```

#### 634. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5747-L5749` → after: `L5763-L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5763-L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5763-L5765) · [Before (L5747-L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5747-L5749)

```diff
-                 nU = aU + WU.W;
-               if (nU + pU > FU.byteLength || !uU(gU, tU, nU, pU)) throw new Error(`the recorder module wrote a malformed event ${gU} (${pU} bytes) at ${aU}`);
-               aU = nU + (0, WU.we)(pU)
+                 Xs = Bs + Ks.V;
+               if (Xs + Ys > xs.byteLength || !ds(Gs, fs, Xs, Ys)) throw new Error(`the recorder module wrote a malformed event ${Gs} (${Ys} bytes) at ${Bs}`);
+               Bs = Xs + (0, Ks.Fe)(Ys)
```

#### 635. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5767` → after: `L5783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5783) · [Before (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5767)

```diff
-         const FU = null !== (uU = this.parts.get(UU.save)) && void 0 !== uU ? uU : [];
+         const xs = null !== (ds = this.parts.get(ss.save)) && void 0 !== ds ? ds : [];
```

#### 636. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5791` → after: `L5807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5807) · [Before (L5791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5791)

```diff
-       return FU.e(80).then((() => FU(67256)))
+       return xs.e(80).then((() => xs(67157)))
```

#### 637. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5812` → after: `L5828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5828) · [Before (L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5812)

```diff
-           canDownload: null !== (uU = UU.canDownload) && void 0 !== uU ? uU : () => !0,
+           canDownload: null !== (ds = ss.canDownload) && void 0 !== ds ? ds : () => !0,
```

#### 638. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5818` → after: `L5834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5834) · [Before (L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5818)

```diff
-             uU === WU.ed.Edited ? null === (tU = this.viewer) || void 0 === tU || tU.saveDone(FU) : this.recorder.fileReady(uU, FU)
+             ds === Ks.pd.Edited ? null === (fs = this.viewer) || void 0 === fs || fs.saveDone(xs) : this.recorder.fileReady(ds, xs)
```

#### 639. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5850` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5866) · [Before (L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5850)

```diff
-               case WU.Tc.FileDiscarded:
+               case Ks.ad.FileDiscarded:
```

#### 640. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5853` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5869) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5853)

```diff
-               case WU.Tc.SaveFailed:
+               case Ks.ad.SaveFailed:
```

#### 641. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5856` → after: `L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5872) · [Before (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5856)

```diff
-               case WU.Tc.SaveBusy:
+               case Ks.ad.SaveBusy:
```

#### 642. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5879` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5895) · [Before (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5879)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (UU = this.deps.loadViewer) && void 0 !== UU ? UU : pg)().catch((UU => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ss = this.deps.loadViewer) && void 0 !== ss ? ss : qJ)().catch((ss => {
```

#### 643. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5897` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5913) · [Before (L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5897)

```diff
-           UU > 0 && this.recorder.Bo()
+           ss > 0 && this.recorder.zE()
```

#### 644. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5909` → after: `L5925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5925) · [Before (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5909)

```diff
-         UU === WU.ed.Edited ? null === (uU = this.viewer) || void 0 === uU || uU.saveFailed(!1) : this.recorder.failed(UU)
+         ss === Ks.pd.Edited ? null === (ds = this.viewer) || void 0 === ds || ds.saveFailed(!1) : this.recorder.failed(ss)
```

#### 645. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5912-L5915` → after: `L5928-L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5928-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5928-L5931) · [Before (L5912-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5912-L5915)

```diff
-     var Ng = FU(44411),
-       dg = FU(44438),
-       Ag = FU(6443),
-       og = FU(44582);
+     var KJ = xs(44376),
+       wJ = xs(44394),
+       LJ = xs(6620),
+       VJ = xs(44539);
```

#### 646. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5922` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5938) · [Before (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5922)

```diff
-         const FU = (0, MU.t)(0, performance.now()),
+         const xs = (0, os.q)(0, performance.now()),
```

#### 647. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5924-L5925` → after: `L5940-L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5940-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5940-L5941) · [Before (L5924-L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5924-L5925)

```diff
-         (0, og.d)((() => {
-           (0, MU.A)(WU.wb.MouseDown, 0, 0, 0, FU), (0, MU.A)(WU.wb.MouseMove, 0, UU * tU, uU * tU, 0), (0, MU.A)(WU.wb.MouseUp, 0, 0, 0, FU)
+         (0, VJ.e)((() => {
+           (0, os.s)(Ks.wb.MouseDown, 0, 0, 0, xs), (0, os.s)(Ks.wb.MouseMove, 0, ss * fs, ds * fs, 0), (0, os.s)(Ks.wb.MouseUp, 0, 0, 0, xs)
```

#### 648. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5930` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5946) · [Before (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5930)

```diff
-         this.analogue[0] = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.x) && void 0 !== uU ? uU : 0, this.analogue[1] = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.y) && void 0 !== FU ? FU : 0, this.send()
+         this.analogue[0] = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.x) && void 0 !== ds ? ds : 0, this.analogue[1] = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.y) && void 0 !== xs ? xs : 0, this.send()
```

#### 649. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5933-L5934` → after: `L5949-L5950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5949-L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5949-L5950) · [Before (L5933-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5933-L5934)

```diff
-         const FU = "freeCamUp" === UU ? xU.ac.Up : xU.ac.Down;
-         this.keys = uU ? this.keys | FU : this.keys & ~FU, this.send()
+         const xs = "freeCamUp" === ss ? Ls.Rb.Up : Ls.Rb.Down;
+         this.keys = ds ? this.keys | xs : this.keys & ~xs, this.send()
```

#### 650. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5941` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5957) · [Before (L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5941)

```diff
-         this.unsent = null !== UU && !(0, xU.Me)(UU, 0, this.analogue, this.keys)
+         this.unsent = null !== ss && !(0, Ls.xe)(ss, 0, this.analogue, this.keys)
```

#### 651. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5944-L5950` → after: `L5960-L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5960-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5960-L5966) · [Before (L5944-L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5944-L5950)

```diff
-     var Kg = FU(5605),
-       xg = FU(895),
-       Lg = FU(301),
-       eg = FU(101),
-       bg = FU(36669),
-       qg = FU(878),
-       Cg = FU(10871);
+     var iJ = xs(5461),
+       OJ = xs(1183),
+       pJ = xs(910),
+       uJ = xs(117),
+       gJ = xs(36580),
+       eJ = xs(1156),
+       RJ = xs(10927);
```

#### 652. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5953-L5954` → after: `L5969-L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5969-L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5969-L5970) · [Before (L5953-L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5953-L5954)

```diff
-       const UU = tU.d.get("clientEscMenuOptions"),
-         uU = (0, xg.B)(UU);
+       const ss = fs.c.get("clientEscMenuOptions"),
+         ds = (0, OJ.H)(ss);
```

#### 653. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5956` → after: `L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5972) · [Before (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5956)

```diff
-         mouse: (0, eg.isMobile)() ? uU : UU.mouseSensitivity,
+         mouse: (0, uJ.isMobile)() ? ds : ss.mouseSensitivity,
```

#### 654. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5958` → after: `L5974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5974) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5958)

```diff
-         fovPercent: (0, xg.k)(UU)
+         fovPercent: (0, OJ.p)(ss)
```

#### 655. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5963-L5964` → after: `L5979-L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5979-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5979-L5980) · [Before (L5963-L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5963-L5964)

```diff
-       const UU = tU.d.get("clientEscMenuOptions"),
-         uU = tU.d.get("isTouchScreen") ? (0, xg.B)(UU) : UU.mouseSensitivity,
+       const ss = fs.c.get("clientEscMenuOptions"),
+         ds = fs.c.get("isTouchScreen") ? (0, OJ.H)(ss) : ss.mouseSensitivity,
```

#### 656. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5966` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5982) · [Before (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5966)

```diff
-       return FU > 0 ? uU / FU : 1
+       return xs > 0 ? ds / xs : 1
```

#### 657. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5971` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5987) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5971)

```diff
-         UU.setSoundPrefs(tU.d.get("soundVolume"), tU.d.get("soundOnFromAd"))
+         ss.setSoundPrefs(fs.c.get("soundVolume"), fs.c.get("soundOnFromAd"))
```

#### 658. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5980` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5996) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5980)

```diff
-         } = tU.d.get("clientEscMenuOptions"), nU = {
+         } = fs.c.get("clientEscMenuOptions"), Xs = {
```

#### 659. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5985` → after: `L6001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6001) · [Before (L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5985)

```diff
-           cellLight: (0, Kg.m)("cellLight") ? (0, Kg.m)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, iJ.o)("cellLight") ? (0, iJ.o)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 660. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5987` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6003) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5987)

```diff
-         FU && (0, WU.je)(FU) === (0, WU.je)(nU) && FU.fogChunks === gU || (FU = nU, UU.setEnvPrefs(FU))
+         xs && (0, Ks.re)(xs) === (0, Ks.re)(Xs) && xs.fogChunks === Gs || (xs = Xs, ss.setEnvPrefs(xs))
```

#### 661. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5992` → after: `L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6008) · [Before (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5992)

```diff
-           const UU = tU.d.get("clientEscMenuOptions");
+           const ss = fs.c.get("clientEscMenuOptions");
```

#### 662. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5994` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6010) · [Before (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5994)

```diff
-             nametagsHidden: tU.d.get("areNametagsHidden"),
+             nametagsHidden: fs.c.get("areNametagsHidden"),
```

#### 663. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6000` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6016) · [Before (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6000)

```diff
-             ezTowering: UU.ezTowering ? (0, Lg.h)() : null,
+             ezTowering: ss.ezTowering ? (0, pJ.f)() : null,
```

#### 664. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6003` → after: `L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6019) · [Before (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6003)

```diff
-             touchWalk: !(0, Cg.h)(),
+             touchWalk: !(0, RJ.f)(),
```

#### 665. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6005-L6006` → after: `L6021-L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6021-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6021-L6022) · [Before (L6005-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6005-L6006)

```diff
-             edgeGuardLong: (0, qg.d)(),
-             nametagCutDistance: (0, bg.g)()
+             edgeGuardLong: (0, eJ.e)(),
+             nametagCutDistance: (0, gJ.f)()
```

#### 666. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6009` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6025) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6009)

```diff
-         (0, yU.oe)(gU, uU) || (gU = uU, UU.setUiPrefs(uU))
+         (0, cs.ye)(Gs, ds) || (Gs = ds, ss.setUiPrefs(ds))
```

#### 667. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6014` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6030) · [Before (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6014)

```diff
-         (0, yU.oe)(NU, uU) || (NU = uU, UU.setLookPrefs(uU))
+         (0, cs.ye)(rs, ds) || (rs = ds, ss.setLookPrefs(ds))
```

#### 668. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6017` → after: `L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6033) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6017)

```diff
-       const AU = [(0, pU.j)("appManagerUpdated|soundVolume", uU), (0, pU.j)("appManagerUpdated|soundOnFromAd", uU), (0, pU.j)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const qs = [(0, Ys.m)("appManagerUpdated|soundVolume", ds), (0, Ys.m)("appManagerUpdated|soundOnFromAd", ds), (0, Ys.m)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 669. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6019` → after: `L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6035) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6019)

```diff
-       })), (0, pU.j)(Cg.e, nU), (0, pU.j)("appManagerUpdated|enabledDebugFeatures", aU), (0, pU.j)("appManagerUpdated|areNametagsHidden", nU), (0, pU.j)("appManagerUpdated|showDistantNametags", nU), (0, xg.E)(dU)];
+       })), (0, Ys.m)(RJ.d, Xs), (0, Ys.m)("appManagerUpdated|enabledDebugFeatures", Bs), (0, Ys.m)("appManagerUpdated|areNametagsHidden", Xs), (0, Ys.m)("appManagerUpdated|showDistantNametags", Xs), (0, OJ.K)(Es)];
```

#### 670. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6024-L6029` → after: `L6040-L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6040-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6040-L6045) · [Before (L6024-L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6024-L6029)

```diff
-     var Gg = FU(44556),
-       Pg = FU(44564);
-     var hg = (0, Pg.c)("lend"),
-       Eg = (0, Pg.c)("starting"),
-       yg = (0, Pg.c)("generation"),
-       cg = (0, Pg.c)("end");
+     var cJ = xs(44513),
+       HJ = xs(44516);
+     var vJ = (0, HJ.d)("lend"),
+       UJ = (0, HJ.d)("starting"),
+       TJ = (0, HJ.d)("generation"),
+       yJ = (0, HJ.d)("end");
```

#### 671. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6046` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6062) · [Before (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6046)

```diff
-         return null !== (0, Gg.d)(this, hg)[hg] || (0, Gg.d)(this, Eg)[Eg]
+         return null !== (0, cJ.e)(this, vJ)[vJ] || (0, cJ.e)(this, UJ)[UJ]
```

#### 672. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6050-L6051` → after: `L6066-L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6066-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6066-L6067) · [Before (L6050-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6050-L6051)

```diff
-         const uU = (0, Gg.d)(this, yg)[yg];
-         (0, Gg.d)(this, Eg)[Eg] = !0;
+         const ds = (0, cJ.e)(this, TJ)[TJ];
+         (0, cJ.e)(this, UJ)[UJ] = !0;
```

#### 673. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6055` → after: `L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6071) · [Before (L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6055)

```diff
-           (0, Gg.d)(this, Eg)[Eg] = !1
+           (0, cJ.e)(this, UJ)[UJ] = !1
```

#### 674. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6057` → after: `L6073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6073) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6057)

```diff
-         if (uU !== (0, Gg.d)(this, yg)[yg]) return "refused";
+         if (ds !== (0, cJ.e)(this, TJ)[TJ]) return "refused";
```

#### 675. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6066-L6067` → after: `L6082-L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6082-L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6082-L6083) · [Before (L6066-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6066-L6067)

```diff
-           0 !== nU ? (new Uint8Array(uU.buffer, nU, pU.length).set(pU), UU.vNU(FU.headLen, tU, aU) && (gU = "sealing")) : gU = "tooLarge"
-         }), !0), "sealing" !== gU ? (FU.end(), gU) : ((0, Gg.d)(this, hg)[hg] = FU, "sealing")
+           0 !== Xs ? (new Uint8Array(ds.buffer, Xs, Ys.length).set(Ys), ss.zXs(xs.headLen, fs, Bs) && (Gs = "sealing")) : Gs = "tooLarge"
+         }), !0), "sealing" !== Gs ? (xs.end(), Gs) : ((0, cJ.e)(this, vJ)[vJ] = xs, "sealing")
```

#### 676. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6070` → after: `L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6086) · [Before (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6070)

```diff
-         const UU = (0, Gg.d)(this, hg)[hg];
+         const ss = (0, cJ.e)(this, vJ)[vJ];
```

#### 677. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6075-L6077` → after: `L6091-L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6091-L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6091-L6093) · [Before (L6075-L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6075-L6077)

```diff
-             uU = UU.iNU(), uU > 0 && (FU = UU.sNU())
-           }))) return (0, Gg.d)(this, cg)[cg](UU, "stopped");
-         if (uU < 0) return (0, Gg.d)(this, cg)[cg](UU, "read");
+             ds = ss.aXs(), ds > 0 && (xs = ss.lXs())
+           }))) return (0, cJ.e)(this, yJ)[yJ](ss, "stopped");
+         if (ds < 0) return (0, cJ.e)(this, yJ)[yJ](ss, "read");
```

#### 678. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6087` → after: `L6103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6103) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6087)

```diff
-           UU.PNU()
+           ss.oXs()
```

#### 679. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6089` → after: `L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6105) · [Before (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6089)

```diff
-         const pU = (0, Gg.d)(this, cg)[cg](UU, gU ? "givenUp" : "stopped");
+         const Ys = (0, cJ.e)(this, yJ)[yJ](ss, Gs ? "givenUp" : "stopped");
```

#### 680. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6093-L6094` → after: `L6109-L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6109-L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6109-L6110) · [Before (L6093-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6093-L6094)

```diff
-         (0, Gg.d)(this, yg)[yg]++;
-         const UU = (0, Gg.d)(this, hg)[hg];
+         (0, cJ.e)(this, TJ)[TJ]++;
+         const ss = (0, cJ.e)(this, vJ)[vJ];
```

#### 681. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6096-L6097` → after: `L6112-L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6112-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6112-L6113) · [Before (L6096-L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6096-L6097)

```diff
-           UU.PNU()
-         })), (0, Gg.d)(this, cg)[cg](UU, "stopped"))
+           ss.oXs()
+         })), (0, cJ.e)(this, yJ)[yJ](ss, "stopped"))
```

#### 682. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6102` → after: `L6118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6118) · [Before (L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6102)

```diff
-       return (0, Gg.d)(this, hg)[hg] = null, UU.end(), uU
+       return (0, cJ.e)(this, vJ)[vJ] = null, ss.end(), ds
```

#### 683. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6123` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6139) · [Before (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6123)

```diff
-         if (UU.busy() || !Zg(UU.memoryBytes(), UU.clipSeconds())) return "oo";
+         if (ss.busy() || !zJ(ss.memoryBytes(), ss.clipSeconds())) return "KE";
```

#### 684. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6131` → after: `L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6147) · [Before (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6131)

```diff
-         if (!FU) return UU.trapped() ? "trapped" : UU.Rx() ? "Rx" : "failed";
+         if (!xs) return ss.trapped() ? "trapped" : ss.UK() ? "UK" : "failed";
```

#### 685. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6139-L6179` → after: `L6155-L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6155-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6155-L6195) · [Before (L6139-L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6139-L6179)

```diff
-       kg = new Set([WU.Xc.ToggleRecording, WU.Xc.SaveClip]);
-     var Bg = (0, Pg.c)("bindings"),
-       Mg = (0, Pg.c)("module"),
-       Xg = (0, Pg.c)("memory"),
-       Rg = (0, Pg.c)("trapped"),
-       fg = (0, Pg.c)("Rx"),
-       lg = (0, Pg.c)("recycleDue"),
-       Og = (0, Pg.c)("loading"),
-       Tg = (0, Pg.c)("generation"),
-       Hg = (0, Pg.c)("viewDrawn"),
-       mg = (0, Pg.c)("clip"),
-       wg = (0, Pg.c)("session"),
-       Yg = (0, Pg.c)("control"),
-       Vg = (0, Pg.c)("deferred"),
-       Dg = (0, Pg.c)("coreU8"),
-       Up = (0, Pg.c)("coreU32"),
- ... (25 more removed lines; see GitHub link above)
+       IJ = new Set([Ks.ed.ToggleRecording, Ks.ed.SaveClip]);
+     var QJ = (0, HJ.d)("bindings"),
+       kJ = (0, HJ.d)("module"),
+       PJ = (0, HJ.d)("memory"),
+       nJ = (0, HJ.d)("trapped"),
+       MJ = (0, HJ.d)("UK"),
+       tJ = (0, HJ.d)("recycleDue"),
+       hJ = (0, HJ.d)("loading"),
+       DJ = (0, HJ.d)("generation"),
+       sB = (0, HJ.d)("viewDrawn"),
+       jB = (0, HJ.d)("clip"),
+       dB = (0, HJ.d)("session"),
+       xB = (0, HJ.d)("control"),
+       fB = (0, HJ.d)("deferred"),
+       JB = (0, HJ.d)("coreU8"),
+       BB = (0, HJ.d)("coreU32"),
+ ... (25 more added lines; see GitHub link above)
```

#### 686. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6279-L6280` → after: `L6295-L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6295-L6296) · [Before (L6279-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6279-L6280)

```diff
-         }), (0, Gg.d)(this, tp)[tp] = new zg({
-           ensureLoaded: () => (0, Gg.d)(this, dp)[dp](),
+         }), (0, cJ.e)(this, YB)[YB] = new ZJ({
+           ensureLoaded: () => (0, cJ.e)(this, KB)[KB](),
```

#### 687. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6282-L6283` → after: `L6298-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6298-L6299) · [Before (L6282-L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6282-L6283)

```diff
-             uU && (0, Gg.d)(this, gp)[gp]("an edited save's stage");
-             const FU = (0, Gg.d)(this, Pp)[Pp](((uU, FU) => (UU(uU, FU), !0)));
+             ds && (0, cJ.e)(this, rB)[rB]("an edited save's stage");
+             const xs = (0, cJ.e)(this, cB)[cB](((ds, xs) => (ss(ds, xs), !0)));
```

#### 688. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6291` → after: `L6307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6307) · [Before (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6291)

```diff
-         return null !== (0, Gg.d)(this, Mg)[Mg]
+         return null !== (0, cJ.e)(this, kJ)[kJ]
```

#### 689. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6294` → after: `L6310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6310) · [Before (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6294)

```diff
-         return (0, Gg.d)(this, Rg)[Rg]
+         return (0, cJ.e)(this, nJ)[nJ]
```

#### 690. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6297` → after: `L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6313) · [Before (L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6297)

```diff
-         return null !== (0, Gg.d)(this, Og)[Og]
+         return null !== (0, cJ.e)(this, hJ)[hJ]
```

#### 691. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6300` → after: `L6316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6316) · [Before (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6300)

```diff
-         (0, Gg.d)(this, fg)[fg] || (0, Gg.d)(this, Rg)[Rg] || (0, Gg.d)(this, Mg)[Mg] || (0, Gg.d)(this, Og)[Og] || this.deps.prefetch()
+         (0, cJ.e)(this, MJ)[MJ] || (0, cJ.e)(this, nJ)[nJ] || (0, cJ.e)(this, kJ)[kJ] || (0, cJ.e)(this, hJ)[hJ] || this.deps.prefetch()
```

#### 692. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6303` → after: `L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6319) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6303)

```diff
-         (0, Gg.d)(this, Hg)[Hg] = !0, (0, Gg.d)(this, pp)[pp]() && (0, Gg.d)(this, Np)[Np]()
+         (0, cJ.e)(this, sB)[sB] = !0, (0, cJ.e)(this, EB)[EB]() && (0, cJ.e)(this, NB)[NB]()
```

#### 693. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6306` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6322) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6306)

```diff
-         (0, Gg.d)(this, mg)[mg] = {
+         (0, cJ.e)(this, jB)[jB] = {
```

#### 694. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6309` → after: `L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6325) · [Before (L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6309)

```diff
-         }, (0, Gg.d)(this, bp)[bp](WU.Pc.Prefs, Sg(UU, uU)), UU && (0, Gg.d)(this, Hg)[Hg] && (0, Gg.d)(this, Np)[Np]()
+         }, (0, cJ.e)(this, uB)[uB](Ks.$c.Prefs, AJ(ss, ds)), ss && (0, cJ.e)(this, sB)[sB] && (0, cJ.e)(this, NB)[NB]()
```

#### 695. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6316` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6332) · [Before (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6316)

```diff
-           if (!(0, Gg.d)(this, Rg)[Rg]) return (0, Gg.d)(this, Mg)[Mg] ? void(0, Gg.d)(this, bp)[bp](WU.Pc.Control, uU) : ((0, Gg.d)(this, Yg)[Yg] = uU, void(0, Gg.d)(this, Np)[Np]());
+           if (!(0, cJ.e)(this, nJ)[nJ]) return (0, cJ.e)(this, kJ)[kJ] ? void(0, cJ.e)(this, uB)[uB](Ks.$c.Control, ds) : ((0, cJ.e)(this, xB)[xB] = ds, void(0, cJ.e)(this, NB)[NB]());
```

#### 696. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6318` → after: `L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6334) · [Before (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6318)

```diff
-         } else(0, Gg.d)(this, fg)[fg] || this.deps.coreCommand(WU.Pc.Control, uU)
+         } else(0, cJ.e)(this, MJ)[MJ] || this.deps.coreCommand(Ks.$c.Control, ds)
```

#### 697. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6321` → after: `L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6337) · [Before (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6321)

```diff
-         (0, Gg.d)(this, wg)[wg] = UU, (0, Gg.d)(this, ap)[ap](UU)
+         (0, cJ.e)(this, dB)[dB] = ss, (0, cJ.e)(this, XB)[XB](ss)
```

#### 698. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6324` → after: `L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6340) · [Before (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6324)

```diff
-         (0, Gg.d)(this, bp)[bp](WU.Pc.FilePartDone, function(UU, uU) {
+         (0, cJ.e)(this, uB)[uB](Ks.$c.FilePartDone, function(ss, ds) {
```

#### 699. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6331` → after: `L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6347) · [Before (L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6331)

```diff
-         return (0, Gg.d)(this, bp)[bp](WU.Pc.FileDone, function(UU) {
+         return (0, cJ.e)(this, uB)[uB](Ks.$c.FileDone, function(ss) {
```

#### 700. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6334` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6350) · [Before (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6334)

```diff
-         }(UU)), (0, Gg.d)(this, op)[op]()
+         }(ss)), (0, cJ.e)(this, LB)[LB]()
```

#### 701. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6337` → after: `L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6353) · [Before (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6337)

```diff
-         return (0, Gg.d)(this, gp)[gp]("saveEdited"), (0, Gg.d)(this, tp)[tp].start(UU)
+         return (0, cJ.e)(this, rB)[rB]("saveEdited"), (0, cJ.e)(this, YB)[YB].start(ss)
```

#### 702. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6340-L6346` → after: `L6356-L6362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6356-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6356-L6362) · [Before (L6340-L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6340-L6346)

```diff
-         if (!(0, Gg.d)(this, Mg)[Mg]) return;
-         "read" === (0, Gg.d)(this, tp)[tp].beforeRecorderStep() && (0, Gg.d)(this, op)[op]();
-         const UU = (0, Gg.d)(this, lg)[lg];
-         (0, Gg.d)(this, lg)[lg] = null;
-         const uU = (0, Gg.d)(this, Mg)[Mg],
-           FU = (0, Gg.d)(this, Xg)[Xg];
-         if (!uU || !FU) return void(null === UU || void 0 === UU || UU.resolve((0, Gg.d)(this, Rg)[Rg] ? "trapped" : "oo"));
+         if (!(0, cJ.e)(this, kJ)[kJ]) return;
+         "read" === (0, cJ.e)(this, YB)[YB].beforeRecorderStep() && (0, cJ.e)(this, LB)[LB]();
+         const ss = (0, cJ.e)(this, tJ)[tJ];
+         (0, cJ.e)(this, tJ)[tJ] = null;
+         const ds = (0, cJ.e)(this, kJ)[kJ],
+           xs = (0, cJ.e)(this, PJ)[PJ];
+         if (!ds || !xs) return void(null === ss || void 0 === ss || ss.resolve((0, cJ.e)(this, nJ)[nJ] ? "trapped" : "KE"));
```

#### 703. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6349` → after: `L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6365) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6349)

```diff
-         } = this.deps, aU = tU.onU(2);
+         } = this.deps, Bs = fs.vYs(2);
```

#### 704. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6354-L6355` → after: `L6370-L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6370-L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6370-L6371) · [Before (L6354-L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6354-L6355)

```diff
-           const UU = (0, Gg.d)(this, ip)[ip]();
-           dU = null !== (oU = UU[aU >>> 2]) && void 0 !== oU ? oU : 0, AU = null !== (WU = UU[1 + (aU >>> 2)]) && void 0 !== WU ? WU : 0
+           const ss = (0, cJ.e)(this, SB)[SB]();
+           Es = null !== (Ns = ss[Bs >>> 2]) && void 0 !== Ns ? Ns : 0, qs = null !== (Ks = ss[1 + (Bs >>> 2)]) && void 0 !== Ks ? Ks : 0
```

#### 705. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6360` → after: `L6376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6376) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6360)

```diff
-             0 !== UU && (0, Gg.d)(this, sp)[sp](FU).set((0, Gg.d)(this, vp)[vp]().subarray(dU, dU + AU), UU)
+             0 !== ss && (0, cJ.e)(this, bB)[bB](xs).set((0, cJ.e)(this, RB)[RB]().subarray(Es, Es + qs), ss)
```

#### 706. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6362` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6378) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6362)

```diff
-           gU = uU.step(), pU = uU.yNU(), nU = uU.cNU(), NU = uU.zNU()
+           Gs = ds.step(), Ys = ds.QXs(), Xs = ds.kXs(), rs = ds.PXs()
```

#### 707. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6364` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6380) · [Before (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6364)

```diff
-           if (!(0, Gg.d)(this, Ep)[Ep](KU)) throw null === UU || void 0 === UU || UU.resolve("oo"), KU;
+           if (!(0, cJ.e)(this, vB)[vB](ws)) throw null === ss || void 0 === ss || ss.resolve("KE"), ws;
```

#### 708. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6368-L6369` → after: `L6384-L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6384-L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6384-L6385) · [Before (L6368-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6368-L6369)

```diff
-           const UU = tU.dnU(2, gU);
-           0 !== UU && (0, Gg.d)(this, vp)[vp]().set((0, Gg.d)(this, sp)[sp](FU).subarray(pU, pU + gU), UU)
+           const ss = fs.cYs(2, Gs);
+           0 !== ss && (0, cJ.e)(this, RB)[RB]().set((0, cJ.e)(this, bB)[bB](xs).subarray(Ys, Ys + Gs), ss)
```

#### 709. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6372` → after: `L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6388) · [Before (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6372)

```diff
-           (0, Gg.d)(this, Vg)[Vg] = [];
+           (0, cJ.e)(this, fB)[fB] = [];
```

#### 710. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6376` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6392) · [Before (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6376)

```diff
-             throw null === UU || void 0 === UU || UU.resolve("oo"), KU
+             throw null === ss || void 0 === ss || ss.resolve("KE"), ws
```

#### 711. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6378-L6380` → after: `L6394-L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6394-L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6394-L6396) · [Before (L6378-L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6378-L6380)

```diff
-             const UU = (0, Gg.d)(this, Vg)[Vg];
-             (0, Gg.d)(this, Vg)[Vg] = null;
-             for (const [uU, FU] of UU)(0, Gg.d)(this, bp)[bp](uU, FU)
+             const ss = (0, cJ.e)(this, fB)[fB];
+             (0, cJ.e)(this, fB)[fB] = null;
+             for (const [ds, xs] of ss)(0, cJ.e)(this, uB)[uB](ds, xs)
```

#### 712. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6383-L6384` → after: `L6399-L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6399-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6399-L6400) · [Before (L6383-L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6383-L6384)

```diff
-         if (!(0, Gg.d)(this, pp)[pp]() && !(0, Gg.d)(this, np)[np]()) return (0, Gg.d)(this, qp)[qp](), void(null === UU || void 0 === UU || UU.resolve("oo"));
-         null === UU || void 0 === UU || UU.resolve((0, Gg.d)(this, ep)[ep]())
+         if (!(0, cJ.e)(this, EB)[EB]() && !(0, cJ.e)(this, qB)[qB]()) return (0, cJ.e)(this, gB)[gB](), void(null === ss || void 0 === ss || ss.resolve("KE"));
+         null === ss || void 0 === ss || ss.resolve((0, cJ.e)(this, pB)[pB]())
```

#### 713. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6387` → after: `L6403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6403) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6387)

```diff
-         (0, Gg.d)(this, fg)[fg] = !0, (0, Gg.d)(this, qp)[qp]()
+         (0, cJ.e)(this, MJ)[MJ] = !0, (0, cJ.e)(this, gB)[gB]()
```

#### 714. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6392` → after: `L6408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6408) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6392)

```diff
-       (0, Gg.d)(this, bp)[bp](WU.Pc.Session, function(UU) {
+       (0, cJ.e)(this, uB)[uB](Ks.$c.Session, function(ss) {
```

#### 715. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6414` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6430) · [Before (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6414)

```diff
-       return null !== (UU = null === (uU = (0, Gg.d)(this, mg)[mg]) || void 0 === uU ? void 0 : uU.on) && void 0 !== UU && UU
+       return null !== (ss = null === (ds = (0, cJ.e)(this, jB)[jB]) || void 0 === ds ? void 0 : ds.on) && void 0 !== ss && ss
```

#### 716. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6418` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6434) · [Before (L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6418)

```diff
-       const UU = (0, Gg.d)(this, Mg)[Mg];
+       const ss = (0, cJ.e)(this, kJ)[kJ];
```

#### 717. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6423` → after: `L6439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6439) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6423)

```diff
-         if (!(0, Gg.d)(this, Ep)[Ep](FU)) throw FU
+         if (!(0, cJ.e)(this, vB)[vB](xs)) throw xs
```

#### 718. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6425` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6441) · [Before (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6425)

```diff
-       return uU || (0, Gg.d)(this, tp)[tp].active
+       return ds || (0, cJ.e)(this, YB)[YB].active
```

#### 719. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6428` → after: `L6444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6444) · [Before (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6428)

```diff
-       !(0, Gg.d)(this, fg)[fg] && this.deps.allowed() ? await (0, Gg.d)(this, dp)[dp]() : (0, Gg.d)(this, Yg)[Yg] = null
+       !(0, cJ.e)(this, MJ)[MJ] && this.deps.allowed() ? await (0, cJ.e)(this, KB)[KB]() : (0, cJ.e)(this, xB)[xB] = null
```

#### 720. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6432` → after: `L6448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6448) · [Before (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6432)

```diff
-       return (0, Gg.d)(this, Rg)[Rg] || (0, Gg.d)(this, fg)[fg] ? Promise.resolve(!1) : (0, Gg.d)(this, Mg)[Mg] ? Promise.resolve(!0) : ((0, Gg.d)(this, Og)[Og] ??= (0, Gg.d)(this, Ap)[Ap](), (0, Gg.d)(this, Og)[Og])
+       return (0, cJ.e)(this, nJ)[nJ] || (0, cJ.e)(this, MJ)[MJ] ? Promise.resolve(!1) : (0, cJ.e)(this, kJ)[kJ] ? Promise.resolve(!0) : ((0, cJ.e)(this, hJ)[hJ] ??= (0, cJ.e)(this, wB)[wB](), (0, cJ.e)(this, hJ)[hJ])
```

#### 721. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6437` → after: `L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6453) · [Before (L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6437)

```diff
-         return UU = await (0, Gg.d)(this, Kp)[Kp](), UU
+         return ss = await (0, cJ.e)(this, FB)[FB](), ss
```

#### 722. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6439` → after: `L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6455) · [Before (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6439)

```diff
-         UU || ((0, Gg.d)(this, Yg)[Yg] = null), (0, Gg.d)(this, Og)[Og] = null
+         ss || ((0, cJ.e)(this, xB)[xB] = null), (0, cJ.e)(this, hJ)[hJ] = null
```

#### 723. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6444-L6445` → after: `L6460-L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6460-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6460-L6461) · [Before (L6444-L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6444-L6445)

```diff
-       if (!(0, Gg.d)(this, Mg)[Mg]) return Promise.resolve((0, Gg.d)(this, Rg)[Rg] ? "trapped" : "oo");
-       if (!(0, Gg.d)(this, lg)[lg]) {
+       if (!(0, cJ.e)(this, kJ)[kJ]) return Promise.resolve((0, cJ.e)(this, nJ)[nJ] ? "trapped" : "KE");
+       if (!(0, cJ.e)(this, tJ)[tJ]) {
```

#### 724. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6450` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6466) · [Before (L6450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6450)

```diff
-         (0, Gg.d)(this, lg)[lg] = {
+         (0, cJ.e)(this, tJ)[tJ] = {
```

#### 725. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6455` → after: `L6471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6471) · [Before (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6455)

```diff
-       return (0, Gg.d)(this, lg)[lg].promise
+       return (0, cJ.e)(this, tJ)[tJ].promise
```

#### 726. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6459-L6460` → after: `L6475-L6476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6475-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6475-L6476) · [Before (L6459-L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6459-L6460)

```diff
-       const uU = (0, Gg.d)(this, lg)[lg];
-       (0, Gg.d)(this, lg)[lg] = null, null === uU || void 0 === uU || uU.resolve(UU)
+       const ds = (0, cJ.e)(this, tJ)[tJ];
+       (0, cJ.e)(this, tJ)[tJ] = null, null === ds || void 0 === ds || ds.resolve(ss)
```

#### 727. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6463` → after: `L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6479) · [Before (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6463)

```diff
-       let UU = (0, Gg.d)(this, Bg)[Bg];
+       let ss = (0, cJ.e)(this, QJ)[QJ];
```

#### 728. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6465` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6481) · [Before (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6465)

```diff
-         const uU = (0, Gg.d)(this, Tg)[Tg];
+         const ds = (0, cJ.e)(this, DJ)[DJ];
```

#### 729. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6469` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6485) · [Before (L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6469)

```diff
-           return uU === (0, Gg.d)(this, Tg)[Tg] && await (0, Gg.d)(this, Gp)[Gp](FU), !1
+           return ds === (0, cJ.e)(this, DJ)[DJ] && await (0, cJ.e)(this, WB)[WB](xs), !1
```

#### 730. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6471` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6487) · [Before (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6471)

```diff
-         if (uU !== (0, Gg.d)(this, Tg)[Tg]) return this.deps.unload(), !1;
+         if (ds !== (0, cJ.e)(this, DJ)[DJ]) return this.deps.unload(), !1;
```

#### 731. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6473` → after: `L6489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6489) · [Before (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6473)

```diff
-           aU = (0, Gg.d)(this, hp)[hp]((() => tU.vnU()));
+           Bs = (0, cJ.e)(this, HB)[HB]((() => fs.aYs()));
```

#### 732. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6475-L6477` → after: `L6491-L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6491-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6491-L6493) · [Before (L6475-L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6475-L6477)

```diff
-         const gU = this.deps.core.inU();
-         if (aU !== gU) return await (0, Gg.d)(this, Gp)[Gp](new Error(`recorder port version ${aU}, the core's ${gU}`)), !1;
-         (0, Gg.d)(this, Bg)[Bg] = UU
+         const Gs = this.deps.core.lYs();
+         if (Bs !== Gs) return await (0, cJ.e)(this, WB)[WB](new Error(`recorder port version ${Bs}, the core's ${Gs}`)), !1;
+         (0, cJ.e)(this, QJ)[QJ] = ss
```

#### 733. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6481-L6484` → after: `L6497-L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6497-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6497-L6500) · [Before (L6481-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6481-L6484)

```diff
-         if (!(0, Gg.d)(this, hp)[hp]((() => ((0, Gg.d)(this, Mg)[Mg] = new uU.JNU, (0, Gg.d)(this, Xg)[Xg] = uU.hNU(), !0)))) return !1;
-         (0, Gg.d)(this, Lp)[Lp]();
-         const UU = (0, Gg.d)(this, Yg)[Yg];
-         return (0, Gg.d)(this, Yg)[Yg] = null, UU && (0, Gg.d)(this, bp)[bp](WU.Pc.Control, UU), (0, Gg.d)(this, xp)[xp]()
+         if (!(0, cJ.e)(this, HB)[HB]((() => ((0, cJ.e)(this, kJ)[kJ] = new ds.nXs, (0, cJ.e)(this, PJ)[PJ] = ds.mXs(), !0)))) return !1;
+         (0, cJ.e)(this, OB)[OB]();
+         const ss = (0, cJ.e)(this, xB)[xB];
+         return (0, cJ.e)(this, xB)[xB] = null, ss && (0, cJ.e)(this, uB)[uB](Ks.$c.Control, ss), (0, cJ.e)(this, iB)[iB]()
```

#### 734. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6486` → after: `L6502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6502) · [Before (L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6486)

```diff
-         return (0, Gg.d)(this, qp)[qp](), await (0, Gg.d)(this, Gp)[Gp](FU), !1
+         return (0, cJ.e)(this, gB)[gB](), await (0, cJ.e)(this, WB)[WB](xs), !1
```

#### 735. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6491` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6507) · [Before (L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6491)

```diff
-       return this.deps.core.AnU(0), 1 === this.deps.core.AnU(1) || ((0, Gg.d)(this, qp)[qp](), this.deps.failed(rg), !1)
+       return this.deps.core.HYs(0), 1 === this.deps.core.HYs(1) || ((0, cJ.e)(this, gB)[gB](), this.deps.failed(oJ), !1)
```

#### 736. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6495` → after: `L6511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6511) · [Before (L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6495)

```diff
-       (0, Gg.d)(this, mg)[mg] && (0, Gg.d)(this, bp)[bp](WU.Pc.Prefs, Sg((0, Gg.d)(this, mg)[mg].on, (0, Gg.d)(this, mg)[mg].seconds)), (0, Gg.d)(this, wg)[wg] && (0, Gg.d)(this, ap)[ap]((0, Gg.d)(this, wg)[wg])
+       (0, cJ.e)(this, jB)[jB] && (0, cJ.e)(this, uB)[uB](Ks.$c.Prefs, AJ((0, cJ.e)(this, jB)[jB].on, (0, cJ.e)(this, jB)[jB].seconds)), (0, cJ.e)(this, dB)[dB] && (0, cJ.e)(this, XB)[XB]((0, cJ.e)(this, dB)[dB])
```

#### 737. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6503` → after: `L6519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6519) · [Before (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6503)

```diff
-           return null !== (UU = null === (uU = (0, Gg.d)(this, mg)[mg]) || void 0 === uU ? void 0 : uU.seconds) && void 0 !== UU ? UU : 0
+           return null !== (ss = null === (ds = (0, cJ.e)(this, jB)[jB]) || void 0 === ds ? void 0 : ds.seconds) && void 0 !== ss ? ss : 0
```

#### 738. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6505-L6508` → after: `L6521-L6524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6521-L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6521-L6524) · [Before (L6505-L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6505-L6508)

```diff
-         trapped: () => (0, Gg.d)(this, Rg)[Rg],
-         busy: () => (0, Gg.d)(this, np)[np](),
-         loadInFlight: () => (0, Gg.d)(this, Og)[Og],
-         Rx: () => (0, Gg.d)(this, fg)[fg],
+         trapped: () => (0, cJ.e)(this, nJ)[nJ],
+         busy: () => (0, cJ.e)(this, qB)[qB](),
+         loadInFlight: () => (0, cJ.e)(this, hJ)[hJ],
+         UK: () => (0, cJ.e)(this, MJ)[MJ],
```

#### 739. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6510` → after: `L6526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6526) · [Before (L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6510)

```diff
-           (0, Gg.d)(this, qp)[qp]()
+           (0, cJ.e)(this, gB)[gB]()
```

#### 740. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6512` → after: `L6528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6528) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6512)

```diff
-         load: () => (0, Gg.d)(this, dp)[dp]()
+         load: () => (0, cJ.e)(this, KB)[KB]()
```

#### 741. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6517-L6518` → after: `L6533-L6534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6533-L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6533-L6534) · [Before (L6517-L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6517-L6518)

```diff
-       (0, Gg.d)(this, Vg)[Vg] ? (0, Gg.d)(this, Vg)[Vg].push([UU, uU]): (0, Gg.d)(this, Pp)[Pp](((FU, tU) => {
-         const aU = FU.ENU(uU.length);
+       (0, cJ.e)(this, fB)[fB] ? (0, cJ.e)(this, fB)[fB].push([ss, ds]): (0, cJ.e)(this, cB)[cB](((xs, fs) => {
+         const Bs = xs.IXs(ds.length);
```

#### 742. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6524` → after: `L6540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6540) · [Before (L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6524)

```diff
-       (0, Gg.d)(this, Tg)[Tg]++, (0, Gg.d)(this, Wp)[Wp]("oo"), (0, Gg.d)(this, tp)[tp].stop(), this.deps.core.AnU(0), (0, Gg.d)(this, Cp)[Cp](), (0, Gg.d)(this, Rg)[Rg] || ((0, Gg.d)(this, Bg)[Bg] = null, this.deps.unload())
+       (0, cJ.e)(this, DJ)[DJ]++, (0, cJ.e)(this, VB)[VB]("KE"), (0, cJ.e)(this, YB)[YB].stop(), this.deps.core.HYs(0), (0, cJ.e)(this, eB)[eB](), (0, cJ.e)(this, nJ)[nJ] || ((0, cJ.e)(this, QJ)[QJ] = null, this.deps.unload())
```

#### 743. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6528` → after: `L6544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6544) · [Before (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6528)

```diff
-       (0, Gg.d)(this, Pp)[Pp]((UU => {
+       (0, cJ.e)(this, cB)[cB]((ss => {
```

#### 744. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6530` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6546) · [Before (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6530)

```diff
-       })), (0, Gg.d)(this, Mg)[Mg] = null, (0, Gg.d)(this, Xg)[Xg] = null, (0, Gg.d)(this, Fp)[Fp] = null
+       })), (0, cJ.e)(this, kJ)[kJ] = null, (0, cJ.e)(this, PJ)[PJ] = null, (0, cJ.e)(this, GB)[GB] = null
```

#### 745. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6536` → after: `L6552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6552) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6536)

```diff
-       return (null === (UU = (0, Gg.d)(this, Dg)[Dg]) || void 0 === UU ? void 0 : UU.buffer) !== uU && ((0, Gg.d)(this, Dg)[Dg] = new Uint8Array(uU)), (0, Gg.d)(this, Dg)[Dg]
+       return (null === (ss = (0, cJ.e)(this, JB)[JB]) || void 0 === ss ? void 0 : ss.buffer) !== ds && ((0, cJ.e)(this, JB)[JB] = new Uint8Array(ds)), (0, cJ.e)(this, JB)[JB]
```

#### 746. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6542` → after: `L6558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6558) · [Before (L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6542)

```diff
-       return (null === (UU = (0, Gg.d)(this, Up)[Up]) || void 0 === UU ? void 0 : UU.buffer) !== uU && ((0, Gg.d)(this, Up)[Up] = new Uint32Array(uU, 0, uU.byteLength >>> 2)), (0, Gg.d)(this, Up)[Up]
+       return (null === (ss = (0, cJ.e)(this, BB)[BB]) || void 0 === ss ? void 0 : ss.buffer) !== ds && ((0, cJ.e)(this, BB)[BB] = new Uint32Array(ds, 0, ds.byteLength >>> 2)), (0, cJ.e)(this, BB)[BB]
```

#### 747. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6548` → after: `L6564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6564) · [Before (L6548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6548)

```diff
-       return (null === (uU = (0, Gg.d)(this, Fp)[Fp]) || void 0 === uU ? void 0 : uU.buffer) !== FU && ((0, Gg.d)(this, Fp)[Fp] = new Uint8Array(FU)), (0, Gg.d)(this, Fp)[Fp]
+       return (null === (ds = (0, cJ.e)(this, GB)[GB]) || void 0 === ds ? void 0 : ds.buffer) !== xs && ((0, cJ.e)(this, GB)[GB] = new Uint8Array(xs)), (0, cJ.e)(this, GB)[GB]
```
